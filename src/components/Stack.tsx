'use client';

import { useState } from 'react';
import { skillGroups } from '@/data/skills';
import { BRAND } from '@/lib/brand';
import BrandMark from './BrandMark';

/** Every tool at once. Choosing a group brings its tiles forward. */
export default function Stack() {
  const [group, setGroup] = useState('');
  const groups = [{ id: '', label: 'All' }, ...skillGroups];

  return (
    <div>
      <div role="group" aria-label="Show tools for" className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={group === g.id}
            onClick={() => setGroup(g.id)}
            className="tab"
          >
            {g.label}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-3">
        {skillGroups.flatMap((g) =>
          g.skills.map((s) => (
            <li
              key={s.name}
              className="tile"
              data-off={group !== '' && group !== g.id}
              style={{ '--hue': (s.slug && BRAND[s.slug]?.color) || 'var(--accent)' } as React.CSSProperties}
            >
              {s.slug ? (
                <BrandMark slug={s.slug} className="h-7 w-7" />
              ) : (
                <span aria-hidden className="font-display text-[17px] leading-7 text-link">
                  {s.mono}
                </span>
              )}
              <span className="tile-name">{s.name.replace(' Core MVC', '').replace(' Framework Core', ' Framework').replace(' ES6+', '')}</span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
