'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Cover, Project } from '@/data/projects';
import Icon from './Icon';

type Item = Pick<
  Project,
  'slug' | 'title' | 'line' | 'overview' | 'stack' | 'liveUrl' | 'githubUrl'
> & { cover?: Cover };

const mod = (x: number, m: number) => ((x % m) + m) % m;
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Every project on a ring that spins with a finger, the mouse, the buttons or
 * the arrow keys. It always stops with one project in front, and that
 * project's summary is shown below. All summaries are in the page from the
 * start and share one cell, so nothing below moves when they change.
 */
export default function Ring({ items }: { items: Item[] }) {
  const n = items.length;
  const step = 360 / n;
  const [front, setFront] = useState(0);
  const ring = useRef<HTMLDivElement>(null);
  const spin = useRef({ angle: 0, goal: 0, frame: 0, last: 0 });
  const drag = useRef({ on: false, moved: false, x: 0, speed: 0, at: 0 });

  const paint = useCallback(() => {
    const el = ring.current;
    if (!el) return;
    const { angle } = spin.current;
    el.style.setProperty('--a', `${angle}deg`);
    [...el.children].forEach((panel, i) => {
      const away = Math.abs(mod(i * step + angle + 180, 360) - 180);
      (panel as HTMLElement).style.setProperty('--dim', Math.min(0.88, away / 120).toFixed(3));
      // the far side fades out, so nothing shows behind the front project
      (panel as HTMLElement).style.opacity = Math.max(0, Math.min(1, (135 - away) / 30)).toFixed(3);
      (panel as HTMLElement).style.pointerEvents = away < 85 ? '' : 'none';
    });
    setFront(mod(Math.round(-angle / step), n));
  }, [n, step]);

  const run = useCallback(() => {
    const s = spin.current;
    cancelAnimationFrame(s.frame);
    if (calm()) {
      s.angle = s.goal;
      paint();
      return;
    }
    s.last = performance.now();
    const tick = (now: number) => {
      const left = s.goal - s.angle;
      s.angle += left * (1 - Math.exp(-Math.min(40, now - s.last) / 150));
      s.last = now;
      if (Math.abs(left) < 0.04) s.angle = s.goal;
      paint();
      if (s.angle !== s.goal) s.frame = requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  }, [paint]);

  /** the short way round to a project */
  const turnTo = (i: number) => {
    const s = spin.current;
    const from = Math.round(s.goal / step) * step;
    s.goal = from - (mod(i * step + from + 180, 360) - 180);
    run();
  };

  // one turn into place the first time the ring is seen
  useEffect(() => {
    const el = ring.current;
    const s = spin.current;
    paint();
    if (!el || calm()) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (s.goal !== 0 || drag.current.on) return;
        s.angle = 200;
        run();
      },
      { threshold: 0.3 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(s.frame);
    };
  }, [paint, run]);

  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    cancelAnimationFrame(spin.current.frame);
    drag.current = { on: true, moved: false, x: e.clientX, speed: 0, at: e.timeStamp };
  }
  function move(e: PointerEvent) {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < 7) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.speed = 0.6 * d.speed + (0.4 * dx) / Math.max(8, e.timeStamp - d.at);
    d.x = e.clientX;
    d.at = e.timeStamp;
    spin.current.angle += dx * 0.3;
    paint();
  }
  function up(e: PointerEvent) {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    const s = spin.current;
    // a quick flick carries on for a few projects
    const carry = e.timeStamp - d.at < 90 ? d.speed * 75 : 0;
    s.goal = Math.round((s.angle + carry) / step) * step;
    run();
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Projects"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') turnTo(mod(front + 1, n));
        if (e.key === 'ArrowLeft') turnTo(mod(front - 1, n));
      }}
    >
      <div
        className="ring-stage"
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div ref={ring} className="ring-wheel">
          {items.map((p, i) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              draggable={false}
              tabIndex={i === front ? 0 : -1}
              aria-hidden={i !== front}
              aria-label={`Open ${p.title}`}
              className="ring-panel"
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--r))` }}
              onClick={(e) => {
                if (drag.current.moved && e.detail) return e.preventDefault();
                if (i === front) return;
                e.preventDefault();
                turnTo(i);
              }}
            >
              {p.cover ? (
                <Image
                  quality={90}
                  src={p.cover.screen.src}
                  alt={p.cover.screen.alt}
                  width={p.cover.screen.width}
                  height={p.cover.screen.height}
                  sizes={p.cover.screen.width > p.cover.screen.height ? '600px' : '300px'}
                  draggable={false}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: p.cover.focus }}
                />
              ) : (
                <span className="flex h-full flex-col justify-end p-5">
                  <span className="text-[26px] leading-[1.05] font-medium tracking-[-0.03em]">
                    {p.title}
                  </span>
                  <span className="mt-2 text-[16px] text-ink-2">{p.stack}</span>
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className="shell relative z-10">
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => turnTo(mod(front - 1, n))}
            className="ring-btn"
          >
            <Icon name="arrowLeft" />
          </button>
          <p className="min-w-[4.5em] text-center text-[16px] text-ink-2 tabular-nums">
            {front + 1} of {n}
          </p>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => turnTo(mod(front + 1, n))}
            className="ring-btn"
          >
            <Icon name="arrowRight" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {items[front].title}
        </p>

        <div className="mt-7 grid">
          {items.map((p, i) => (
            <article key={p.slug} inert={i !== front} data-on={i === front} className="summary">
              <h3 className="text-[clamp(38px,5.6vw,80px)] leading-[1.02] tracking-[-0.04em]">
                {p.title}
              </h3>
              <p className="mx-auto mt-4 max-w-[54ch] text-[18px] md:text-[20px]">{p.overview}</p>
              <p className="mt-3 text-[16px] text-ink-2">{p.stack}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-7">
                <Link href={`/work/${p.slug}`} className="text-link">
                  Read more<span className="sr-only"> about {p.title}</span>
                  <Icon name="arrowRight" />
                </Link>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    Live site
                    <Icon name="external" />
                  </a>
                )}
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                    Source
                    <Icon name="external" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
