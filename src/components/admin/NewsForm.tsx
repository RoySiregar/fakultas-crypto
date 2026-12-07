import Link from 'next/link';
import { saveNews } from '@/app/admin/actions';
import { LogoUpload } from '@/components/admin/LogoUpload';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import type { NewsArticle } from '@prisma/client';

type Props = { article?: NewsArticle | null; error?: boolean };

const input =
  'w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-violet-500/50';
const label = 'block text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1';

export function NewsForm({ article, error }: Props) {
  const a = article;
  return (
    <form action={saveNews} className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 sm:p-6">
      {a && <input type="hidden" name="id" value={a.id} />}
      {error && <p className="text-xs text-rose-400">Judul, excerpt, dan konten wajib diisi.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label>
          <span className={label}>Judul</span>
          <input name="title" defaultValue={a?.title ?? ''} className={input} required />
        </label>
        <label>
          <span className={label}>Slug (opsional)</span>
          <input name="slug" defaultValue={a?.slug ?? ''} className={input} placeholder="auto dari judul" />
        </label>
      </div>

      <LogoUpload
        name="coverUrl"
        label="Cover"
        defaultValue={a?.coverUrl}
        maxSize={640}
        previewClassName="h-20 w-32"
        hint="PNG/JPG/WebP, maks 5 MB. Di-resize ke 640px (tanpa storage eksternal)."
      />

      <label className="block">
        <span className={label}>Excerpt</span>
        <textarea name="excerpt" defaultValue={a?.excerpt ?? ''} className={input} rows={2} required />
      </label>

      <MarkdownEditor
        name="content"
        label="Konten"
        defaultValue={a?.content ?? ''}
        rows={14}
        placeholder="Tulis konten. Dukung **bold**, ## heading, - list, [link](https://...)."
      />

      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={a?.published ?? true} className="accent-violet-500" /> Published
      </label>

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" className="px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 text-white text-sm font-semibold">
          Save news
        </button>
        <Link href="/admin" className="px-4 py-2.5 rounded-xl border border-zinc-700 text-zinc-300 text-sm">
          Cancel
        </Link>
      </div>
    </form>
  );
}
