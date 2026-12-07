import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { logout } from '@/app/admin/actions';

export const metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
          <span className="font-bold text-white">Admin</span>
          <Link href="/admin" className="hover:text-white">Dashboard</Link>
          <Link href="/admin/projects/new" className="hover:text-white">+ Project</Link>
          <Link href="/admin/news/new" className="hover:text-white">+ News</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xs text-violet-300 hover:text-violet-200">View site ↗</Link>
          <form action={logout}>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg text-xs border border-zinc-700 text-zinc-300 hover:border-rose-500/50 hover:text-rose-300"
            >
              Logout
            </button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
