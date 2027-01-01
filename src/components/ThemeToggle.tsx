'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Icon from './Icon';

type Theme = 'light' | 'dark';

function currentTheme(): Theme {
  const pinned = document.documentElement.getAttribute('data-theme');
  if (pinned === 'dark' || pinned === 'light') return pinned;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  // Rendered light-first on the server; corrected on mount so the markup the
  // server sends is always stable.
  const [theme, setTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setTheme(currentTheme());
    setReady(true);
  }, []);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    const apply = () => root.setAttribute('data-theme', next);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || !document.startViewTransition) apply();
    else {
      // the new theme opens as a circle from the button
      const b = e.currentTarget.getBoundingClientRect();
      const at = `${b.left + b.width / 2}px ${b.top + b.height / 2}px`;
      const reach = Math.hypot(window.innerWidth, window.innerHeight);
      document
        .startViewTransition(apply)
        .ready.then(() =>
          root.animate(
            { clipPath: [`circle(0 at ${at})`, `circle(${reach}px at ${at})`] },
            { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
          ),
        )
        .catch(() => {});
    }
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode — the choice just won't persist */
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={`grid h-11 w-11 flex-none place-items-center rounded-[10px] text-ink-2 transition-colors hover:bg-hover hover:text-ink ${className}`}
    >
      {/* invisible until mounted so we never flash the wrong glyph */}
      <span className={ready ? 'opacity-100' : 'opacity-0'}>
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
      </span>
    </button>
  );
}
