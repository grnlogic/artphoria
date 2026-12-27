'use client';

import { useEffect, useRef } from 'react';
import { LandingPreloader } from '@/components/LandingPreloader/LandingPreloader';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { mountWordReveal } from '@/lib/reveal-words';
import { mountHeroAlpaca } from './heroAlpaca';
import { landingMarkup } from './markup';
import { assembleLogo, paintSplash } from './paint';
import './LandingRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function LandingRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openingRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [];
    const alpaca = one<HTMLElement>('#hero .hero-alpaca');
    if (alpaca) cleanup.push(mountHeroAlpaca(alpaca, openingRef.current));

    all<HTMLElement>('.hero .ln').forEach((line) => line.classList.add('in'));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    all<HTMLElement>('.reveal, .step').forEach((element) => revealObserver.observe(element));
    cleanup.push(() => revealObserver.disconnect());

    const chips = all<HTMLButtonElement>('#chips .chip');
    const cards = all<HTMLElement>('#cards .pc');
    chips.forEach((chip) => {
      const onClick = () => {
        const filter = chip.dataset.f;
        const previous = new Map(cards.map((card) => [card, card.getBoundingClientRect()]));
        chips.forEach((item) => item.classList.toggle('on', item === chip));
        const visible = cards.filter((card) => filter === 'all' || card.dataset.cat === filter);
        cards.forEach((card) => {
          card.classList.toggle('hid', !visible.includes(card));
          card.classList.toggle('big', filter === 'all' ? card.dataset.cat === 'show' : card === visible[0]);
        });
        one('#cards')?.classList.toggle('one', visible.length === 1);
        if (!reduced) visible.forEach((card) => {
          const before = previous.get(card);
          const after = card.getBoundingClientRect();
          if (!before || !after.width || !after.height) return;
          card.animate([
            {
              transform: before.width
                ? `translate(${before.left - after.left}px, ${before.top - after.top}px) scale(${before.width / after.width}, ${before.height / after.height})`
                : 'translateY(24px) scale(.96)',
              opacity: before.width ? 1 : 0,
            },
            { transform: 'none', opacity: 1 },
          ], { duration: 800, easing: 'cubic-bezier(.2,.9,.1,1)' });
        });
      };
      chip.addEventListener('click', onClick);
      cleanup.push(() => chip.removeEventListener('click', onClick));
    });

    cleanup.push(mountThemeToggle(root));
    cleanup.push(mountPartnershipDropdown(root));

    const menuButton = one<HTMLButtonElement>('#menu-toggle');
    const links = one<HTMLElement>('#links');
    const toggleMenu = () => {
      const open = links?.classList.toggle('open') ?? false;
      menuButton?.setAttribute('aria-expanded', String(open));
      menuButton?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    };
    menuButton?.addEventListener('click', toggleMenu);
    cleanup.push(() => menuButton?.removeEventListener('click', toggleMenu));

    all<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
      const onClick = (event: MouseEvent) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const destination = one<HTMLElement>(id);
        if (!destination) return;
        event.preventDefault();
        destination.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
        links?.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
      };
      link.addEventListener('click', onClick);
      cleanup.push(() => link.removeEventListener('click', onClick));
    });

    const toTop = one<HTMLButtonElement>('#totop');
    const backToTop = () => window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    toTop?.addEventListener('click', backToTop);
    cleanup.push(() => toTop?.removeEventListener('click', backToTop));

    const assembly = one<HTMLElement>('#asm-id');
    const pieces = all<HTMLImageElement>('#asm-id img');
    const setAssembly = (progress: number) => assembleLogo(pieces, progress);

    const identity = one<HTMLElement>('#identitas');
    if (identity && assembly) {
      if (reduced) {
        setAssembly(1);
      } else {
        setAssembly(0);
        let played = false;
        let assemblyRaf = 0;
        const identityObserver = new IntersectionObserver((entries) => {
          if (played || !entries.some((entry) => entry.isIntersecting)) return;
          played = true;
          identityObserver.disconnect();
          const start = performance.now();
          const duration = 1600;
          const step = (now: number) => {
            const progress = clamp((now - start) / duration);
            setAssembly(progress);
            if (progress < 1) assemblyRaf = window.requestAnimationFrame(step);
            else assemblyRaf = 0;
          };
          assemblyRaf = window.requestAnimationFrame(step);
        }, { threshold: 0.2 });
        identityObserver.observe(identity);
        cleanup.push(() => {
          identityObserver.disconnect();
          if (assemblyRaf) window.cancelAnimationFrame(assemblyRaf);
        });
      }
    }

    all<HTMLButtonElement>('#sw button').forEach((swatch) => {
      const names = swatch.dataset.b?.split(',') ?? [];
      const highlight = () => {
        pieces.forEach((piece) => {
          const selected = names.includes(piece.classList[0]);
          piece.classList.toggle('hl', selected);
          piece.classList.toggle('dim', !selected);
        });
        swatch.classList.add('on');
      };
      const clear = () => {
        pieces.forEach((piece) => piece.classList.remove('hl', 'dim'));
        swatch.classList.remove('on');
      };
      swatch.addEventListener('mouseenter', highlight);
      swatch.addEventListener('mouseleave', clear);
      swatch.addEventListener('focus', highlight);
      swatch.addEventListener('blur', clear);
      cleanup.push(() => {
        swatch.removeEventListener('mouseenter', highlight);
        swatch.removeEventListener('mouseleave', clear);
        swatch.removeEventListener('focus', highlight);
        swatch.removeEventListener('blur', clear);
      });
    });

    const paragraphs = all<HTMLParagraphElement>('#txt p');
    const wordGroups = paragraphs.map((paragraph) => {
      const words: HTMLSpanElement[] = [];
      const text = paragraph.textContent ?? '';
      paragraph.replaceChildren();
      text.split(/(\s+)/).forEach((part) => {
        if (/^\s+$/.test(part)) paragraph.append(document.createTextNode(part));
        else if (part) {
          const span = document.createElement('span');
          span.className = 'w';
          span.textContent = part;
          paragraph.append(span);
          words.push(span);
        }
      });
      return words;
    });
    const words = wordGroups.flat();
    cleanup.push(mountWordReveal([{ element: one<HTMLElement>('#txt'), words }], reduced));
    const timeline = one<SVGPathElement>('#tlpath');
    const timelineBase = one<SVGPathElement>('#tlbase');
    const list = one<HTMLElement>('#list');
    let lineLength = 0;
    const buildTimeline = () => {
      if (!timeline || !timelineBase || !list) return;
      const rect = list.getBoundingClientRect();
      const points = all<HTMLElement>('.step .no').map((number) => {
        const item = number.getBoundingClientRect();
        return [item.left - rect.left + 12, item.top - rect.top + item.height * 0.26];
      });
      if (!points.length) return;
      let path = `M ${points[0][0]} 0 L ${points[0][0]} ${points[0][1]}`;
      for (let index = 1; index < points.length; index++) {
        const prev = points[index - 1];
        const next = points[index];
        const middle = (prev[1] + next[1]) / 2;
        path += ` C ${prev[0] + 60} ${middle}, ${next[0] - 60} ${middle}, ${next[0]} ${next[1]}`;
      }
      path += ` L ${points.at(-1)?.[0]} ${rect.height}`;
      timeline.setAttribute('d', path);
      timelineBase.setAttribute('d', path);
      lineLength = timeline.getTotalLength();
      timeline.style.strokeDasharray = String(lineLength);
    };

    const moveCursor = (event: PointerEvent) => {
      if (reduced || event.pointerType !== 'mouse' || window.scrollY > window.innerHeight * 1.3) return;
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      all<HTMLElement>('.hero .hb').forEach((blob) => {
        const depth = Number(blob.dataset.d ?? 0);
        blob.style.transform = `translate3d(${-x * 60 * depth}px, ${-y * 50 * depth}px, 0)`;
      });
      all<HTMLElement>('#aurora i').forEach((glow, index) => {
        glow.style.transform = `translate(${x * (80 + index * 30)}px, ${y * (60 + index * 20)}px)`;
      });
      const headline = one<HTMLElement>('#h1');
      if (headline) headline.style.transform = `translateX(${-x * 14}px)`;
    };
    root.addEventListener('pointermove', moveCursor);
    cleanup.push(() => root.removeEventListener('pointermove', moveCursor));
    if (!reduced) {
      all<HTMLElement>('[data-mag]').forEach((button) => {
        const move = (event: PointerEvent) => {
          const rect = button.getBoundingClientRect();
          button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.28}px, ${(event.clientY - rect.top - rect.height / 2) * 0.4}px)`;
        };
        const reset = () => { button.style.transform = ''; };
        button.addEventListener('pointermove', move);
        button.addEventListener('pointerleave', reset);
        cleanup.push(() => {
          button.removeEventListener('pointermove', move);
          button.removeEventListener('pointerleave', reset);
        });
      });
      all<HTMLElement>('.tilt').forEach((card) => {
        const move = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(1000px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)`;
        };
        const reset = () => { card.style.transform = ''; };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', reset);
        cleanup.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', reset);
        });
      });
      const splash = (event: MouseEvent) => {
        if (event.target instanceof Element && event.target.closest('button, a')) return;
        paintSplash(root, event.clientX, event.clientY);
      };
      root.addEventListener('click', splash);
      cleanup.push(() => root.removeEventListener('click', splash));
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const distance = document.documentElement.scrollHeight - viewport;
      const progress = one<HTMLElement>('#prog');
      if (progress) progress.style.transform = `scaleX(${clamp(scroll / Math.max(1, distance))})`;
      toTop?.classList.toggle('show', scroll > viewport * 1.2);
      const partnership = one<HTMLElement>('#kemitraan');
      if (partnership) {
        const rect = partnership.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < viewport) {
          all<HTMLElement>('.part .bl').forEach((blob) => {
            blob.style.translate = `0 ${(rect.top - viewport / 2) * Number(blob.dataset.d ?? 0) * -1}px`;
          });
        }
      }
      if (timeline && list && lineLength) {
        const rect = list.getBoundingClientRect();
        timeline.style.strokeDashoffset = String(lineLength * (1 - clamp((viewport * 0.62 - rect.top) / rect.height)));
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const resize = () => { buildTimeline(); schedule(); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    cleanup.push(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      if (frame) window.cancelAnimationFrame(frame);
    });
    buildTimeline();
    update();
    return () => cleanup.forEach((remove) => remove());
  }, []);

  return <><LandingPreloader dialogRef={openingRef} /><div ref={rootRef} className="landing-redesign" dangerouslySetInnerHTML={{ __html: landingMarkup }} /></>;
}
