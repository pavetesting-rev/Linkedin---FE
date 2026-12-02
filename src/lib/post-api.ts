import type { Post, PostPage } from '@/lib/post-contracts';

type ApiErrorBody = { error?: unknown };

async function errorMessage(response: Response) {
  try {
    const body = (await response.json()) as ApiErrorBody;
    if (typeof body.error === 'string') return body.error;
  } catch {
    return 'Something went wrong. Please try again.';
  }
  return 'Something went wrong. Please try again.';
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, cache: 'no-store' });
  if (!response.ok) throw new Error(await errorMessage(response));
  return (await response.json()) as T;
}

export function fetchPostPage(page: number) {
  return requestJson<PostPage>(`/api/posts?page=${page}`);
}

export function createPostRequest(content: string) {
  return requestJson<{ post: Post }>('/api/posts', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ content }),
  });
}

export function updatePostRequest(id: number, content: string) {
  return requestJson<{ post: Post }>(`/api/posts/${id}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ content }),
  });
}

export async function deletePostRequest(id: number) {
  const response = await fetch(`/api/posts/${id}`, { method: 'DELETE', cache: 'no-store' });
  if (!response.ok) throw new Error(await errorMessage(response));
}
