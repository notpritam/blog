import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/json-ld';
import { Pagination } from '@/components/posts/pagination';
import { PostGrid } from '@/components/posts/post-grid';
import { TagFilters } from '@/components/posts/tag-filters';
import { AccentTitle, ArrowRight, RssIcon } from '@/components/site/brand';
import { Crew, SkyHero } from '@/components/site/sky-hero';
import { getDb } from '@/lib/db/client';
import { shortDate } from '@/lib/format';
import { getFeatured, listPublished, listTags } from '@/lib/posts/queries';
import { websiteJsonLd } from '@/lib/seo/jsonld';
import { getSettings, siteUrl } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const db = getDb();
  const s = getSettings(db);
  const featured = getFeatured(db);
  const { posts: rest, page, pages, total } = listPublished(db, { page: 1, perPage: Number(s.posts_per_page) || 10, excludeId: featured?.id });
  const count = total + (featured ? 1 : 0);
  const posts = featured ? [featured, ...rest] : rest;
  const tags = listTags(db);
  const latest = posts.reduce((at, p) => (p.publishedAt > at ? p.publishedAt : at), '');
  return (
    <>
      <JsonLd data={websiteJsonLd(s, siteUrl())} />
      <SkyHero
        live
        chip={
          <>
            {count} {count === 1 ? 'post' : 'posts'}
            {latest ? <span className="px-chip__more"> · latest {shortDate(latest)}</span> : null}
          </>
        }
        title={<AccentTitle text={s.site_title} />}
        lead={s.site_tagline}
        actions={
          <>
            <a href="/rss.xml" className="tb tb--primary tb--lg">
              <RssIcon size={16} /> Subscribe via RSS
            </a>
            <Link href="/about" className="tb tb--tertiary tb--lg">
              About Pritam <ArrowRight size={14} className="tb__arrow" />
            </Link>
          </>
        }
        aside={<Crew posts={count} tags={tags.length} />}
      />
      <div className="page-wide list-body">
        <TagFilters tags={tags} total={count} />
        <p className="results-meta">
          <span>
            {count} {count === 1 ? 'post' : 'posts'}
          </span>
          <span>Newest first{pages > 1 ? ` · page ${page} of ${pages}` : ''}</span>
        </p>
        {posts.length > 0 ? (
          <PostGrid posts={posts} headingLevel="h2" lead />
        ) : (
          <div className="empty">
            <h2>No posts yet.</h2>
          </div>
        )}
        {featured && <Pagination page={page} pages={pages} />}
      </div>
    </>
  );
}
