import { getHomeProjects } from '@/lib/cache';
import { CategoryTabs } from '@/components/CategoryTabs';
import { ProjectCard } from '@/components/ProjectCard';
import { PriceTicker } from '@/components/PriceTicker';
import { Disclaimer } from '@/components/Disclaimer';

export const dynamic = 'force-dynamic';

type SearchParams = Promise<{ tab?: string; q?: string }>;

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const tab = sp.tab ?? 'hot';
  const q = (sp.q ?? '').trim();

  const projects = await getHomeProjects(tab, q);

  return (
    <div className="space-y-6">
      <PriceTicker />

      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Direktori Garapan Airdrop</h1>
        <p className="text-sm text-zinc-400">
          Kurasi airdrop, testnet, dan Web3 games — lengkap dengan panduan langkah demi langkah.
          Selalu DYOR.
        </p>
      </section>

      <CategoryTabs active={tab} q={q} />

      <form action="/" className="flex gap-2">
        <input type="hidden" name="tab" value={tab} />
        <input
          name="q"
          defaultValue={q}
          placeholder="Cari project / backer / jaringan…"
          className="flex-1 rounded-xl bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-500/50"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold transition"
        >
          Cari
        </button>
      </form>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 px-6 py-12 text-center text-sm text-zinc-400">
          Belum ada garapan untuk filter ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
