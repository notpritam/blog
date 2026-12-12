'use client';
// About: The site's header, the same one as notpritam.in. A quiet row at the top of the page that becomes a floating
// frosted bar once the page scrolls: the ¬P mark, five lowercase links in a recessed track (where you are sits
// raised), then the tactile controls: search, RSS, the day/night switch, and Book a call.
// Under 768px the links, RSS and the button move into a drawer behind a hamburger.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, BrandMark, RssIcon, SearchIcon } from './brand';
import { ThemeToggle } from './theme-toggle';

export type HeaderLinks = { home: string; host: string; work: string; plugins: string; hq: string; book: string };

export function HeaderBar({ links }: { links: HeaderLinks }) {
  const path = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // A new page closes the drawer.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const onTags = path === '/tags' || path.startsWith('/tag/');
  // The blog is where you are on every page here; on the index itself it is the current page.
  const here = (exact: boolean) => (exact ? 'page' : 'true') as 'page' | 'true';
  const nav = (
    <>
      <a href={links.work}>work</a>
      <a href={links.plugins}>plugins</a>
      <Link href="/" aria-current={onTags ? undefined : here(path === '/')}>
        blog
      </Link>
      <a href={links.hq} target="_blank" rel="noopener">
        hq
        <ArrowUpRight size={11} />
      </a>
      <Link href="/tags" aria-current={onTags ? here(path === '/tags') : undefined}>
        tags
      </Link>
    </>
  );

  return (
    <header className={`np-head${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="np-head__bar">
        <a className="np-brand" href={links.home} aria-label={`Pritam Sharma, ${links.host}: home`}>
          <BrandMark size={28} />
          <span>notpritam</span>
        </a>
        <nav className="np-nav" aria-label="Main">
          {nav}
        </nav>
        <div className="np-head__end">
          <Link href="/search" aria-label="Search" title="Search" className="tb tb--tertiary tb--icon">
            <SearchIcon size={16} />
          </Link>
          <a href="/rss.xml" aria-label="RSS feed" title="RSS feed" className="tb tb--tertiary tb--icon np-head__wide">
            <RssIcon size={15} />
          </a>
          <ThemeToggle />
          <a className="tb tb--primary np-head__wide" href={links.book} target="_blank" rel="noopener">
            book a call
            <ArrowUpRight size={13} className="tb__arrow tb__arrow--up" />
          </a>
          <button type="button" className="np-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="np-drawer" onClick={() => setOpen((v) => !v)}>
            <i />
            <i />
          </button>
        </div>
      </div>
      <div className="np-drawer" id="np-drawer" hidden={!open}>
        <nav aria-label="Menu">{nav}</nav>
        <a className="tb tb--tertiary" href="/rss.xml">
          <RssIcon size={15} /> subscribe via rss
        </a>
        <a className="tb tb--primary" href={links.book} target="_blank" rel="noopener">
          book a call
          <ArrowUpRight size={13} className="tb__arrow tb__arrow--up" />
        </a>
      </div>
    </header>
  );
}
