'use client';

/* eslint-disable react-hooks/set-state-in-effect */
// Progress is loaded from localStorage after mount (avoids SSR/hydration issues).

import * as React from 'react';

export type ChecklistStep = {
  id: string;
  order: number;
  title: string;
  description: string | null;
  link: string | null;
};

export function Checklist({ slug, steps }: { slug: string; steps: ChecklistStep[] }) {
  const storageKey = `garapan:${slug}`;
  const [done, setDone] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, [storageKey]);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const completed = steps.filter((s) => done[s.id]).length;
  const pct = steps.length ? Math.round((completed / steps.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
        <span>
          {completed}/{steps.length} langkah selesai
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>

      <ol className="space-y-2">
        {steps.map((step, i) => {
          const checked = Boolean(done[step.id]);
          return (
            <li
              key={step.id}
              className={`rounded-xl border px-4 py-3 transition ${
                checked ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-zinc-800 bg-zinc-900/60'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  id={`step-${step.id}`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(step.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-violet-500 cursor-pointer"
                />
                <div className="min-w-0">
                  <label
                    htmlFor={`step-${step.id}`}
                    className={`block text-sm font-semibold cursor-pointer ${
                      checked ? 'text-emerald-300 line-through' : 'text-white'
                    }`}
                  >
                    {i + 1}. {step.title}
                  </label>
                  {step.description && (
                    <p className="mt-0.5 text-xs text-zinc-400 leading-relaxed">{step.description}</p>
                  )}
                  {step.link && (
                    <a
                      href={step.link}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="mt-1 inline-block text-[11px] font-mono text-violet-300 hover:text-violet-200"
                    >
                      Buka link ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="text-[11px] text-zinc-500">Progress tersimpan otomatis di browser ini.</p>
    </div>
  );
}
