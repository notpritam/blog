import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Pagination } from '@/components/posts/pagination';
import { PostGrid } from '@/components/posts/post-grid';
import { SkyHero } from '@/components/site/sky-hero';
import { getDb } from '@/lib/db/client';
import { TagFilters } from '@/components/posts/tag-filters';
import { getFeatured, listPublished, listTags } from '@/lib/posts/queries';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  return { title: `Writing · page ${n}`, alternates: { canonical: `/page/${n}` }, robots: { index: true, follow: true } };
}

export default async function Paged({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const page = Number(n);
  if (!Number.isInteger(page) || page < 1) notFound();
  if (page === 1) permanentRedirect('/');
  const db = getDb();
  const s = getSettings(db);
  const featured = getFeatured(db);
  const { posts, pages, total } = listPublished(db, { page, perPage: Number(s.posts_per_page) || 10, excludeId: featured?.id });
  if (posts.length === 0) notFound();
  const count = total + (featured ? 1 : 0);
  return (
    <>
      <SkyHero
        compact
        chip={`Page ${page} of ${pages}`}
        title={
          <>
            Older <em>writing</em>
          </>
        }
      />
      <div className="page-wide list-body">
        <TagFilters tags={listTags(db)} total={count} />
        <p className="results-meta">
          <span>
            {count} {count === 1 ? 'post' : 'posts'}
          </span>
          <span>
            Newest first · page {page} of {pages}
          </span>
        </p>
        <PostGrid posts={posts} headingLevel="h2" />
        <Pagination page={page} pages={pages} />
      </div>
    </>
  );
}
