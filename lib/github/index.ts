import { fetchGithubActivity, GITHUB_ACCOUNTS } from './fetch';
import snapshot from './snapshot.json';
import type { GithubActivity } from './types';

const fallback = snapshot as GithubActivity;
const TTL_MS = 6 * 60 * 60 * 1000;

let cached: { value: GithubActivity; expiresAt: number } | null = null;
let inflight: Promise<GithubActivity> | null = null;

export async function getGithubActivity(): Promise<GithubActivity> {
  if (process.env.BLOG_DISABLE_GITHUB_FETCH === '1') return fallback;
  const now = Date.now();
  if (cached && cached.expiresAt > now) return cached.value;
  if (!inflight) {
    inflight = fetchGithubActivity(GITHUB_ACCOUNTS, cached?.value ?? fallback)
      .then((value) => {
        cached = { value, expiresAt: Date.now() + TTL_MS };
        return value;
      })
      .catch(() => cached?.value ?? fallback)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}
