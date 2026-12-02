import { count, desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { posts } from '@/db/schema';
import { POSTS_PAGE_SIZE, type Post, type PostInput, type PostPage } from '@/lib/post-contracts';

const POST_AUTHOR = {
  name: 'Alex Morgan',
  headline: 'Product designer at Northstar Studio',
};

function toPost(post: typeof posts.$inferSelect): Post {
  return {
    id: post.id,
    authorName: post.authorName,
    authorHeadline: post.authorHeadline,
    content: post.content,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
  };
}

export async function listPosts(page: number): Promise<PostPage> {
  const [countRows, postRows] = await Promise.all([
    db.select({ total: count() }).from(posts),
    db
      .select()
      .from(posts)
      .orderBy(desc(posts.createdAt), desc(posts.id))
      .limit(POSTS_PAGE_SIZE)
      .offset((page - 1) * POSTS_PAGE_SIZE),
  ]);

  return {
    posts: postRows.map(toPost),
    total: countRows[0]?.total ?? 0,
    page,
    pageSize: POSTS_PAGE_SIZE,
  };
}

export async function createPost(input: PostInput): Promise<Post> {
  const now = new Date();
  const [createdPost] = await db
    .insert(posts)
    .values({
      authorName: POST_AUTHOR.name,
      authorHeadline: POST_AUTHOR.headline,
      content: input.content,
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  if (!createdPost) throw new Error('The database did not return the newly created post.');
  return toPost(createdPost);
}

export async function updatePost(id: number, input: PostInput): Promise<Post | null> {
  const [updatedPost] = await db
    .update(posts)
    .set({ content: input.content, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();

  return updatedPost ? toPost(updatedPost) : null;
}

export async function deletePost(id: number): Promise<boolean> {
  const deletedPosts = await db.delete(posts).where(eq(posts.id, id)).returning({ id: posts.id });
  return deletedPosts.length > 0;
}
