'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import type { DeckCard } from '@/data/deck';
import { site } from '@/lib/site';
import Icon from './Icon';

const FLY = 260; // ms a card takes to leave

/**
 * The opening of the page: a pile of project cards to swipe through. The field
 * behind it takes the colour of the card on top. Buttons and arrow keys do the
 * same as a swipe, and a tap opens the project.
 */
export default function Deck({ cards }: { cards: DeckCard[] }) {
  const n = cards.length;
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<-1 | 0 | 1>(0);
  const card = useRef<HTMLLIElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, dx: 0, at: 0 });
  const timer = useRef(0);
  const current = cards[top];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function next(side: -1 | 1 = -1) {
    if (leaving) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return setTop((t) => (t + 1) % n);
    setLeaving(side);
    timer.current = window.setTimeout(() => {
      setTop((t) => (t + 1) % n);
      setLeaving(0);
    }, FLY);
  }
  function previous() {
    if (!leaving) setTop((t) => (t - 1 + n) % n);
  }

  const place = (transform: string, transition = '') => {
    if (!card.current) return;
    card.current.style.transition = transition;
    card.current.style.transform = transform;
  };

  function down(e: PointerEvent) {
    if (leaving || (e.pointerType === 'mouse' && e.button !== 0)) return;
    drag.current = { on: true, moved: false, x: e.clientX, dx: 0, at: e.timeStamp };
  }
  function move(e: PointerEvent) {
    const d = drag.current;
    if (d.on) {
      d.dx = e.clientX - d.x;
      if (!d.moved && Math.abs(d.dx) > 6) {
        d.moved = true;
        card.current?.setPointerCapture(e.pointerId);
      }
      if (d.moved) place(`translateX(${d.dx}px) rotate(${d.dx / 22}deg)`, 'none');
    } else if (e.pointerType === 'mouse' && !leaving) {
      // the top card leans towards the mouse
      const b = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!calm) place(`perspective(900px) rotateY(${x * 9}deg) rotateX(${y * -7}deg)`, 'transform 0.2s ease-out');
    }
  }
  function up(e: PointerEvent) {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    const speed = Math.abs(d.dx) / Math.max(1, e.timeStamp - d.at);
    place('');
    if (d.moved && e.type === 'pointerup' && (Math.abs(d.dx) > 90 || (speed > 0.5 && Math.abs(d.dx) > 24)))
      next(d.dx < 0 ? -1 : 1);
  }

  return (
    <section
      className="deck-field mx-2.5 overflow-hidden rounded-[24px] md:mx-4 md:rounded-[32px]"
      style={{ '--field': current.field, '--on-field': current.on } as CSSProperties}
    >
      <div className="grid grid-cols-1 items-center gap-x-10 gap-y-12 px-5 pt-10 pb-8 sm:px-8 md:px-[clamp(28px,4.4vw,60px)] md:py-14 lg:min-h-[min(calc(100svh-96px),780px)] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-10">
        <div>
          <h1 className="max-w-[13ch] text-[clamp(42px,6.3vw,96px)] leading-[0.99] tracking-[-0.035em]">
            {site.headline}
          </h1>
          <p className="mt-6 max-w-[40ch] text-[18px] md:text-[20px]">{site.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#work" className="btn btn-field">
              Try the projects
            </Link>
            <a href={site.resume} className="btn btn-field-quiet">
              Resume
            </a>
          </div>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Projects"
          className="justify-self-center"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') previous();
          }}
        >
          <ul className="deck">
            {cards.map((c, i) => {
              const depth = (i - top + n) % n;
              const isTop = depth === 0;
              return (
                <li
                  key={c.slug}
                  ref={isTop ? card : undefined}
                  inert={!isTop}
                  data-depth={Math.min(depth, 3)}
                  data-leaving={isTop && leaving ? leaving : undefined}
                  style={{ zIndex: n - depth }}
                  onPointerDown={isTop ? down : undefined}
                  onPointerMove={isTop ? move : undefined}
                  onPointerUp={isTop ? up : undefined}
                  onPointerCancel={isTop ? up : undefined}
                  onPointerLeave={isTop ? () => !drag.current.on && place('') : undefined}
                >
                  <Link
                    href={`/work/${c.slug}`}
                    draggable={false}
                    onClick={(e) => drag.current.moved && e.preventDefault()}
                    className="block"
                  >
                    <span className="block aspect-[4/5] overflow-hidden rounded-[14px]">
                      <Image
                        quality={90}
                        src={c.screen.src}
                        alt={c.screen.alt}
                        width={c.screen.width}
                        height={c.screen.height}
                        sizes={c.screen.width > c.screen.height ? '640px' : '380px'}
                        priority={i === 0}
                        loading={i === 0 ? undefined : 'eager'}
                        draggable={false}
                        className="h-full w-full object-cover"
                        style={{ objectPosition: c.focus }}
                      />
                    </span>
                    <span className="flex items-center justify-between gap-3 px-2 pt-3 pb-1.5">
                      <span className="text-[19px] font-medium tracking-[-0.01em]">{c.title}</span>
                      <span className="flex items-center gap-1 text-[16px] font-medium">
                        Open
                        <Icon name="arrowRight" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex items-center justify-center gap-3">
            <button type="button" onClick={previous} aria-label="Previous project" className="deck-btn">
              <Icon name="arrowLeft" />
            </button>
            <p className="min-w-[13ch] text-center text-[16px]" aria-live="polite">
              <span className="sr-only">{current.title}, </span>
              {top + 1} of {n}
              <span aria-hidden>, swipe me</span>
            </p>
            <button type="button" onClick={() => next()} aria-label="Next project" className="deck-btn">
              <Icon name="arrowRight" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
