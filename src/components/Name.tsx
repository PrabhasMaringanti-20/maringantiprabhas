'use client';

import { useRef, type PointerEvent } from 'react';
import { site } from '@/lib/site';

/** The name, set as large as it fits. Its letters rise under the pointer or a finger. */
export default function Name() {
  const box = useRef<HTMLHeadingElement>(null);
  const letters = () => box.current?.querySelectorAll<HTMLElement>('[data-letter]') ?? [];

  function wave(e: PointerEvent) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const all = [...letters()];
    const spots = all.map((l) => {
      const b = l.parentElement!.getBoundingClientRect();
      return { x: b.left + b.width / 2, y: b.top + b.height / 2, h: b.height };
    });
    all.forEach((l, i) => {
      const { x, y, h } = spots[i];
      const near = Math.max(0, 1 - Math.hypot(e.clientX - x, (e.clientY - y) * 0.8) / (h * 1.5));
      l.style.transform = near ? `translateY(${-near * near * 0.24}em)` : '';
    });
  }
  const settle = () => letters().forEach((l) => (l.style.transform = ''));

  let i = 0;
  return (
    <h1
      ref={box}
      onPointerMove={wave}
      onPointerDown={wave}
      onPointerLeave={settle}
      onPointerUp={(e) => e.pointerType !== 'mouse' && settle()}
      onPointerCancel={settle}
      className="name cursor-default select-none"
    >
      <span className="sr-only">{site.name}</span>
      {site.name.split(' ').map((word) => (
        <span key={word} aria-hidden className="block whitespace-nowrap">
          {[...word].map((letter, at) => (
            <span key={at} className="name-slot" style={{ animationDelay: `${i++ * 28}ms` }}>
              <span data-letter className="name-letter">
                {letter}
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
