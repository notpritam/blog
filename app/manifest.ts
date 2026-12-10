import type { MetadataRoute } from 'next';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

export default function manifest(): MetadataRoute.Manifest {
  const settings = getSettings();
  return {
    name: settings.site_title + ' · Blog',
    short_name: settings.site_title,
    start_url: '/',
    display: 'browser',
    background_color: '#f6f5f0',
    theme_color: '#2b3cf7',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon.png', sizes: '64x64', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
