// About: The small pixel drawings that stand on the scenery: clouds, sparkles, the sun and the moon, and the four
// helpers from notpritam.in. Each is one empty element; its picture is a tiny generated image in app/pixel-art.css
// (drawn in lib/pixel/scenes.ts) that CSS scales up with hard edges. Styles: the SKY BANNER part of app/globals.css.
import type { CSSProperties } from 'react';
import { SPRITE_ORDER, type SpriteName } from '@/lib/pixel/names';

/** One of the four helpers. `size` is CSS pixels per art pixel (each helper is 14 art pixels square). */
export function Sprite({ name, size = 3, style }: { name: SpriteName; size?: number; style?: CSSProperties }) {
  return <i className={`px-sprite px-sprite--${name}`} style={{ '--s': `${size}px`, ...style } as CSSProperties} />;
}

const CLOUDS = [
  { x: '3%', y: '22%', size: 5, slow: true },
  { x: '57%', y: '18%', size: 4, slow: false },
  { x: '55%', y: '55%', size: 6, slow: true },
];
/** `wide` sparkles only show on a wide screen, where they are clear of the words. */
const SPARKLES = [
  { x: '46%', y: '24%', tone: 1, delay: 0.3, wide: false },
  { x: '66%', y: '40%', tone: 2, delay: 1.4, wide: true },
  { x: '92%', y: '60%', tone: 3, delay: 2.2, wide: false },
  { x: '80%', y: '15%', tone: 2, delay: 3.1, wide: false },
];

/**
 * What hangs in the sky over a list page's title: the sun by day and the moon by night (both are in the page; the
 * theme shows one), three drifting clouds and four sparkles. Positions are fixed, so every visit draws the same sky.
 */
export function SkyDecor() {
  return (
    <div className="px-decor" aria-hidden="true">
      <i className="px-sun" />
      <i className="px-moon" />
      {CLOUDS.map((c, i) => (
        <i key={`c${i}`} className={`px-cloud${c.slow ? ' px-cloud--slow' : ''}`} style={{ left: c.x, top: c.y, '--s': `${c.size}px`, animationDelay: `${-i * 7}s` } as CSSProperties} />
      ))}
      {SPARKLES.map((s, i) => (
        <i key={`s${i}`} className={`px-sparkle px-sparkle--${s.tone}${s.wide ? ' px-wide' : ''}`} style={{ left: s.x, top: s.y, animationDelay: `${s.delay}s` }} />
      ))}
    </div>
  );
}

/** The four helpers, hopping in turn on the meadow above the footer. */
export function MeadowSprites() {
  return (
    <div className="meadow__sprites">
      {SPRITE_ORDER.map((name, i) => (
        <Sprite key={name} name={name} style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
    </div>
  );
}

export { SPRITE_ORDER };
export type { SpriteName };
