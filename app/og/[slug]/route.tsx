import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getDb } from '@/lib/db/client';
import { getPublishedBySlug } from '@/lib/posts/queries';
import { formatDate } from '@/lib/format';
import { getSettings, siteUrl } from '@/lib/settings';

export const dynamic = 'force-dynamic';

async function font(pkg: string, file: string) {
  return fs.readFile(path.join(process.cwd(), 'node_modules', pkg, 'files', file));
}

async function avatarDataUrl(): Promise<string | null> {
  try {
    const buf = await fs.readFile(path.join(process.cwd(), 'public', 'avatar.jpg'));
    return `data:image/jpeg;base64,${buf.toString('base64')}`;
  } catch { return null; }
}

let assets: Promise<{ sans: Buffer; mono: Buffer; serif: Buffer; avatar: string | null }> | null = null;
function loadAssets() {
  return (assets ??= Promise.all([
    font('@fontsource/geist-sans', 'geist-sans-latin-600-normal.woff'),
    font('@fontsource/geist-mono', 'geist-mono-latin-500-normal.woff'),
    font('@fontsource/instrument-serif', 'instrument-serif-latin-400-italic.woff'),
    avatarDataUrl(),
  ]).then(([sans, mono, serif, avatar]) => ({ sans, mono, serif, avatar }))
    .catch((e) => { assets = null; throw e; }));
}

/** "#2b3cf7" → "43,60,247", for the glow behind the card. Falls back to ultramarine. */
function rgb(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '43,60,247';
  const n = parseInt(m[1], 16);
  return `${n >> 16},${(n >> 8) & 255},${n & 255}`;
}

const NIGHT = '#0e101c';
const LIFT = '#98a3ff';

/** The night card: the ¬P mark on the night page colour, an ultramarine glow, the title in Geist. */
export async function GET(_req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug: raw } = await ctx.params;
  const slug = raw.replace(/\.png$/, '');
  const db = getDb();
  const s = getSettings(db);
  const post = slug === 'site' ? null : getPublishedBySlug(db, slug);
  if (slug !== 'site' && !post) return new Response('Not found', { status: 404 });

  const { sans, mono, serif, avatar } = await loadAssets();
  const title = post ? post.title : s.site_title;
  const eyebrow = post ? `${formatDate(post.publishedAt)}  ·  ${post.readingMinutes} MIN READ` : 'BLOG';
  const size = title.length > 90 ? 46 : title.length > 60 ? 54 : post ? 66 : 92;
  const host = new URL(siteUrl()).host;
  const glow = rgb(s.accent);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: NIGHT, backgroundImage: `radial-gradient(900px 520px at 88% 0%, rgba(${glow},0.46), rgba(14,16,28,0) 70%)`, color: '#ffffff', padding: '60px 72px', fontFamily: 'Geist' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'GeistMono', fontSize: 19, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg viewBox="0 0 32 32" width="44" height="44">
              <rect x="6" y="5" width="5.5" height="22" rx="1.4" fill="#ffffff" />
              <path d="M14 5H23.2A3.3 3.3 0 0 1 26.5 8.3V20H21V10.5H14Z" fill="#8f97ff" />
            </svg>
            <span>{host}</span>
          </div>
          <span>{eyebrow}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', fontSize: size, lineHeight: 1.08, fontWeight: 600, letterSpacing: '-0.035em', maxWidth: 1040 }}>
            {title}
            {!post && <span style={{ marginLeft: 22, fontFamily: 'InstrumentSerif', fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.02em', color: LIFT, fontSize: size * 1.06 }}>Blog</span>}
          </div>
          {!post && <div style={{ display: 'flex', fontSize: 27, lineHeight: 1.35, color: 'rgba(255,255,255,0.72)', maxWidth: 900 }}>{s.site_tagline}</div>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 26, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 25, color: 'rgba(255,255,255,0.92)' }}>
            {avatar && <img src={avatar} width={46} height={46} style={{ borderRadius: 999 }} alt="" />}
            <span>{s.author_name}</span>
          </div>
          <div style={{ display: 'flex', fontFamily: 'InstrumentSerif', fontStyle: 'italic', fontSize: 30, color: LIFT }}>{post ? 'Read the post' : 'Notes from figuring it out.'}</div>
        </div>
      </div>
    ),
    {
      width: 1200, height: 630,
      fonts: [
        { name: 'Geist', data: sans, weight: 600, style: 'normal' },
        { name: 'GeistMono', data: mono, weight: 500, style: 'normal' },
        { name: 'InstrumentSerif', data: serif, weight: 400, style: 'italic' },
      ],
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  );
}
