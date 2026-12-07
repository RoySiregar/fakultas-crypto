import type { MetadataRoute } from 'next';
import { siteBase } from '@/lib/seo';
import { getSitemapData } from '@/lib/cache';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteBase();
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/berita`, changeFrequency: 'daily', priority: 0.8 },
  ];

  try {
    const { projects, news } = await getSitemapData();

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
