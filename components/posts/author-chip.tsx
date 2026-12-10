import Image from 'next/image';
import Link from 'next/link';
import type { Settings } from '@/lib/settings';

export function AuthorChip({ settings: s, size = 28, href }: { settings: Settings; size?: number; href?: string }) {
  const inner = (
    <>
      <Image src={s.author_avatar} alt="" width={size} height={size} />
      <span>{s.author_name}</span>
    </>
  );
  return href ? <Link href={href} className="author-chip">{inner}</Link> : <span className="author-chip">{inner}</span>;
}
