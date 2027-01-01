'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navLinks, site } from '@/lib/site';
import Icon from './Icon';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState('');
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // marks the section in the middle of the screen
  useEffect(() => {
    setHere('');
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          setHere((now) => (isIntersecting ? target.id : now === target.id ? '' : now)),
        ),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    if (path === '/')
      navLinks.forEach(({ href }) => {
        const section = document.getElementById(href.slice(2));
        if (section) seen.observe(section);
      });
    return () => seen.disconnect();
  }, [path]);

  return (
    <header ref={header} className="glass sticky top-0 z-40">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center font-display text-[19px]"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={here === l.href.slice(2) ? 'location' : undefined}
                    className="flex min-h-11 items-center px-3.5 text-[16px] text-ink-2 transition-colors hover:text-ink aria-[current]:text-link"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <a href={site.resume} className="btn btn-ink ml-2 hidden md:inline-flex">
            Resume
          </a>
          <button
            ref={button}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2.5 grid h-11 w-11 place-items-center rounded-[10px] transition-colors hover:bg-hover md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg pb-4 md:hidden"
      >
        <ul className="shell">
          {navLinks.map((l) => (
            <li key={l.href} className="border-t border-line">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center text-[20px] font-medium"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="border-t border-line">
            <a href={site.resume} className="flex min-h-14 items-center text-[20px] font-medium">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
