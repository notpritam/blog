'use client';
import { useState } from 'react';
import { LinkIcon } from '@/components/site/brand';

type CopyState = 'idle' | 'copied' | 'failed';

export function ShareRow({ url, title }: { url: string; title: string }) {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const enc = encodeURIComponent;
  const links = [
    { label: 'X', href: `https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: 'Hacker News', href: `https://news.ycombinator.com/submitlink?u=${enc(url)}&t=${enc(title)}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="eyebrow mr-2">Share</span>
      {links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noopener" className="tb tb--sm tb--ghost">{l.label}</a>)}
      <button
        type="button"
        className="tb tb--sm tb--tertiary ml-1"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopyState('copied');
          } catch {
            setCopyState('failed');
          }
          setTimeout(() => setCopyState('idle'), 1500);
        }}
      >
        <LinkIcon size={13} />
        {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy link'}
      </button>
    </div>
  );
}
