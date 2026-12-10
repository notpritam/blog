import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CommitHistory } from '@/components/about/commit-history';
import { ContributionGraph } from '@/components/about/contribution-graph';
import { JsonLd } from '@/components/seo/json-ld';
import { AccentTitle } from '@/components/site/brand';
import {
  CAREER_TIMELINE,
  FLAGSHIP_PROJECTS,
  OFFICE_HIGHLIGHTS,
  OPEN_SOURCE_PROJECTS,
  PUBLIC_EMAIL,
  STACK_GROUPS,
} from '@/lib/about/data';
import { getDb } from '@/lib/db/client';
import { formatDate } from '@/lib/format';
import { getGithubActivity } from '@/lib/github';
import { listPublished } from '@/lib/posts/queries';
import { personJsonLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { SETTING_DEFAULTS, getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = pageMetadata(
  'About',
  `${SETTING_DEFAULTS.author_bio} GitHub activity, commit history, office work at Emergent, and personal products.`,
  '/about',
);

const SHORT_DATE = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Emits a mailto link wrapped in Cloudflare's email_off directive so Cloudflare skips injecting email-decode.min.js. */
function EmailLink({ className }: { className?: string }) {
  const cls = className ? ` class="${className}"` : '';
  return (
    <span
      dangerouslySetInnerHTML={{
        __html: `<!--email_off--><a href="mailto:${PUBLIC_EMAIL}"${cls}>${PUBLIC_EMAIL}</a><!--/email_off-->`,
      }}
    />
  );
}

export default function AboutPage() {
  const db = getDb();
  const s = getSettings(db);
  const github = getGithubActivity();
  const published = listPublished(db, { page: 1, perPage: 5 });

  const socialLinks = [
    s.social_github && { href: s.social_github, label: 'GitHub' },
    { href: s.author_url, label: 'Portfolio' },
    s.social_linkedin && { href: s.social_linkedin, label: 'LinkedIn' },
    s.social_x && { href: s.social_x, label: 'X' },
    { href: 'https://foundkeep.app/notpritamsharma', label: 'FoundKeep' },
  ].filter(Boolean) as { href: string; label: string }[];

  const quickNav = [
    { href: '#github', label: 'GitHub & commits' },
    { href: '#office-work', label: 'Office work' },
    { href: '#projects', label: 'Projects' },
    { href: '#open-source', label: 'Open source' },
    { href: '#writing', label: 'Writing' },
  ];

  const busiestLabel = github.stats.busiestDay
    ? `${github.stats.busiestDay.count.toLocaleString()} on ${SHORT_DATE.format(new Date(`${github.stats.busiestDay.date}T00:00:00Z`))}`
    : null;

  return (
    <div className="page-wide">
      <JsonLd data={{ '@context': 'https://schema.org', ...personJsonLd(s) }} />

      {/* Band 1: Intro & metadata ledger */}
      <section className="dashed-b py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <div>
            <p className="eyebrow eyebrow--accent">About · Bengaluru, India</p>
            <div className="mt-5 flex items-center gap-4">
              <Image
                src={s.author_avatar}
                alt={s.author_name}
                width={72}
                height={72}
                sizes="72px"
                className="h-[72px] w-[72px] shrink-0 rounded-full border border-line-soft object-cover"
                priority
              />
              <div>
                <h1 className="h-display text-[34px] font-medium leading-[1.08] tracking-[-0.036em] md:text-[46px]"><AccentTitle text={s.author_name} /></h1>
                <p className="mt-1 font-mono text-[13px] text-meta">Founding software engineer at Emergent · @notpritam</p>
              </div>
            </div>

            <div className="mt-7 max-w-[64ch] space-y-4 text-[17px] leading-[29px] text-text-soft">
              <p className="text-text">
                I build products across web, mobile, developer tools, and agent workflows — taking an idea from its first working prototype to something people rely on every day.
              </p>
              <p>
                By day, I&apos;m a founding software engineer at{' '}
                <a
                  href="https://emergent.sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-hover text-ink underline decoration-line underline-offset-4"
                >
                  Emergent
                </a>
                , working across the core chat experience, the React Native mobile app, visual editing, and the internal tools that help product and design teams ship faster.
              </p>
              <p>
                Outside the office, I build my own products — Bug Dossier, FoundKeep, Zeus UI, and HQ — along with open-source BB plugins and developer utilities, and write down the engineering lessons here.
              </p>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[14px]">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    rel="me noopener noreferrer"
                    target="_blank"
                    className="link-hover inline-block py-1 underline decoration-line underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <EmailLink className="link-hover inline-block py-1 underline decoration-line underline-offset-4" />
              </li>
            </ul>

            <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
              {quickNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="tb tb--sm tb--tertiary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <aside aria-label="Profile snapshot" className="border-t border-dashed border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="eyebrow">Snapshot</p>
            <dl className="mt-4 divide-y divide-dashed divide-line text-[14px]">
              <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">Role</dt>
                <dd className="text-right text-ink">Founding Engineer, Emergent</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">Location</dt>
                <dd className="text-right text-ink">Bengaluru · IST (UTC+5:30)</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">GitHub</dt>
                <dd className="text-right font-mono text-[13px] text-ink">
                  <a href={github.href} target="_blank" rel="me noopener noreferrer" className="link-hover">
                    @{github.login}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">12-mo commits</dt>
                <dd className="text-right font-mono text-[13px] text-ink">{github.stats.total.toLocaleString()}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">Writing</dt>
                <dd className="text-right font-mono text-[13px] text-ink">
                  <Link href="/" className="link-hover">
                    {published.total} {published.total === 1 ? 'post' : 'posts'}
                  </Link>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-meta">Contact</dt>
                <dd className="text-right font-mono text-[13px] text-ink">
                  <EmailLink className="link-hover" />
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Band 2: GitHub details & commit history */}
      <section id="github" className="dashed-b py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">GitHub · Last 12 months</p>
            <h2 className="h-display mt-3 text-[28px] font-semibold leading-[1.2] md:text-[32px]">
              Code &amp; commit history
            </h2>
            <p className="mt-2 max-w-[62ch] text-[16px] leading-[26px] text-text-soft">
              Live contribution activity across public and private repositories, refreshed automatically from GitHub.
            </p>
          </div>
          <a
            href={github.href}
            target="_blank"
            rel="me noopener noreferrer"
            className="link-hover inline-block py-1 font-mono text-[13px] text-ink underline decoration-line underline-offset-4"
          >
            github.com/{github.login} ↗
          </a>
        </div>

        {/* Stat strip (valid <dl> with <dt> + <dd> only) */}
        <dl className="mt-8 grid grid-cols-2 border-y border-dashed border-line lg:grid-cols-4">
          <div className="border-b border-r border-dashed border-line py-5 pr-4 lg:border-b-0">
            <dt className="eyebrow">Contributions (12 mo)</dt>
            <dd className="h-display mt-2 text-[28px] font-semibold leading-none md:text-[32px]">
              {github.stats.total.toLocaleString()}
            </dd>
            <dd className="mt-1.5 font-mono text-[12px] text-meta">
              {github.stats.last30Days.toLocaleString()} in last 30 days
            </dd>
          </div>

          <div className="border-b border-dashed border-line py-5 pl-4 lg:border-b-0 lg:border-r lg:px-6">
            <dt className="eyebrow">Active days</dt>
            <dd className="h-display mt-2 text-[28px] font-semibold leading-none md:text-[32px]">
              {github.stats.activeDays}
              <span className="text-[18px] font-normal text-meta"> / {github.stats.totalDays}</span>
            </dd>
            <dd className="mt-1.5 font-mono text-[12px] text-meta">
              {Math.round((github.stats.activeDays / Math.max(1, github.stats.totalDays)) * 100)}% of days active
            </dd>
          </div>

          <div className="border-r border-dashed border-line py-5 pr-4 lg:px-6">
            <dt className="eyebrow">Streak</dt>
            <dd className="h-display mt-2 text-[28px] font-semibold leading-none md:text-[32px]">
              {github.stats.currentStreak}d
            </dd>
            <dd className="mt-1.5 font-mono text-[12px] text-meta">
              Longest: {github.stats.longestStreak} days
            </dd>
          </div>

          <div className="py-5 pl-4 lg:pl-6">
            <dt className="eyebrow">Public footprint</dt>
            <dd className="h-display mt-2 text-[28px] font-semibold leading-none md:text-[32px]">
              {github.publicRepos}
              <span className="text-[18px] font-normal text-meta"> repos</span>
            </dd>
            <dd className="mt-1.5 font-mono text-[12px] text-meta">
              {github.stars} stars · {github.followers} followers
            </dd>
          </div>
        </dl>

        {/* Heatmap */}
        <ContributionGraph
          from={github.from}
          levels={github.levels}
          countsCsv={github.counts.join(',')}
          total={github.stats.total}
        />

        {busiestLabel && (
          <p className="mt-3 font-mono text-[12px] text-meta">
            Busiest day: <span className="text-text">{busiestLabel}</span> · Public GitHub since {github.since}
          </p>
        )}

        {/* Recent public commits + active public repositories */}
        <div className="mt-10 grid gap-10 border-t border-dashed border-line pt-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div>
            <p className="eyebrow">Recent public commits</p>
            <p className="mt-2 text-[14px] leading-[22px] text-text-soft">
              Latest pushes across public repositories. Private product and office commits are counted in the graph above.
            </p>
            <CommitHistory commits={github.commits} />
          </div>

          <div className="border-t border-dashed border-line pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="eyebrow">Active public repositories</p>
            <p className="mt-2 text-[14px] leading-[22px] text-text-soft">
              Recently updated original repositories on GitHub.
            </p>
            <ul className="mt-5 divide-y divide-dashed divide-line">
              {github.repos.map((repo) => (
                <li key={repo.name} className="py-3.5 first:pt-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <a
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-hover h-display text-[17px] font-medium text-ink"
                    >
                      {repo.name}
                    </a>
                    <span className="shrink-0 font-mono text-[12px] text-meta">
                      {repo.language ?? 'Code'}
                      {repo.stars > 0 ? ` · ${repo.stars} ★` : ''}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-[22px] text-text-soft">{repo.description}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-meta">
                    Updated {SHORT_DATE.format(new Date(repo.pushedAt))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band 3: Office work — Emergent & Career */}
      <section id="office-work" className="dashed-b py-14">
        <p className="eyebrow">Office work · Day job</p>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="h-display text-[28px] font-semibold leading-[1.2] md:text-[32px]">
            Founding Engineer at Emergent
          </h2>
          <span className="font-mono text-[12px] text-meta">Mar 2025 – Present · Bengaluru</span>
        </div>
        <p className="mt-3 max-w-[68ch] text-[16px] leading-[26px] text-text-soft">
          Joined at the seed stage and own product surfaces across the web app, mobile app, and internal shipping tools — building the interfaces people use to create software and the systems that help the team move fast.
        </p>

        <div className="mt-9 grid border-t border-dashed border-line md:grid-cols-2">
          {OFFICE_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.title}
              className={`border-b border-dashed border-line py-6 ${
                idx % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'
              }`}
            >
              <p className="eyebrow text-accent">{item.tag}</p>
              <h3 className="h-display mt-2 text-[20px] font-medium leading-[1.3]">{item.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[24px] text-text-soft">{item.summary}</p>
              {item.href && item.linkLabel && (
                <p className="mt-3 text-[14px]">
                  <Link
                    href={item.href}
                    className="link-hover inline-block py-1 font-medium text-ink underline decoration-line underline-offset-4"
                  >
                    {item.linkLabel} →
                  </Link>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Career timeline */}
        <div className="mt-10">
          <p className="eyebrow">Experience &amp; education</p>
          <ol className="mt-4 divide-y divide-dashed divide-line">
            {CAREER_TIMELINE.map((entry) => (
              <li
                key={`${entry.org}-${entry.role}`}
                className="grid gap-1 py-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
              >
                <span className="font-mono text-[12px] leading-[24px] text-meta">{entry.period}</span>
                <div>
                  <p className="text-[16px] leading-[24px] text-ink">
                    <span className="font-medium">{entry.role}</span>
                    <span className="text-meta"> · </span>
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-hover underline decoration-line underline-offset-4"
                      >
                        {entry.org}
                      </a>
                    ) : (
                      <span>{entry.org}</span>
                    )}
                  </p>
                  <p className="mt-1 text-[15px] leading-[24px] text-text-soft">{entry.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 4: Project work — Flagship products & open source */}
      <section id="projects" className="dashed-b py-14">
        <p className="eyebrow">Project work · Products</p>
        <h2 className="h-display mt-3 text-[28px] font-semibold leading-[1.2] md:text-[32px]">
          Things I build outside the office
        </h2>
        <p className="mt-3 max-w-[66ch] text-[16px] leading-[26px] text-text-soft">
          Products and systems I design, build, and run independently — mostly developer tools, browser extensions, component libraries, and workflows built around coding agents.
        </p>

        <div className="mt-9 grid border-t border-dashed border-line md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <article
              key={project.name}
              className={`flex flex-col border-b border-dashed border-line py-7 ${
                idx % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="h-display text-[22px] font-semibold leading-[1.25]">{project.name}</h3>
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.04em] text-accent">
                  {project.status}
                </span>
              </div>
              <p className="mt-2 text-[15px] font-medium leading-[23px] text-ink">{project.tagline}</p>
              <p className="mt-2.5 text-[15px] leading-[24px] text-text-soft">{project.summary}</p>

              <div className="mt-auto pt-5">
                <p className="font-mono text-[12px] text-meta">{project.stack.join(' · ')}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[14px]">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-hover inline-block py-1 underline decoration-line underline-offset-4"
                        >
                          {link.label} ↗
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="link-hover inline-block py-1 underline decoration-line underline-offset-4"
                        >
                          {link.label} →
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Open source & BB plugins */}
        <div id="open-source" className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="eyebrow">Open source · BB plugins &amp; utilities</p>
              <h3 className="h-display mt-2 text-[22px] font-medium leading-[1.25]">
                Small tools and extensions
              </h3>
            </div>
            <Link
              href="/twenty-odd-bb-plugins-later"
              className="link-hover inline-block py-1 font-mono text-[12px] text-meta underline decoration-line underline-offset-4"
            >
              Notes on building 20+ BB plugins →
            </Link>
          </div>

          <ul className="mt-6 grid border-t border-dashed border-line md:grid-cols-2">
            {OPEN_SOURCE_PROJECTS.map((item, idx) => (
              <li
                key={item.name}
                className={`border-b border-dashed border-line py-5 ${
                  idx % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover h-display text-[18px] font-medium text-ink"
                  >
                    {item.name}
                  </a>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.04em] text-meta">
                    {item.kind}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-[22px] text-text-soft">{item.summary}</p>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px]">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-hover inline-block py-1 text-meta underline decoration-line underline-offset-4"
                  >
                    GitHub ↗
                  </a>
                  {item.postHref && (
                    <Link
                      href={item.postHref}
                      className="link-hover inline-block py-1 text-meta underline decoration-line underline-offset-4"
                    >
                      Write-up →
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Band 5: Stack & Recent Writing */}
      <section id="writing" className="py-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <p className="eyebrow">Stack &amp; craft</p>
            <h2 className="h-display mt-3 text-[24px] font-semibold leading-[1.2]">What I work with</h2>
            <dl className="mt-6 divide-y divide-dashed divide-line">
              {STACK_GROUPS.map((group) => (
                <div key={group.label} className="grid gap-1 py-3.5 first:pt-0 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.03em] text-meta">{group.label}</dt>
                  <dd className="text-[15px] leading-[23px] text-ink">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-t border-dashed border-line pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="eyebrow">Writing</p>
                <h2 className="h-display mt-3 text-[24px] font-semibold leading-[1.2]">Recent posts</h2>
              </div>
              <Link
                href="/"
                className="link-hover inline-block py-1 font-mono text-[12px] text-meta underline decoration-line underline-offset-4"
              >
                All writing ({published.total}) →
              </Link>
            </div>

            {published.posts.length > 0 ? (
              <ol className="mt-6 divide-y divide-dashed divide-line">
                {published.posts.map((post) => (
                  <li key={post.id} className="py-4 first:pt-0">
                    <time dateTime={post.publishedAt} className="eyebrow block">
                      {formatDate(post.publishedAt)}
                    </time>
                    <Link
                      href={`/${post.slug}`}
                      className="link-hover h-display mt-1.5 block text-[18px] font-medium leading-[25px] text-ink"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-6 text-[15px] text-text-soft">No posts published yet.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
