'use client';

import { useRef, useState } from 'react';
import { renderMarkdown } from '@/lib/markdown';

type Props = {
  name: string;
  label: string;
  defaultValue?: string;
  rows?: number;
  placeholder?: string;
};

const fieldClass =
  'w-full rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-2 text-sm focus:outline-none focus:border-violet-500/50';
const tabBase = 'px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider transition';

export function MarkdownEditor({ name, label, defaultValue = '', rows = 10, placeholder }: Props) {
  const [value, setValue] = useState(defaultValue);
  const [mode, setMode] = useState<'write' | 'preview'>('write');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function applyFormat(kind: 'bold' | 'italic' | 'heading' | 'bullet' | 'number' | 'link') {
    const element = textareaRef.current;
    if (!element) return;

    const templates = {
      bold: { before: '**', after: '**', sample: 'teks' },
      italic: { before: '*', after: '*', sample: 'teks' },
      heading: { before: '## ', after: '', sample: 'Judul' },
      bullet: { before: '- ', after: '', sample: 'item' },
      number: { before: '1. ', after: '', sample: 'item' },
      link: { before: '[', after: '](https://)', sample: 'teks' },
    } as const;

    const template = templates[kind];
    const start = element.selectionStart;
    const end = element.selectionEnd;
    const selected = value.slice(start, end) || template.sample;
    const next = value.slice(0, start) + template.before + selected + template.after + value.slice(end);
    setValue(next);

    const cursor = start + template.before.length + selected.length + template.after.length;
    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(cursor, cursor);
    });
  }

  const tools = [
    { label: 'B', title: 'Bold', kind: 'bold' as const },
    { label: 'I', title: 'Italic', kind: 'italic' as const },
    { label: 'H', title: 'Heading', kind: 'heading' as const },
    { label: '•', title: 'Bullet list', kind: 'bullet' as const },
    { label: '1.', title: 'Numbered list', kind: 'number' as const },
    { label: 'L', title: 'Link', kind: 'link' as const },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500">{label}</span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMode('write')}
            className={`${tabBase} ${mode === 'write' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Tulis
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`${tabBase} ${mode === 'preview' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            Preview
          </button>
        </div>
      </div>

      <input type="hidden" name={name} value={value} />

      {mode === 'write' ? (
        <div className="space-y-1.5">
          <div className="flex flex-wrap gap-1">
            {tools.map((tool) => (
              <button
                key={tool.title}
                type="button"
                title={tool.title}
                onClick={() => applyFormat(tool.kind)}
                className="min-w-[1.75rem] px-2 py-1 rounded-md border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 hover:border-violet-500/40 hover:text-white"
              >
                {tool.label}
              </button>
            ))}
          </div>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows={rows}
            placeholder={placeholder}
            className={`${fieldClass} font-mono text-xs leading-relaxed`}
          />
          <p className="text-[10px] text-zinc-500">
            Markdown: **bold**, *italic*, ## heading, - list, [teks](https://...). Pratinjau aman (HTML di-escape).
          </p>
        </div>
      ) : (
        <div
          className="rich-text min-h-[8rem] rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(value) }}
        />
      )}
    </div>
  );
}
