import { NextResponse } from 'next/server';
import { apiError, internalApiError } from '@/lib/api-response';
import { postIdSchema, postInputSchema } from '@/lib/post-contracts';
import { deletePost, updatePost } from '@/lib/posts';

type PostRouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: PostRouteContext) {
  const { id: rawId } = await context.params;
  const idResult = postIdSchema.safeParse(rawId);
  if (!idResult.success) return apiError('Choose a valid post.', 400);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return apiError('Request body must be valid JSON.', 400);
  }

  const inputResult = postInputSchema.safeParse(payload);
  if (!inputResult.success) {
    return apiError(
      'Check the post text and try again.',
      400,
      inputResult.error.flatten().fieldErrors
    );
  }

  try {
    const post = await updatePost(idResult.data, inputResult.data);
    if (!post) return apiError('That post could not be found.', 404);
    return NextResponse.json({ post });
  } catch (error) {
    return internalApiError('Failed to update a feed post.', error);
  }
}

export async function DELETE(_request: Request, context: PostRouteContext) {
  const { id: rawId } = await context.params;
  const idResult = postIdSchema.safeParse(rawId);
  if (!idResult.success) return apiError('Choose a valid post.', 400);

  try {
    const deleted = await deletePost(idResult.data);
    if (!deleted) return apiError('That post could not be found.', 404);
    return new Response(null, { status: 204 });
  } catch (error) {
    return internalApiError('Failed to delete a feed post.', error);
  }
}
