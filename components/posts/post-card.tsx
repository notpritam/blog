import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from '@/components/site/brand';
import { formatDate } from '@/lib/format';
import type { PostSummary } from '@/lib/posts/types';
import type { Settings } from '@/lib/settings';
import { AuthorChip } from './author-chip';

export function PostCard({ post, settings, headingLevel = 'h3' }: { post: PostSummary; settings: Settings; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className="post-card">
      {post.coverPath && (
        <Link href={`/${post.slug}`} aria-hidden="true" tabIndex={-1} className="post-card__cover">
          <Image src={post.coverPath} alt={post.coverAlt} width={604} height={321} sizes="(min-width: 1100px) 400px, (min-width: 720px) 50vw, 100vw" />
          <span className="post-card__arrow"><ArrowUpRight size={14} /></span>
        </Link>
      )}
      <div className="post-card__copy">
        <p className="post-card__meta">
          {post.tags[0] && <span>{post.tags[0]}</span>}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span>{post.readingMinutes} min</span>
        </p>
        <Heading className="post-card__title">
          <Link href={`/${post.slug}`}>{post.title}</Link>
        </Heading>
        <p className="post-card__desc">{post.subtitle || post.excerpt}</p>
        <div className="post-card__bottom">
          <div>
            <AuthorChip settings={settings} size={24} />
            <span className="post-card__read">Read <ArrowRight size={13} /></span>
          </div>
        </div>
      </div>
    </article>
  );
}
