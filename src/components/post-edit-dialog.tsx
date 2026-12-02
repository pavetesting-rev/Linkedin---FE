'use client';

import { useEffect, useRef } from 'react';
import type { Post } from '@/lib/post-contracts';
import { PostComposer } from './post-composer';

type PostEditDialogProps = {
  post: Post;
  pending: boolean;
  error: string;
  onClose: () => void;
  onSave: (content: string) => Promise<boolean>;
};

export function PostEditDialog({ post, pending, error, onClose, onSave }: PostEditDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  async function savePost(content: string) {
    const saved = await onSave(content);
    if (saved) dialogRef.current?.close();
    return saved;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="edit-post-title"
      onClose={onClose}
      className="rounded-container border-border bg-card text-card-foreground backdrop:bg-foreground/40 m-auto w-[calc(100%-2rem)] max-w-xl border p-0 shadow-xl"
    >
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="edit-post-title" className="text-xl font-semibold text-balance">
            Edit post
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close edit post dialog"
            className="text-muted-foreground hover:bg-muted focus-visible:outline-ring grid size-11 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline-2"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <PostComposer
          key={post.id}
          initialContent={post.content}
          submitLabel="Save changes"
          pendingLabel="Saving…"
          pending={pending}
          error={error}
          clearOnSuccess={false}
          onSubmit={savePost}
        />
      </div>
    </dialog>
  );
}
