import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { rootMetadata } from '@/lib/seo/metadata';
import { SETTING_DEFAULTS, getSettings } from '@/lib/settings';
import './globals.css';

// The same faces as notpritam.in: Geist for text and display, Instrument Serif italic for the accent word,
// Geist Mono for labels. JetBrains Mono stays for code blocks and only downloads on pages that have one.
// None is preloaded, which keeps LCP off the font path: text paints at once in the size-matched fallback and
// swaps to the real face. (`optional` would hold CLS at zero, but a first-time visitor then never sees the brand faces.)
const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap', preload: false });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-instrument-serif', display: 'swap', preload: false });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', preload: false });
const code = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains-mono', display: 'swap', preload: false });

const THEME_INIT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export const dynamic = 'force-dynamic';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#090a0e' },
  ],
};

export function generateMetadata(): Metadata {
  return rootMetadata(getSettings());
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable} ${code.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {settings.accent !== SETTING_DEFAULTS.accent && <style>{`:root{--accent:${settings.accent}}`}</style>}
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader settings={settings} />
        <main id="main">{children}</main>
        <SiteFooter settings={settings} />
      </body>
    </html>
  );
}
