'use client';

import { useId, useState, type FormEvent } from 'react';

const MAX_POST_LENGTH = 3000;

type PostComposerProps = {
  pending: boolean;
  error: string;
  submitLabel: string;
  pendingLabel: string;
  initialContent?: string;
  clearOnSuccess?: boolean;
  onSubmit: (content: string) => Promise<boolean>;
  onSuccess?: () => void;
};

export function PostComposer({
  pending,
  error,
  submitLabel,
  pendingLabel,
  initialContent = '',
  clearOnSuccess = true,
  onSubmit,
  onSuccess,
}: PostComposerProps) {
  const fieldId = useId();
  const [content, setContent] = useState(initialContent);

  async function submitPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await onSubmit(content.trim());
    if (!saved) return;
    if (clearOnSuccess) setContent('');
    onSuccess?.();
  }

  return (
    <form onSubmit={submitPost} className="space-y-4">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="bg-primary/10 text-primary grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold"
        >
          AM
        </div>
        <label htmlFor={fieldId} className="text-lg leading-7 font-semibold">
          {initialContent === '' ? 'Share an update' : 'Post text'}
        </label>
      </div>
      <textarea
        id={fieldId}
        value={content}
        onChange={(event) => setContent(event.target.value)}
        maxLength={MAX_POST_LENGTH}
        aria-invalid={Boolean(error)}
        aria-describedby={`${fieldId}-count${error ? ` ${fieldId}-error` : ''}`}
        placeholder="What would you like to share with your network?"
        className="rounded-control border-border bg-background placeholder:text-muted-foreground/80 focus-visible:outline-ring min-h-32 w-full resize-y border px-4 py-3 text-base leading-6 focus-visible:outline-2 focus-visible:outline-offset-2"
      />
      {error && (
        <p id={`${fieldId}-error`} role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p id={`${fieldId}-count`} className="text-muted-foreground text-sm">
          {content.length}/{MAX_POST_LENGTH} characters
        </p>
        <button
          type="submit"
          disabled={pending || !content.trim()}
          className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 px-5 text-sm font-semibold transition-transform duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? pendingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}
