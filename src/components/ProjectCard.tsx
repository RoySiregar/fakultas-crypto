import Link from 'next/link';
import {
  CATEGORY_LABEL,
  CATEGORY_PILL,
  STATUS_META,
  REWARD_META,
  COST_LABEL,
  DIFFICULTY_META,
  initials,
} from '@/lib/format';

export type ProjectCardData = {
  slug: string;
  name: string;
  logoUrl: string | null;
  category: string;
  status: string;
  rewardType: string;
  costType: string;
  difficulty: string;
  networks: string[];
  shortDesc: string;
};

export function ProjectCard({ project }: { project: ProjectCardData }) {
  const status = STATUS_META[project.status] ?? STATUS_META.ACTIVE;
  const reward = REWARD_META[project.rewardType] ?? REWARD_META.POTENTIAL;
  const category = CATEGORY_PILL[project.category] ?? CATEGORY_PILL.AIRDROP;
  const difficulty = DIFFICULTY_META[project.difficulty] ?? DIFFICULTY_META.EASY;

  return (
    <Link
      href={`/garapan/${project.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-950 to-zinc-900/60 p-5 transition hover:-translate-y-0.5 hover:border-violet-500/40"
    >
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 shrink-0 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center overflow-hidden text-xs font-bold text-zinc-400">
          {project.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={project.logoUrl} alt={project.name} className="h-full w-full object-cover" />
          ) : (
            initials(project.name)
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-white group-hover:text-violet-300">
            {project.name}
          </h3>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${status.pill}`}>
              {status.label}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${reward.pill}`}>
              {reward.label}
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border ${category}`}>
              {CATEGORY_LABEL[project.category] ?? project.category}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase border border-zinc-700 text-zinc-400">
              {COST_LABEL[project.costType] ?? project.costType}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-zinc-400">{project.shortDesc}</p>

      <div className="mt-auto pt-4 flex items-center justify-between gap-2 text-[11px] font-mono">
        <span className="flex flex-wrap gap-1">
          {project.networks.slice(0, 3).map((n) => (
            <span key={n} className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
              {n}
            </span>
          ))}
        </span>
        <span className={difficulty.pill}>{difficulty.label}</span>
      </div>
    </Link>
  );
}
