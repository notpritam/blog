'use client';
// About: The "kinetic" card from notpritam.in (portfolio app/pixel/kinetic.tsx): a light follows the pointer across a
// card and along its border, and the card leans a few degrees toward the pointer on a spring. This writes the
// pointer's place onto the element as custom properties (--kx and --ky from -1 to 1, sprung; --mx and --my in pixels;
// --tm, how far this card may lean) and the .kin recipe in app/globals.css does the rest. Nothing runs without a
// mouse, or when less motion is asked for; the card still lifts on hover through CSS alone.
import { createElement, useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function Kinetic({ as = 'div', className = '', children, ...rest }: { as?: 'div' | 'article' | 'section' | 'li'; children: ReactNode } & HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let last = 0;
    let over = false;
    let rect: DOMRect | null = null;
    let px = 0.5;
    let py = 0.5;
    const k = { x: 0, y: 0, vx: 0, vy: 0 };
    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.032, (now - last) / 1000) : 0.016;
      last = now;
      const tx = over ? px * 2 - 1 : 0;
      const ty = over ? py * 2 - 1 : 0;
      // A slightly underdamped spring: it overshoots a touch, which is what makes the card feel held, not dragged.
      k.vx += ((tx - k.x) * 170 - k.vx * 21) * dt;
      k.vy += ((ty - k.y) * 170 - k.vy * 21) * dt;
      k.x += k.vx * dt;
      k.y += k.vy * dt;
      el.style.setProperty('--kx', k.x.toFixed(4));
      el.style.setProperty('--ky', k.y.toFixed(4));
      if (over && rect) {
        el.style.setProperty('--mx', `${(px * rect.width).toFixed(1)}px`);
        el.style.setProperty('--my', `${(py * rect.height).toFixed(1)}px`);
      }
      const resting = Math.abs(tx - k.x) < 0.002 && Math.abs(ty - k.y) < 0.002 && Math.abs(k.vx) < 0.01 && Math.abs(k.vy) < 0.01;
      if (!resting) raf = requestAnimationFrame(frame);
      else {
        last = 0;
        if (!over) {
          k.x = k.y = k.vx = k.vy = 0;
          el.style.removeProperty('--kx');
          el.style.removeProperty('--ky');
        }
      }
    };
    const poke = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const measure = () => {
      rect = el.getBoundingClientRect();
      // A wide card leans less than a narrow one, so both move about the same distance at their edges.
      el.style.setProperty('--tm', Math.min(4, Math.max(1.1, 1500 / rect.width)).toFixed(2));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      over = true;
      if (!rect) measure();
      if (!rect) return;
      px = clamp01((e.clientX - rect.left) / rect.width);
      py = clamp01((e.clientY - rect.top) / rect.height);
      poke();
    };
    const leave = () => {
      over = false;
      rect = null;
      poke();
    };
    const stale = () => {
      rect = null;
    };
    el.addEventListener('pointerenter', move);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', stale, { passive: true });
    window.addEventListener('resize', stale);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', move);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', stale);
      window.removeEventListener('resize', stale);
      for (const name of ['--kx', '--ky', '--mx', '--my', '--tm']) el.style.removeProperty(name);
    };
  }, []);
  // The border light is the last child.
  return createElement(as, { ...rest, ref, className: `kin ${className}` }, children, <span key="kin-edge" className="kin__edge" aria-hidden="true" />);
}
