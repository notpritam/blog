// About: The band at the top of a list page (the index, a tag, search): a dithered pixel sky that follows day and
// night, drifting clouds and sparkles, a small pixel-type chip, the page's title, a lead line and its actions, over a
// strip of hills that crumbles into the page. Same band as notpritam.in's blog and plugins pages. The sky itself is
// three CSS background tiles (lib/pixel/scenes.ts), so it paints with the first frame and needs no script.
import type { ReactNode } from 'react';
import { SkyDecor, Sprite, SPRITE_ORDER } from '@/components/pixel/art';

export function SkyHero({
  chip,
  live = false,
  title,
  lead,
  actions,
  aside,
  before,
  compact = false,
}: {
  /** The small pixel-type label over the title, for example "12 POSTS". Keep it short. */
  chip?: ReactNode;
  /** A pulsing green dot before the chip's text. */
  live?: boolean;
  /** The page's <h1>. Wrap a phrase in <em> to set it in the accent colour. */
  title: ReactNode;
  lead?: ReactNode;
  /** Buttons and links under the lead (use the .tb recipes). */
  actions?: ReactNode;
  /** Something to stand on the far side of the sky on wide screens (hidden on narrow ones). */
  aside?: ReactNode;
  /** A line above the chip, such as a back link. */
  before?: ReactNode;
  /** A shorter band, for pages whose own content should start sooner. */
  compact?: boolean;
}) {
  return (
    <section className={`sky-hero${compact ? ' sky-hero--compact' : ''}${aside ? ' has-aside' : ''}`}>
      <div className="sky-hero__sky" aria-hidden="true">
        <SkyDecor />
      </div>
      <div className="page-wide sky-hero__in">
        <div className="sky-hero__copy">
          {before ? <div className="sky-hero__before">{before}</div> : null}
          {chip ? (
            <p className="px-chip">
              {live ? <i className="px-chip__dot" aria-hidden="true" /> : null}
              <span>{chip}</span>
            </p>
          ) : null}
          <h1 className="sky-hero__title">{title}</h1>
          {lead ? <p className="sky-hero__lead">{lead}</p> : null}
          {actions ? <div className="sky-hero__actions">{actions}</div> : null}
        </div>
        {aside ? <div className="sky-hero__aside">{aside}</div> : null}
      </div>
    </section>
  );
}

/** The four helpers hopping on the far side of the index's sky, over a small count. Decoration only. */
export function Crew({ posts, tags }: { posts: number; tags: number }) {
  return (
    <div className="crew" aria-hidden="true">
      <div className="crew__row">
        {SPRITE_ORDER.map((name, i) => (
          <Sprite key={name} name={name} size={4} style={{ animationDelay: `${i * -0.7}s` }} />
        ))}
      </div>
      <span className="px-stat">
        <b>{String(posts).padStart(2, '0')}</b> posts · {tags} tags
      </span>
    </div>
  );
}
