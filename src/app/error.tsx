'use client';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
        Your feed could not load
      </h1>
      <p className="text-muted-foreground text-base leading-6 text-pretty">
        Your posts are safe. Try loading the feed again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring min-h-11 px-5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Try again
      </button>
    </main>
  );
}
