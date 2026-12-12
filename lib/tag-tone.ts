/** The four pastel tones a tag chip can take (see .topic--* in app/globals.css). */
export const TONES = ['violet', 'mint', 'peach', 'peri'] as const;
export type Tone = (typeof TONES)[number];

/** Each tag keeps one tone everywhere it shows (the filter bar, the cards, the article), picked from its name. */
export function tagTone(tag: string): Tone {
  let h = 0;
  for (const ch of tag.toLowerCase()) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return TONES[h % TONES.length];
}
