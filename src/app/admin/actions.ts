'use server';

import { redirect } from 'next/navigation';
import { revalidatePath, updateTag } from 'next/cache';
import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import {
  createSession,
  destroySession,
  requireAdmin,
  verifyPassword,
} from '@/lib/auth';
import { uniqueNewsSlug, uniqueProjectSlug } from '@/lib/slug';
import { checkRateLimit, resetRateLimit } from '@/lib/rate-limit';
import { CACHE_TAGS } from '@/lib/cache-tags';

const CATEGORIES = ['AIRDROP', 'RETRO_TESTNET', 'GAME'] as const;
const REWARDS = ['CONFIRMED', 'POTENTIAL', 'ESTIMATED'] as const;
const COSTS = ['FREE', 'GAS_ONLY', 'PAID'] as const;
const DIFFICULTIES = ['EASY', 'MEDIUM', 'HARD'] as const;
const STATUSES = ['UPCOMING', 'ACTIVE', 'CLAIMABLE', 'ENDED'] as const;

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === 'string' ? v.trim() : '';
}
function bool(fd: FormData, key: string): boolean {
  const v = fd.get(key);
  return v === 'on' || v === 'true';
}
function csv(value: string): string[] {
  return value.split(',').map((s) => s.trim()).filter(Boolean);
}
function pick<T extends readonly string[]>(
  list: T,
  value: FormDataEntryValue | null,
  fallback: T[number]
): T[number] {
  const v = typeof value === 'string' ? value : '';
  return (list as readonly string[]).includes(v) ? (v as T[number]) : fallback;
}
function sanitizeImageUrl(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v.slice(0, 2048);
  if (/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(v) && v.length <= 700_000) return v;
  return null;
}

function parseSteps(value: string) {
  const text = value.trim();
  if (!text) return [];

  let parsed: unknown = null;
  if (text.startsWith('[')) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (Array.isArray(parsed)) {
    const rows: { title: string; description: string | null; link: string | null }[] = [];
    for (const item of parsed) {
      const row = (item ?? {}) as Record<string, unknown>;
      const title = typeof row.title === 'string' ? row.title.trim() : '';
      if (!title) continue;
      const description = typeof row.description === 'string' ? row.description.trim() : '';
      const link = typeof row.link === 'string' ? row.link.trim() : '';
      rows.push({ title, description: description || null, link: link || null });
    }
    return rows.map((row, index) => ({ order: index + 1, ...row }));
  }

  // Fallback format lama: "Judul | Deskripsi | Link" per baris.
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [title, description, link] = line.split('|').map((s) => (s ?? '').trim());
      return {
        order: i + 1,
        title: title || `Step ${i + 1}`,
        description: description || null,
        link: link || null,
      };
    });
}

export async function login(formData: FormData) {
  // Catatan: `x-forwarded-for` bisa dipalsukan bila tidak di belakang trusted proxy.
  // Di Vercel/Cloudflare header ini diisi platform; di self-host set via reverse proxy.
  const h = await headers();
  const forwarded = h.get('x-forwarded-for');
  const ip =
    forwarded?.split(',')[0]?.trim() ||
    h.get('x-real-ip') ||
    h.get('cf-connecting-ip') ||
    'local';

  const key = `admin-login:${ip}`;
  const limit = checkRateLimit(key, 5, 60_000);
  if (!limit.allowed) redirect('/admin/login?error=rate');

  const password = str(formData, 'password');
  if (!verifyPassword(password)) redirect('/admin/login?error=1');

  resetRateLimit(key);
  await createSession();
  redirect('/admin');
}

export async function logout() {
  await destroySession();
  redirect('/admin/login');
}

export async function saveProject(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const name = str(formData, 'name');
  const shortDesc = str(formData, 'shortDesc').slice(0, 500);
  const description = str(formData, 'description').slice(0, 30_000);

  if (!name || !shortDesc || !description) {
    redirect(id ? `/admin/projects/${id}?error=1` : '/admin/projects/new?error=1');
  }

  const slug = await uniqueProjectSlug(str(formData, 'slug') || name, id || undefined);

  const data = {
    name,
    slug,
    logoUrl: sanitizeImageUrl(str(formData, 'logoUrl')),
    category: pick(CATEGORIES, formData.get('category'), 'AIRDROP'),
    networks: csv(str(formData, 'networks')),
    rewardType: pick(REWARDS, formData.get('rewardType'), 'POTENTIAL'),
    rewardNote: str(formData, 'rewardNote') || null,
    costType: pick(COSTS, formData.get('costType'), 'FREE'),
    difficulty: pick(DIFFICULTIES, formData.get('difficulty'), 'EASY'),
    status: pick(STATUSES, formData.get('status'), 'ACTIVE'),
    shortDesc,
    description,
    backers: csv(str(formData, 'backers')),
    websiteUrl: str(formData, 'websiteUrl') || null,
    telegramUrl: str(formData, 'telegramUrl') || null,
    xUrl: str(formData, 'xUrl') || null,
    referralUrl: str(formData, 'referralUrl') || null,
    isHot: bool(formData, 'isHot'),
    isFeatured: bool(formData, 'isFeatured'),
    published: bool(formData, 'published'),
  };

  const steps = parseSteps(str(formData, 'steps'));

  if (id) {
    await prisma.project.update({
      where: { id },
      data: { ...data, steps: { deleteMany: {}, create: steps } },
    });
  } else {
    await prisma.project.create({ data: { ...data, steps: { create: steps } } });
  }

  updateTag(CACHE_TAGS.projects);
  revalidatePath('/', 'layout');
  redirect('/admin');
}

export async function deleteProject(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.project.delete({ where: { id } });
  updateTag(CACHE_TAGS.projects);
  revalidatePath('/', 'layout');
  redirect('/admin');
}

export async function saveNews(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  const title = str(formData, 'title');
  const excerpt = str(formData, 'excerpt').slice(0, 1000);
  const content = str(formData, 'content').slice(0, 50_000);

  if (!title || !excerpt || !content) {
    redirect(id ? `/admin/news/${id}?error=1` : '/admin/news/new?error=1');
  }

  const slug = await uniqueNewsSlug(str(formData, 'slug') || title, id || undefined);
  const data = {
    title,
    slug,
    excerpt,
    content,
    coverUrl: sanitizeImageUrl(str(formData, 'coverUrl')),
    published: bool(formData, 'published'),
  };

  if (id) {
    await prisma.newsArticle.update({ where: { id }, data });
  } else {
    await prisma.newsArticle.create({ data: { ...data, publishedAt: new Date() } });
  }

  updateTag(CACHE_TAGS.news);
  revalidatePath('/', 'layout');
  redirect('/admin');
}

export async function deleteNews(formData: FormData) {
  await requireAdmin();
  const id = str(formData, 'id');
  if (id) await prisma.newsArticle.delete({ where: { id } });
  updateTag(CACHE_TAGS.news);
  revalidatePath('/', 'layout');
  redirect('/admin');
}
