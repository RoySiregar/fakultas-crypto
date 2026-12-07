'use client';

import { useState } from 'react';

type InitialStep = {
  id?: string;
  title: string;
  description?: string | null;
  link?: string | null;
};

type Row = { id: string; title: string; description: string; link: string };
type Field = 'title' | 'description' | 'link';

const fieldClass =
  'w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-violet-500/50';
const smallButton =
  'px-2 py-1 rounded-md text-[11px] border border-zinc-700 text-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed';

function newId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `step-${Math.random().toString(36).slice(2)}`;
}

export function StepsEditor({ initialSteps = [] }: { initialSteps?: InitialStep[] }) {
  const [rows, setRows] = useState<Row[]>(() =>
    initialSteps.map((step, index) => ({
      id: step.id ?? `step-${index}`,
      title: step.title,
      description: step.description ?? '',
      link: step.link ?? '',
    }))
  );

  const update = (id: string, field: Field, value: string) => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const move = (index: number, direction: -1 | 1) => {
    setRows((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const remove = (id: string) => setRows((current) => current.filter((row) => row.id !== id));
  const add = () =>
    setRows((current) => [...current, { id: newId(), title: '', description: '', link: '' }]);

  const payload = rows.map(({ title, description, link }) => ({ title, description, link }));

  return (
    <div className="space-y-3">
      <input type="hidden" name="steps" value={JSON.stringify(payload)} />
      <div className="flex items-center justify-between gap-2">
        <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500">Langkah-langkah</span>
        <button
          type="button"
          onClick={add}
          className="text-xs px-3 py-1.5 rounded-lg border border-violet-500/40 text-violet-200 hover:bg-violet-500/10"
        >
          + Tambah langkah
        </button>
      </div>

      {rows.length === 0 && (
        <p className="text-xs text-zinc-500">Belum ada langkah. Klik “Tambah langkah”.</p>
      )}

      {rows.map((row, index) => (
        <div key={row.id} className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-zinc-500">#{index + 1}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                className={smallButton}
                aria-label="Naik"
              >
                Naik
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === rows.length - 1}
                className={smallButton}
                aria-label="Turun"
              >
                Turun
              </button>
              <button
                type="button"
                onClick={() => remove(row.id)}
                className="px-2 py-1 rounded-md text-[11px] border border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
              >
                Hapus
              </button>
            </div>
          </div>
          <input
            value={row.title}
            onChange={(event) => update(row.id, 'title', event.target.value)}
            placeholder="Judul langkah"
            className={fieldClass}
          />
          <input
            value={row.description}
            onChange={(event) => update(row.id, 'description', event.target.value)}
            placeholder="Deskripsi (opsional)"
            className={fieldClass}
          />
          <input
            value={row.link}
            onChange={(event) => update(row.id, 'link', event.target.value)}
            placeholder="Link (https://... , opsional)"
            className={fieldClass}
          />
        </div>
      ))}
    </div>
  );
}
