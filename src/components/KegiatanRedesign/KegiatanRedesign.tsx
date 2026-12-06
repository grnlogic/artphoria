'use client';

import { useEffect, useRef } from 'react';
import { kegiatanMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './KegiatanRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => 1 - (1 - t) ** 3;

export function KegiatanRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(s: string) => root.querySelector<T>(s);
    const all = <T extends Element>(s: string) => [...root.querySelectorAll<T>(s)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: Array<() => void> = [];
    const on = (target: EventTarget | null, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener);
      cleanups.push(() => target?.removeEventListener(type, listener));
    };

    all<HTMLElement>('.hero .ln').forEach(line => line.classList.add('in'));
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    }), { threshold: .12 });
    all<HTMLElement>('.reveal, .ft .big').forEach(el => reveal.observe(el));
    cleanups.push(() => reveal.disconnect());

    const theme = one<HTMLButtonElement>('#theme');
    on(theme, 'click', () => {
      const dark = root.dataset.theme !== 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      one<SVGCircleElement>('#sun')?.setAttribute('r', dark ? '7' : '4.2');
      const rays = one<SVGPathElement>('#rays');
      if (rays) rays.style.opacity = dark ? '0' : '1';
      theme?.setAttribute('aria-label', dark ? 'Gunakan tema terang' : 'Gunakan tema gelap');
    });
    const menu = one<HTMLButtonElement>('#menu-toggle');
    const links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach(link => on(link, 'click', () => {
      links?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    const rows = all<HTMLElement>('.prow');
    let rowIndex = 0, rowHover = false, rowTime = performance.now();
    const setRow = (index: number) => {
      rowIndex = index;
      rows.forEach((row, i) => {
        row.classList.toggle('on', i === index);
        row.setAttribute('aria-expanded', String(i === index));
      });
    };
    setRow(0);
    rows.forEach((row, i) => {
      on(row, 'mouseenter', () => { rowHover = true; setRow(i); });
      on(row, 'focus', () => { rowHover = true; setRow(i); });
      on(row, 'click', () => setRow(i));
      on(row, 'keydown', event => {
        const key = (event as KeyboardEvent).key;
        if (key === 'Enter' || key === ' ') { event.preventDefault(); setRow(i); }
      });
    });
    on(one('#prows'), 'mouseleave', () => { rowHover = false; rowTime = performance.now(); });
    on(one('#prows'), 'focusout', () => { rowHover = false; rowTime = performance.now(); });
    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = one<HTMLElement>(id);
      if (!target) return;
      event.preventDefault();
      const row = rows.indexOf(target);
      if (row >= 0) setRow(row);
      scrollTo({ top: target.getBoundingClientRect().top + scrollY - 110, behavior: reduced ? 'instant' : 'smooth' });
    }));

    let mx = innerWidth / 2, my = innerHeight / 2, sx = mx, sy = my;
    on(window, 'mousemove', event => { mx = (event as MouseEvent).clientX; my = (event as MouseEvent).clientY; });
    const cursor = one<HTMLElement>('#cur');
    on(root, 'mouseover', event => cursor?.classList.toggle('big', !!(event.target as Element).closest('.sc,.stage,.prow')));
    all<HTMLElement>('[data-mag]').forEach(button => {
      on(button, 'mousemove', event => {
        if (reduced) return;
        const e = event as MouseEvent, r = button.getBoundingClientRect();
        button.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .28}px,${(e.clientY - r.top - r.height / 2) * .4}px)`;
      });
      on(button, 'mouseleave', () => { button.style.transform = ''; });
    });
    const paint = ['#57438a', '#d8517f', '#3fa39b', '#f4d54e', '#ee8f2a', '#4e9e6e', '#2a68b0'];
    on(root, 'click', event => {
      const e = event as MouseEvent;
      if (reduced || (e.target as Element).closest('button,a,.prow')) return;
      const color = paint[Math.floor(Math.random() * paint.length)];
      for (let i = 0; i < 7; i++) {
        const drop = document.createElement('div'), size = i ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
        drop.style.cssText = `position:fixed;z-index:100;pointer-events:none;border-radius:50%;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px;background:${color}`;
        root.append(drop);
        const angle = Math.random() * Math.PI * 2, distance = i ? 40 + Math.random() * 90 : 0;
        drop.animate([
          { transform: 'translate(0,0) scale(.1)', opacity: .95 },
          { transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(1)`, opacity: .85, offset: .4 },
          { transform: `translate(${Math.cos(angle) * distance * 1.2}px,${Math.sin(angle) * distance * 1.2 + 30}px) scale(${i ? .4 : 1.5})`, opacity: 0 },
        ], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => drop.remove();
      }
    });

    const stage = one<HTMLElement>('#stage'), spot = one<HTMLElement>('#spot');
    let targetX = .5, targetY = .45, spotX = .5, spotY = .45;
    on(stage, 'mousemove', event => {
      const e = event as MouseEvent, r = stage!.getBoundingClientRect();
      targetX = (e.clientX - r.left) / r.width; targetY = (e.clientY - r.top) / r.height;
    });
    on(stage, 'mouseleave', () => { targetX = .5; targetY = .45; });
    const cards = all<HTMLElement>('.sc'), posters = one<HTMLElement>('#posters'), booths = one<HTMLElement>('#booths');
    const boothTiles = all<HTMLElement>('.bt'), visitors = all<HTMLElement>('.vis');
    const walk = one<SVGPathElement>('#walk'), walkLength = walk?.getTotalLength() ?? 0;
    const hero = one<HTMLElement>('#hero'), heading = one<HTMLElement>('#h1');
    const blobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i');
    let raf = 0;
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight;
      sx = lerp(sx, mx, .14); sy = lerp(sy, my, .14);
      if (cursor) cursor.style.transform = `translate(${sx}px,${sy}px)`;
      const progress = one<HTMLElement>('#prog');
      if (progress) progress.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      one<HTMLElement>('#totop')?.classList.toggle('show', y > vh * 1.2);
      if (!reduced && hero && hero.getBoundingClientRect().bottom > 0) {
        const nx = sx / innerWidth - .5, ny = sy / innerHeight - .5;
        blobs.forEach(blob => { const d = Number(blob.dataset.d) || 0; blob.style.transform = `translate3d(${-nx * 60 * d}px,${-ny * 50 * d - y * .22 * d}px,0)`; });
        aurora.forEach((blob, i) => { blob.style.transform = `translate(${nx * (80 + i * 30)}px,${ny * (60 + i * 20) + Math.sin(now / 2600 + i) * 30}px)`; });
        if (heading) heading.style.transform = `translate(${nx * -14}px,${y * -.06}px)`;
      }
      const cardRects = cards.map(card => card.getBoundingClientRect());
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const t = reduced ? 0 : clamp(1 - (cardRects[i + 1].top - (92 + i * 26) - 20) / (vh * .62));
        card.style.transform = `scale(${1 - .055 * t})`;
        card.style.setProperty('--dim', String(t));
      });
      if (stage) {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty('--open', String(reduced ? 1 : ease(clamp((vh * .8 - r.top) / (vh * .45)))));
      }
      if (posters) {
        const r = posters.getBoundingClientRect();
        posters.style.setProperty('--sp', String(reduced ? 1 : .55 + .45 * ease(clamp((vh * .8 - r.top) / (vh * .45)))));
      }
      if (booths) {
        const r = booths.getBoundingClientRect();
        const height = reduced ? 16 : ease(clamp((vh * .82 - r.top) / (vh * .4))) * 16;
        boothTiles.forEach(tile => tile.style.setProperty('--h', `${height}px`));
        if (walk && walkLength && r.bottom > 0 && r.top < vh && !reduced) {
          visitors.forEach((visitor, i) => {
            const point = walk.getPointAtLength(((now / 5200 + i * .25) % 1) * walkLength);
            visitor.style.transform = `translate(${point.x * r.width / 400 - 6}px,${point.y * r.height / 300 - 6}px)`;
            visitor.style.background = paint[[4, 1, 2, 0][i]];
          });
        }
      }
      if (spot) { spotX = lerp(spotX, targetX, .14); spotY = lerp(spotY, targetY, .14); spot.style.setProperty('--sx', `${spotX * 100}%`); spot.style.setProperty('--sy', `${spotY * 100}%`); }
      if (!reduced && !rowHover && now - rowTime > 3400 && rows.length) { rowTime = now; setRow((rowIndex + 1) % rows.length); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cleanups.forEach(cleanup => cleanup()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign kegiatan-redesign" data-theme="light" dangerouslySetInnerHTML={{ __html: kegiatanMarkup }} />;
}
