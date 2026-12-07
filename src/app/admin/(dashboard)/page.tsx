import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { deleteNews, deleteProject } from '@/app/admin/actions';
import { STATUS_META } from '@/lib/format';

export const dynamic = 'force-dynamic';

export default async function AdminHome() {
  const [projects, news] = await Promise.all([
    prisma.project.findMany({ orderBy: { updatedAt: 'desc' }, take: 100 }),
    prisma.newsArticle.findMany({ orderBy: { publishedAt: 'desc' }, take: 50 }),
  ]);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-white">Projects ({projects.length})</h1>
          <Link href="/admin/projects/new" className="text-xs px-3 py-2 rounded-lg bg-violet-500 hover:bg-violet-400 text-white">
            + New project
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-950 text-zinc-500 text-left text-xs uppercase">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Published</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => {
                const meta = STATUS_META[p.status] ?? STATUS_META.ACTIVE;
                return (
                  <tr key={p.id} className="border-t border-zinc-800">
                    <td className="px-3 py-2 text-white">
                      {p.name}
                      <div className="text-[11px] text-zinc-500 font-mono">{p.slug}</div>
                    </td>
                    <td className="px-3 py-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${meta.pill}`}>
                        {meta.label}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-zinc-400">{p.published ? 'Yes' : 'No'}</td>
                    <td className="px-3 py-2">
                      <div className="flex justify-end items-center gap-3">
                        <Link href={`/admin/projects/${p.id}`} className="text-xs text-violet-300 hover:text-violet-200">
                          Edit
                        </Link>
                        <form action={deleteProject}>
                          <input type="hidden" name="id" value={p.id} />
                          <button type="submit" className="text-xs text-rose-400 hover:text-rose-300">Delete</button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-6 text-center text-zinc-500">No projects.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-white">News ({news.length})</h1>
          <Link href="/admin/news/new" className="text-xs px-3 py-2 rounded-lg bg-violet-500 hover:bg-violet-400 text-white">
            + New news
          </Link>
        </div>

        <div className="space-y-2">
          {news.map((n) => (
            <div key={n.id} className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2">
              <div className="min-w-0">
                <div className="text-sm text-white truncate">{n.title}</div>
                <div className="text-[11px] text-zinc-500 font-mono">{n.slug}</div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] text-zinc-500">{n.published ? 'Published' : 'Draft'}</span>
                <Link href={`/admin/news/${n.id}`} className="text-xs text-violet-300 hover:text-violet-200">Edit</Link>
                <form action={deleteNews}>
                  <input type="hidden" name="id" value={n.id} />
                  <button type="submit" className="text-xs text-rose-400 hover:text-rose-300">Delete</button>
                </form>
              </div>
            </div>
          ))}
          {news.length === 0 && <p className="text-sm text-zinc-500">No news.</p>}
        </div>
      </section>
    </div>
  );
}
