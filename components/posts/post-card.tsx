import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from '@/components/site/brand';
import { Kinetic } from '@/components/site/kinetic';
import { formatDate } from '@/lib/format';
import type { PostSummary } from '@/lib/posts/types';
import { tagTone } from '@/lib/tag-tone';

/**
 * One post: a kinetic card (the light follows the pointer, the card leans toward it) holding the cover in a rounded
 * frame, the tag chip, date and reading time, the title, a short description and a "Read story" line. The title's
 * link covers the whole card. `lead` is the large card that opens the index.
 */
export function PostCard({ post, headingLevel = 'h3', lead = false, priority = false }: { post: PostSummary; headingLevel?: 'h2' | 'h3'; lead?: boolean; priority?: boolean }) {
  const Heading = headingLevel;
  const tag = post.tags[0];
  return (
    <Kinetic as="article" className={`post-card${lead ? ' post-card--lead' : ''}`}>
      <div className="post-card__in">
        {post.coverPath && (
          <Link href={`/${post.slug}`} aria-hidden="true" tabIndex={-1} className="post-card__cover">
            <Image
              src={post.coverPath}
              alt={post.coverAlt}
              width={lead ? 960 : 640}
              height={lead ? 540 : 360}
              sizes={lead ? '(min-width: 981px) 770px, 100vw' : '(min-width: 981px) 370px, (min-width: 641px) 50vw, 100vw'}
              priority={priority}
              fetchPriority={priority ? 'high' : undefined}
            />
            <span className="post-card__open">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        )}
        <div className="post-card__copy">
          <p className="post-card__meta">
            {lead && post.featured ? <span className="pill">Featured</span> : null}
            {tag ? <span className={`topic topic--${tagTone(tag)}`}>{tag}</span> : null}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span className="post-card__read">{post.readingMinutes} min read</span>
          </p>
          <Heading className="post-card__title">
            <Link href={`/${post.slug}`}>{post.title}</Link>
          </Heading>
          <p className="post-card__desc">{post.subtitle || post.excerpt}</p>
          <span className="post-card__go" aria-hidden="true">
            Read story <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </Kinetic>
  );
}
