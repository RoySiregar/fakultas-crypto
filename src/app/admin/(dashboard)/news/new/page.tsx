import { NewsForm } from '@/components/admin/NewsForm';

export const dynamic = 'force-dynamic';

export default async function NewNewsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-white">New news</h1>
      <NewsForm error={Boolean(sp.error)} />
    </div>
  );
}
