'use client';

import type { Post } from '@/lib/post-contracts';

type PostCardProps = {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (post: Post) => void;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

export function PostCard({ post, onEdit, onDelete }: PostCardProps) {
  const edited = post.updatedAt !== post.createdAt;

  return (
    <article className="animate-fade-up rounded-container border-border bg-card shadow-card border p-5 transition-colors duration-150 sm:p-6">
      <header className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className="bg-primary/10 text-primary grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold"
        >
          {initials(post.authorName)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base leading-6 font-semibold">{post.authorName}</h2>
          <p className="text-muted-foreground text-sm leading-5 text-pretty">
            {post.authorHeadline}
          </p>
          <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-2 text-sm leading-5">
            <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            {edited && <span aria-label="This post was edited">· Edited</span>}
          </p>
        </div>
      </header>
      <p className="mt-5 text-base leading-7 text-pretty break-words whitespace-pre-wrap">
        {post.content}
      </p>
      <footer className="border-border mt-5 flex flex-wrap justify-end gap-2 border-t pt-3">
        <button
          type="button"
          onClick={() => onEdit(post)}
          aria-label={`Edit post by ${post.authorName}`}
          className="rounded-control text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-ring min-h-11 px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(post)}
          aria-label={`Delete post by ${post.authorName}`}
          className="rounded-control text-destructive hover:bg-destructive/10 focus-visible:outline-ring min-h-11 px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Delete
        </button>
      </footer>
    </article>
  );
}
