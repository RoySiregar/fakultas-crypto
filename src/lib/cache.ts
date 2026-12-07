import { unstable_cache } from 'next/cache';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { CACHE_TAGS } from '@/lib/cache-tags';

async function queryHomeProjects(tab: string, q: string) {
  const where: Prisma.ProjectWhereInput = { published: true };
  if (tab === 'ended') where.status = 'ENDED';
  else where.status = { not: 'ENDED' };
  if (tab === 'hot') where.isHot = true;
  if (tab === 'retro') where.category = 'RETRO_TESTNET';
  if (tab === 'game') where.category = 'GAME';
  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { shortDesc: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ];
  }

  return prisma.project.findMany({
    where,
    select: {
      id: true,
      slug: true,
      name: true,
      logoUrl: true,
      category: true,
      status: true,
      rewardType: true,
      costType: true,
      difficulty: true,
      networks: true,
      shortDesc: true,
    },
    orderBy:
      tab === 'hot'
        ? [{ isFeatured: 'desc' }, { createdAt: 'desc' }]
        : [{ createdAt: 'desc' }],
    take: 60,
  });
}

const cachedHomeProjects = unstable_cache(
  async (tab: string) => queryHomeProjects(tab, ''),
  ['home-projects'],
  { revalidate: 60, tags: [CACHE_TAGS.projects] }
);

/** Pencarian (q) sengaja bypass cache agar hasil selalu fresh. */
export async function getHomeProjects(tab: string, q: string) {
  if (q) return queryHomeProjects(tab, q);
  return cachedHomeProjects(tab);
}

export const getNewsList = unstable_cache(
  async () => {
    const rows = await prisma.newsArticle.findMany({
      where: { published: true },
      select: { id: true, slug: true, title: true, excerpt: true, publishedAt: true },
      orderBy: { publishedAt: 'desc' },
      take: 30,
    });
    return rows.map((row) => ({ ...row, publishedAt: row.publishedAt.toISOString() }));
  },
  ['news-list'],
  { revalidate: 60, tags: [CACHE_TAGS.news] }
);

export const getProjectBySlug = unstable_cache(
  async (slug: string) =>
    prisma.project.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        name: true,
        logoUrl: true,
        category: true,
        networks: true,
        rewardType: true,
        rewardNote: true,
        costType: true,
        difficulty: true,
        status: true,
        shortDesc: true,
        description: true,
        backers: true,
        websiteUrl: true,
        telegramUrl: true,
        xUrl: true,
        referralUrl: true,
        isHot: true,
        isFeatured: true,
        published: true,
        steps: { orderBy: { order: 'asc' } },
      },
    }),
  ['project-by-slug'],
  { revalidate: 300, tags: [CACHE_TAGS.projects] }
);

export const getNewsBySlug = unstable_cache(
  async (slug: string) => {
    const article = await prisma.newsArticle.findUnique({ where: { slug } });
    if (!article) return null;
    return {
      ...article,
      publishedAt: article.publishedAt.toISOString(),
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString(),
    };
  },
  ['news-by-slug'],
  { revalidate: 300, tags: [CACHE_TAGS.news] }
);

export const getSitemapData = unstable_cache(
  async () => {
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
    return {
      projects: projects.map((p) => ({ slug: p.slug, updatedAt: p.updatedAt.toISOString() })),
      news: news.map((n) => ({ slug: n.slug, updatedAt: n.updatedAt.toISOString() })),
    };
  },
  ['sitemap-data'],
  { revalidate: 300, tags: [CACHE_TAGS.projects, CACHE_TAGS.news] }
);

export const getProjectOgData = unstable_cache(
  async (slug: string) =>
    prisma.project.findUnique({
      where: { slug },
      select: { name: true, shortDesc: true, category: true, networks: true },
    }),
  ['project-og'],
  { revalidate: 300, tags: [CACHE_TAGS.projects] }
);

export const getNewsOgData = unstable_cache(
  async (slug: string) =>
    prisma.newsArticle.findUnique({
      where: { slug },
      select: { title: true, excerpt: true },
    }),
  ['news-og'],
  { revalidate: 300, tags: [CACHE_TAGS.news] }
);
