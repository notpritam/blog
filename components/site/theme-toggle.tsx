'use client';
import { useEffect, useState } from 'react';

/**
 * Day and night. The choice is written on <html> as data-theme (light or dark) and kept in this browser under
 * `theme`, and under `np-theme` (day or night), the name notpritam.in uses. Both icons are in the page and the theme
 * shows one, so the button is right from the first paint.
 */
export function ThemeToggle() {
  const [night, setNight] = useState<boolean | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setNight(root.dataset.theme === 'dark');
    read();
    const seen = new MutationObserver(read);
    seen.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    // Another tab changed it: follow.
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'theme' && (e.newValue === 'dark' || e.newValue === 'light')) root.dataset.theme = e.newValue;
    };
    window.addEventListener('storage', onStorage);
    return () => {
      seen.disconnect();
      window.removeEventListener('storage', onStorage);
    };
  }, []);
  function toggle() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
      localStorage.setItem('np-theme', next === 'dark' ? 'night' : 'day');
    } catch {
      /* private mode: the choice lasts for this visit */
    }
  }
  return (
    <button type="button" onClick={toggle} className="tb tb--tertiary tb--icon np-theme" aria-label={night ? 'Switch to day' : 'Switch to night'} title={night ? 'Switch to day' : 'Switch to night'}>
      <svg className="np-theme__sun" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="3.6" />
        <path d="M10 2.2v1.9M10 15.9v1.9M2.2 10h1.9M15.9 10h1.9M4.5 4.5l1.3 1.3M14.2 14.2l1.3 1.3M4.5 15.5l1.3-1.3M14.2 5.8l1.3-1.3" />
      </svg>
      <svg className="np-theme__moon" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M16.5 11.7A7 7 0 0 1 8.3 3.5a7 7 0 1 0 8.2 8.2Z" />
      </svg>
    </button>
  );
}
