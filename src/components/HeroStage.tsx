'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Screen } from '@/data/projects';
import BrandMark from './BrandMark';
import Device from './Device';
import Icon from './Icon';

export type Scene = {
  slug: string;
  title: string;
  /** fits three to a row on a phone */
  short: string;
  layout: 'pair' | 'double' | 'trio';
  layers: { kind: 'browser' | 'phone'; screen: Screen }[];
};

const marks = ['react', 'python', 'dotnet', 'postgresql', 'googlegemini', 'docker'];

/**
 * Real product screens standing in depth. They lean with the mouse, and the
 * buttons below bring another project forward.
 */
export default function HeroStage({ scenes }: { scenes: Scene[] }) {
  const [on, setOn] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    const fine = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    if (!el || !fine.matches) return;
    let frame = 0;
    const lean = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.scrollY > window.innerHeight) return;
        el.style.setProperty('--x', (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty('--y', (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener('pointermove', lean, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', lean);
    };
  }, []);

  return (
    <div className="hero-art min-w-0">
      <div ref={stage} className="stage">
        <div className="stage-tilt">
          {scenes.map((s, i) => (
            <div
              key={s.slug}
              data-on={i === on}
              inert={i !== on}
              className={`scene scene-${s.layout}`}
            >
              {s.layers.map((l, k) => (
                <Device
                  key={l.screen.src}
                  {...l}
                  priority={i === 0}
                  sizes={l.kind === 'browser' ? '(min-width: 1024px) 760px, 90vw' : '260px'}
                  className={`layer-${k}`}
                />
              ))}
            </div>
          ))}
          {marks.map((m, i) => (
            <span key={m} aria-hidden className={`mark mark-${i}`}>
              <BrandMark slug={m} className="h-[46%] w-[46%]" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-center gap-2">
        <div role="group" aria-label="Choose a project to show" className="picker">
          {scenes.map((s, i) => (
            <button key={s.slug} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
              {s.short}
            </button>
          ))}
        </div>
        <Link
          href={`/work/${scenes[on].slug}`}
          aria-label={`Open ${scenes[on].title}`}
          className="grid h-12 w-12 flex-none place-items-center rounded-full bg-accent text-on-accent transition-transform hover:translate-x-0.5"
        >
          <Icon name="arrowRight" />
        </Link>
      </div>
    </div>
  );
}
