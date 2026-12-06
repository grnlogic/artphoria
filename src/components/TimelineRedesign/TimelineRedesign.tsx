'use client';

import { useEffect, useRef } from 'react';
import { timelineMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './TimelineRedesign.css';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function TimelineRedesign() {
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
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    all<HTMLElement>('.reveal, .ft .big').forEach(el => observer.observe(el));
    cleanups.push(() => observer.disconnect());

    const theme = one<HTMLButtonElement>('#theme');
    on(theme, 'click', () => {
      const dark = root.dataset.theme !== 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      one<SVGCircleElement>('#sun')?.setAttribute('r', dark ? '7' : '4.2');
      const rays = one<SVGPathElement>('#rays');
      if (rays) rays.style.opacity = dark ? '0' : '1';
      theme?.setAttribute('aria-label', dark ? 'Gunakan tema terang' : 'Gunakan tema gelap');
    });
    const menu = one<HTMLButtonElement>('#menu-toggle'), links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach(link => on(link, 'click', () => {
      links?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));
    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const id = link.getAttribute('href'), target = id && id !== '#' ? one<HTMLElement>(id) : null;
      if (!target) return;
      event.preventDefault();
      scrollTo({ top: target.getBoundingClientRect().top + scrollY - 90, behavior: reduced ? 'instant' : 'smooth' });
    }));

    let mx = innerWidth / 2, my = innerHeight / 2, sx = mx, sy = my;
    on(window, 'mousemove', event => { mx = (event as MouseEvent).clientX; my = (event as MouseEvent).clientY; });
    const cursor = one<HTMLElement>('#cur');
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
      if (reduced || (e.target as Element).closest('button,a,.zc')) return;
      for (let i = 0; i < 7; i++) {
        const drop = document.createElement('div'), size = i ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
        drop.style.cssText = `position:fixed;z-index:100;pointer-events:none;border-radius:50%;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px;background:${paint[Math.floor(Math.random() * paint.length)]}`;
        root.append(drop);
        const angle = Math.random() * Math.PI * 2, distance = i ? 40 + Math.random() * 90 : 0;
        drop.animate([{ transform: 'scale(.1)', opacity: .95 }, { transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px)`, opacity: .8, offset: .4 }, { transform: `translate(${Math.cos(angle) * distance * 1.2}px,${Math.sin(angle) * distance * 1.2 + 30}px) scale(.4)`, opacity: 0 }], { duration: 1500 }).onfinish = () => drop.remove();
      }
    });

    const journey = one<HTMLElement>('#alur'), map = one<HTMLElement>('#jmap'), path = one<SVGPathElement>('#jpath');
    const marker = one<HTMLElement>('#mk'), nodes = all<HTMLElement>('.nd2'), cards = all<HTMLElement>('.jc'), drops = all<HTMLElement>('.dr');
    const counter = one<HTMLElement>('#ctr'), length = path?.getTotalLength() ?? 0, milestones = [.08, .36, .64, .92];
    if (path) path.style.strokeDasharray = String(length);
    const layoutJourney = () => {
      if (!map || !path || innerWidth <= 980) return;
      const width = map.clientWidth, scale = width / 1200, height = map.clientHeight;
      milestones.forEach((at, i) => {
        const point = path.getPointAtLength(at * length), x = point.x * scale, y = point.y * scale;
        const node = nodes[i], card = cards[i];
        if (!node || !card) return;
        node.style.left = `${x}px`; node.style.top = `${y}px`;
        card.style.left = `${Math.max(0, Math.min(width - card.offsetWidth, x - card.offsetWidth / 2))}px`;
        card.style.top = `${y < height * .45 ? y + 38 : y - 38 - card.offsetHeight}px`;
      });
    };
    layoutJourney(); on(window, 'resize', layoutJourney); on(window, 'load', layoutJourney);

    const ticks = one<SVGGElement>('#ticks');
    for (let i = 0; i < 12 && ticks; i++) {
      const angle = i * Math.PI / 6, tick = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      tick.setAttribute('x1', String(60 + Math.sin(angle) * 47)); tick.setAttribute('y1', String(60 - Math.cos(angle) * 47));
      tick.setAttribute('x2', String(60 + Math.sin(angle) * (i % 3 ? 51 : 44)));
      tick.setAttribute('y2', String(60 - Math.cos(angle) * (i % 3 ? 51 : 44)));
      ticks.append(tick);
    }
    cleanups.push(() => ticks?.replaceChildren());

    const venue = one<HTMLElement>('#vmap'), venuePath = one<SVGPathElement>('#vp');
    const visitors = all<SVGCircleElement>('.vd'), zones = all<HTMLElement>('.zc'), venueLength = venuePath?.getTotalLength() ?? 0;
    let zoneIndex = 0, zoneHover = false, zoneTime = performance.now();
    const setZone = (index: number) => {
      if (!venue || !zones[index]) return;
      zoneIndex = index;
      zones.forEach((zone, i) => { zone.classList.toggle('on', i === index); zone.setAttribute('aria-pressed', String(i === index)); });
      venue.dataset.active = zones[index].dataset.z;
    };
    zones.forEach((zone, i) => {
      on(zone, 'mouseenter', () => { zoneHover = true; setZone(i); });
      on(zone, 'focus', () => { zoneHover = true; setZone(i); });
      on(zone, 'click', () => setZone(i));
      on(zone, 'keydown', event => { const key = (event as KeyboardEvent).key; if (key === 'Enter' || key === ' ') { event.preventDefault(); setZone(i); } });
    });
    on(one('#zl'), 'mouseleave', () => { zoneHover = false; zoneTime = performance.now(); });
    on(one('#zl'), 'focusout', () => { zoneHover = false; zoneTime = performance.now(); });
    all<SVGGElement>('#vmap .z').forEach(group => {
      const i = zones.findIndex(zone => zone.dataset.z === group.dataset.z);
      on(group, 'mouseenter', () => { zoneHover = true; setZone(i); });
      on(group, 'mouseleave', () => { zoneHover = false; zoneTime = performance.now(); });
    });

    const blobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i'), heading = one<HTMLElement>('#h1');
    const minute = one<SVGLineElement>('#mh'), hour = one<SVGLineElement>('#hh');
    let raf = 0;
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight;
      sx = lerp(sx, mx, .14); sy = lerp(sy, my, .14);
      if (cursor) cursor.style.transform = `translate(${sx}px,${sy}px)`;
      const progress = one<HTMLElement>('#prog');
      if (progress) progress.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      one<HTMLElement>('#totop')?.classList.toggle('show', y > vh * 1.2);
      if (!reduced && y < vh * 1.3) {
        const nx = sx / innerWidth - .5, ny = sy / vh - .5;
        blobs.forEach(blob => { const depth = Number(blob.dataset.d) || 0; blob.style.transform = `translate3d(${-nx * 60 * depth}px,${-ny * 50 * depth - y * .22 * depth}px,0)`; });
        aurora.forEach((blob, i) => { blob.style.transform = `translate(${nx * (80 + i * 30)}px,${ny * (60 + i * 20) + Math.sin(now / 2600 + i) * 30}px)`; });
        if (heading) heading.style.transform = `translate(${nx * -14}px,${y * -.06}px)`;
      }
      if (journey && map && path && length && innerWidth > 980) {
        const rect = journey.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const t = clamp((-rect.top / (rect.height - vh) - .04) / .9), scale = map.clientWidth / 1200;
          path.style.strokeDashoffset = String(length * (1 - t));
          const point = path.getPointAtLength(t * length), next = path.getPointAtLength(Math.min(length, t * length + 3));
          if (marker) { marker.style.left = `${point.x * scale}px`; marker.style.top = `${point.y * scale}px`; marker.style.transform = `rotate(${Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI - 25}deg)`; }
          drops.forEach((drop, i) => {
            const point = path.getPointAtLength(Math.max(0, t - .018 * (i + 1)) * length);
            drop.style.left = `${point.x * scale + Math.sin(now / 300 + i) * 6}px`;
            drop.style.top = `${point.y * scale + Math.cos(now / 280 + i) * 6}px`;
            drop.style.opacity = t > .01 && t < .99 ? '1' : '0';
          });
          let active = -1;
          milestones.forEach((at, i) => { const reached = t >= at - .015; nodes[i]?.classList.toggle('on', reached); cards[i]?.classList.toggle('on', reached); if (reached) active = i; });
          cards.forEach((card, i) => { card.style.opacity = i < active - 1 ? '0' : ''; });
          if (counter) counter.textContent = String(Math.max(1, active + 1)).padStart(2, '0');
        }
      }
      if (!reduced) {
        minute?.setAttribute('transform', `rotate(${now / 1000 * 60} 60 60)`);
        hour?.setAttribute('transform', `rotate(${now / 1000 * 5} 60 60)`);
        if (venue && venuePath && venueLength) {
          const rect = venue.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) visitors.forEach((visitor, i) => {
            const point = venuePath.getPointAtLength(((now / 6800 + i * .25) % 1) * venueLength);
            visitor.setAttribute('cx', String(point.x)); visitor.setAttribute('cy', String(point.y));
          });
        }
        if (!zoneHover && now - zoneTime > 3400 && zones.length) { zoneTime = now; setZone((zoneIndex + 1) % zones.length); }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cleanups.forEach(cleanup => cleanup()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign timeline-redesign" data-theme="light" dangerouslySetInnerHTML={{ __html: timelineMarkup }} />;
}
