import Link from 'next/link';
import { SearchForm } from '@/components/site/search-form';

/**
 * The filter bar above a list of posts: "All writing" plus the busiest tags as a segmented
 * control (the current one lifts as a white key), and the search field on the right.
 */
export function TagFilters({ tags, total, active, limit = 6 }: { tags: { tag: string; count: number }[]; total: number; active?: string; limit?: number }) {
  const shown = tags.slice(0, limit);
  const current = active ? tags.find((t) => t.tag === active) : undefined;
  if (current && !shown.includes(current)) shown.push(current);
  return (
    <div className="controls">
      <nav className="filters" aria-label="Browse by tag">
        <Link href="/" aria-current={active ? undefined : 'page'}>
          All writing
          <span>{total}</span>
        </Link>
        {shown.map((t) => (
          <Link key={t.tag} href={`/tag/${encodeURIComponent(t.tag)}`} aria-current={t.tag === active ? 'page' : undefined}>
            {t.tag}
            <span>{t.count}</span>
          </Link>
        ))}
        {tags.length > shown.length && <Link href="/tags">All tags</Link>}
      </nav>
      <SearchForm placeholder="Find a story…" />
    </div>
  );
}
