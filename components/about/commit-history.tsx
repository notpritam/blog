'use client';

import { useMemo, useState } from 'react';
import type { GithubCommit } from '@/lib/github/types';

const SHORT_DATE = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export function CommitHistory({ commits }: { commits: GithubCommit[] }) {
  const [selectedRepo, setSelectedRepo] = useState<string>('all');

  const repoNames = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of commits) counts.set(c.repo, (counts.get(c.repo) ?? 0) + 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  }, [commits]);

  const visible = useMemo(
    () => (selectedRepo === 'all' ? commits : commits.filter((c) => c.repo === selectedRepo)),
    [commits, selectedRepo],
  );

  if (commits.length === 0) {
    return <p className="mt-4 text-[15px] text-text-soft">No recent public commits loaded.</p>;
  }

  return (
    <div>
      {repoNames.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter commits by repository">
          <button
            type="button"
            onClick={() => setSelectedRepo('all')}
            aria-pressed={selectedRepo === 'all'}
            className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              selectedRepo === 'all'
                ? 'border-ink bg-ink text-bg'
                : 'border-line-soft text-meta hover:border-line hover:text-ink'
            }`}
          >
            All ({commits.length})
          </button>
          {repoNames.map((repo) => (
            <button
              key={repo}
              type="button"
              onClick={() => setSelectedRepo(repo)}
              aria-pressed={selectedRepo === repo}
              className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                selectedRepo === repo
                  ? 'border-ink bg-ink text-bg'
                  : 'border-line-soft text-meta hover:border-line hover:text-ink'
              }`}
            >
              {repo}
            </button>
          ))}
        </div>
      )}

      <ol className="mt-5 divide-y divide-dashed divide-line">
        {visible.map((commit) => (
          <li key={`${commit.repo}-${commit.sha}`} className="py-3 first:pt-0">
            <div className="flex items-start justify-between gap-3">
              <a
                href={commit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover min-w-0 flex-1 text-[15px] leading-[22px] text-ink"
              >
                {commit.message}
              </a>
              <time
                dateTime={commit.date}
                className="shrink-0 font-mono text-[12px] leading-[22px] text-meta"
              >
                {SHORT_DATE.format(new Date(commit.date))}
              </time>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] text-meta">
              <a
                href={commit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover bg-bg-muted px-1.5 py-0.5 text-[11px] text-text"
              >
                {commit.sha}
              </a>
              <a
                href={commit.repoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-hover"
              >
                {commit.repo}
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
