import Link from 'next/link';

const TABS = [
  { key: 'hot', label: 'Hot' },
  { key: 'latest', label: 'Latest' },
  { key: 'retro', label: 'Retro / Testnet' },
  { key: 'game', label: 'Web3 Games' },
  { key: 'ended', label: 'Ended' },
];

export function CategoryTabs({ active, q }: { active: string; q?: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {TABS.map((t) => {
        const params = new URLSearchParams();
        params.set('tab', t.key);
        if (q) params.set('q', q);
        const isActive = active === t.key;
        return (
          <Link
            key={t.key}
            href={`/?${params.toString()}`}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition ${
              isActive
                ? 'bg-violet-500/15 border-violet-500/50 text-violet-200'
                : 'bg-zinc-900/70 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
