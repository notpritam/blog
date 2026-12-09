import { fetchGithubActivity, GITHUB_ACCOUNTS } from './fetch';
import snapshot from './snapshot.json';
import type { GithubActivity } from './types';

const fallback = snapshot as GithubActivity;
const TTL_MS = 6 * 60 * 60 * 1000;

let cached: { value: GithubActivity; expiresAt: number } | null = null;
let inflight: Promise<void> | null = null;

function refreshInBackground(): void {
  if (inflight || process.env.BLOG_DISABLE_GITHUB_FETCH === '1') return;
  inflight = fetchGithubActivity(GITHUB_ACCOUNTS, cached?.value ?? fallback)
    .then((value) => {
      cached = { value, expiresAt: Date.now() + TTL_MS };
    })
    .catch(() => {
      // Retry in 15 minutes on transient failure while keeping the last known good snapshot.
      cached = { value: cached?.value ?? fallback, expiresAt: Date.now() + 15 * 60 * 1000 };
    })
    .finally(() => {
      inflight = null;
    });
}

/**
 * Non-blocking stale-while-revalidate loader: always returns immediately in <1 ms
 * so `/about` never waits on external GitHub network I/O, while refreshing in the
 * background every 6 hours.
 */
export function getGithubActivity(): GithubActivity {
  const now = Date.now();
  if (!cached || cached.expiresAt <= now) {
    refreshInBackground();
  }
  return cached?.value ?? fallback;
}
