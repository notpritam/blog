import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/json-ld';
import { FeaturedPost } from '@/components/posts/featured-post';
import { Pagination } from '@/components/posts/pagination';
import { PostGrid } from '@/components/posts/post-grid';
import { TagFilters } from '@/components/posts/tag-filters';
import { AccentTitle, ArrowRight, RssIcon } from '@/components/site/brand';
import { getDb } from '@/lib/db/client';
import { getFeatured, listPublished, listTags } from '@/lib/posts/queries';
import { websiteJsonLd } from '@/lib/seo/jsonld';
import { portfolioLinks } from '@/lib/site-links';
import { getSettings, siteUrl } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  const db = getDb();
  const s = getSettings(db);
  const featured = getFeatured(db);
  const { posts: rest, page, pages, total } = listPublished(db, { page: 1, perPage: Number(s.posts_per_page) || 10, excludeId: featured?.id });
  const count = total + (featured ? 1 : 0);
  return (
    <div className="page-wide">
      <JsonLd data={websiteJsonLd(s, siteUrl())} />
      <section className="intro intro--split">
        <div>
          <p className="eyebrow eyebrow--accent">Blog · {portfolioLinks(s).host}</p>
          <h1 className="intro__title"><AccentTitle text={s.site_title} /></h1>
        </div>
        <div>
          <p className="intro__lede">{s.site_tagline}</p>
          <div className="intro__actions">
            <a href="/rss.xml" className="tb tb--tertiary"><RssIcon /> Subscribe via RSS</a>
            <Link href="/about" className="tb tb--ghost">About Pritam <ArrowRight size={13} className="tb__arrow" /></Link>
          </div>
        </div>
      </section>
      <TagFilters tags={listTags(db)} total={count} />
      {featured ? <FeaturedPost post={featured} settings={s} /> : <div className="empty"><h2>No posts yet.</h2></div>}
      {rest.length > 0 && <PostGrid posts={rest} settings={s} />}
      {featured && <Pagination page={page} pages={pages} />}
    </div>
  );
}
