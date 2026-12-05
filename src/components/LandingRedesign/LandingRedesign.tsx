'use client';

import { useEffect, useRef } from 'react';
import { LandingPreloader } from '@/components/LandingPreloader/LandingPreloader';
import { landingMarkup } from './markup';
import './LandingRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function LandingRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [];

    all<HTMLElement>('.hero .ln').forEach((line) => line.classList.add('in'));
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    all<HTMLElement>('.reveal, .step, .ft .big').forEach((element) => revealObserver.observe(element));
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

    const theme = one<HTMLButtonElement>('#theme');
    const toggleTheme = () => {
      const dark = root.dataset.theme !== 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      one<SVGCircleElement>('#sun')?.setAttribute('r', dark ? '7' : '4.2');
      const rays = one<SVGPathElement>('#rays');
      if (rays) rays.style.opacity = dark ? '0' : '1';
      theme?.setAttribute('aria-label', dark ? 'Gunakan tema terang' : 'Gunakan tema gelap');
    };
    theme?.addEventListener('click', toggleTheme);
    cleanup.push(() => theme?.removeEventListener('click', toggleTheme));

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
    const width = 1377;
    const height = 739;
    const centerX = width / 2;
    const centerY = height / 2;
    const positions = [
      [801, 30, 180, 224], [925, 63, 356, 207], [87, 84, 194, 235],
      [53, 254, 62, 74], [1243, 260, 74, 59], [1188, 302, 159, 175],
      [58, 321, 67, 102], [30, 403, 136, 188], [312, 444, 83, 94],
      [174, 471, 236, 238], [373, 486, 334, 222], [1022, 220, 74, 74],
      [124, 190, 1061, 272],
    ];
    const setAssembly = (progress: number) => {
      pieces.forEach((piece, index) => {
        const [x, y, w, h] = positions[index];
        const isWord = index === positions.length - 1;
        const t = clamp((progress - (isWord ? 0.5 : index * 0.012)) / 0.65);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        if (isWord) {
          const amount = clamp((progress - 0.55) / 0.4);
          piece.style.opacity = String(amount);
          piece.style.transform = `translateY(${(1 - amount) * 26}px) scale(${0.94 + amount * 0.06})`;
          piece.style.filter = amount >= 1 ? '' : `blur(${(1 - amount) * 10}px)`;
          return;
        }
        const px = x + w / 2;
        const py = y + h / 2;
        const radius = Math.hypot(px - centerX, py - centerY) + (1 - eased) * width * 0.55;
        const angle = Math.atan2(py - centerY, px - centerX) - (1 - eased) * Math.PI * 1.7;
        const tx = centerX + radius * Math.cos(angle) - px;
        const ty = centerY + radius * Math.sin(angle) - py;
        piece.style.opacity = String(0.25 + 0.75 * clamp(t * 3));
        piece.style.transform = `translate(${tx / w * 100}%, ${ty / h * 100}%) rotate(${(eased - 1) * 220 + (index === 11 ? progress * 540 : 0)}deg) scale(${0.25 + 0.75 * eased})`;
      });
    };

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

    const cursor = one<HTMLElement>('#cur');
    const moveCursor = (event: PointerEvent) => {
      if (cursor && event.pointerType === 'mouse') cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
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
    const growCursor = (event: MouseEvent) => {
      const target = event.target;
      cursor?.classList.toggle('big', target instanceof Element && Boolean(target.closest('.pc, .stage, .step')));
    };
    root.addEventListener('mouseover', growCursor);
    cleanup.push(() => root.removeEventListener('mouseover', growCursor));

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
      all<HTMLElement>('.tilt, #catalog').forEach((card) => {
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
      const colors = ['#57438a', '#d8517f', '#3fa39b', '#f4d54e', '#ee8f2a', '#4e9e6e', '#2a68b0'];
      const splash = (event: MouseEvent) => {
        if (event.target instanceof Element && event.target.closest('button, a')) return;
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let index = 0; index < 7; index++) {
          const dot = document.createElement('i');
          const size = index ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
          dot.className = 'splat';
          dot.style.cssText = `left:${event.clientX - size / 2}px;top:${event.clientY - size / 2}px;width:${size}px;height:${size}px;background:${color}`;
          root.append(dot);
          const angle = Math.random() * Math.PI * 2;
          const radius = index ? 40 + Math.random() * 90 : 0;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          dot.animate([
            { transform: 'translate(0, 0) scale(.1)', opacity: 0.95 },
            { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.85, offset: 0.4 },
            { transform: `translate(${x * 1.2}px, ${y * 1.2 + 30}px) scale(.4)`, opacity: 0 },
          ], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => dot.remove();
        }
      };
      root.addEventListener('click', splash);
      cleanup.push(() => root.removeEventListener('click', splash));
    }

    let frame = 0;
    let previousScroll = window.scrollY;
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const distance = document.documentElement.scrollHeight - viewport;
      const progress = one<HTMLElement>('#prog');
      if (progress) progress.style.transform = `scaleX(${clamp(scroll / Math.max(1, distance))})`;
      const nav = one<HTMLElement>('#nav');
      if (scroll > 140 && scroll > previousScroll + 6) nav?.classList.add('hide');
      else if (scroll < previousScroll - 6 || scroll < 140) nav?.classList.remove('hide');
      previousScroll = scroll;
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
      const identity = one<HTMLElement>('#identitas');
      if (identity && assembly) {
        const rect = identity.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < viewport) {
          setAssembly(reduced || window.innerWidth <= 980 ? 1 : clamp((-rect.top / Math.max(1, rect.height - viewport)) / 0.62));
        }
      }
      const text = one<HTMLElement>('#txt');
      if (text && words.length) {
        const rect = text.getBoundingClientRect();
        const amount = clamp((viewport * 0.82 - rect.top) / (rect.height + viewport * 0.54));
        words.forEach((word, index) => {
          word.style.opacity = String(0.14 + 0.86 * clamp((amount * 1.25 - index / words.length) * 7));
        });
      }
      if (timeline && list && lineLength) {
        const rect = list.getBoundingClientRect();
        timeline.style.strokeDashoffset = String(lineLength * (1 - clamp((viewport * 0.62 - rect.top) / rect.height)));
      }
      const sections = ['top', 'tentang', 'kegiatan', 'identitas', 'timeline', 'kemitraan', 'kontak'];
      let current = 0;
      sections.forEach((id, index) => {
        const element = one<HTMLElement>(`#${id}`);
        if (element && element.getBoundingClientRect().top < viewport * 0.4) current = index;
      });
      const navIndex = [0, 1, 2, 2, 3, 5, 7][current];
      all<HTMLAnchorElement>('#links a').forEach((link, index) => link.classList.toggle('on', index === navIndex));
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

  return <><LandingPreloader /><div ref={rootRef} className="landing-redesign" dangerouslySetInnerHTML={{ __html: landingMarkup }} /></>;
}
