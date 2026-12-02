'use client';

import { useState } from 'react';
import { usePostFeed } from '@/hooks/use-post-feed';
import type { Post, PostPage } from '@/lib/post-contracts';
import { DeletePostDialog } from './delete-post-dialog';
import { EmptyFeed } from './empty-feed';
import { PostEditDialog } from './post-edit-dialog';
import { PostCard } from './post-card';
import { PostComposer } from './post-composer';
import { ThemeToggle } from './theme-toggle';

export function Feed({ initialPage }: { initialPage: PostPage }) {
  const feed = usePostFeed(initialPage);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [deletingPost, setDeletingPost] = useState<Post | null>(null);
  const [notice, setNotice] = useState('');

  async function createPost(content: string) {
    const created = await feed.createPost(content);
    if (created) setNotice('Your post is now in the feed.');
    return created;
  }

  async function editPost(content: string) {
    if (!editingPost) return false;
    const updated = await feed.editPost(editingPost.id, content);
    if (updated) setNotice('Your changes have been saved.');
    return updated;
  }

  async function deletePost() {
    if (!deletingPost) return false;
    const deleted = await feed.deletePost(deletingPost.id);
    if (deleted) {
      setDeletingPost(null);
      setNotice('The post has been deleted.');
    }
    return deleted;
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-8 pb-16 sm:px-6 sm:pt-10">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1
          id="feed-title"
          className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Home feed
        </h1>
        <ThemeToggle />
      </header>
      <main id="main" aria-labelledby="feed-title" className="space-y-6">
        <section
          aria-label="Create a post"
          className="rounded-container border-border bg-card shadow-card border p-5 sm:p-6"
        >
          <PostComposer
            pending={feed.creating}
            error={feed.createError}
            submitLabel="Share post"
            pendingLabel="Sharing…"
            onSubmit={createPost}
          />
        </section>
        {notice && (
          <p
            role="status"
            className="rounded-control border-success/30 bg-success/10 text-foreground border px-4 py-3 text-sm"
          >
            {notice}
          </p>
        )}
        {feed.loadError && (
          <div
            role="alert"
            className="rounded-control border-destructive/30 bg-destructive/10 flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-sm"
          >
            <p>{feed.loadError}</p>
            <button
              type="button"
              onClick={() => void feed.refreshFirstPage()}
              className="rounded-control text-primary focus-visible:outline-ring min-h-11 px-3 font-semibold underline-offset-4 hover:underline focus-visible:outline-2"
            >
              Retry
            </button>
          </div>
        )}
        {feed.posts.length === 0 ? (
          <EmptyFeed />
        ) : (
          <section aria-label="Feed posts" className="space-y-4">
            <div className="border-border flex items-center justify-between gap-4 border-b pb-3">
              <h2 className="text-lg font-semibold">Recent posts</h2>
            </div>
            {feed.posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onEdit={setEditingPost}
                onDelete={setDeletingPost}
              />
            ))}
            {feed.posts.length < feed.total && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => void feed.loadMore()}
                  disabled={feed.loadingMore}
                  className="rounded-control border-border bg-card hover:bg-muted focus-visible:outline-ring min-h-11 border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
                >
                  {feed.loadingMore ? 'Loading more posts…' : 'Load more posts'}
                </button>
              </div>
            )}
          </section>
        )}
      </main>
      {editingPost && (
        <PostEditDialog
          post={editingPost}
          pending={feed.editingPostId === editingPost.id}
          error={feed.editError}
          onClose={() => setEditingPost(null)}
          onSave={editPost}
        />
      )}
      {deletingPost && (
        <DeletePostDialog
          post={deletingPost}
          pending={feed.deletingPostId === deletingPost.id}
          error={feed.deleteError}
          onClose={() => setDeletingPost(null)}
          onConfirm={deletePost}
        />
      )}
    </div>
  );
}
