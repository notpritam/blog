import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/site/brand';
import type { PostSummary } from '@/lib/posts/types';

export function PrevNext({ older, newer }: { older: PostSummary | null; newer: PostSummary | null }) {
  if (!older && !newer) return null;
  return (
    <nav aria-label="Adjacent posts" className="adjacent mt-16">
      <div>
        {newer && (
          <Link href={`/${newer.slug}`} rel="next">
            <span className="eyebrow flex items-center gap-1.5">
              <ArrowLeft size={12} /> Newer
            </span>
            <span>{newer.title}</span>
          </Link>
        )}
      </div>
      <div>
        {older && (
          <Link href={`/${older.slug}`} rel="prev" className="md:text-right">
            <span className="eyebrow flex items-center gap-1.5 md:justify-end">
              Older <ArrowRight size={12} />
            </span>
            <span>{older.title}</span>
          </Link>
        )}
      </div>
    </nav>
  );
}
