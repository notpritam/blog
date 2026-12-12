// About: The blog's pixel art, drawn in code (no image files to keep in step with the palette). Two kinds. Scenery:
// the dithered sky behind the index header and the meadow above the footer, each for day and for night, with the same
// 4x4 ordered dither, colour stops and stepped hills as notpritam.in (portfolio app/pixel/art.tsx), painted once into
// tiny repeating tiles instead of a canvas. Drawings: the clouds, the sun and the moon, and the four helpers, each a
// small text grid. `npm run pixel:art` writes all of them into app/pixel-art.css as PNG data URIs (a few hundred bytes
// each); CSS scales each art pixel up with hard edges (image-rendering: pixelated). The page needs no script and no
// extra markup to show any of it.
import { crc32, deflateSync } from 'node:zlib';
import { SPRITE_ORDER, type SpriteName } from './names';

export type Stop = [at: number, colour: string];

/** A scene's pixels. Each entry is an index into `colours`; index 0 is transparent. */
export class Grid {
  readonly px: Uint8Array;
  readonly colours: string[] = ['transparent'];
  constructor(
    readonly w: number,
    readonly h: number,
  ) {
    this.px = new Uint8Array(w * h);
  }
  ink(colour: string) {
    const at = this.colours.indexOf(colour);
    return at >= 0 ? at : this.colours.push(colour) - 1;
  }
  set(x: number, y: number, colour: string) {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.px[y * this.w + x] = this.ink(colour);
  }
  rect(x: number, y: number, w: number, h: number, colour: string) {
    const c = this.ink(colour);
    for (let j = Math.max(0, y); j < Math.min(this.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(this.w, x + w); i++) this.px[j * this.w + i] = c;
  }
}

/** Ordered dithering: where on the 4x4 tile a pixel sits decides how early it flips to the next colour. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (x: number, y: number) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

/** The same picture every time: randomness from a seed. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The colour of row `fy` (0 to 1) in a dithered run of colour stops. */
function stopColour(stops: Stop[], fy: number, x: number, y: number) {
  if (fy <= stops[0][0]) return stops[0][1];
  const last = stops.length - 1;
  if (fy >= stops[last][0]) return stops[last][1];
  let i = 0;
  while (i < last - 1 && fy >= stops[i + 1][0]) i++;
  const f = (fy - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
  return f > bayer(x, y) ? stops[i + 1][1] : stops[i][1];
}

function sky(g: Grid, stops: Stop[]) {
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) g.set(x, y, stopColour(stops, y / g.h, x, y));
}

/**
 * Rolling ground under a stepped silhouette. Every wave fits the tile a whole number of times, so the tile repeats
 * sideways without a seam. Returns the silhouette.
 */
function hills(g: Grid, at: number, amp: number, seed: number, stops: Stop[]) {
  const turn = (Math.PI * 2) / g.w;
  const top: number[] = [];
  for (let x = 0; x < g.w; x++) {
    const sx = Math.floor(x / 2) * 2;
    const wave = Math.sin(sx * turn * 3 + seed) * 0.55 + Math.sin(sx * turn * 7 + seed * 2.1) * 0.3 + Math.sin(sx * turn + seed * 3.3) * 0.75;
    const y0 = Math.round(g.h * at + wave * amp);
    top.push(y0);
    for (let y = Math.max(0, y0); y < g.h; y++) g.set(x, y, stopColour(stops, y / g.h, x, y));
  }
  return top;
}

/** Dissolve the bottom of a scene into the surface below it: more and more pixels of `colour` from `from` to `to`. */
function dissolve(g: Grid, from: number, to: number, colour: string) {
  const y0 = Math.floor(g.h * from);
  const y1 = Math.max(y0 + 1, Math.floor(g.h * to));
  for (let y = y0; y < g.h; y++) {
    const f = Math.min(1, (y - y0) / (y1 - y0));
    for (let x = 0; x < g.w; x++) if (f >= 1 || f > bayer(x, y)) g.set(x, y, colour);
  }
}

const STAR_TINTS = ['#ffffff', '#cfd6ff', '#f4eed2', '#8f9be0', '#6c78c4', '#4d5aa8', '#4d5aa8'];
/** Stars between `from` and `upTo` of the height, thickest at the top. */
function stars(g: Grid, seed: number, count: number, from: number, upTo: number) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const y = Math.floor(g.h * (from + rnd() * rnd() * (upTo - from)));
    const x = Math.floor(rnd() * g.w);
    g.set(x, y, STAR_TINTS[Math.floor(rnd() * STAR_TINTS.length)]);
  }
}

