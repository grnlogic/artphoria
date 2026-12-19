'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { mountWordReveal } from '@/lib/reveal-words';
import { rekap2025Markup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './Rekap2025.css';

type EventKey = 'sajak' | 'psiko' | 'art';
type TabKey = 'sajak' | 's1' | 's2' | 'd1' | 'd2';

const sajakPhotos = [
  { file: 'pembukaan', width: 487, height: 552, alt: 'Panitia membuka acara di aula panti' },
  { file: 'perkenalan', width: 491, height: 473, alt: 'Relawan dan lansia berbincang di ruang bersama' },
  { file: 'pendampingan', width: 488, height: 552, alt: 'Relawan duduk berhadapan dengan para lansia' },
  { file: 'melukis-pot', width: 486, height: 590, alt: 'Relawan mendampingi lansia melukis pot' },
  { file: 'foto-bersama', width: 490, height: 388, alt: 'Foto bersama lansia, relawan, dan panitia Sajak Senja' },
];
const photoSets: Record<EventKey, Record<string, string[]>> = {
  sajak: { sajak: sajakPhotos.map(photo => photo.file) },
  psiko: {
    s1: Array.from({ length: 10 }, (_, i) => 's1-' + String(i + 1).padStart(2, '0')),
    s2: Array.from({ length: 8 }, (_, i) => 's2-' + String(i + 1).padStart(2, '0')),
  },
  art: {
    d1: Array.from({ length: 6 }, (_, i) => 'd1-' + String(i + 1).padStart(2, '0')),
    d2: Array.from({ length: 8 }, (_, i) => 'd2-' + String(i + 1).padStart(2, '0')),
  },
};
const labels: Record<TabKey, string> = {
  sajak: 'Sajak Senja · 8 Agustus 2026',
  s1: 'Psikoedukasi Grow & Glow · Sesi 1',
  s2: 'Psikoedukasi Grow & Glow · Sesi 2',
  d1: 'Art Exhibition · Hari 1',
  d2: 'Art Exhibition · Hari 2',
};
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const photoUrl = (event: EventKey, file: string, thumb = false) => {
  if (event === 'sajak') return '/rekap-2025/sajak/' + file + '.png';
  return '/rekap-2025/' + event + (thumb ? '/t/' : '/') + file + '.jpg';
};
const photoHeight = (tab: TabKey, index: number) => {
  if (tab === 's1') return index === 5 ? 1013 : 3199;
  if (tab === 's2') return index === 7 ? 3199 : 1013;
  if (tab === 'd1') return index === 4 ? 1200 : 2700;
  return [1350, 2400, 3200, 2400, 2400, 1013, 2400, 2400][index];
};

export function Rekap2025() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [mountThemeToggle(root), mountPartnershipDropdown(root)];
    const on = (target: EventTarget | null, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener);
      cleanup.push(() => target?.removeEventListener(type, listener));
    };

    all<HTMLElement>('.hero .ln').forEach(line => line.classList.add('in'));
    all<HTMLElement>('.hero .reveal').forEach(element => {
      const timer = window.setTimeout(() => element.classList.add('in'), reduced ? 0 : Number(element.dataset.delay) || 0);
      cleanup.push(() => clearTimeout(timer));
    });
    const menu = one<HTMLButtonElement>('#menu-toggle'), links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach(link => on(link, 'click', () => {
      links?.classList.remove('open');
      menu?.setAttribute('aria-expanded', 'false');
    }));
    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const id = link.getAttribute('href');
      const target = id && id !== '#' ? one<HTMLElement>(id) : null;
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    const wordTargets = all<HTMLElement>('.scrub').map(element => {
      const paragraph = element.querySelector('p');
      const words: HTMLElement[] = [];
      if (paragraph) paragraph.replaceChildren(...(paragraph.textContent ?? '').split(/(\s+)/).map(token => {
        if (/^\s+$/.test(token)) return document.createTextNode(token);
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = token;
        words.push(span);
        return span;
      }));
      return { element, words };
    });
    cleanup.push(mountWordReveal(wordTargets, reduced));
    const marquee = one<HTMLElement>('#mq2 .row');
    if (marquee) {
      const titles = ['Grow & Glow', 'Express Your Emotion Through Art', 'Sajak Senja'];
      const colors = ['green', 'pink', 'teal', 'orange'];
      const half = Array.from({ length: 3 }, (_, pass) => titles.map((title, index) =>
        '<span>' + title + '</span><img src="/landing-redesign/' + colors[(index + pass * 2) % 4] + '.webp" alt="">',
      ).join('')).join('');
      marquee.innerHTML = half + half;
    }

    const lightbox = one<HTMLElement>('#lb'), image = one<HTMLImageElement>('#lbimg');
    const caption = one<HTMLElement>('#lbcap'), closeButton = one<HTMLButtonElement>('#lbx');
    let active: { event: EventKey; tab: TabKey; index: number; trigger: HTMLButtonElement } | null = null;
    let previousOverflow = '';
    const showPhoto = (index: number, from?: HTMLButtonElement) => {
      if (!active || !image || !caption) return;
      const photos = photoSets[active.event][active.tab];
      active.index = (index + photos.length) % photos.length;
      image.alt = active.event === 'sajak' ? sajakPhotos[active.index].alt
        : labels[active.tab] + ', foto ' + (active.index + 1) + ' dari ' + photos.length;
      image.style.opacity = '1';
      caption.textContent = labels[active.tab] + ' · ' + String(active.index + 1).padStart(2, '0') + ' / ' + String(photos.length).padStart(2, '0');
      if (!reduced && from) {
        image.onload = () => {
          const start = from.getBoundingClientRect(), end = image.getBoundingClientRect();
          image.animate([
            { transform: 'translate(' + (start.left + start.width / 2 - end.left - end.width / 2) + 'px,' + (start.top + start.height / 2 - end.top - end.height / 2) + 'px) scale(' + (start.width / end.width) + ',' + (start.height / end.height) + ')', borderRadius: '20px' },
            { transform: 'none', borderRadius: '16px' },
          ], { duration: 760, easing: 'cubic-bezier(.2,.9,.2,1)' });
          image.onload = null;
        };
      }
      image.src = photoUrl(active.event, photos[active.index]);
      if (!reduced && !from) image.animate([
        { opacity: 0, transform: 'translateX(30px) scale(.97)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 450, easing: 'cubic-bezier(.2,.9,.2,1)' });
    };
    const closePhoto = () => {
      if (!active || !lightbox) return;
      lightbox.classList.remove('on');
      lightbox.setAttribute('aria-hidden', 'true');
      lightbox.inert = true;
      document.documentElement.style.overflow = previousOverflow;
      active.trigger.focus();
      active = null;
    };
    const openPhoto = (event: EventKey, tab: TabKey, index: number, trigger: HTMLButtonElement) => {
      if (!lightbox) return;
      active = { event, tab, index, trigger };
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      lightbox.inert = false;
      lightbox.setAttribute('aria-hidden', 'false');
      lightbox.classList.add('on');
      showPhoto(index, trigger);
      closeButton?.focus();
    };
    const renderGallery = (event: EventKey, tab: TabKey) => {
      const host = one<HTMLElement>('#mas-' + event);
      if (!host) return;
      const photos = photoSets[event][tab];
      host.replaceChildren(...photos.map((photo, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'mi';
        button.style.setProperty('--i', String(index));
        button.dataset.event = event;
        button.dataset.tab = tab;
        button.dataset.index = String(index);
        const info = event === 'sajak' ? sajakPhotos[index] : null;
        button.setAttribute('aria-label', 'Lihat ' + labels[tab] + ', foto ' + (index + 1) + ' dari ' + photos.length + (info ? '. ' + info.alt : ''));
        const thumb = document.createElement('img');
        thumb.src = photoUrl(event, photo, true);
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.width = info?.width ?? 1800;
        thumb.height = info?.height ?? photoHeight(tab, index);
        const label = document.createElement('b');
        label.textContent = 'Lihat foto ' + String(index + 1).padStart(2, '0') + '/' + String(photos.length).padStart(2, '0');
        button.append(thumb, label);
        return button;
      }));
    };
    all<HTMLElement>('.gal').forEach(gallery => {
      const event = gallery.dataset.ev as EventKey;
      const tabs = [...gallery.querySelectorAll<HTMLButtonElement>('.tabs button')];
      renderGallery(event, Object.keys(photoSets[event])[0] as TabKey);
      tabs.forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('on'))));
    });
    on(root, 'click', event => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const tab = target.closest<HTMLButtonElement>('.gal .tabs button');
      if (tab) {
        const gallery = tab.closest<HTMLElement>('.gal'), eventKey = gallery?.dataset.ev as EventKey | undefined;
        if (!gallery || !eventKey) return;
        gallery.querySelectorAll<HTMLButtonElement>('.tabs button').forEach(button => {
          const selected = button === tab;
          button.classList.toggle('on', selected);
          button.setAttribute('aria-pressed', String(selected));
        });
        renderGallery(eventKey, tab.dataset.t as TabKey);
      }
      const photo = target.closest<HTMLButtonElement>('.mi');
      if (photo) openPhoto(photo.dataset.event as EventKey, photo.dataset.tab as TabKey, Number(photo.dataset.index), photo);
    });
    on(closeButton, 'click', closePhoto);
    on(one('.lbback'), 'click', closePhoto);
    on(one('#lbp'), 'click', () => { if (active) showPhoto(active.index - 1); });
    on(one('#lbn'), 'click', () => { if (active) showPhoto(active.index + 1); });
    on(window, 'keydown', event => {
      if (!active || !(event instanceof KeyboardEvent)) return;
      if (event.key === 'Escape') closePhoto();
      if (event.key === 'ArrowLeft') showPhoto(active.index - 1);
      if (event.key === 'ArrowRight') showPhoto(active.index + 1);
      if (event.key === 'Tab' && lightbox) {
        const controls = [...lightbox.querySelectorAll<HTMLButtonElement>('button')];
        const next = controls.indexOf(document.activeElement as HTMLButtonElement) + (event.shiftKey ? -1 : 1);
        if (next < 0 || next >= controls.length) {
          event.preventDefault();
          controls[event.shiftKey ? controls.length - 1 : 0].focus();
        }
      }
    });
    cleanup.push(closePhoto);

    if (!reduced) all<HTMLElement>('.tilt2').forEach(card => {
      on(card, 'mousemove', event => {
        if (!(event instanceof MouseEvent)) return;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
        card.style.setProperty('--ry', (x - .5) * 16 + 'deg');
        card.style.setProperty('--rx', (.5 - y) * 12 + 'deg');
        card.style.setProperty('--gx', x * 100 + '%');
        card.style.setProperty('--gy', y * 100 + '%');
      });
      on(card, 'mouseleave', () => { card.style.setProperty('--ry', '0deg'); card.style.setProperty('--rx', '0deg'); });
    });
    if (!reduced) all<HTMLElement>('[data-mag]').forEach(button => {
      on(button, 'mousemove', event => {
        if (!(event instanceof MouseEvent)) return;
        const box = button.getBoundingClientRect();
        button.style.transform = 'translate(' + ((event.clientX - box.left - box.width / 2) * .28) + 'px,' + ((event.clientY - box.top - box.height / 2) * .4) + 'px)';
      });
      on(button, 'mouseleave', () => { button.style.transform = ''; });
    });

    const stats = all<HTMLElement>('.st b'), statsSection = one<HTMLElement>('.stt');
    if (statsSection) {
      let animation = 0;
      const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (reduced) {
          stats.forEach(stat => { stat.textContent = stat.dataset.n ?? '0'; });
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const progress = clamp((now - start) / 1700);
          stats.forEach(stat => { stat.textContent = String(Math.round(Number(stat.dataset.n) * (1 - (1 - progress) ** 3))); });
          if (progress < 1) animation = requestAnimationFrame(tick);
        };
        animation = requestAnimationFrame(tick);
      }, { threshold: .25 });
      observer.observe(statsSection);
      cleanup.push(() => { observer.disconnect(); cancelAnimationFrame(animation); });
    }

    const progress = one<HTMLElement>('#prog'), nav = one<HTMLElement>('#nav');
    const toTop = one<HTMLElement>('#totop'), rail = one<HTMLElement>('#rail'), railFill = one<HTMLElement>('#rlf');
    const heroBlobs = all<HTMLElement>('.hero .hb'), heroCards = all<HTMLElement>('.hc .ct'), aurora = all<HTMLElement>('#aurora i'), title = one<HTMLElement>('#h1');
    let pointerX = innerWidth / 2, pointerY = innerHeight / 2, lastScroll = scrollY, frame = 0;
    const update = () => {
      frame = 0;
      const y = scrollY, vh = innerHeight;
      progress?.style.setProperty('transform', 'scaleX(' + clamp(y / Math.max(1, document.documentElement.scrollHeight - vh)) + ')');
      if (y > lastScroll + 6) { nav?.classList.toggle('hide', y > 140); lastScroll = y; }
      if (y < lastScroll - 6) { nav?.classList.remove('hide'); lastScroll = y; }
      toTop?.classList.toggle('show', y > vh * 1.2);
      if (rail && railFill) railFill.style.transform = 'scaleX(' + clamp((vh * .8 - rail.getBoundingClientRect().top) / (vh * .45)) + ')';
      if (!reduced && y < vh * 1.3) {
        const nx = pointerX / innerWidth - .5, ny = pointerY / innerHeight - .5;
        heroBlobs.forEach(blob => {
          const depth = Number(blob.dataset.d ?? 0);
          blob.style.transform = 'translate3d(' + (-nx * 60 * depth) + 'px,' + (-ny * 50 * depth - y * .22 * depth) + 'px,0)';
        });
        heroCards.forEach(card => {
          const depth = Number(card.dataset.d ?? 0);
          card.style.translate = (-nx * 50 * depth) + 'px ' + (-ny * 40 * depth - y * .14 * depth) + 'px';
        });
        aurora.forEach((layer, index) => {
          layer.style.transform = 'translate(' + (nx * (80 + index * 30)) + 'px,' + (ny * (60 + index * 20)) + 'px)';
        });
        if (title) title.style.transform = 'translate(' + (nx * -14) + 'px,' + (y * -.06) + 'px)';
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    on(window, 'scroll', schedule);
    on(window, 'resize', schedule);
    on(window, 'mousemove', event => {
      if (!(event instanceof MouseEvent)) return;
      pointerX = event.clientX; pointerY = event.clientY; schedule();
    });
    update();
    cleanup.push(() => { if (frame) cancelAnimationFrame(frame); });
    return () => cleanup.forEach(remove => remove());
  }, []);

  return <div ref={rootRef} className="landing-redesign rekap-redesign" dangerouslySetInnerHTML={{ __html: rekap2025Markup }} />;
}
