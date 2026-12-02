'use client';

import { useEffect } from 'react';

const THEME_STORAGE_KEY = 'professional-feed-theme';

export function ThemeToggle() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const usesDarkTheme =
      savedTheme === 'dark' ||
      (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', usesDarkTheme);
    document.documentElement.classList.toggle('light', savedTheme === 'light');
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const currentlyDark =
      root.classList.contains('dark') ||
      (!root.classList.contains('light') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);
    const nextTheme = currentlyDark ? 'light' : 'dark';
    root.classList.toggle('dark', nextTheme === 'dark');
    root.classList.toggle('light', nextTheme === 'light');
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      className="rounded-control border-border bg-card hover:bg-muted focus-visible:outline-ring inline-flex min-h-11 items-center gap-2 border px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-5 stroke-current"
        strokeWidth="1.8"
      >
        <path
          d="M12 3v2m0 14v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M3 12h2m14 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
          strokeLinecap="round"
        />
      </svg>
      <span>Theme</span>
    </button>
  );
}
