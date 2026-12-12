import Image from 'next/image';
import Link from 'next/link';
import { AuthorChip } from '@/components/posts/author-chip';
import { ArrowLeft } from '@/components/site/brand';
import { formatDate } from '@/lib/format';
import type { PostFull } from '@/lib/posts/types';
import type { Settings } from '@/lib/settings';
import { tagTone } from '@/lib/tag-tone';
import { ShareRow } from './share-row';

export function ArticleHeader({ post, settings, url }: { post: PostFull; settings: Settings; url: string }) {
  const tag = post.tags[0];
  return (
    <header>
      <Link href="/" className="tb tb--sm tb--ghost -ml-3 mb-6">
        <ArrowLeft size={13} className="tb__arrow tb__arrow--back" /> All writing
      </Link>
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[11.5px] tracking-[0.03em] text-meta">
        {tag && (
          <Link href={`/tag/${encodeURIComponent(tag)}`} className={`topic topic--${tagTone(tag)}`}>
            {tag}
          </Link>
        )}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes} min read</span>
      </p>
      <h1 className="h-display mt-5 text-[34px] font-[650] leading-[1.06] tracking-[-0.045em] text-balance md:text-[50px]">{post.title}</h1>
      {post.subtitle && <p className="mt-5 max-w-[62ch] text-[19px] leading-[1.55] text-text-soft md:text-[20px]">{post.subtitle}</p>}
      <div className="share-bar mt-7">
        <AuthorChip settings={settings} size={32} href="/about" />
        <ShareRow url={url} title={post.title} />
      </div>
      {post.coverPath && (
        <figure className="mt-8">
          <Image
            src={post.coverPath}
            alt={post.coverAlt}
            width={post.coverWidth ?? 1440}
            height={post.coverHeight ?? 810}
            sizes="(min-width: 1024px) 930px, 100vw"
            priority
            className="w-full rounded-[24px] shadow-[0_0_0_1px_var(--line)]"
          />
        </figure>
      )}
    </header>
  );
}
