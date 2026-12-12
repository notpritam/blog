import Link from 'next/link';
import { ArrowLeft, ArrowRight } from '@/components/site/brand';

export function Pagination({ page, pages, basePath = '/page' }: { page: number; pages: number; basePath?: string }) {
  if (pages <= 1) return null;
  const newer = page > 1 ? (page === 2 ? '/' : `${basePath}/${page - 1}`) : null;
  const older = page < pages ? `${basePath}/${page + 1}` : null;
  return (
    <nav aria-label="Pagination" className="pagination">
      <span>{newer && <Link href={newer} className="tb tb--tertiary" rel="prev"><ArrowLeft size={13} className="tb__arrow tb__arrow--back" /> Newer posts</Link>}</span>
      <span className="pagination__at">Page {page} of {pages}</span>
      <span>{older && <Link href={older} className="tb tb--tertiary" rel="next">Older posts <ArrowRight size={13} className="tb__arrow" /></Link>}</span>
    </nav>
  );
}
