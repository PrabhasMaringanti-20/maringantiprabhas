'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/lib/site';
import Icon from './Icon';

const SUBJECT = encodeURIComponent('Hello from your portfolio');
const TO = encodeURIComponent(site.email);

const WAYS = [
  {
    label: 'Write in Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${SUBJECT}`,
    external: true,
  },
  {
    label: 'Write in Outlook',
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${TO}&subject=${SUBJECT}`,
    external: true,
  },
  { label: 'Open my mail app', href: `mailto:${site.email}?subject=${SUBJECT}`, external: false },
];

const ROW =
  'flex min-h-12 w-full items-center gap-3 px-4 text-left text-[16px] transition-colors hover:bg-hover';

/**
 * A plain `mailto:` link does nothing on a machine with no mail client, so this
 * also offers the webmail compose windows and copying the address. It opens
 * upward because the button sits at the foot of the page.
 */
export default function EmailAction() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no');
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied('yes');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied('no'), 2500);
  }

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="email-options"
        className="btn btn-white"
      >
        Email me
      </button>

      <div
        id="email-options"
        hidden={!open}
        className="screen absolute bottom-[calc(100%+12px)] left-0 z-30 w-[min(320px,calc(100vw-40px))] overflow-hidden rounded-[14px] bg-card pb-1.5 text-ink"
      >
        <p className="border-b border-line px-4 py-3.5 text-[16px] font-medium break-all">
          {site.email}
        </p>
        <button type="button" onClick={copy} className={ROW}>
          <Icon name={copied === 'yes' ? 'check' : 'copy'} className="h-[18px] w-[18px] text-ink-2" />
          <span aria-live="polite">
            {copied === 'yes'
              ? 'Address copied'
              : copied === 'failed'
                ? 'Copying is blocked, select the address above'
                : 'Copy address'}
          </span>
        </button>
        {WAYS.map((w) => (
          <a
            key={w.label}
            href={w.href}
            onClick={() => setOpen(false)}
            className={ROW}
            {...(w.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon
              name={w.external ? 'external' : 'mail'}
              className="h-[18px] w-[18px] text-ink-2"
            />
            {w.label}
          </a>
        ))}
      </div>
    </div>
  );
}
