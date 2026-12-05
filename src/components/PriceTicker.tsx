'use client';

/* eslint-disable react-hooks/set-state-in-effect */

import * as React from 'react';

const COINS = [
  { id: 'bitcoin', symbol: 'BTC' },
  { id: 'ethereum', symbol: 'ETH' },
  { id: 'solana', symbol: 'SOL' },
  { id: 'binancecoin', symbol: 'BNB' },
  { id: 'the-open-network', symbol: 'TON' },
];

type PriceRow = { usd: number; usd_24h_change?: number };

function fmtUsd(usd: number): string {
  if (usd >= 1) return usd.toLocaleString('en-US', { maximumFractionDigits: 2 });
  return usd.toLocaleString('en-US', { maximumFractionDigits: 6 });
}

export function PriceTicker() {
  const [data, setData] = React.useState<Record<string, PriceRow>>({});
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const ids = COINS.map((c) => c.id).join(',');
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = (await res.json()) as Record<string, PriceRow>;
        if (alive) {
          setData(json);
          setError(false);
        }
      } catch {
        if (alive) setError(true);
      }
    };

    load();
    const t = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 overflow-x-auto">
      <div className="flex items-center gap-4 min-w-max font-mono text-xs">
        <span className="text-[10px] uppercase tracking-widest text-zinc-500">Harga</span>
        {COINS.map((c) => {
          const row = data[c.id];
          const change = row?.usd_24h_change ?? 0;
          const up = change >= 0;
          return (
            <span key={c.id} className="flex items-center gap-1.5">
              <span className="text-zinc-400">{c.symbol}</span>
              <span className="text-zinc-200">{row ? `$${fmtUsd(row.usd)}` : error ? '—' : '…'}</span>
              {row && (
                <span className={up ? 'text-emerald-400' : 'text-rose-400'}>
                  {up ? '+' : ''}
                  {change.toFixed(2)}%
                </span>
              )}
            </span>
          );
        })}
        {error && <span className="text-zinc-600">(harga tidak tersedia)</span>}
      </div>
    </div>
  );
}
