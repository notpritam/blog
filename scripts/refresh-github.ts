import fs from 'node:fs';
import path from 'node:path';
import { fetchGithubActivity, GITHUB_ACCOUNTS } from '../lib/github/fetch';
import type { GithubActivity } from '../lib/github/types';

async function main() {
  const outPath = path.join(process.cwd(), 'lib/github/snapshot.json');
  let existing: GithubActivity | undefined;
  if (fs.existsSync(outPath)) {
    existing = JSON.parse(fs.readFileSync(outPath, 'utf8')) as GithubActivity;
  }
  const activity = await fetchGithubActivity(GITHUB_ACCOUNTS, existing);
  fs.writeFileSync(outPath, `${JSON.stringify(activity, null, 2)}\n`);
  console.log(
    `Saved GitHub snapshot: ${activity.stats.total.toLocaleString()} contributions, ${activity.stats.activeDays}/${activity.stats.totalDays} active days, ${activity.publicRepos} repos, ${activity.stars} stars, ${activity.commits.length} recent commits`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
