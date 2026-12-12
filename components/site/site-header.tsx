import { BOOK_URL, HQ_URL, portfolioLinks } from '@/lib/site-links';
import type { Settings } from '@/lib/settings';
import { HeaderBar } from './header-bar';

/** One header for the whole publication. Only the links cross to the browser, never the settings themselves. */
export function SiteHeader({ settings: s }: { settings: Settings }) {
  const site = portfolioLinks(s);
  return <HeaderBar links={{ home: site.home, host: site.host, work: site.work, plugins: site.plugins, hq: HQ_URL, book: BOOK_URL }} />;
}
