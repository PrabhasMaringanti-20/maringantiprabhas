'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';

type Top = { name: string; fill: string; side: string; kind: 'shirt' | 'tee' | 'kurta' };
const tops: Top[] = [
  { name: 'White Oxford shirt', fill: '#f6f7f5', side: '#c9ccd0', kind: 'shirt' },
  { name: 'Sky blue shirt', fill: '#8fc0ee', side: '#6ba3d8', kind: 'shirt' },
  { name: 'Red T-shirt', fill: '#cf3a1f', side: '#a82c15', kind: 'tee' },
  { name: 'Green kurta', fill: '#2c7a5b', side: '#1f5f46', kind: 'kurta' },
  { name: 'Black T-shirt', fill: '#2a2d35', side: '#1b1d23', kind: 'tee' },
];
const trousers = [
  { name: 'Navy trousers', fill: '#1f2c50', side: '#18223f' },
  { name: 'Khaki chinos', fill: '#cdb083', side: '#b4966a' },
  { name: 'Blue jeans', fill: '#4a6fa5', side: '#3a5a8a' },
  { name: 'Grey trousers', fill: '#7d828c', side: '#676c76' },
  { name: 'White pyjama', fill: '#fbfaf5', side: '#dedcd2' },
];
const shoes = [
  { name: 'Brown shoes', fill: '#6b4526', sole: '#3a2a22' },
  { name: 'White sneakers', fill: '#ffffff', sole: '#b9bec9' },
  { name: 'Black shoes', fill: '#30333b', sole: '#14161b' },
];
const sets = [tops, trousers, shoes];
const names = ['top', 'trousers', 'shoes'];

/** The figure is redrawn from the app, and has the same number of looks: 5 × 5 × 3. */
export default function OutfitDemo() {
  const [pick, setPick] = useState([0, 0, 0]);
  const change = (row: number, by: number) =>
    setPick((p) => p.map((v, i) => (i === row ? (v + by + sets[i].length) % sets[i].length : v)));
  const shuffle = () =>
    setPick((p) => p.map((v, i) => (v + 1 + Math.floor(Math.random() * (sets[i].length - 1))) % sets[i].length));

  const top = tops[pick[0]];
  const leg = trousers[pick[1]];
  const shoe = shoes[pick[2]];
  const line = { stroke: '#111318', strokeOpacity: 0.45, strokeWidth: 3, fill: 'none' };
  const hem = top.kind === 'kurta' ? 1010 : 766;

  return (
    <div className="flex h-full flex-col p-5 text-[#111318] sm:p-8 md:p-10">
      <p className="text-[20px] font-medium">Get me dressed</p>
      <div className="mt-4 grid flex-1 grid-cols-[minmax(0,9fr)_minmax(0,11fr)] items-center gap-4 lg:gap-6">
        <svg
          viewBox="170 120 482 1250"
          role="img"
          aria-label={`${top.name}, ${leg.name}, ${shoe.name}`}
          className="mx-auto max-h-[440px] w-full"
        >
          <g fill="#fff" fillOpacity="0.85">
            <ellipse cx="411" cy="212" rx="53" ry="76" />
            <path d="M383 270V300Q383 326 345 336 252 352 250 410L230 600 217 742Q219 780 234 780 249 776 251 742L270 610 300 500V900H522V500L552 610 571 742Q573 776 588 780 603 780 605 742L592 600 572 410Q570 352 477 336 439 326 439 300V270Z" />
          </g>
          <g key={`s${pick[2]}`} className="wear cursor-pointer" onClick={() => change(2, 1)}>
            {[350, 472].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="1305" rx="52" ry="54" fill={shoe.sole} />
                <ellipse cx={x} cy="1297" rx="44" ry="50" fill={shoe.fill} />
                <path d={`M${x - 16} 1286h32M${x - 16} 1298h32M${x - 16} 1310h32`} stroke={shoe.sole} strokeWidth="4" />
              </g>
            ))}
          </g>
          <g key={`l${pick[1]}`} className="wear cursor-pointer" onClick={() => change(1, 1)}>
            <path d="M304 690H519L538 750Q546 860 540 910L517 1262H436L419 858H404L387 1262H306L282 910Q276 860 285 750Z" fill={leg.fill} />
            <path d="M404 858 387 1262H366V880ZM419 858 436 1262H457V880Z" fill={leg.side} />
          </g>
          <g key={`t${pick[0]}`} className="wear cursor-pointer" onClick={() => change(0, 1)}>
            {[false, true].map((flip) => (
              <path
                key={String(flip)}
                transform={flip ? 'translate(822 0) scale(-1 1)' : undefined}
                d={top.kind === 'tee' ? 'M306 352Q268 366 262 410L246 532 300 548Z' : 'M306 352Q268 366 262 420L240 600 199 722 254 748 304 540Z'}
                fill={top.side}
              />
            ))}
            <path d={`M304 356 372 328Q411 356 450 328L519 356V${hem}Q411 ${hem + 16} 303 ${hem}Z`} fill={top.fill} />
            {top.kind === 'shirt' && (
              <>
                <path d="M372 328 411 360 389 390 353 352ZM450 328 411 360 433 390 470 352Z" fill={top.fill} stroke="#111318" strokeOpacity="0.5" strokeWidth="3" />
                <path d="M411 360V770" {...line} />
                <path d="M411 412v1M411 470v1M411 530v1M411 588v1M411 646v1M411 706v1" {...line} strokeOpacity={0.6} strokeWidth="10" strokeLinecap="round" />
              </>
            )}
            {top.kind === 'kurta' && <path d="M372 328Q411 352 450 328M411 346V560M330 1010V860M492 1010V860" {...line} />}
            {top.kind === 'tee' && <path d="M372 328Q411 378 450 328" {...line} stroke="#fff" />}
          </g>
        </svg>

        <div className="space-y-4">
          {sets.map((set, row) => (
            <div key={names[row]}>
              <p className="min-h-[2.7em] text-[17px] leading-[1.35] font-medium" aria-live="polite">
                {set[pick[row]].name}
              </p>
              <div className="mt-1 flex gap-2">
                <button type="button" aria-label={`Previous ${names[row]}`} onClick={() => change(row, -1)} className="round">
                  <Icon name="arrowLeft" />
                </button>
                <button type="button" aria-label={`Next ${names[row]}`} onClick={() => change(row, 1)} className="round">
                  <Icon name="arrowRight" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={shuffle} className="btn mt-5 w-full bg-[#111318] text-white hover:bg-[#2b2f38]">
        Shuffle, 75 looks
      </button>
    </div>
  );
}
