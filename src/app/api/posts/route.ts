import { NextResponse } from 'next/server';
import { apiError, internalApiError } from '@/lib/api-response';
import { postInputSchema, postPageSchema } from '@/lib/post-contracts';
import { createPost, listPosts } from '@/lib/posts';

export async function GET(request: Request) {
  const pageResult = postPageSchema.safeParse({
    page: new URL(request.url).searchParams.get('page') ?? '1',
  });
  if (!pageResult.success) return apiError('Choose a valid feed page.', 400);

  try {
    const result = await listPosts(pageResult.data.page);
    return NextResponse.json(result);
  } catch (error) {
    return internalApiError('Failed to load feed posts.', error);
  }
}

export async function POST(request: Request) {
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
    const post = await createPost(inputResult.data);
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    return internalApiError('Failed to create a feed post.', error);
  }
}
