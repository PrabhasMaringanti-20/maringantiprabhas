'use client';

import { useState } from 'react';
import { cities, coast, counts, days, kinds, mapSize } from '@/data/event-demo';

function Pick({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: number;
  options: string[];
  onChange: (i: number) => void;
}) {
  // A real select lies over the word, so phones open their own picker.
  return (
    <span className="pick">
      <span aria-hidden>{options[value]}</span>
      <select aria-label={label} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((o, i) => (
          <option key={o} value={i}>
            {o}
          </option>
        ))}
      </select>
    </span>
  );
}

const ANY = 0;

/** EventRadar in one sentence: choose the words and the map answers. */
export default function EventDemo() {
  const [day, setDay] = useState(0);
  const [city, setCity] = useState(ANY);
  const [kind, setKind] = useState(ANY);

  const found = cities.map((_, c) =>
    counts[day].reduce((sum, row, k) => (kind === ANY || k === kind - 1 ? sum + row[c] : sum), 0),
  );
  const total = city === ANY ? found.reduce((a, b) => a + b, 0) : found[city - 1];
  const most = found.indexOf(Math.max(...found));

  return (
    <div className="grid grid-cols-1 items-center gap-x-10 text-white lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
      <div className="px-5 pt-9 sm:px-8 md:px-12 md:pt-12 lg:pb-12">
        <p className="text-[clamp(32px,4.3vw,62px)] leading-[1.28] tracking-[-0.025em]">
          I’m free on <Pick label="Day" value={day} options={days} onChange={setDay} /> in{' '}
          <Pick
            label="City"
            value={city}
            options={['any city', ...cities.map((c) => c.name)]}
            onChange={setCity}
          />
          . Show me{' '}
          <Pick label="Kind of event" value={kind} options={['anything', ...kinds]} onChange={setKind} />
        </p>
        <p className="mt-7 text-[20px] md:text-[22px]" aria-live="polite">
          <b className="text-[32px] font-medium tabular-nums">{total}</b>{' '}
          {total === 1 ? 'event' : 'events'}
          {total > 0 && city === ANY && <>, most in {cities[most].name}</>}
        </p>
        <p className="mt-3 max-w-[46ch] text-[16px] text-[#b4b9c5]">
          Tap a blue word, or a city on the map. Counts are from the app’s list for 2 to 8 January
          2027. Listings by Techsnap and others.
        </p>
      </div>

      <svg
        viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
        className="event-map mx-auto w-full max-w-[560px]"
        role="img"
        aria-label={`Map of India. ${cities.map((c, i) => `${c.name} ${found[i]}`).join(', ')}`}
      >
        <path d={coast} fill="#2b303b" stroke="#454c5b" />
        {cities.map((c, i) => {
          const count = found[i];
          const on = city === ANY || city === i + 1;
          const left = ['Mumbai', 'Pune', 'Bengaluru', 'Kochi', 'Ahmedabad'].includes(c.name);
          return (
            <g
              key={c.name}
              transform={`translate(${c.x} ${c.y})`}
              onClick={() => setCity(city === i + 1 ? ANY : i + 1)}
              className="cursor-pointer"
              opacity={on ? 1 : 0.35}
            >
              <circle r="26" fill="transparent" />
              <circle r="30" className="dot" style={{ transform: `scale(${count ? 0.22 + Math.min(count, 14) / 18 : 0})` }} />
              <circle r="4.5" fill={count ? '#ffffff' : '#7c8494'} />
              <text
                x={left ? -16 : 16}
                y={c.name === 'Mumbai' ? -4 : c.name === 'Pune' ? 20 : 6}
                textAnchor={left ? 'end' : 'start'}
              >
                {c.name} {count}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
