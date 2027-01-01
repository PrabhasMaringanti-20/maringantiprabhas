'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';

type Line = { text: string; source?: number };
const cases: { ask: string; lines: Line[]; sources: string[]; sent: boolean; end: string }[] = [
  {
    ask: 'I can’t connect to the office VPN',
    lines: [
      { text: 'Check that another website loads in your browser.', source: 1 },
      { text: 'Turn the VPN client off, wait 10 seconds, then turn it on.', source: 1 },
      { text: 'Reinstall Windows.' },
    ],
    sources: ['VPN stuck on Connecting', 'Working from home'],
    sent: true,
    end: 'Sent without the line it could not prove',
  },
  {
    ask: 'The printer says it is offline',
    lines: [
      { text: 'Restart the print service on your laptop.', source: 1 },
      { text: 'Remove the printer and add it again.', source: 2 },
    ],
    sources: ['Printer shows offline', 'Add a network printer'],
    sent: true,
    end: 'Every line has a source, so it is sent',
  },
  {
    ask: 'Why is my salary short this month?',
    lines: [{ text: 'Your tax rate must have changed.' }, { text: 'It will be corrected next month.' }],
    sources: [],
    sent: false,
    end: 'Nothing to prove it, so a person takes over',
  },
];

/**
 * A scripted walk-through of what AI Helpdesk does with a draft answer. Each
 * line takes two steps: it is written, then checked against the sources.
 */
export default function CheckDemo() {
  const [which, setWhich] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const it = cases[which];
  const last = it.lines.length * 2 + 1;

  // starts by itself the first time it is seen
  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRunning(true);
        seen.disconnect();
      },
      { threshold: 0.5 },
    );
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!running || step >= last) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setStep(still ? last : step + 1), still ? 0 : 750);
    return () => window.clearTimeout(t);
  }, [running, step, last]);

  const done = step >= last;
  return (
    <div ref={box} className="flex h-full flex-col p-5 text-[#111318] sm:p-8 md:p-10">
      <p className="text-[20px] font-medium">Ask it something</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {cases.map((c, i) => (
          <button
            key={c.ask}
            type="button"
            aria-pressed={i === which}
            onClick={() => {
              setWhich(i);
              setStep(0);
              setRunning(true);
            }}
            className="ask"
          >
            {c.ask}
          </button>
        ))}
      </div>

      <div className="mt-5 flex min-h-[390px] flex-1 flex-col rounded-[16px] bg-white p-5 sm:min-h-[340px] md:p-6">
        <ol className="mb-5 space-y-3" key={which}>
          {it.lines.map((l, i) => {
            const written = step > i * 2;
            const checked = step > i * 2 + 1;
            return (
              <li
                key={l.text}
                className={`flex gap-3 text-[18px] transition-opacity duration-300 ${written ? '' : 'opacity-0'}`}
              >
                <span
                  className={`mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full text-white ${
                    !checked ? 'spin' : l.source ? 'pop bg-[#14764a]' : 'pop bg-[#b3321b]'
                  }`}
                >
                  {checked && <Icon name={l.source ? 'check' : 'close'} className="h-4 w-4" />}
                </span>
                <span>
                  <span className={checked && !l.source ? 'line-through decoration-[#b3321b]' : ''}>
                    {l.text}
                  </span>
                  <span className="block text-[16px] text-[#565b66]">
                    {!checked
                      ? 'Checking the sources'
                      : l.source
                        ? `Found in “${it.sources[l.source - 1]}”`
                        : 'Not in any source, removed'}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <p
          aria-live="polite"
          className={`mt-auto flex items-center gap-2.5 rounded-[10px] px-4 py-3 text-[17px] font-medium transition-[opacity,transform] duration-300 ${
            it.sent ? 'bg-[#dff3e8] text-[#0d5735]' : 'bg-[#ffe9c2] text-[#6b4300]'
          } ${done ? '' : 'translate-y-2 opacity-0'}`}
        >
          {done && (
            <>
              <Icon name={it.sent ? 'check' : 'arrowRight'} />
              {it.end}
            </>
          )}
        </p>
      </div>
      <p className="mt-3 text-[16px]">A scripted example of the real check, not the live model.</p>
    </div>
  );
}