/** Small round trees on a silhouette. `clear` keeps that many pixels either side of the middle free of them. */
function trees(g: Grid, top: number[], seed: number, clear: number, canopy: string, shade: string, trunk: string) {
  const rnd = seeded(seed);
  for (let x = 4; x < g.w - 6; x += 5 + Math.floor(rnd() * 9)) {
    if (Math.abs(x - g.w / 2) < clear || rnd() < 0.35) continue;
    const y = top[x] ?? 0;
    g.rect(x + 1, y - 2, 1, 3, trunk);
    g.rect(x - 1, y - 5, 5, 3, canopy);
    g.rect(x, y - 6, 3, 1, canopy);
    g.rect(x - 1, y - 3, 5, 1, shade);
  }
}

/** The page and footer surfaces the scenes rise from and settle into. Keep in step with --bg and --foot in globals.css. */
export const SURFACE = {
  day: { page: '#ffffff', foot: '#fafaf8' },
  night: { page: '#0e101c', foot: '#0a0c15' },
} as const;

/** Rows and columns of art pixels in each tile; globals.css multiplies these by the size of one art pixel. */
export const SKY_ROWS = 92;
export const HORIZON_ROWS = 26;
export const MEADOW_ROWS = 46;
export const LAND_COLS = 240;

/**
 * The sky behind the index header. It only changes from top to bottom, and the dither repeats every 4 pixels,
 * so a 4-pixel-wide strip repeated sideways is the whole sky. It starts as the page colour, behind the header.
 */
export function skyTile(night: boolean) {
  const g = new Grid(4, SKY_ROWS);
  const { page } = night ? SURFACE.night : SURFACE.day;
  sky(
    g,
    night
      ? [
          [0, page],
          [0.05, page],
          [0.3, '#0b0f2b'],
          [0.62, '#1a2052'],
          [0.82, '#293068'],
        ]
      : [
          [0, page],
          [0.05, page],
          [0.28, '#e2e9ff'],
          [0.5, '#d9e4ff'],
          [0.66, '#eee9f6'],
          [0.76, '#ffe2d3'],
          [0.84, '#ffd0ba'],
        ],
  );
  return g;
}

/**
 * Night only: stars on a clear tile that sits over the sky, centred on the page. The words keep to the near side of
 * the band, so the stars keep away from them: a thin row above the words, another just over the hills, and the whole
 * far side (where the moon hangs). On a phone the far side is off the screen and only the two rows show.
 */
export function starsTile() {
  const g = new Grid(LAND_COLS, SKY_ROWS);
  const rnd = seeded(41);
  const put = (x0: number, x1: number, y0: number, y1: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const x = Math.floor(g.w * (x0 + rnd() * (x1 - x0)));
      const y = Math.floor(g.h * (y0 + rnd() * (y1 - y0)));
      g.set(x, y, STAR_TINTS[Math.floor(rnd() * STAR_TINTS.length)]);
    }
  };
  put(0, 1, 0.1, 0.17, 34);
  put(0, 0.64, 0.73, 0.79, 12);
  put(0.64, 1, 0.17, 0.79, 64);
  return g;
}

/** The strip of hills at the foot of the sky: clear above the hilltops, crumbling into the page below. */
export function horizonTile(night: boolean) {
  const g = new Grid(LAND_COLS, HORIZON_ROWS);
  if (night) {
    const far = hills(g, 0.36, 2, 1.9, [
      [0, '#24555a'],
      [1, '#24555a'],
    ]);
    trees(g, far, 11, 0, '#2f6c6a', '#1f4c4e', '#122c2e');
    hills(g, 0.58, 1.8, 5.1, [
      [0.56, '#1d4547'],
      [1, '#163638'],
    ]);
    dissolve(g, 0.74, 0.94, SURFACE.night.page);
    return g;
  }
  const far = hills(g, 0.36, 2, 1.9, [
    [0, '#cde8c4'],
    [1, '#cde8c4'],
  ]);
  trees(g, far, 11, 0, '#8fcf9a', '#66b27a', '#b08a6e');
  hills(g, 0.58, 1.8, 5.1, [
    [0.56, '#b4dfa9'],
    [0.8, '#9fd49a'],
    [1, '#7fc387'],
  ]);
  dissolve(g, 0.74, 0.94, SURFACE.day.page);
  return g;
}

