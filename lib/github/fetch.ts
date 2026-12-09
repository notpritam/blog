import type { GithubActivity, GithubCommit, GithubRepo, GithubStats } from './types';

/** Personal first (linked publicly), then work: merged seamlessly into one activity stream. */
export const GITHUB_ACCOUNTS = ['notpritam', 'notpritamm'] as const;

/** Repositories never shown publicly: client work, employer internals, private experiments. */
const HIDDEN = /mcava|star-?foods|sampoorna|emergent|casino|4am|mozart|roundhouse|polymarket|trading|notpritam-profile/i;

const TIMEOUT_MS = 5000;
const DAY_MS = 86_400_000;

function apiHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    'User-Agent': 'blog.notpritam.in',
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

const toIsoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export interface RawCalendar {
  total: number;
  levels: Map<string, number>;
  counts: Map<string, number> | null;
}

interface ApiUser {
  public_repos: number;
  followers: number;
  created_at: string;
}

interface ApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

interface ApiCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { date?: string; name?: string } | null;
    committer: { date?: string } | null;
  };
}

async function fetchCalendar(login: string): Promise<RawCalendar> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(login)}/contributions`, {
    headers: { 'User-Agent': 'blog.notpritam.in' },
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`calendar ${login}: ${res.status}`);
  const html = await res.text();
  const levels = new Map<string, number>();
  const idToDate = new Map<string, string>();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = /data-level="(\d)"/.exec(tag)?.[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (date && level) levels.set(date, Math.min(4, Number(level)));
    if (date && id) idToDate.set(id, date);
  }
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const date = idToDate.get(id);
    if (!date) continue;
    const n = /^([\d,]+)\s+contributions?/.exec(text.trim())?.[1];
    counts.set(date, n ? Number(n.replace(/,/g, '')) : 0);
  }
  const total = Number(/([\d,]+)\s+contributions?\s+in the last year/.exec(html)?.[1].replace(/,/g, ''));
  if (levels.size < 300 || !Number.isFinite(total)) throw new Error(`calendar ${login}: unexpected markup`);
  return { total, levels, counts: counts.size >= levels.size ? counts : null };
}

export function computeStats(from: string, counts: number[], total: number): GithubStats {
  const startMs = Date.parse(`${from}T00:00:00Z`);
  let activeDays = 0;
  let longestStreak = 0;
  let run = 0;
  let busiestDay: { date: string; count: number } | null = null;

  for (let i = 0; i < counts.length; i++) {
    const c = counts[i] ?? 0;
    if (c > 0) {
      activeDays++;
      run++;
      if (run > longestStreak) longestStreak = run;
      if (!busiestDay || c > busiestDay.count) {
        busiestDay = { date: toIsoDay(startMs + i * DAY_MS), count: c };
      }
    } else {
      run = 0;
    }
  }

  // Current streak: allow today (last entry) to be 0 if day is still in progress.
  let idx = counts.length - 1;
  if (idx >= 0 && counts[idx] === 0) idx--;
  let currentStreak = 0;
  while (idx >= 0 && (counts[idx] ?? 0) > 0) {
    currentStreak++;
    idx--;
  }

  const last30 = counts.slice(-30).reduce((s, n) => s + n, 0);
  const totalDays = Math.min(365, counts.length);

  return {
    total,
    activeDays,
    totalDays,
    last30Days: last30,
    currentStreak,
    longestStreak,
    busiestDay,
  };
}

export function mergeCalendars(cals: RawCalendar[]): { from: string; levels: string; counts: number[]; stats: GithubStats } {
  const dates = [...new Set(cals.flatMap((c) => [...c.levels.keys()]))].sort();
  if (dates.length === 0) throw new Error('mergeCalendars: empty');
  const total = cals.reduce((sum, c) => sum + c.total, 0);
  const hasCounts = cals.every((c) => c.counts !== null);

  const countByDate = new Map<string, number>();
  let levelOf: (date: string) => number;

  if (hasCounts) {
    for (const d of dates) {
      countByDate.set(d, cals.reduce((n, c) => n + (c.counts!.get(d) ?? 0), 0));
    }
    const busy = [...countByDate.values()].filter((n) => n > 0).sort((a, b) => a - b);
    const q = (p: number) => busy[Math.min(busy.length - 1, Math.floor(p * busy.length))] ?? 0;
    const [q1, q2, q3] = [q(0.25), q(0.5), q(0.75)];
    levelOf = (d) => {
      const n = countByDate.get(d) ?? 0;
      return n === 0 ? 0 : n <= q1 ? 1 : n <= q2 ? 2 : n <= q3 ? 3 : 4;
    };
  } else {
    levelOf = (d) => Math.max(...cals.map((c) => c.levels.get(d) ?? 0));
  }

  // Pad back to Sunday so columns align cleanly Sun..Sat.
  let t = Date.parse(`${dates[0]}T00:00:00Z`);
  t -= new Date(t).getUTCDay() * DAY_MS;
  const end = Date.parse(`${dates[dates.length - 1]}T00:00:00Z`);
  const from = toIsoDay(t);
  let levels = '';
  const counts: number[] = [];
  for (; t <= end; t += DAY_MS) {
    const d = toIsoDay(t);
    const lvl = levelOf(d);
    levels += String(lvl);
    counts.push(hasCounts ? (countByDate.get(d) ?? 0) : lvl);
  }
  const stats = computeStats(from, counts, total);
  return { from, levels, counts, stats };
}

async function fetchUser(login: string): Promise<{ publicRepos: number; followers: number; since: string }> {
  const res = await fetch(`https://api.github.com/users/${encodeURIComponent(login)}`, {
    headers: apiHeaders(),
    cache: 'no-store',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`user ${login}: ${res.status}`);
  const u = (await res.json()) as ApiUser;
  return {
    publicRepos: u.public_repos ?? 0,
    followers: u.followers ?? 0,
    since: u.created_at ? u.created_at.slice(0, 4) : '2022',
  };
}

