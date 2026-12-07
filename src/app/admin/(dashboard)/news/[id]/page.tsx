import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { NewsForm } from '@/components/admin/NewsForm';

export const dynamic = 'force-dynamic';

export default async function EditNewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;

  const article = await prisma.newsArticle.findUnique({ where: { id } });
  if (!article) notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-white">Edit news: {article.title}</h1>
      <NewsForm article={article} error={Boolean(sp.error)} />
    </div>
  );
}
