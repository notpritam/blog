import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif, JetBrains_Mono, Silkscreen } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { rootMetadata } from '@/lib/seo/metadata';
import { SETTING_DEFAULTS, getSettings } from '@/lib/settings';
import './globals.css';

// The same faces as notpritam.in: Geist for text and display, Geist Mono for labels, Silkscreen for the pixel-type
// chips ("12 POSTS"), Instrument Serif italic for pull quotes. JetBrains Mono is for code blocks. A face only
// downloads on a page that uses it. None is preloaded, which keeps LCP off the font path: text paints at once in the
// size-matched fallback and swaps to the real face. (`optional` would hold CLS at zero, but a first-time visitor then
// never sees the brand faces.)
const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap', preload: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-instrument-serif', display: 'swap', preload: false });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', preload: false });
const code = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono', display: 'swap', preload: false });
const pixel = Silkscreen({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-pixel', display: 'swap', preload: false });

// Runs before the first paint, so a visitor who chose night never sees a flash of day. The saved choice wins: `theme`
// (light or dark), then `np-theme` (day or night, the name notpritam.in uses); with neither, the device's preference.
const THEME_INIT = `(function(){var t;try{t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){var n=localStorage.getItem('np-theme');t=n==='night'?'dark':n==='day'?'light':''}}catch(e){}if(!t){try{t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){t='light'}}document.documentElement.dataset.theme=t})()`;

// Without scripts the header never learns the page has scrolled, so it wears its frosted bar from the start.
const NO_JS = `.np-head__bar{background:color-mix(in srgb,var(--bg) 76%,transparent);box-shadow:0 0 0 1px var(--line-soft),var(--glass-shadow);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5)}`;

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0e101c' },
  ],
};

export function generateMetadata(): Metadata {
  return rootMetadata(getSettings());
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable} ${code.variable} ${pixel.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <noscript>
          <style>{NO_JS}</style>
        </noscript>
        {settings.accent !== SETTING_DEFAULTS.accent && <style>{`:root{--accent:${settings.accent}}`}</style>}
      </head>
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader settings={settings} />
        <main id="main">{children}</main>
        <SiteFooter settings={settings} />
      </body>
    </html>
  );
}
