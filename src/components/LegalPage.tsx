import type { ReactNode } from 'react';
import Link from 'next/link';

type Props = {
  title: string;
  updated: string;
  note?: string;
  children: ReactNode;
};

export function LegalPage({ title, updated, note, children }: Props) {
  return (
    <article className="max-w-3xl mx-auto space-y-5">
      <Link href="/" className="text-sm text-violet-300 hover:text-violet-200">
        ← Kembali ke beranda
      </Link>

      <header className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">{title}</h1>
        <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
          Terakhir diperbarui: {updated}
        </p>
      </header>

      <div className="rich-text space-y-3">{children}</div>

      {note && <p className="text-xs text-zinc-500 border-t border-zinc-800 pt-4">{note}</p>}
    </article>
  );
}
