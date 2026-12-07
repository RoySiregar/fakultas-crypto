import type { MetadataRoute } from 'next';
import { siteBase } from '@/lib/seo';
import { getSitemapData } from '@/lib/cache';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteBase();
  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/berita`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${base}/keamanan`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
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
