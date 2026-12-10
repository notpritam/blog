import Image from 'next/image';
import Link from 'next/link';
import { AuthorChip } from '@/components/posts/author-chip';
import { ArrowLeft } from '@/components/site/brand';
import { formatDate } from '@/lib/format';
import type { PostFull } from '@/lib/posts/types';
import type { Settings } from '@/lib/settings';
import { ShareRow } from './share-row';

export function ArticleHeader({ post, settings, url }: { post: PostFull; settings: Settings; url: string }) {
  return (
    <header>
      <Link href="/" className="tb tb--sm tb--ghost -ml-3 mb-6"><ArrowLeft size={13} className="tb__arrow tb__arrow--back" /> All writing</Link>
      <p className="eyebrow">
        {post.tags[0] && <><Link href={`/tag/${encodeURIComponent(post.tags[0])}`} className="eyebrow--accent link-hover">{post.tags[0]}</Link><span> · </span></>}
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        <span> · {post.readingMinutes} min read</span>
      </p>
      <h1 className="h-display mt-5 text-[34px] font-medium leading-[1.08] tracking-[-0.036em] text-balance md:text-[48px]">{post.title}</h1>
      {post.subtitle && <p className="mt-5 max-w-[62ch] text-[19px] leading-[1.55] text-text-soft md:text-[20px]">{post.subtitle}</p>}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-line-soft py-3.5">
        <AuthorChip settings={settings} size={32} href="/about" />
        <ShareRow url={url} title={post.title} />
      </div>
      {post.coverPath && (
        <figure className="mt-10">
          <Image src={post.coverPath} alt={post.coverAlt} width={post.coverWidth ?? 1440} height={post.coverHeight ?? 810} sizes="(min-width: 1024px) 930px, 100vw" priority className="w-full rounded-[18px] border border-line-soft" />
        </figure>
      )}
    </header>
  );
}
