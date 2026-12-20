'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { assembleLogo, paintSplash } from '../LandingRedesign/paint';
import { registrationHeader, registrationFooter } from './markup';
import { RegistrationForm } from './RegistrationForm';
import { TicketLookup } from './TicketLookup';
import '../LandingRedesign/LandingRedesign.css';
import './PendaftaranRedesign.css';

export function PendaftaranRedesign({ hasQris }: { hasQris: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = (selector: string) => root.querySelector<HTMLElement>(selector)!;
    const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controller = new AbortController();
    const { signal } = controller;
    const themeCleanup = mountThemeToggle(root);
    const menuCleanup = mountPartnershipDropdown(root);
    const nav = one('#nav'), menu = one('#menu-toggle'), links = one('#links');
    const progress = one('#prog'), top = one('#totop');
    const scrollBehavior = reduced ? 'instant' : 'smooth';

    function toggle(open: boolean) {
      links.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    }
    menu.addEventListener('click', () => toggle(!links.classList.contains('open')), { signal });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && links.classList.contains('open')) {
        toggle(false);
        menu.focus();
      }
    }, { signal });
    root.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (link || !nav.contains(event.target)) toggle(false);
      const href = link?.getAttribute('href');
      if (href === '#daftar' || href === '#status') {
        event.preventDefault();
        const section = one(href);
        section.focus({ preventScroll: true });
        section.scrollIntoView({ behavior: scrollBehavior });
      }
      if (!reduced && event.detail && !event.target.closest('button, a, label input[type=file], .pf')) {
        paintSplash(root, event.clientX, event.clientY);
      }
    }, { signal });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: scrollBehavior }), { signal });

    const loader = one('#loader');
    const pieces = [...loader.querySelectorAll('img')];
    const skip = reduced || !!location.hash || window.scrollY > 0;
    const start = performance.now();
    let loading = 0;
    const animateLogo = (now: number) => {
      const t = Math.min(1, (now - start) / 1900);
      assembleLogo(pieces, t, true);
      if (t < 1) loading = requestAnimationFrame(animateLogo);
    };
    if (skip) loader.hidden = true;
    else loading = requestAnimationFrame(animateLogo);
    const timers = [
      window.setTimeout(() => loader.classList.add('done'), skip ? 0 : 2400),
      window.setTimeout(() => { loader.hidden = true; }, skip ? 0 : 3550),
      window.setTimeout(() => {
        all('.hero .ln, .hero .reveal').forEach(el => {
          if (el.dataset.delay && !skip) el.style.transitionDelay = el.dataset.delay + 'ms';
          el.classList.add('in');
        });
      }, skip ? 0 : 2750),
    ];

    const blobs = all('.hb'), tickets = all('.tkc'), layers = all('#aurora i'), heading = one('#h1');
    let lastY = scrollY, frame = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    function update() {
      frame = 0;
      const distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      progress.style.transform = 'scaleX(' + Math.min(1, scrollY / distance) + ')';
      if (Math.abs(scrollY - lastY) > 6 || scrollY < 140) {
        nav.classList.toggle('hide', scrollY > 140 && scrollY > lastY);
        lastY = scrollY;
      }
      top.classList.toggle('show', scrollY > innerHeight * 1.2);
      if (reduced || scrollY > innerHeight * 1.3) return;
      x += (tx - x) * .14;
      y += (ty - y) * .14;
      blobs.forEach(blob => {
        const d = Number(blob.dataset.d);
        blob.style.transform = `translate(${-x * 60 * d}px,${(-y * 50 - scrollY * .22) * d}px)`;
      });
      tickets.forEach((ticket, i) => {
        const d = Number(ticket.dataset.d);
        ticket.style.transform = `translate(${-x * 50 * d}px,${(-y * 40 - scrollY * .12) * d}px) rotate(${(i ? 5 : -7) + x * 4 * d}deg)`;
      });
      layers.forEach((layer, i) => {
        layer.style.transform = `translate(${x * (80 + i * 30)}px,${y * (60 + i * 20)}px)`;
      });
      heading.style.transform = `translate(${x * -14}px,${scrollY * -.06}px)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > .001) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { signal, passive: true });
    window.addEventListener('resize', schedule, { signal });
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    if (!reduced) {
      root.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        tx = event.clientX / innerWidth - .5;
        ty = event.clientY / innerHeight - .5;
        schedule();
      }, { signal });
      all('[data-mag]').forEach(button => {
        button.addEventListener('pointermove', event => {
          if (event.pointerType !== 'mouse') return;
          const box = button.getBoundingClientRect();
          button.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * .28}px,${(event.clientY - box.top - box.height / 2) * .4}px)`;
        }, { signal });
        button.addEventListener('pointerleave', () => { button.style.transform = ''; }, { signal });
      });
    }
    update();
    return () => {
      controller.abort();
      observer.disconnect();
      themeCleanup();
      menuCleanup();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(loading);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="landing-redesign pendaftaran-redesign">
      <div dangerouslySetInnerHTML={{ __html: registrationHeader }} />
      <RegistrationForm hasQris={hasQris} />
      <TicketLookup />
      <div dangerouslySetInnerHTML={{ __html: registrationFooter }} />
    </div>
  );
}

