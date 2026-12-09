import Image from 'next/image';
import Link from 'next/link';
import type { Settings } from '@/lib/settings';
import { ThemeToggle } from './theme-toggle';

const NAV = [
  { href: '/', label: 'Writing' },
  { href: '/tags', label: 'Tags' },
  { href: '/about', label: 'About' },
];

export function SiteHeader({ settings: s }: { settings: Settings }) {
  return (
    <header className="dashed-b sticky top-0 z-40 bg-bg" style={{ height: 'var(--header-h)' }}>
      <div className="page-wide flex h-full items-center justify-between gap-2 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3" aria-label={`${s.site_title} home`}>
          <Image src={s.author_avatar} alt="" width={28} height={28} sizes="28px" className="h-6 w-6 shrink-0 rounded-full sm:h-7 sm:w-7" priority />
          <span className="h-display whitespace-nowrap text-[15px] font-medium sm:text-[18px]">{s.site_title}</span>
        </Link>
        <nav aria-label="Primary" className="flex shrink-0 items-center gap-0 sm:gap-2">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="link-hover whitespace-nowrap px-1.5 py-2 text-[13px] sm:px-3 sm:text-[14px]">{n.label}</Link>
          ))}
          <Link href="/search" aria-label="Search" className="link-hover inline-flex h-8 w-8 items-center justify-center rounded-full sm:h-9 sm:w-9">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </Link>
          <a href="/rss.xml" aria-label="RSS feed" className="link-hover hidden h-9 w-9 items-center justify-center rounded-full sm:inline-flex">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="19" r="2" /><path d="M3 10a11 11 0 0 1 11 11h-3a8 8 0 0 0-8-8v-3Zm0-7a18 18 0 0 1 18 18h-3A15 15 0 0 0 3 6V3Z" /></svg>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
