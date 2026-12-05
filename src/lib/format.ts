export const CATEGORY_LABEL: Record<string, string> = {
  AIRDROP: 'Airdrop',
  RETRO_TESTNET: 'Retro / Testnet',
  GAME: 'Web3 Game',
};

export const CATEGORY_PILL: Record<string, string> = {
  AIRDROP: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
  RETRO_TESTNET: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
  GAME: 'bg-pink-500/10 text-pink-300 border-pink-500/30',
};

export const STATUS_META: Record<string, { label: string; pill: string }> = {
  UPCOMING: { label: 'Upcoming', pill: 'bg-zinc-500/10 text-zinc-300 border-zinc-500/30' },
  ACTIVE: { label: 'Active', pill: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' },
  CLAIMABLE: { label: 'Claimable', pill: 'bg-amber-500/10 text-amber-300 border-amber-500/30' },
  ENDED: { label: 'Ended', pill: 'bg-rose-500/10 text-rose-300 border-rose-500/30' },
};

export const REWARD_META: Record<string, { label: string; pill: string }> = {
  CONFIRMED: { label: 'Confirmed', pill: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' },
  POTENTIAL: { label: 'Potential', pill: 'bg-violet-500/10 text-violet-300 border-violet-500/30' },
  ESTIMATED: { label: 'Estimated', pill: 'bg-sky-500/10 text-sky-300 border-sky-500/30' },
};

export const COST_LABEL: Record<string, string> = {
  FREE: 'Free',
  GAS_ONLY: 'Gas Only',
  PAID: 'Paid',
};

export const DIFFICULTY_META: Record<string, { label: string; pill: string }> = {
  EASY: { label: 'Mudah', pill: 'text-emerald-300' },
  MEDIUM: { label: 'Sedang', pill: 'text-amber-300' },
  HARD: { label: 'Sulit', pill: 'text-rose-300' },
};

export function formatDate(value: Date | string): string {
  const d = typeof value === 'string' ? new Date(value) : value;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
