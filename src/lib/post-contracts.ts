import { z } from 'zod';

export const POSTS_PAGE_SIZE = 10;

export const postInputSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Write something before sharing.')
    .max(3000, 'Posts must be 3,000 characters or fewer.'),
});

export const postPageSchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).default(1),
});

export const postIdSchema = z
  .string()
  .regex(/^[1-9]\d*$/, 'Post ID must be a positive integer.')
  .transform(Number)
  .refine(Number.isSafeInteger, 'Post ID is outside the supported range.');

export type PostInput = z.infer<typeof postInputSchema>;

export type Post = {
  id: number;
  authorName: string;
  authorHeadline: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

export type PostPage = {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
};
