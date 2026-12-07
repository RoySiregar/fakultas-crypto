import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function EditProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;

  const project = await prisma.project.findUnique({
    where: { id },
    include: { steps: { orderBy: { order: 'asc' } } },
  });

  if (!project) notFound();

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-white">Edit project: {project.name}</h1>
      <ProjectForm project={project} error={Boolean(sp.error)} />
    </div>
  );
}
