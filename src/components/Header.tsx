'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { navLinks, site } from '@/lib/site';
import Icon from './Icon';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [open, setOpen] = useState(false);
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

  return (
    <header ref={header} className="sticky top-0 z-40 bg-bg">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center text-[18px] font-bold tracking-[-0.01em]"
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
                    className="flex min-h-11 items-center rounded-[10px] px-3.5 text-[16px] transition-colors hover:bg-hover"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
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
