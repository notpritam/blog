'use client';

import { useState } from 'react';

export function CopyCommand({
  command,
  label = 'Connect FoundKeep to Claude Code (1 step)',
}: {
  command: string;
  label?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 1600);
  };

  return (
    <div className="mt-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.3px] text-meta">{label}</p>
      <div className="mt-1.5 flex items-center justify-between gap-3 border border-dashed border-line bg-bg px-3 py-2">
        <code className="overflow-x-auto whitespace-nowrap font-mono text-[12px] leading-[18px] text-text">
          {command}
        </code>
        <button
          type="button"
          onClick={() => void onCopy()}
          aria-label="Copy FoundKeep install command"
          className="shrink-0 cursor-pointer border border-dashed border-line bg-bg-muted px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.3px] text-text hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {status === 'copied' ? 'Copied' : status === 'failed' ? 'Failed' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
