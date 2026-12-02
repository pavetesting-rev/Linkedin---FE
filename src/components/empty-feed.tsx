'use client';

export function EmptyFeed() {
  return (
    <section
      aria-labelledby="empty-feed-title"
      className="rounded-container border-border bg-card border border-dashed px-6 py-12 text-center"
    >
      <div
        aria-hidden="true"
        className="bg-primary/10 text-primary mx-auto mb-4 grid size-12 place-items-center rounded-full"
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-6 stroke-current" strokeWidth="1.8">
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </div>
      <h2 id="empty-feed-title" className="text-xl font-semibold">
        Start the conversation
      </h2>
      <p className="text-muted-foreground mx-auto mt-2 max-w-prose text-base leading-6 text-pretty">
        Share a professional update and it will appear here.
      </p>
    </section>
  );
}
