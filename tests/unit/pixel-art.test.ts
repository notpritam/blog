import fs from 'node:fs';
import path from 'node:path';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { SPRITE_ORDER } from '@/lib/pixel/names';
import { HORIZON_ROWS, LAND_COLS, MEADOW_ROWS, SKY_ROWS, SURFACE, cloudTile, horizonTile, meadowTile, pixelArtCss, skyTile, spriteTile, starsTile, toPng } from '@/lib/pixel/scenes';

/** Read back the size and the pixels (palette indexes) of a PNG made by toPng. */
function decode(png: Buffer) {
  expect(png.subarray(1, 4).toString('latin1')).toBe('PNG');
  const w = png.readUInt32BE(16);
  const h = png.readUInt32BE(20);
  let at = 8;
  let idat: Buffer = Buffer.alloc(0);
  while (at < png.length) {
    const len = png.readUInt32BE(at);
    const type = png.subarray(at + 4, at + 8).toString('latin1');
    if (type === 'IDAT') idat = png.subarray(at + 8, at + 8 + len);
    at += len + 12;
  }
  const raw = inflateSync(idat);
  expect(raw.length).toBe((w + 1) * h);
  return { w, h, raw };
}

describe('pixel scenery', () => {
  it('the committed stylesheet matches the scenes (run `npm run pixel:art` after changing them)', () => {
    const committed = fs.readFileSync(path.join(process.cwd(), 'app', 'pixel-art.css'), 'utf8');
    expect(committed).toBe(pixelArtCss());
  });

  it('writes valid palette PNGs of the stated size', () => {
    const sky = decode(toPng(skyTile(false)));
    expect([sky.w, sky.h]).toEqual([4, SKY_ROWS]);
    const meadow = decode(toPng(meadowTile(true)));
    expect([meadow.w, meadow.h]).toEqual([LAND_COLS, MEADOW_ROWS]);
    const horizon = decode(toPng(horizonTile(false)));
    expect([horizon.w, horizon.h]).toEqual([LAND_COLS, HORIZON_ROWS]);
  });

  it('the sky starts as the page colour, and its hills end as the page colour, so the band has no edge', () => {
    for (const night of [false, true]) {
      const page = (night ? SURFACE.night : SURFACE.day).page;
      const sky = skyTile(night);
      expect(new Set(sky.px.subarray(0, 4))).toEqual(new Set([sky.colours.indexOf(page)]));
      const land = horizonTile(night);
      expect(new Set(land.px.subarray(0, land.w))).toEqual(new Set([0])); // clear above the hilltops
      expect(new Set(land.px.subarray(land.px.length - land.w))).toEqual(new Set([land.colours.indexOf(page)]));
    }
  });

  it('the meadow starts as the page and ends as the footer', () => {
    for (const night of [false, true]) {
      const g = meadowTile(night);
      const { page, foot } = night ? SURFACE.night : SURFACE.day;
      expect(new Set(g.px.subarray(0, g.w))).toEqual(new Set([g.colours.indexOf(page)]));
      expect(new Set(g.px.subarray(g.px.length - g.w))).toEqual(new Set([g.colours.indexOf(foot)]));
    }
  });

  it('the helpers and the clouds are the sizes the stylesheet scales them from', () => {
    for (const name of SPRITE_ORDER) {
      const png = decode(toPng(spriteTile(name)));
      expect([png.w, png.h]).toEqual([14, 14]);
    }
    const cloud = decode(toPng(cloudTile(true)));
    expect([cloud.w, cloud.h]).toEqual([20, 8]);
  });

  it('stars sit on a clear tile', () => {
    const g = starsTile();
    const clear = g.px.filter((p) => p === 0).length;
    expect(clear).toBeGreaterThan(g.px.length * 0.98);
    expect(clear).toBeLessThan(g.px.length);
  });
});
