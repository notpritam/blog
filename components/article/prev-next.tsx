import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/site/brand';
import type { PostSummary } from '@/lib/posts/types';

const card = 'group block h-full rounded-[16px] border border-line-soft bg-card p-5 transition-[border-color,box-shadow,translate] duration-200 hover:border-[rgba(var(--accent-rgb),0.4)] hover:shadow-[var(--card-lift)] active:translate-y-px';

export function PrevNext({ older, newer }: { older: PostSummary | null; newer: PostSummary | null }) {
  if (!older && !newer) return null;
  return (
    <nav aria-label="Adjacent posts" className="mt-16 grid gap-4 md:grid-cols-2">
      <div>{newer && (
        <Link href={`/${newer.slug}`} rel="next" className={card}>
          <span className="eyebrow flex items-center gap-1.5"><ArrowLeft size={12} /> Newer</span>
          <span className="h-display mt-2.5 block text-[17px] font-medium leading-[1.3] group-hover:text-accent">{newer.title}</span>
        </Link>
      )}</div>
      <div>{older && (
        <Link href={`/${older.slug}`} rel="prev" className={`${card} md:text-right`}>
          <span className="eyebrow flex items-center gap-1.5 md:justify-end">Older <ArrowRight size={12} /></span>
          <span className="h-display mt-2.5 block text-[17px] font-medium leading-[1.3] group-hover:text-accent">{older.title}</span>
        </Link>
      )}</div>
    </nav>
  );
}
