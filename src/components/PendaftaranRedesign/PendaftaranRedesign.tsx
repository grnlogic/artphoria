'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { pendaftaranMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './PendaftaranRedesign.css';

export function PendaftaranRedesign() {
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

    all<HTMLElement>('.hero .ln').forEach((line) => line.classList.add('in'));

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            reveal.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    all<HTMLElement>('.reveal').forEach((element) => {
      if (element.closest('.hero') || reduced) {
        const timeout = window.setTimeout(
          () => element.classList.add('in'),
          reduced ? 0 : Number(element.dataset.delay) || 0,
        );
        cleanup.push(() => clearTimeout(timeout));
      } else {
        reveal.observe(element);
      }
    });
    cleanup.push(() => reveal.disconnect());

    const menu = one<HTMLButtonElement>('#menu-toggle');
    const links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach((link) =>
      on(link, 'click', () => {
        links?.classList.remove('open');
        menu?.setAttribute('aria-expanded', 'false');
        menu?.setAttribute('aria-label', 'Buka menu');
      }),
    );

    const prog = one<HTMLElement>('#prog');
    const totop = one<HTMLButtonElement>('#totop');
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (prog) prog.style.transform = `scaleX(${Math.min(1, y / max)})`;
      totop?.classList.toggle('show', y > 320);
    };
    on(window, 'scroll', onScroll);
    onScroll();
    on(totop, 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    return () => cleanup.forEach((fn) => fn());
  }, []);

  return (
    <div
      ref={rootRef}
      className="landing-redesign pendaftaran-redesign"
      dangerouslySetInnerHTML={{ __html: pendaftaranMarkup }}
    />
  );
}

