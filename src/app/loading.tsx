export default function Loading() {
  return (
    <main
      className="mx-auto w-full max-w-3xl space-y-6 px-4 pt-8 pb-16 sm:px-6 sm:pt-10"
      role="status"
      aria-busy="true"
      aria-label="Loading your feed"
    >
      <div className="rounded-control bg-muted h-10 w-48 animate-pulse" />
      <div className="rounded-container border-border bg-card space-y-4 border p-5 sm:p-6">
        <div className="rounded-control bg-muted h-6 w-40 animate-pulse" />
        <div className="rounded-control bg-muted h-32 animate-pulse" />
        <div className="flex justify-end">
          <div className="rounded-control bg-muted h-11 w-28 animate-pulse" />
        </div>
      </div>
      {Array.from({ length: 3 }, (_, card) => (
        <div
          key={`post-skeleton-${card}`}
          className="rounded-container border-border bg-card space-y-5 border p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <div className="bg-muted size-11 animate-pulse rounded-full" />
            <div className="space-y-2">
              <div className="rounded-control bg-muted h-4 w-36 animate-pulse" />
              <div className="rounded-control bg-muted h-3 w-48 animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="rounded-control bg-muted h-4 w-full animate-pulse" />
            <div className="rounded-control bg-muted h-4 w-5/6 animate-pulse" />
          </div>
        </div>
      ))}
    </main>
  );
}