/** The strip above the footer: the page turns to sky, the sky to meadow, and the meadow crumbles into the footer. */
export function meadowTile(night: boolean) {
  const g = new Grid(LAND_COLS, MEADOW_ROWS);
  if (night) {
    const { page, foot } = SURFACE.night;
    sky(g, [
      [0, page],
      [0.05, page],
      [0.28, '#0b0f2b'],
      [0.5, '#293068'],
    ]);
    stars(g, 23, 46, 0.1, 0.46);
    const far = hills(g, 0.5, 2.2, 0.7, [
      [0, '#24555a'],
      [1, '#24555a'],
    ]);
    trees(g, far, 19, 30, '#2f6c6a', '#1f4c4e', '#122c2e');
    hills(g, 0.63, 1.8, 3.9, [
      [0.63, '#1d4547'],
      [0.94, '#163638'],
    ]);
    dissolve(g, 0.84, 0.97, foot);
    return g;
  }
  const { page, foot } = SURFACE.day;
  sky(g, [
    [0, page],
    [0.05, page],
    [0.26, '#d9e4ff'],
    [0.42, '#ffdccb'],
    [0.5, '#ffc9b0'],
  ]);
  const far = hills(g, 0.5, 2.2, 0.7, [
    [0, '#cde8c4'],
    [1, '#cde8c4'],
  ]);
  trees(g, far, 19, 30, '#8fcf9a', '#66b27a', '#b08a6e');
  hills(g, 0.63, 1.8, 3.9, [
    [0.63, '#b4dfa9'],
    [0.76, '#9fd49a'],
    [0.94, '#66b27a'],
  ]);
  dissolve(g, 0.84, 0.97, foot);
  return g;
}

/* ------------------------------------------------------------------ drawings */

/** A drawing as text: each letter is a colour from the palette, a dot is empty. */
type Drawing = { rows: string[]; palette: Record<string, string> };

function draw({ rows, palette }: Drawing) {
  const g = new Grid(rows[0].length, rows.length);
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) if (palette[row[x]]) g.set(x, y, palette[row[x]]);
  });
  return g;
}

/** The four helpers (see names.ts). Pritam's own drawings. */
const SPRITES: Record<SpriteName, Drawing> = {
  spark: {
    palette: { o: '#2b2f9e', a: '#4b50e6', b: '#7c82ff', k: '#14143c' },
    rows: [
      '......oo......',
      '.....oaao.....',
      '.....oaao.....',
      '....oabbao....',
      '.ooooabbaoooo.',
      'oaaaabbbbaaaao',
      'oabbkbbbbkbbao',
      'oabbkbbbbkbbao',
      'oaaaabbbbaaaao',
      '.ooooabbaoooo.',
      '....oabbao....',
      '.....oaao.....',
      '.....oaao.....',
      '......oo......',
    ],
  },
  shell: {
    palette: { o: '#a8492a', a: '#f47b52', b: '#ffb592', k: '#5a2413', w: '#fff5ee' },
    rows: [
      '..............',
      '..............',
      '.oooooooooooo.',
      'oaaaaaaaaaaaao',
      'oawawaaaaaaaao',
      'oooooooooooooo',
      'obbbbbbbbbbbbo',
      'obbkbbbbbbkbbo',
      'obbkbbbbbbkbbo',
      'obbbbbbbbbbbbo',
      'obbbbbwwwbbbbo',
      'obbbbbbbbbbbbo',
      '.oooooooooooo.',
      '..oo......oo..',
    ],
  },
  lens: {
    palette: { o: '#0f6b54', a: '#34c79a', b: '#7fe3c2', k: '#0b3d31', w: '#eafff7' },
    rows: [
      '..............',
      '..............',
      '...oooo.......',
      '.ooobbooooooo.',
      'oaaaaaaaaaaaao',
      'oaaaoooooaawao',
      'oaaowwwwwoaaao',
      'oaaowkkkwoaaao',
      'oaaowkwkwoaaao',
      'oaaowkkkwoaaao',
      'oaaowwwwwoaaao',
      'oaaaoooooaaaao',
      '.oooooooooooo.',
      '..oo......oo..',
    ],
  },
  plug: {
    palette: { o: '#9a5b06', a: '#f5a524', b: '#ffcf6b', k: '#5c3503', w: '#fff3d1' },
    rows: [
      '..............',
      '...oo....oo...',
      '..oaao..oaao..',
      '..oaao..oaao..',
      '.oooooooooooo.',
      'oaaaaaaaaaaaao',
      'oabbkbbbbkbbao',
      'oabbkbbbbkbbao',
      'oabbbbbbbbbbao',
      'oaabbbwwbbbaao',
      '.oaaaaaaaaaao.',
      '..oooooooooo..',
      '.....oaao.....',
      '.....oooo.....',
    ],
  },
};

