import Link from 'next/link';
import { ArrowRight } from '@/components/site/brand';
import { SearchForm } from '@/components/site/search-form';
import { tagTone } from '@/lib/tag-tone';

/**
 * The bar above a list of posts: "All writing" and the busiest tags as tactile keys (the current one is the dark
 * key; each tag carries its colour as a dot), and the search field on the right.
 */
export function TagFilters({ tags, total, active, limit = 6 }: { tags: { tag: string; count: number }[]; total: number; active?: string; limit?: number }) {
  const shown = tags.slice(0, limit);
  const current = active ? tags.find((t) => t.tag === active) : undefined;
  if (current && !shown.includes(current)) shown.push(current);
  return (
    <div className="blog-bar">
      <nav className="filters" aria-label="Browse by tag">
        <Link href="/" className={`tb tb--sm ${active ? 'tb--tertiary' : 'tb--primary'}`} aria-current={active ? undefined : 'page'}>
          All writing
          <span className="tb__count">{total}</span>
        </Link>
        {shown.map((t) => (
          <Link key={t.tag} href={`/tag/${encodeURIComponent(t.tag)}`} className={`tb tb--sm ${t.tag === active ? 'tb--primary' : 'tb--tertiary'}`} aria-current={t.tag === active ? 'page' : undefined}>
            <i className={`filters__dot topic--${tagTone(t.tag)}`} aria-hidden="true" />
            {t.tag}
            <span className="tb__count">{t.count}</span>
          </Link>
        ))}
        {tags.length > shown.length && (
          <Link href="/tags" className="tb tb--sm tb--ghost">
            All tags <ArrowRight size={13} className="tb__arrow" />
          </Link>
        )}
      </nav>
      <SearchForm placeholder="Find a story…" />
    </div>
  );
}
