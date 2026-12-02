import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground text-base leading-6">
        The page you requested is not part of this professional feed.
      </p>
      <Link
        href="/"
        className="rounded-control bg-primary text-primary-foreground focus-visible:outline-ring mt-2 inline-flex min-h-11 items-center px-5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Return to the feed
      </Link>
    </main>
  );
}
