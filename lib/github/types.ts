export interface GithubRepo {
  name: string;
  description: string;
  href: string;
  language?: string;
  stars: number;
  pushedAt: string;
}

export interface GithubCommit {
  sha: string;
  message: string;
  repo: string;
  repoHref: string;
  href: string;
  date: string;
}

export interface GithubStats {
  total: number;
  activeDays: number;
  totalDays: number;
  last30Days: number;
  currentStreak: number;
  longestStreak: number;
  busiestDay: { date: string; count: number } | null;
}

export interface GithubActivity {
  login: string;
  href: string;
  publicRepos: number;
  stars: number;
  followers: number;
  since: string;
  stats: GithubStats;
  /** Sunday YYYY-MM-DD starting the first column of the contribution grid. */
  from: string;
  /** One character ('0'..'4') per day from `from`. */
  levels: string;
  /** One integer contribution count per day, matching `levels.length`. */
  counts: number[];
  repos: GithubRepo[];
  commits: GithubCommit[];
  fetchedAt: string;
}
