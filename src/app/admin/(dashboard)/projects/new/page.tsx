import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-white">New project</h1>
      <ProjectForm error={Boolean(sp.error)} />
    </div>
  );
}
