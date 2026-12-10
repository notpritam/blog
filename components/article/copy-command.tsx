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
    <div className="mt-5">
      <p className="eyebrow">{label}</p>
      <div className="mt-2 flex items-center justify-between gap-3 rounded-[12px] border border-line-soft bg-card py-1.5 pl-3.5 pr-1.5">
        <code className="overflow-x-auto whitespace-nowrap font-mono text-[12.5px] leading-[18px] text-text">
          {command}
        </code>
        <button
          type="button"
          onClick={() => void onCopy()}
          aria-label="Copy FoundKeep install command"
          className="tb tb--sm tb--tertiary shrink-0"
        >
          {status === 'copied' ? 'Copied' : status === 'failed' ? 'Failed' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
