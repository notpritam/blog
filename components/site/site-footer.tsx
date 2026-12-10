import Link from 'next/link';
import { HQ_URL, portfolioLinks } from '@/lib/site-links';
import type { Settings } from '@/lib/settings';
import { ArrowUpRight, BrandMark } from './brand';

/** The night footer of notpritam.in: the mark, three columns, and the wordmark set large. */
export function SiteFooter({ settings: s }: { settings: Settings }) {
  const site = portfolioLinks(s);
  const elsewhere = [
    { href: HQ_URL, label: 'HQ', rel: 'noopener' },
    s.social_github && { href: s.social_github, label: 'GitHub', rel: 'me noopener' },
    s.social_x && { href: s.social_x, label: 'X', rel: 'me noopener' },
    s.social_linkedin && { href: s.social_linkedin, label: 'LinkedIn', rel: 'me noopener' },
    s.social_youtube && { href: s.social_youtube, label: 'YouTube', rel: 'me noopener' },
  ].filter(Boolean) as { href: string; label: string; rel: string }[];
  return (
    <footer className="site-footer on-night">
      <div className="page-wide">
        <div className="site-footer__top">
          <div className="site-footer__lead">
            <a href="#top" className="site-footer__mark" aria-label="Back to top">
              <BrandMark size={72} />
            </a>
            <p>{s.site_tagline}</p>
          </div>
          <nav className="site-footer__cols" aria-label="Footer">
            <div>
              <span className="site-footer__label">Site</span>
              <a href={site.home}>{site.host}</a>
              <a href={site.work}>Work</a>
              <a href={site.plugins}>Plugins</a>
              <Link href="/about">About</Link>
            </div>
            <div>
              <span className="site-footer__label">Writing</span>
              <Link href="/">All posts</Link>
              <Link href="/tags">Tags</Link>
              <a href="/rss.xml">RSS</a>
              <a href="/feed.json">JSON Feed</a>
            </div>
            <div>
              <span className="site-footer__label">Elsewhere</span>
              {elsewhere.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel={l.rel}>
                  {l.label}
                  <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          </nav>
        </div>
        <div className="site-footer__word" aria-hidden="true">
          <span data-w="not" /><span data-w="pritam" />
        </div>
        <div className="site-footer__base">
          <span>© {new Date().getFullYear()} {s.author_name}</span>
          <span>Written by hand, with some help from agents.</span>
          <a href="/sitemap.xml">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
