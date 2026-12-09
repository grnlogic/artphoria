'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { partnershipMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './PartnershipRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (start: number, end: number, amount: number) => start + (end - start) * amount;

export function PartnershipRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [mountThemeToggle(root)];
    const on = (target: EventTarget | null, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener);
      cleanup.push(() => target?.removeEventListener(type, listener));
    };

    const menu = one<HTMLButtonElement>('#menu-toggle');
    const links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach(link => on(link, 'click', () => {
      links?.classList.remove('open');
      menu?.setAttribute('aria-expanded', 'false');
    }));

    all<HTMLElement>('.hero .ln').forEach(line => line.classList.add('in'));
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      }
    }), { threshold: .18 });
    all<HTMLElement>('.reveal').forEach(element => {
      if (element.closest('.hero') || reduced) {
        const timeout = window.setTimeout(() => element.classList.add('in'), reduced ? 0 : Number(element.dataset.delay) || 0);
        cleanup.push(() => clearTimeout(timeout));
      } else reveal.observe(element);
    });
    cleanup.push(() => reveal.disconnect());

    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const href = link.getAttribute('href');
      const target = href && href !== '#' ? one<HTMLElement>(href) : null;
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    const scrubGroups = all<HTMLElement>('.scrub').map(group => {
      const paragraph = group.querySelector('p');
      if (!paragraph) return { group, words: [] as HTMLElement[] };
      const parts = paragraph.textContent?.split(/(\s+)/) ?? [];
      paragraph.replaceChildren(...parts.map(part => {
        if (/^\s+$/.test(part)) return document.createTextNode(part);
        const span = document.createElement('span');
        span.className = 'w';
        span.textContent = part;
        return span;
      }));
      return { group, words: [...paragraph.querySelectorAll<HTMLElement>('.w')] };
    });
    if (reduced) scrubGroups.forEach(({ words }) => words.forEach(word => { word.style.opacity = '1'; }));

    all<HTMLElement>('.cc').forEach(card => {
      on(card, 'pointermove', event => {
        if (reduced) return;
        const pointer = event as PointerEvent;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', (pointer.clientX - box.left) + 'px');
        card.style.setProperty('--my', (pointer.clientY - box.top) + 'px');
        const x = (pointer.clientX - box.left) / box.width;
        const y = (pointer.clientY - box.top) / box.height;
        card.style.transform = 'perspective(1000px) rotateX(' + ((.5 - y) * 7) + 'deg) rotateY(' + ((x - .5) * 9) + 'deg)';
      });
      on(card, 'pointerleave', () => { card.style.transform = ''; });
    });
    all<HTMLElement>('[data-mag]').forEach(button => {
      on(button, 'pointermove', event => {
        if (reduced) return;
        const pointer = event as PointerEvent;
        const box = button.getBoundingClientRect();
        button.style.transform = 'translate(' + ((pointer.clientX - box.left - box.width / 2) * .28) + 'px,' + ((pointer.clientY - box.top - box.height / 2) * .4) + 'px)';
      });
      on(button, 'pointerleave', () => { button.style.transform = ''; });
    });

    const form = one<HTMLFormElement>('#fc');
    const toast = one<HTMLElement>('#toast');
    let toastTimeout = 0;
    on(form, 'submit', event => {
      event.preventDefault();
      toast?.classList.add('on');
      clearTimeout(toastTimeout);
      toastTimeout = window.setTimeout(() => toast?.classList.remove('on'), 3200);
    });
    cleanup.push(() => clearTimeout(toastTimeout));

    const nav = one<HTMLElement>('#nav'), progress = one<HTMLElement>('#prog');
    const top = one<HTMLElement>('#totop'), hero = one<HTMLElement>('#hero');
    const heading = one<HTMLElement>('#h1'), docs = one<HTMLElement>('#docs');
    const docSection = one<HTMLElement>('#dokumen');
    const blobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i');
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
    let smoothX = mouseX, smoothY = mouseY, lastDirection = scrollY, frameId = 0;
    on(window, 'pointermove', event => {
      mouseX = (event as PointerEvent).clientX;
      mouseY = (event as PointerEvent).clientY;
    });
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight;
      smoothX = lerp(smoothX, mouseX, .14);
      smoothY = lerp(smoothY, mouseY, .14);
      progress?.style.setProperty('transform', 'scaleX(' + clamp(y / Math.max(1, document.documentElement.scrollHeight - vh)) + ')');
      if (y > lastDirection + 6 && y > 140) nav?.classList.add('hide');
      else if (y < lastDirection - 6 || y < 140) nav?.classList.remove('hide');
      if (Math.abs(y - lastDirection) > 6) lastDirection = y;
      top?.classList.toggle('show', y > vh * 1.2);

      if (!reduced && hero && hero.getBoundingClientRect().bottom > 0) {
        const nx = smoothX / innerWidth - .5, ny = smoothY / innerHeight - .5;
        blobs.forEach(blob => {
          const depth = Number(blob.dataset.d) || 0;
          blob.style.transform = 'translate3d(' + (-nx * 60 * depth) + 'px,' + (-ny * 50 * depth - y * .22 * depth) + 'px,0)';
        });
        aurora.forEach((glow, index) => {
          glow.style.transform = 'translate(' + (nx * (80 + index * 30)) + 'px,' + (ny * (60 + index * 20) + Math.sin(now / 2600 + index) * 30) + 'px)';
        });
        if (heading) heading.style.transform = 'translate(' + (nx * -14) + 'px,' + (y * -.06) + 'px)';
      }
      if (!reduced) scrubGroups.forEach(({ group, words }) => {
        const box = group.getBoundingClientRect();
        if (box.bottom < -50 || box.top > vh + 50) return;
        const start = vh * .86, end = vh * .3;
        const amount = clamp((start - box.top) / (box.height + start - end));
        words.forEach((word, index) => {
          word.style.opacity = String(.14 + .86 * clamp((amount * 1.25 - index / words.length) * 7));
        });
      });
      if (docs && docSection) {
        const box = docSection.getBoundingClientRect();
        if (box.bottom > 0 && box.top < vh && !docs.matches(':hover')) {
          docs.classList.toggle('open', box.top < vh * .45);
        }
      }
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(frameId); cleanup.forEach(remove => remove()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign partnership-redesign" dangerouslySetInnerHTML={{ __html: partnershipMarkup }} />;
}
