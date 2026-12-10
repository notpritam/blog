import type { ReactNode } from 'react';

/**
 * The notpritam mark: a stem and the logical "not" sign (¬) that completes it into a P.
 * Read it either way: a P for Pritam, or "¬P", not-Pritam. Same drawing as notpritam.in.
 * The stem takes the current text colour; the ¬ takes --mark-not (ultramarine on paper, its lift on night).
 */
export function BrandMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <span className={`np-mark${className ? ` ${className}` : ''}`} aria-hidden="true">
      <svg viewBox="0 0 32 32" width={size} height={size} fill="none">
        <rect x="6" y="5" width="5.5" height="22" rx="1.4" fill="currentColor" />
        <path d="M14 5H23.2A3.3 3.3 0 0 1 26.5 8.3V20H21V10.5H14Z" fill="var(--mark-not, #2b3cf7)" />
      </svg>
    </span>
  );
}

/** The mark plus wordmark: "not" sits quiet so the name reads as ¬pritam. */
export function Wordmark({ size = 26 }: { size?: number }) {
  return (
    <>
      <BrandMark size={size} />
      <span className="np-brand__word">
        <span className="np-brand__not">not</span>pritam
      </span>
    </>
  );
}

/** A display title with its last word in the serif italic accent ("Pritam Sharma" → Pritam *Sharma*). */
export function AccentTitle({ text }: { text: string }): ReactNode {
  const at = text.trimEnd().lastIndexOf(' ');
  if (at < 0) return <em>{text}</em>;
  return (
    <>
      {text.slice(0, at + 1)}
      <em>{text.slice(at + 1)}</em>
    </>
  );
}

type IconProps = { size?: number; className?: string };

export function ArrowRight({ className, size = 14 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeft({ className, size = 14 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M11.5 7h-9M6 3.5 2.5 7 6 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className, size = 14 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M4 10 10 4M5 4h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ className, size = 16 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function RssIcon({ className, size = 15 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
      <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
      <circle cx="5" cy="19" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function LinkIcon({ className, size = 14 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </svg>
  );
}