async function fetchRepos(login: string): Promise<{ stars: number; ownPublicRepos: number; repos: GithubRepo[]; commitCandidates: string[] }> {
  const all: ApiRepo[] = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(login)}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
      { headers: apiHeaders(), cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!res.ok) throw new Error(`repos ${login}: ${res.status}`);
    const batch = (await res.json()) as ApiRepo[];
    all.push(...batch);
    if (batch.length < 100) break;
  }
  const own = all.filter((r) => !r.fork && !r.private);
  const stars = own.reduce((sum, r) => sum + r.stargazers_count, 0);
  const visible = own
    .filter((r) => !r.archived && r.name.toLowerCase() !== login.toLowerCase() && !HIDDEN.test(r.name) && !HIDDEN.test(r.description ?? ''))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

  const repos = visible
    .filter((r) => Boolean(r.description))
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description ?? '',
      href: r.html_url,
      ...(r.language ? { language: r.language } : {}),
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    }));

  const commitCandidates = visible.slice(0, 6).map((r) => r.name);
  return { stars, ownPublicRepos: own.length, repos, commitCandidates };
}

async function fetchRepoCommits(login: string, repo: string): Promise<GithubCommit[]> {
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(login)}/${encodeURIComponent(repo)}/commits?per_page=4`,
    { headers: apiHeaders(), cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) },
  );
  if (!res.ok) throw new Error(`commits ${login}/${repo}: ${res.status}`);
  const items = (await res.json()) as ApiCommit[];
  const repoHref = `https://github.com/${login}/${repo}`;
  return items
    .map((c) => {
      const subject = c.commit.message.split('\n')[0]?.trim() ?? '';
      const date = c.commit.author?.date ?? c.commit.committer?.date ?? '';
      return { sha: c.sha.slice(0, 7), message: subject, repo, repoHref, href: c.html_url, date };
    })
    .filter((c) => c.message && c.date && !/^Merge (pull request|branch)\b/i.test(c.message) && !/\[skip ci\]/i.test(c.message));
}

export async function fetchGithubActivity(
  accounts: readonly string[] = GITHUB_ACCOUNTS,
  fallback?: GithubActivity,
): Promise<GithubActivity> {
  const primary = accounts[0] ?? 'notpritam';

  const [calResults, userResult, repoResult] = await Promise.all([
    Promise.allSettled(accounts.map((l) => fetchCalendar(l))),
    fetchUser(primary).then(
      (value) => ({ status: 'fulfilled' as const, value }),
      (reason) => ({ status: 'rejected' as const, reason }),
    ),
    fetchRepos(primary).then(
      (value) => ({ status: 'fulfilled' as const, value }),
      (reason) => ({ status: 'rejected' as const, reason }),
    ),
  ]);

  // Only replace the merged calendar if every account succeeded (never show a partial half-merged total).
  const merged = calResults.every((r) => r.status === 'fulfilled')
    ? mergeCalendars(calResults.map((r) => (r as PromiseFulfilledResult<RawCalendar>).value))
    : null;

  let commits: GithubCommit[] | null = null;
  if (repoResult.status === 'fulfilled' && repoResult.value.commitCandidates.length > 0) {
    const commitSets = await Promise.allSettled(
      repoResult.value.commitCandidates.map((repo) => fetchRepoCommits(primary, repo)),
    );
    const collected = commitSets
      .filter((r): r is PromiseFulfilledResult<GithubCommit[]> => r.status === 'fulfilled')
      .flatMap((r) => r.value)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 10);
    if (collected.length > 0) commits = collected;
  }

  if (!merged && repoResult.status === 'rejected' && userResult.status === 'rejected') {
    if (fallback) return fallback;
    throw new Error('github: all requests failed');
  }

  const base: GithubActivity = fallback ?? {
    login: primary,
    href: `https://github.com/${primary}`,
    publicRepos: 0,
    stars: 0,
    followers: 0,
    since: '2022',
    stats: { total: 0, activeDays: 0, totalDays: 365, last30Days: 0, currentStreak: 0, longestStreak: 0, busiestDay: null },
    from: toIsoDay(Date.now()),
    levels: '',
    counts: [],
    repos: [],
    commits: [],
    fetchedAt: '',
  };

  return {
    ...base,
    login: primary,
    href: `https://github.com/${primary}`,
    ...(userResult.status === 'fulfilled'
      ? {
          followers: userResult.value.followers,
          since: userResult.value.since,
          publicRepos: repoResult.status === 'fulfilled' ? repoResult.value.ownPublicRepos : userResult.value.publicRepos,
        }
      : {}),
    ...(repoResult.status === 'fulfilled'
      ? {
          publicRepos: repoResult.value.ownPublicRepos,
          stars: repoResult.value.stars,
          repos: repoResult.value.repos,
        }
      : {}),
    ...(merged ? { from: merged.from, levels: merged.levels, counts: merged.counts, stats: merged.stats } : {}),
    ...(commits ? { commits } : {}),
    fetchedAt: new Date().toISOString(),
  };
}
