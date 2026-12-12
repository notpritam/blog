import type { Metadata } from 'next';
import Link from 'next/link';
import { SkyHero } from '@/components/site/sky-hero';
import { getDb } from '@/lib/db/client';
import { listTags } from '@/lib/posts/queries';
import { pageMetadata } from '@/lib/seo/metadata';
import { tagTone } from '@/lib/tag-tone';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = pageMetadata('Tags', 'Every topic on the blog.', '/tags');

export default function TagsPage() {
  const tags = listTags(getDb());
  return (
    <>
      <SkyHero
        compact
        chip={`${tags.length} tags`}
        title={
          <>
            Browse by <em>tag</em>
          </>
        }
      />
      <div className="page-wide list-body">
        <ul className="blog-bar filters" aria-label="All tags">
          {tags.map((t) => (
            <li key={t.tag}>
              <Link href={`/tag/${encodeURIComponent(t.tag)}`} className="tb tb--sm tb--tertiary">
                <i className={`filters__dot topic--${tagTone(t.tag)}`} aria-hidden="true" />
                {t.tag}
                <span className="tb__count" aria-hidden="true">
                  {t.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
