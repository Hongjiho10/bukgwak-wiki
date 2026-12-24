'use client';

import * as Dialog from '@radix-ui/react-dialog';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function SectionCard({ plantName, title, body, sources }: { plantName: string; title: string; body: string; sources: string[] }) {
  const preview = body
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_`>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return (
    <Dialog.Root>
      <article className="card p-6 sm:p-7">
        <h3 className="mb-3 text-xl font-bold text-burgundy">{title}</h3>
        <p className="line-clamp-3 text-base leading-7 text-ink">{preview}</p>
        <Dialog.Trigger className="mt-4 inline-flex min-h-11 items-center rounded-xl border border-burgundy px-4 py-2 font-bold text-burgundy hover:bg-sky">더보기<span className="sr-only">: {plantName} {title}</span></Dialog.Trigger>
      </article>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60" />
        <Dialog.Content aria-modal="true" className="fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[min(85vh,760px)] max-w-2xl -translate-y-1/2 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl focus:outline-none sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-burgundy/30 pb-4">
            <div><Dialog.Title className="text-2xl font-bold text-burgundy">{plantName}</Dialog.Title><Dialog.Description className="mt-1 text-base font-semibold text-muted">{title}</Dialog.Description></div>
            <Dialog.Close className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-400 text-2xl text-ink hover:bg-sky" aria-label="닫기">×</Dialog.Close>
          </div>
          <div className="prose-content text-base"><ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown></div>
          {sources.length > 0 && <section className="mt-8 border-t border-slate-200 pt-5" aria-label="출처"><h4 className="mb-2 font-bold text-burgundy">출처</h4><ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted">{sources.map((source) => <li key={source}>{/^https?:\/\//.test(source) ? <a href={source} target="_blank" rel="noopener noreferrer" className="break-all text-burgundy underline underline-offset-2">{source}<span className="sr-only"> (새 창)</span></a> : source}</li>)}</ul></section>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
