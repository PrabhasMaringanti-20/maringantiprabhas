'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type PointerEvent } from 'react';
import type { Project } from '@/data/projects';
import Icon from './Icon';

type Row = Pick<Project, 'slug' | 'title' | 'line' | 'stack' | 'screens'>;

/** The list of smaller projects. With a mouse, a picture of each one follows the pointer. */
export default function MoreProjects({ rows }: { rows: Row[] }) {
  const [shown, setShown] = useState(-1);
  const picture = useRef<HTMLDivElement>(null);

  function follow(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || !picture.current) return;
    const el = picture.current;
    const x = Math.min(e.clientX + 28, window.innerWidth - el.offsetWidth - 16);
    const y = Math.max(88, Math.min(e.clientY - el.offsetHeight / 2, window.innerHeight - el.offsetHeight - 16));
    el.style.transform = `translate(${x}px, ${y}px)`;
  }

  return (
    <>
      <ul className="mt-6 border-b border-line" onPointerMove={follow} onPointerLeave={() => setShown(-1)}>
        {rows.map((p, i) => (
          <li
            key={p.slug}
            className="border-t border-line"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setShown(i)}
          >
            <Link
              href={`/work/${p.slug}`}
              className="more-row group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)_auto] md:py-6"
            >
              <h3 className="text-[24px] tracking-[-0.02em] md:text-[32px]">{p.title}</h3>
              <p className="col-start-1 md:col-start-2">{p.line}</p>
              <p className="col-start-1 text-[16px] text-ink-2 md:col-start-3">{p.stack}</p>
              <Icon
                name="arrowRight"
                className="col-start-2 row-span-3 row-start-1 h-6 w-6 text-ink-2 transition-colors group-hover:text-link md:col-start-4 md:row-span-1"
              />
            </Link>
          </li>
        ))}
      </ul>
      <div ref={picture} aria-hidden className="follow">
        {rows.map((p, i) => {
          const s = p.screens[0];
          return (
            s && (
              <Image
                key={p.slug}
                src={s.src}
                alt=""
                width={s.width}
                height={s.height}
                sizes="300px"
                data-on={shown === i}
                className={`absolute top-0 left-0 rounded-[14px] object-cover object-top ${
                  s.width > s.height ? 'h-auto w-full' : 'h-full w-[232px]'
                }`}
              />
            )
          );
        })}
      </div>
    </>
  );
}
