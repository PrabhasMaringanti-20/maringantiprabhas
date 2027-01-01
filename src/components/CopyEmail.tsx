'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';

/** The address itself is the button: one tap copies it. */
export default function CopyEmail() {
  const [note, setNote] = useState('Tap to copy');
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setNote('Copied');
    } catch {
      setNote('Could not copy, please select the address');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNote('Tap to copy'), 2500);
  }

  return (
    <div>
      <button type="button" onClick={copy} className="email">
        {site.email}
      </button>
      <p className="mt-2 text-ink-2" aria-live="polite">
        {note}
      </p>
    </div>
  );
}
