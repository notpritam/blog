import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Pagination } from '@/components/posts/pagination';
import { PostGrid } from '@/components/posts/post-grid';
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
  return (
    <div className="page-wide">
      <section className="intro">
        <div>
          <p className="eyebrow eyebrow--accent">Page {page} of {pages}</p>
          <h1 className="intro__title intro__title--sm">Older <em>writing</em></h1>
        </div>
      </section>
      <TagFilters tags={listTags(db)} total={total + (featured ? 1 : 0)} />
      <PostGrid posts={posts} settings={s} headingLevel="h2" />
      <Pagination page={page} pages={pages} />
    </div>
  );
}
