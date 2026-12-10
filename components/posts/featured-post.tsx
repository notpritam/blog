import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@/components/site/brand';
import { formatDate } from '@/lib/format';
import type { PostSummary } from '@/lib/posts/types';
import type { Settings } from '@/lib/settings';
import { AuthorChip } from './author-chip';

export function FeaturedPost({ post, settings }: { post: PostSummary; settings: Settings }) {
  return (
    <article className="post-card featured">
      {post.coverPath && (
        <Link href={`/${post.slug}`} aria-hidden="true" tabIndex={-1} className="post-card__cover">
          <Image src={post.coverPath} alt={post.coverAlt} width={640} height={340} sizes="(min-width: 860px) 640px, 100vw" priority />
        </Link>
      )}
      <div className="post-card__copy">
        <p className="post-card__meta items-center">
          {post.featured ? <span className="pill">Featured</span> : post.tags[0] ? <span>{post.tags[0]}</span> : null}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingMinutes} min</span>
        </p>
        <h2 className="post-card__title">
          <Link href={`/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="post-card__desc">{post.subtitle || post.excerpt}</p>
        <div className="post-card__bottom">
          <div>
            <AuthorChip settings={settings} />
            <span className="tb tb--sm tb--primary" aria-hidden="true">Read the post <ArrowRight size={13} className="tb__arrow" /></span>
          </div>
        </div>
      </div>
    </article>
  );
}
