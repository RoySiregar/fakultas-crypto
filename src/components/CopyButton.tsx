'use client';

import { useState } from 'react';

type Status = 'idle' | 'copied' | 'error';

export function CopyButton({ value, label = 'Salin' }: { value: string; label?: string }) {
  const [status, setStatus] = useState<Status>('idle');

  function fallbackCopy() {
    const area = document.createElement('textarea');
    area.value = value;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    try {
      area.select();
      document.execCommand('copy');
    } finally {
      document.body.removeChild(area);
    }
  }

  async function onCopy() {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        fallbackCopy();
        ok = true;
      } catch {
        ok = false;
      }
    }

    setStatus(ok ? 'copied' : 'error');
    window.setTimeout(() => setStatus('idle'), 1600);
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`Salin ${label}`}
      className="shrink-0 px-2 py-1 rounded-md border border-zinc-700 text-[10px] font-mono text-zinc-300 hover:border-violet-500/40 hover:text-white transition-colors"
    >
      {status === 'copied' ? 'Tersalin' : status === 'error' ? 'Gagal' : label}
    </button>
  );
}
