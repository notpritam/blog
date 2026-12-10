import Link from 'next/link';
import { ArrowRight } from '@/components/site/brand';
import { SearchForm } from '@/components/site/search-form';

export const dynamic = 'force-dynamic';

export default function NotFound() {
  return (
    <div className="page py-24">
      <p className="eyebrow eyebrow--accent">404</p>
      <h1 className="intro__title intro__title--sm">That page <em>isn’t here.</em></h1>
      <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.65] text-text-soft">It may have moved, or the link was wrong. Try a search, or go back to the writing.</p>
      <div className="mt-8 max-w-[480px]"><SearchForm /></div>
      <div className="mt-5"><Link href="/" className="tb tb--primary">All writing <ArrowRight size={13} className="tb__arrow" /></Link></div>
    </div>
  );
}
