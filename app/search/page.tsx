import type { Metadata } from 'next';
import { PostGrid } from '@/components/posts/post-grid';
import { SearchForm } from '@/components/site/search-form';
import { SkyHero } from '@/components/site/sky-hero';
import { getDb } from '@/lib/db/client';
import { searchPublished } from '@/lib/posts/queries';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] ?? '' : raw ?? '').trim();
  const db = getDb();
  const results = q ? searchPublished(db, q) : [];
  return (
    <>
      <SkyHero
        compact
        chip="Search"
        title={
          <>
            Find a <em>story</em>
          </>
        }
      />
      <div className="page-wide list-body">
        <div className="blog-bar">
          <div className="min-w-0 flex-1">
            <SearchForm defaultValue={q} autoFocus large />
          </div>
        </div>
        {q && (
          <>
            <p className="results-meta" aria-live="polite">
              <span>
                {results.length} {results.length === 1 ? 'result' : 'results'} for “{q}”
              </span>
            </p>
            <PostGrid posts={results} headingLevel="h2" />
          </>
        )}
      </div>
    </>
  );
}
