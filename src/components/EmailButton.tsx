'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';
import Icon from './Icon';

/** Copies the address, which works even where no mail app is set up. */
export default function EmailButton() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setState('copied');
    } catch {
      setState('failed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2500);
  }

  return (
    <button type="button" onClick={copy} className="btn btn-white max-w-full max-sm:gap-1.5 max-sm:px-3 max-sm:text-[clamp(14px,4.1vw,17px)]">
      <span className="truncate">{site.email}</span>
      <Icon name={state === 'copied' ? 'check' : 'copy'} />
      <span className="sr-only">Copy address</span>
      <span className="sr-only" aria-live="polite">
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Could not copy' : ''}
      </span>
    </button>
  );
}
