import type { Settings } from '@/lib/settings';

/** Where the blog points on the rest of the publication. The portfolio host comes from settings (author_url). */
export const HQ_URL = 'https://runswithhq.com';
export const BOOK_URL = 'https://runswithhq.com/book';

export function portfolioLinks(s: Pick<Settings, 'author_url'>) {
  const home = s.author_url.replace(/\/$/, '');
  return {
    home,
    host: new URL(home).host.replace(/^www\./, ''),
    work: `${home}/#projects`,
    plugins: `${home}/plugins`,
  };
}
