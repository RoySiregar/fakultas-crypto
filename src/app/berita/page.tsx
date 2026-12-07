import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/format';
import { Disclaimer } from '@/components/Disclaimer';
import { siteBase } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Berita & Update Crypto',
  description: 'Snapshot, jadwal TGE, listing bursa, dan tren narasi kripto.',
  alternates: { canonical: '/berita' },
  openGraph: {
    title: 'Berita & Update Crypto',
    description: 'Snapshot, jadwal TGE, listing bursa, dan tren narasi kripto.',
    url: `${siteBase()}/berita`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Berita & Update Crypto',
    description: 'Snapshot, jadwal TGE, listing bursa, dan tren narasi kripto.',
  },
};

export default async function NewsListPage() {
  const news = await prisma.newsArticle.findMany({
    where: { published: true },
    orderBy: { publishedAt: 'desc' },
    take: 30,
  });

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Berita &amp; Update Crypto</h1>
        <p className="text-sm text-zinc-400">
          Snapshot, jadwal TGE, listing bursa, dan tren narasi kripto.
        </p>
      </section>

      {news.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 px-6 py-12 text-center text-sm text-zinc-400">
          Belum ada berita.
        </div>
      ) : (
        <div className="space-y-3">
          {news.map((n) => (
            <Link
              key={n.id}
              href={`/berita/${n.slug}`}
              className="block rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 hover:border-violet-500/40 transition"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                {formatDate(n.publishedAt)}
              </div>
              <h2 className="mt-1 text-lg font-semibold text-white">{n.title}</h2>
              <p className="mt-1 text-sm text-zinc-400 line-clamp-2">{n.excerpt}</p>
            </Link>
          ))}
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
