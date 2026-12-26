'use client';

import { useEffect, useRef } from 'react';
import { aboutMarkup } from './markup';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { mountWordReveal } from '@/lib/reveal-words';
import '../LandingRedesign/LandingRedesign.css';
import './AboutRedesign.css';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

export function AboutRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(s: string) => root.querySelector<T>(s);
    const all = <T extends Element>(s: string) => [...root.querySelectorAll<T>(s)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [];
    const on = (target: EventTarget | null, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener);
      cleanup.push(() => target?.removeEventListener(type, listener));
    };

    all<HTMLElement>('.hero .ln').forEach(el => el.classList.add('in'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    all<HTMLElement>('.reveal').forEach(el => observer.observe(el));
    cleanup.push(() => observer.disconnect());

    cleanup.push(mountThemeToggle(root));
    cleanup.push(mountPartnershipDropdown(root));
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

    const scrubs = all<HTMLElement>('.scrub').map(el => {
      const words: HTMLElement[] = [];
      const targets = el.matches('blockquote') ? [el] : [...el.querySelectorAll('p')];
      targets.forEach(target => {
        const text = target.textContent ?? '';
        target.textContent = '';
        text.split(/(\s+)/).forEach(part => {
          if (/^\s+$/.test(part)) target.append(document.createTextNode(part));
          else if (part) { const span = document.createElement('span'); span.className = 'w'; span.textContent = part; target.append(span); words.push(span); }
        });
      });
      return { element: el, words };
    });
    cleanup.push(mountWordReveal(scrubs, reduced));

    const pillars = all<HTMLButtonElement>('.pil');
    const mobile = matchMedia('(max-width: 760px)');
    let pillarIndex = 0, pillarHover = false, pillarTime = performance.now();
    const setPillar = (index: number) => {
      pillarIndex = index;
      pillars.forEach((pillar, i) => { pillar.classList.toggle('on', i === index); pillar.setAttribute('aria-expanded', String(i === index)); });
    };
    setPillar(0);
    pillars.forEach((pillar, i) => {
      const preview = () => {
        if (mobile.matches) return;
        pillarHover = true;
        setPillar(i);
      };
      on(pillar, 'mouseenter', preview);
      on(pillar, 'focus', preview);
      on(pillar, 'click', () => {
        setPillar(i);
        if (mobile.matches && pillar.getBoundingClientRect().top < 76) {
          pillar.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
        }
      });
    });
    on(one('#pils'), 'mouseleave', () => { pillarHover = false; pillarTime = performance.now(); });
    on(one('#pils'), 'focusout', () => { pillarHover = false; pillarTime = performance.now(); });

    const misi = one<HTMLElement>('#misi'), track = one<HTMLElement>('#track');
    let distance = 0;
    const sizeMisi = () => {
      if (!misi || !track) return;
      if (innerWidth > 980 && !reduced) { distance = Math.max(0, track.scrollWidth - innerWidth); misi.style.height = `${innerHeight + distance}px`; }
      else { distance = 0; misi.style.height = 'auto'; track.style.transform = ''; }
    };
    sizeMisi();
    on(window, 'resize', sizeMisi);
    const resize = new ResizeObserver(sizeMisi);
    if (track) resize.observe(track);
    cleanup.push(() => resize.disconnect());

    let mx = innerWidth / 2, my = innerHeight / 2, sx = mx, sy = my;
    on(window, 'mousemove', event => { mx = (event as MouseEvent).clientX; my = (event as MouseEvent).clientY; });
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
      if (reduced || (e.target as Element).closest('button,a')) return;
      const color = paint[Math.floor(Math.random() * paint.length)];
      for (let i = 0; i < 7; i++) {
        const drop = document.createElement('div');
        const size = i ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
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

    const hero = one<HTMLElement>('#hero'), heading = one<HTMLElement>('#h1');
    const heroBlobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i');
    const collab = one<HTMLElement>('#collab'), a = one<HTMLElement>('.ci.a'), b = one<HTMLElement>('.ci.b'), core = one<HTMLElement>('.core'), orbs = all<HTMLElement>('.orb');
    let collabStart: number | null = reduced ? 0 : null;
    if (collab && !reduced) {
      const collabObserver = new IntersectionObserver(entries => {
        if (collabStart !== null || !entries.some(entry => entry.isIntersecting)) return;
        collabStart = performance.now();
        collabObserver.disconnect();
      }, { threshold: .2 });
      collabObserver.observe(collab);
      cleanup.push(() => collabObserver.disconnect());
    }
    const latar = one<HTMLElement>('#latar'), left = one<HTMLElement>('.world.l'), right = one<HTMLElement>('.world.r'), merge = one<HTMLElement>('#merge'), statement = one<HTMLElement>('#statement');
    if (latar && left && right && merge && statement) {
      const setLatar = (p: number) => {
        const off = 1 - ease(clamp(p / .4));
        if (innerWidth > 980) { left.style.transform = `translateX(${-off * 48}vw) rotate(${-off * 8}deg)`; right.style.transform = `translateX(${off * 48}vw) rotate(${off * 8}deg)`; }
        else { left.style.transform = ''; right.style.transform = ''; }
        const mp = clamp((p - .36) / .15), sp = clamp((p - .5) / .2);
        merge.style.opacity = String(mp); merge.style.transform = `scale(${.5 + .5 * mp})`;
        statement.style.opacity = String(sp); statement.style.transform = `translateY(${(1 - sp) * 24}px)`;
      };
      if (reduced) {
        setLatar(1);
      } else {
        setLatar(0);
        let played = false;
        let latarRaf = 0;
        const latarObserver = new IntersectionObserver(entries => {
          if (played || !entries.some(entry => entry.isIntersecting)) return;
          played = true;
          latarObserver.disconnect();
          const start = performance.now();
          const duration = 1400;
          const step = (now: number) => {
            const p = clamp((now - start) / duration);
            setLatar(p);
            if (p < 1) latarRaf = requestAnimationFrame(step);
            else latarRaf = 0;
          };
          latarRaf = requestAnimationFrame(step);
        }, { threshold: .2 });
        latarObserver.observe(latar);
        cleanup.push(() => { latarObserver.disconnect(); if (latarRaf) cancelAnimationFrame(latarRaf); });
      }
    }
    const tema = one<HTMLElement>('#tema'), echoes = all<HTMLElement>('.echo .e'), echoLag = echoes.map(() => [sx, sy]);
    const visi = one<HTMLElement>('#visi'), visionBlob = one<HTMLElement>('#vb');
    let raf = 0;
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight;
      sx = lerp(sx, mx, .14); sy = lerp(sy, my, .14);
      const progress = one<HTMLElement>('#prog');
      if (progress) progress.style.transform = `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      one<HTMLElement>('#totop')?.classList.toggle('show', y > vh * 1.2);
      if (!reduced && hero && hero.getBoundingClientRect().bottom > 0) {
        const nx = sx / innerWidth - .5, ny = sy / innerHeight - .5;
        heroBlobs.forEach(blob => { const d = Number(blob.dataset.d) || 0; blob.style.transform = `translate3d(${-nx * 60 * d}px,${-ny * 50 * d - y * .22 * d}px,0)`; });
        aurora.forEach((blob, i) => { blob.style.transform = `translate(${nx * (80 + i * 30)}px,${ny * (60 + i * 20) + Math.sin(now / 2600 + i) * 30}px)`; });
        if (heading) heading.style.transform = `translate(${nx * -14}px,${y * -.06}px)`;
      }
      if (collab && a && b && core) {
        const r = collab.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          const p = reduced ? 1 : collabStart === null ? 0 : clamp((now - collabStart) / 1200);
          const e = reduced ? 1 : ease(clamp(p * 1.5));
          const offset = lerp(r.width * .27, a.offsetWidth * .26, e);
          a.style.transform = `translateX(${-a.offsetWidth / 2 - offset}px)`;
          b.style.transform = `translateX(${-b.offsetWidth / 2 + offset}px)`;
          const k = reduced ? 1 : clamp((p - .5) / .25);
          core.style.setProperty('--cs', String(k)); core.style.setProperty('--co', String(k));
          orbs.forEach((orb, i) => { const angle = now / 1300 + i * 2.094 + p * 3, radius = Math.min(r.width * .2, r.height * .42); orb.style.transform = `translate(${Math.cos(angle) * radius * 1.35 - 27}px,${Math.sin(angle) * radius - 27}px) rotate(${angle * 57}deg)`; orb.style.opacity = String(k); });
        }
      }
      if (tema && !reduced) {
        const r = tema.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) echoes.forEach((echo, i) => {
          const lag = echoLag[i]; lag[0] = lerp(lag[0], sx, .2 - i * .026); lag[1] = lerp(lag[1], sy, .2 - i * .026);
          echo.style.transform = `translate(${(lag[0] - innerWidth / 2) * .045 * (i + 1)}px,${(lag[1] - r.top - r.height * .4) * .03 * (i + 1)}px)`;
          echo.style.opacity = String(.85 - i * .12);
        });
      }
      if (visi && visionBlob && !reduced) { const r = visi.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) visionBlob.style.transform = `translateY(${(r.top - vh * .5) * -.18}px) rotate(${now / 45 + y * .05}deg)`; }
      if (misi && track && distance > 0) {
        const r = misi.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) { const p = clamp(-r.top / Math.max(1, r.height - vh)); track.style.transform = `translateX(${-p * distance}px)`; const fill = one<HTMLElement>('#mpf'); if (fill) fill.style.transform = `scaleX(${p})`; }
      }
      if (!mobile.matches && !reduced && !pillarHover && now - pillarTime > 3200 && pillars.length) { pillarTime = now; setPillar((pillarIndex + 1) % pillars.length); }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); cleanup.forEach(fn => fn()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign about-redesign" dangerouslySetInnerHTML={{ __html: aboutMarkup }} />;
}
