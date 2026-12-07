import type { Metadata } from 'next';
import Link from 'next/link';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatDate } from '@/lib/format';
import { Disclaimer } from '@/components/Disclaimer';
import { absoluteUrl } from '@/lib/seo';
import { renderMarkdown } from '@/lib/markdown';

export const dynamic = 'force-dynamic';

const getArticle = cache(async (slug: string) =>
  prisma.newsArticle.findUnique({ where: { slug } })
);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article || !article.published) return { title: 'Berita tidak ditemukan' };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/berita/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url: absoluteUrl(`/berita/${article.slug}`),
      publishedTime: article.publishedAt.toISOString(),
      modifiedTime: article.updatedAt.toISOString(),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article || !article.published) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt.toISOString(),
    dateModified: article.updatedAt.toISOString(),
    mainEntityOfPage: absoluteUrl(`/berita/${article.slug}`),
    author: { '@type': 'Organization', name: 'Fakultas Crypto' },
    publisher: { '@type': 'Organization', name: 'Fakultas Crypto' },
    ...(article.coverUrl ? { image: [article.coverUrl] } : {}),
  };

  return (
    <article className="space-y-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/berita" className="text-sm text-violet-300 hover:text-violet-200">
        ← Semua berita
      </Link>

      <header className="space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
          {formatDate(article.publishedAt)}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">{article.title}</h1>
        <p className="text-sm text-zinc-400">{article.excerpt}</p>
      </header>

      {article.coverUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.coverUrl}
          alt={article.title}
          className="w-full rounded-2xl border border-zinc-800 object-cover max-h-80"
        />
      )}

      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
        <div
          className="rich-text"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }}
        />
      </div>

      <Disclaimer />
    </article>
  );
}
