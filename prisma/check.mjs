// Cek koneksi DB + jumlah data. Jalankan: npm run db:check
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

try {
  const [projects, steps, news] = await Promise.all([
    prisma.project.count(),
    prisma.step.count(),
    prisma.newsArticle.count(),
  ]);
  console.log(`OK: ${projects} projects, ${steps} steps, ${news} news`);
} catch (e) {
  console.error('DB check failed:', (e && e.message) || e);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