const CLOUD = [
  '........ooooo.......',
  '......oowwwwwoo.....',
  '.....owwwwwwwwwooo..',
  '..oooowwwwwwwwwwwwo.',
  '.owwwwwwwwwwwwwwwwwo',
  'owwwwwwwwwwwwwwwwwwo',
  'owwwwwwwwwwwwwwwwwwo',
  'oooooooooooooooooooo',
];
/** A round two-tone sun: a pale halo (h) around a warm core (c). */
const SUN = [
  '...hhhhhhh...',
  '.hhhccccchhh.',
  '.hccccccccch.',
  'hhccccccccchh',
  'hccccccccccch',
  'hccccccccccch',
  'hccccccccccch',
  'hccccccccccch',
  'hccccccccccch',
  'hhccccccccchh',
  '.hccccccccch.',
  '.hhhccccchhh.',
  '...hhhhhhh...',
];
const MOON = ['...mmmm...', '.mmmm.....', '.mmm......', 'mmm.......', 'mmm.......', 'mmm.......', 'mmmm......', '.mmmm...m.', '.mmmmmmmm.', '...mmmmm..'];

export const spriteTile = (name: SpriteName) => draw(SPRITES[name]);
/** An outlined cloud: white with a pale blue edge by day, deep indigo by night. */
export const cloudTile = (night: boolean) => draw({ rows: CLOUD, palette: night ? { o: '#39408a', w: '#1c2356' } : { o: '#cfdcff', w: '#ffffff' } });
export const sunTile = () => draw({ rows: SUN, palette: { h: '#fff3c4', c: '#ffe27a' } });
export const moonTile = () => draw({ rows: MOON, palette: { m: '#f4eed2' } });

/* ------------------------------------------------------------------ PNG */

function chunk(type: string, data: Buffer) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
}

/** A grid as an 8-bit palette PNG (a few hundred bytes for these tiles). */
export function toPng(g: Grid): Buffer {
  const head = Buffer.alloc(13);
  head.writeUInt32BE(g.w, 0);
  head.writeUInt32BE(g.h, 4);
  head.set([8, 3, 0, 0, 0], 8); // 8 bits, palette colour
  const palette = Buffer.alloc(g.colours.length * 3);
  g.colours.forEach((c, i) => {
    if (i > 0) palette.writeUIntBE(parseInt(c.slice(1), 16), i * 3, 3);
  });
  const rows = Buffer.alloc((g.w + 1) * g.h);
  for (let y = 0; y < g.h; y++) rows.set(g.px.subarray(y * g.w, (y + 1) * g.w), y * (g.w + 1) + 1);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', head),
    chunk('PLTE', palette),
    chunk('tRNS', Buffer.from([0])), // palette entry 0 is clear
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const uri = (g: Grid) => `url(data:image/png;base64,${toPng(g).toString('base64')})`;

/** The stylesheet `npm run pixel:art` writes to app/pixel-art.css. */
export function pixelArtCss(): string {
  return [
    '/* Generated by `npm run pixel:art` from lib/pixel/scenes.ts. Do not edit: change the scene and run it again. */',
    ':root {',
    `  --px-sky-day: ${uri(skyTile(false))};`,
    `  --px-sky-night: ${uri(skyTile(true))};`,
    `  --px-stars: ${uri(starsTile())};`,
    `  --px-horizon-day: ${uri(horizonTile(false))};`,
    `  --px-horizon-night: ${uri(horizonTile(true))};`,
    `  --px-meadow-day: ${uri(meadowTile(false))};`,
    `  --px-meadow-night: ${uri(meadowTile(true))};`,
    ...SPRITE_ORDER.map((name) => `  --px-${name}: ${uri(spriteTile(name))};`),
    `  --px-cloud-day: ${uri(cloudTile(false))};`,
    `  --px-cloud-night: ${uri(cloudTile(true))};`,
    `  --px-sun: ${uri(sunTile())};`,
    `  --px-moon: ${uri(moonTile())};`,
    `  --px-sky-rows: ${SKY_ROWS};`,
    `  --px-land-cols: ${LAND_COLS};`,
    `  --px-meadow-rows: ${MEADOW_ROWS};`,
    '}',
    '',
  ].join('\n');
}
