import Link from 'next/link';
import { saveProject } from '@/app/admin/actions';
import type { Project, Step } from '@prisma/client';

type Props = { project?: (Project & { steps: Step[] }) | null; error?: boolean };

const input =
  'w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-violet-500/50';
const label = 'block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1';

const CATEGORY_OPTIONS = [
  ['AIRDROP', 'Airdrop'],
  ['RETRO_TESTNET', 'Retro / Testnet'],
  ['GAME', 'Web3 Game'],
] as const;
const REWARD_OPTIONS = [
  ['CONFIRMED', 'Confirmed'],
  ['POTENTIAL', 'Potential'],
  ['ESTIMATED', 'Estimated'],
] as const;
const COST_OPTIONS = [
  ['FREE', 'Free'],
  ['GAS_ONLY', 'Gas Only'],
  ['PAID', 'Paid'],
] as const;
const DIFFICULTY_OPTIONS = [
  ['EASY', 'Mudah'],
  ['MEDIUM', 'Sedang'],
  ['HARD', 'Sulit'],
] as const;
const STATUS_OPTIONS = [
  ['UPCOMING', 'Upcoming'],
  ['ACTIVE', 'Active'],
  ['CLAIMABLE', 'Claimable'],
  ['ENDED', 'Ended'],
] as const;

function stepsToText(steps?: Step[]): string {
  if (!steps || steps.length === 0) return '';
  return steps
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((s) => [s.title, s.description ?? '', s.link ?? ''].join(' | '))
    .join('\n');
}

export function ProjectForm({ project, error }: Props) {
  const p = project;
  return (
    <form action={saveProject} className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 sm:p-6">
      {p && <input type="hidden" name="id" value={p.id} />}
      {error && (
        <p className="text-xs text-rose-400">Nama, deskripsi singkat, dan deskripsi wajib diisi.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          <span className={label}>Nama</span>
          <input name="name" defaultValue={p?.name ?? ''} className={input} required />
        </label>
        <label>
          <span className={label}>Slug (opsional)</span>
          <input name="slug" defaultValue={p?.slug ?? ''} className={input} placeholder="auto dari nama" />
        </label>
      </div>

      <label className="block">
        <span className={label}>Logo URL</span>
        <input name="logoUrl" defaultValue={p?.logoUrl ?? ''} className={input} placeholder="https://..." />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label>
          <span className={label}>Kategori</span>
          <select name="category" defaultValue={p?.category ?? 'AIRDROP'} className={input}>
            {CATEGORY_OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Reward</span>
          <select name="rewardType" defaultValue={p?.rewardType ?? 'POTENTIAL'} className={input}>
            {REWARD_OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Status</span>
          <select name="status" defaultValue={p?.status ?? 'ACTIVE'} className={input}>
            {STATUS_OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label>
          <span className={label}>Biaya</span>
          <select name="costType" defaultValue={p?.costType ?? 'FREE'} className={input}>
            {COST_OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Kesulitan</span>
          <select name="difficulty" defaultValue={p?.difficulty ?? 'EASY'} className={input}>
            {DIFFICULTY_OPTIONS.map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </label>
        <label>
          <span className={label}>Reward note</span>
          <input name="rewardNote" defaultValue={p?.rewardNote ?? ''} className={input} />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          <span className={label}>Networks (pisah koma)</span>
          <input name="networks" defaultValue={(p?.networks ?? []).join(', ')} className={input} placeholder="Base, Solana" />
        </label>
        <label>
          <span className={label}>Backers (pisah koma)</span>
          <input name="backers" defaultValue={(p?.backers ?? []).join(', ')} className={input} placeholder="Paradigm, ..." />
        </label>
      </div>

      <label className="block">
        <span className={label}>Deskripsi singkat</span>
        <textarea name="shortDesc" defaultValue={p?.shortDesc ?? ''} className={input} rows={2} required />
      </label>
      <label className="block">
        <span className={label}>Deskripsi lengkap</span>
        <textarea name="description" defaultValue={p?.description ?? ''} className={input} rows={6} required />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          <span className={label}>Website</span>
          <input name="websiteUrl" defaultValue={p?.websiteUrl ?? ''} className={input} />
        </label>
        <label>
          <span className={label}>Telegram</span>
          <input name="telegramUrl" defaultValue={p?.telegramUrl ?? ''} className={input} />
        </label>
        <label>
          <span className={label}>X / Twitter</span>
          <input name="xUrl" defaultValue={p?.xUrl ?? ''} className={input} />
        </label>
        <label>
          <span className={label}>Referral</span>
          <input name="referralUrl" defaultValue={p?.referralUrl ?? ''} className={input} />
        </label>
      </div>

      <label className="block">
        <span className={label}>Langkah (satu baris: Judul | Deskripsi | Link)</span>
        <textarea
          name="steps"
          defaultValue={stepsToText(p?.steps)}
          className={`${input} font-mono text-xs`}
          rows={6}
          placeholder={'Ambil faucet | Klik faucet resmi | https://...\nSwap | Lakukan swap harian |'}
        />
      </label>

      <div className="flex flex-wrap items-center gap-5 text-sm">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="isHot" defaultChecked={p?.isHot ?? false} className="accent-violet-500" /> Hot
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="isFeatured" defaultChecked={p?.isFeatured ?? false} className="accent-violet-500" /> Featured
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked={p?.published ?? true} className="accent-violet-500" /> Published
        </label>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" className="px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold">
          Save project
        </button>
        <Link href="/admin" className="px-4 py-2.5 rounded-xl border border-zinc-700 text-zinc-300 text-sm">
          Cancel
        </Link>
      </div>
    </form>
  );
}
