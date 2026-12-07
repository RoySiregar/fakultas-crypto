'use client';

import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

type Props = {
  name?: string;
  label?: string;
  defaultValue?: string | null;
  maxSize?: number;
  previewClassName?: string;
  hint?: string;
};

const fieldClass =
  'w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-violet-500/50';

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('read-failed'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('image-failed'));
    image.src = src;
  });
}

async function resizeImage(file: File, maxSize: number): Promise<string> {
  const source = await fileToDataUrl(file);
  const image = await loadImage(source);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas-failed');
  context.drawImage(image, 0, 0, width, height);

  const webp = canvas.toDataURL('image/webp', 0.88);
  return webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/png');
}

export function LogoUpload({
  name = 'logoUrl',
  label = 'Logo',
  defaultValue,
  maxSize = 256,
  previewClassName = 'h-14 w-14',
  hint = 'PNG/JPG/WebP, maks 5 MB. Di-resize otomatis (tanpa storage eksternal).',
}: Props) {
  const initial = defaultValue ?? '';
  const [value, setValue] = useState(initial);
  const [urlText, setUrlText] = useState(initial.startsWith('data:') ? '' : initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Format harus PNG, JPG, atau WebP.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran maksimal 5 MB.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      const dataUrl = await resizeImage(file, maxSize);
      setValue(dataUrl);
      setUrlText('');
    } catch {
      setError('Gagal memproses gambar.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500">{label}</span>
      <input type="hidden" name={name} value={value} />

      <div className="flex items-center gap-3">
        <div
          className={`${previewClassName} shrink-0 rounded-xl border border-zinc-800 bg-zinc-900 flex items-center justify-center overflow-hidden`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="h-full w-full object-cover" />
          ) : (
            <span className="text-[10px] text-zinc-500">none</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="px-3 py-1.5 rounded-lg text-xs border border-zinc-700 text-zinc-300 hover:border-violet-500/40 hover:text-white disabled:opacity-50"
          >
            {busy ? 'Memproses…' : 'Upload'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => {
                setValue('');
                setUrlText('');
              }}
              className="px-3 py-1.5 rounded-lg text-xs border border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
            >
              Hapus
            </button>
          )}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={onFile}
          className="hidden"
        />
      </div>

      <input
        value={urlText}
        onChange={(event) => {
          const next = event.target.value;
          setUrlText(next);
          setValue(next.trim());
        }}
        placeholder="atau tempel URL (https://...)"
        className={fieldClass}
      />

      {error && <p className="text-xs text-rose-400">{error}</p>}
      <p className="text-[10px] text-zinc-500">{hint}</p>
    </div>
  );
}
