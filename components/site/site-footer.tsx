import Link from 'next/link';
import { MeadowSprites } from '@/components/pixel/art';
import { BOOK_URL, HQ_URL, portfolioLinks } from '@/lib/site-links';
import type { Settings } from '@/lib/settings';
import { ArrowUpRight, BrandMark, GitHubIcon, LinkedInIcon, XIcon, YouTubeIcon } from './brand';

/**
 * The end of every page, as on notpritam.in: a strip of pixel meadow where the four helpers hop about, crumbling
 * into the footer itself: who he is, three columns of links, and a bottom bar.
 */
export function SiteFooter({ settings: s }: { settings: Settings }) {
  const site = portfolioLinks(s);
  const socials = [
    s.social_github && { href: s.social_github, label: 'GitHub', icon: <GitHubIcon /> },
    s.social_x && { href: s.social_x, label: 'X', icon: <XIcon /> },
    s.social_linkedin && { href: s.social_linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    s.social_youtube && { href: s.social_youtube, label: 'YouTube', icon: <YouTubeIcon /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];
  return (
    <footer className="site-footer">
      <div className="meadow" aria-hidden="true">
        <MeadowSprites />
      </div>
      <div className="site-footer__body">
        <div className="page-wide">
          <div className="site-footer__top">
            <div className="site-footer__lead">
              <a className="np-brand np-brand--lg" href={site.home} aria-label={`${site.host} home`}>
                <BrandMark size={34} />
                <span>Pritam</span>
              </a>
              <p>{s.site_tagline}</p>
              <div className="site-footer__actions">
                {socials.map((l) => (
                  <a key={l.label} className="site-footer__social" href={l.href} target="_blank" rel="me noopener" aria-label={l.label} title={l.label}>
                    {l.icon}
                  </a>
                ))}
                <a className="tb tb--primary" href={BOOK_URL} target="_blank" rel="noopener">
                  book a call
                  <ArrowUpRight size={13} className="tb__arrow tb__arrow--up" />
                </a>
              </div>
            </div>
            <nav className="site-footer__cols" aria-label="Footer">
              <div>
                <h2>site</h2>
                <a href={site.home}>{site.host}</a>
                <a href={site.work}>Work</a>
                <a href={site.plugins}>Plugins</a>
                <Link href="/about">About</Link>
              </div>
              <div>
                <h2>writing</h2>
                <Link href="/">All posts</Link>
                <Link href="/tags">Tags</Link>
                <Link href="/search">Search</Link>
                <a href="/rss.xml">RSS</a>
                <a href="/feed.json">JSON Feed</a>
              </div>
              <div>
                <h2>elsewhere</h2>
                <a href={HQ_URL} target="_blank" rel="noopener">
                  HQ
                  <ArrowUpRight size={11} />
                </a>
                {socials.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="me noopener">
                    {l.label}
                    <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            </nav>
          </div>
          <div className="site-footer__bar">
            <span>
              © {new Date().getFullYear()} {s.author_name} · Written by hand, with some help from agents.
            </span>
            <span>
              <a href="/llms.txt">/llms.txt</a>
              <a href="/sitemap.xml">sitemap</a>
              <a href="#top">back to top ↑</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
