import Link from 'next/link';
import { BOOK_URL, HQ_URL, portfolioLinks } from '@/lib/site-links';
import type { Settings } from '@/lib/settings';
import { ArrowUpRight, RssIcon, SearchIcon, Wordmark } from './brand';
import { ThemeToggle } from './theme-toggle';

/** One header for the whole publication: the brand and the same four destinations as notpritam.in, with Blog current. */
export function SiteHeader({ settings: s }: { settings: Settings }) {
  const site = portfolioLinks(s);
  return (
    <header className="np-header">
      <a className="np-brand" href={site.home} aria-label={`${site.host} home`}>
        <Wordmark />
      </a>
      <nav className="np-nav" aria-label="Primary">
        <a href={site.work}>Work</a>
        <a href={site.plugins}>Plugins</a>
        <Link href="/" aria-current="page">Blog</Link>
        <a href={HQ_URL} target="_blank" rel="noopener">
          HQ
          <ArrowUpRight size={11} />
        </a>
      </nav>
      <div className="np-header__end">
        <Link href="/search" aria-label="Search" title="Search" className="tb tb--sm tb--ghost tb--icon">
          <SearchIcon />
        </Link>
        <Link href="/tags" className="tb tb--sm tb--ghost np-header__wide">Tags</Link>
        <a href="/rss.xml" aria-label="RSS feed" title="RSS feed" className="tb tb--sm tb--ghost tb--icon np-header__wide">
          <RssIcon />
        </a>
        <ThemeToggle />
        <a className="tb tb--sm tb--primary" href={BOOK_URL} target="_blank" rel="noopener">
          Book a call
          <ArrowUpRight size={12} className="tb__arrow tb__arrow--up" />
        </a>
      </div>
    </header>
  );
}
