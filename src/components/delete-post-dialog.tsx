'use client';

import { useEffect, useRef } from 'react';
import type { Post } from '@/lib/post-contracts';

type DeletePostDialogProps = {
  post: Post;
  pending: boolean;
  error: string;
  onClose: () => void;
  onConfirm: () => Promise<boolean>;
};

export function DeletePostDialog({
  post,
  pending,
  error,
  onClose,
  onConfirm,
}: DeletePostDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  async function deletePost() {
    const deleted = await onConfirm();
    if (deleted) dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-post-title"
      onClose={onClose}
      className="rounded-container border-border bg-card text-card-foreground backdrop:bg-foreground/40 m-auto w-[calc(100%-2rem)] max-w-md border p-0 shadow-xl"
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="space-y-2">
          <h2 id="delete-post-title" className="text-xl font-semibold text-balance">
            Delete this post?
          </h2>
          <p className="text-muted-foreground text-base leading-6 text-pretty">
            This post will be permanently removed from your feed.
          </p>
        </div>
        {error && (
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            disabled={pending}
            className="rounded-control border-border hover:bg-muted focus-visible:outline-ring min-h-11 border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={deletePost}
            disabled={pending}
            className="rounded-control bg-destructive text-destructive-foreground focus-visible:outline-ring min-h-11 px-4 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
          >
            {pending ? 'Deleting…' : `Delete ${post.authorName}’s post`}
          </button>
        </div>
      </div>
    </dialog>
  );
}
