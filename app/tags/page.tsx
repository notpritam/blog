import type { Metadata } from 'next';
import Link from 'next/link';
import { getDb } from '@/lib/db/client';
import { listTags } from '@/lib/posts/queries';
import { pageMetadata } from '@/lib/seo/metadata';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = pageMetadata('Tags', 'Every topic on the blog.', '/tags');

export default function TagsPage() {
  const tags = listTags(getDb());
  return (
    <div className="page-wide">
      <section className="intro dashed-b">
        <div>
          <p className="eyebrow eyebrow--accent">{tags.length} topics</p>
          <h1 className="intro__title intro__title--sm">Browse by <em>tag</em></h1>
        </div>
      </section>
      <ul className="flex flex-wrap gap-2.5 py-8" aria-label="All tags">
        {tags.map((t) => (
          <li key={t.tag}>
            <Link href={`/tag/${encodeURIComponent(t.tag)}`} className="tb tb--tertiary">
              {t.tag}
              <span className="tb__count" aria-hidden="true">{t.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
