import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { siteBase } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteBase();
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/berita`, changeFrequency: 'daily', priority: 0.8 },
  ];

  try {
    const [projects, news] = await Promise.all([
      prisma.project.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
        orderBy: { updatedAt: 'desc' },
        take: 500,
      }),
      prisma.newsArticle.findMany({
        where: { published: true },
        select: { slug: true, updatedAt: true },
        orderBy: { updatedAt: 'desc' },
        take: 200,
      }),
    ]);

    return [
      ...staticEntries,
      ...projects.map((p) => ({
        url: `${base}/garapan/${p.slug}`,
        lastModified: p.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      })),
      ...news.map((n) => ({
        url: `${base}/berita/${n.slug}`,
        lastModified: n.updatedAt,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      })),
    ];
  } catch {
    return staticEntries;
  }
}
