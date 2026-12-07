'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { galeriMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './GaleriRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (start: number, end: number, amount: number) => start + (end - start) * amount;
const colorNames: Record<string, string> = {
  purple: 'Ungu Utama', word: 'Ungu Utama', pink: 'Magenta', pinkS: 'Magenta', pinkM: 'Magenta',
  teal: 'Teal', yellow: 'Kuning Kilau', star: 'Kuning Kilau', orange: 'Oranye',
  green: 'Hijau', greenS: 'Hijau', blue: 'Biru', blueS: 'Biru',
};

export function GaleriRedesign() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);
    const all = <T extends Element>(selector: string) => [...root.querySelectorAll<T>(selector)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: Array<() => void> = [];
    const on = (target: EventTarget | null, type: string, listener: EventListener) => {
      target?.addEventListener(type, listener);
      cleanup.push(() => target?.removeEventListener(type, listener));
    };

    cleanup.push(mountThemeToggle(root));
    all<HTMLElement>('.hero .ln').forEach(line => line.classList.add('in'));
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    }), { threshold: .18 });
    all<HTMLElement>('.reveal').forEach(element => {
      if (element.closest('.hero')) {
        const timeout = window.setTimeout(() => element.classList.add('in'), reduced ? 0 : Number(element.dataset.delay) || 0);
        cleanup.push(() => window.clearTimeout(timeout));
      } else if (reduced) element.classList.add('in');
      else reveal.observe(element);
    });
    cleanup.push(() => reveal.disconnect());

    const menu = one<HTMLButtonElement>('#menu-toggle'), links = one<HTMLElement>('#links');
    on(menu, 'click', () => {
      const open = links?.classList.toggle('open') ?? false;
      menu?.setAttribute('aria-expanded', String(open));
      menu?.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    });
    all<HTMLAnchorElement>('#links a').forEach(link => on(link, 'click', () => {
      links?.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false');
    }));
    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const id = link.getAttribute('href');
      const target = id && id !== '#' ? one<HTMLElement>(id) : null;
      if (!target) return;
      event.preventDefault(); target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    const scrubs = all<HTMLElement>('.scrub').map(element => {
      const paragraph = element.querySelector('p'), words: HTMLElement[] = [];
      if (paragraph) {
        const nodes = (paragraph.textContent ?? '').split(/(\s+)/).map(token => {
          if (/^\s+$/.test(token)) return document.createTextNode(token);
          const span = document.createElement('span'); span.className = 'w'; span.textContent = token;
          words.push(span); return span;
        });
        paragraph.replaceChildren(...nodes);
      }
      return { element, words };
    });

    const stage = one<HTMLElement>('#lgstage'), logo = one<HTMLElement>('#lg'), tip = one<HTMLElement>('#tip');
    const parts = all<HTMLImageElement>('#lg img[data-part]').map(image => ({
      image, name: image.dataset.part ?? '', x: 0, y: 0, vx: 0, vy: 0,
      get cx() { return parseFloat(image.style.left) / 100 * 1377 + parseFloat(image.style.width) / 200 * 1377; },
      get cy() { return parseFloat(image.style.top) / 100 * 739 + image.naturalHeight / Math.max(1, image.naturalWidth) * parseFloat(image.style.width) / 200 * 1377; },
      get width() { return parseFloat(image.style.width) / 100 * 1377; },
      get height() { return image.naturalHeight / Math.max(1, image.naturalWidth) * this.width || this.width; },
    }));
    let pointerX = -999, pointerY = -999, overLogo = false;
    const scatter = () => parts.forEach(part => {
      const dx = part.cx - pointerX, dy = part.cy - pointerY, distance = Math.hypot(dx, dy) || 1;
      part.vx += dx / distance * 30; part.vy += dy / distance * 30;
    });
    on(stage, 'pointermove', event => {
      if (reduced || !logo || !stage || !tip) return;
      const pointer = event as PointerEvent, bounds = logo.getBoundingClientRect(), box = stage.getBoundingClientRect();
      pointerX = (pointer.clientX - bounds.left) / bounds.width * 1377;
      pointerY = (pointer.clientY - bounds.top) / bounds.height * 739;
      overLogo = true;
      stage.style.setProperty('--gx', `${(pointer.clientX - box.left) / box.width * 100}%`);
      stage.style.setProperty('--gy', `${(pointer.clientY - box.top) / box.height * 100}%`);
      tip.style.left = `${pointer.clientX - box.left}px`; tip.style.top = `${pointer.clientY - box.top}px`;
      const nearest = parts.reduce<{ name: string; width: number; distance: number } | null>((best, part) => {
        const distance = Math.hypot(part.cx + part.x - pointerX, part.cy + part.y - pointerY);
        return !best || distance < best.distance ? { name: part.name, width: part.width, distance } : best;
      }, null);
      tip.textContent = nearest && nearest.distance < nearest.width * .9 ? colorNames[nearest.name] : '';
      tip.classList.toggle('on', Boolean(tip.textContent));
    });
    on(stage, 'pointerleave', () => { overLogo = false; tip?.classList.remove('on'); });
    on(stage, 'click', scatter);
    on(stage, 'keydown', event => {
      if (!['Enter', ' '].includes((event as KeyboardEvent).key)) return;
      event.preventDefault(); pointerX = 688; pointerY = 370; scatter();
    });
    all<HTMLButtonElement>('#sw button').forEach(button => {
      const selected = (button.dataset.b ?? '').split(',');
      const highlight = () => {
        parts.forEach(part => {
          const active = selected.includes(part.name);
          part.image.classList.toggle('hl', active); part.image.classList.toggle('dim', !active);
        });
        button.classList.add('on'); root.style.setProperty('--accent', getComputedStyle(button).getPropertyValue('--c'));
      };
      const clear = () => {
        parts.forEach(part => part.image.classList.remove('hl', 'dim'));
        button.classList.remove('on'); root.style.removeProperty('--accent');
      };
      on(button, 'pointerenter', highlight); on(button, 'pointerleave', clear);
      on(button, 'focus', highlight); on(button, 'blur', clear); on(button, 'click', highlight);
    });

    const polaroids = all<HTMLElement>('.pol');
    polaroids.forEach(polaroid => {
      on(polaroid, 'pointermove', event => {
        if (reduced) return;
        const pointer = event as PointerEvent, box = polaroid.getBoundingClientRect();
        const x = (pointer.clientX - box.left) / box.width - .5, y = (pointer.clientY - box.top) / box.height - .5;
        const rotation = parseFloat(getComputedStyle(polaroid).getPropertyValue('--rt')) || 0;
        polaroid.style.transform = `rotate(${rotation}deg) perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg) scale(1.04)`;
      });
      on(polaroid, 'pointerleave', () => { polaroid.style.transform = ''; });
    });
    const hall = one<HTMLElement>('#hall');
    let hallFocused = false, hallOpened = false, curtain = 0;
    on(hall, 'pointerenter', () => { hallFocused = true; });
    on(hall, 'pointerleave', () => { hallFocused = false; });
    on(hall, 'focus', () => { hallFocused = true; });
    on(hall, 'blur', () => { hallFocused = false; });
    const toggleHall = () => {
      hallOpened = !hallOpened;
      hall?.setAttribute('aria-expanded', String(hallOpened));
      hall?.setAttribute('aria-label', hallOpened ? 'Tutup tirai dokumentasi panggung' : 'Buka tirai dokumentasi panggung');
    };
    on(hall, 'click', toggleHall);
    on(hall, 'keydown', event => {
      if (!['Enter', ' '].includes((event as KeyboardEvent).key)) return;
      event.preventDefault(); toggleHall();
    });

    all<HTMLElement>('[data-mag]').forEach(button => {
      on(button, 'pointermove', event => {
        if (reduced) return;
        const pointer = event as PointerEvent, box = button.getBoundingClientRect();
        button.style.transform = `translate(${(pointer.clientX - box.left - box.width / 2) * .28}px,${(pointer.clientY - box.top - box.height / 2) * .4}px)`;
      });
      on(button, 'pointerleave', () => { button.style.transform = ''; });
    });
    const colors = ['#57438a', '#d8517f', '#3fa39b', '#f4d54e', '#ee8f2a', '#4e9e6e', '#2a68b0'];
    on(root, 'click', event => {
      if (reduced || (event.target as Element).closest('a,button')) return;
      const pointer = event as MouseEvent, color = colors[Math.floor(Math.random() * colors.length)];
      for (let index = 0; index < 7; index++) {
        const spot = document.createElement('span'), size = index ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
        const angle = Math.random() * Math.PI * 2, distance = index ? 40 + Math.random() * 90 : 0;
        spot.className = 'splat';
        spot.style.cssText = `left:${pointer.clientX - size / 2}px;top:${pointer.clientY - size / 2}px;width:${size}px;height:${size}px;background:${color}`;
        root.appendChild(spot);
        spot.animate([
          { transform: 'translate(0,0) scale(.1)', opacity: .95 },
          { transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(1)`, opacity: .85, offset: .4 },
          { transform: `translate(${Math.cos(angle) * distance * 1.2}px,${Math.sin(angle) * distance * 1.2 + 30}px) scale(${index ? .4 : 1.5})`, opacity: 0 },
        ], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => spot.remove();
      }
    });

    const nav = one<HTMLElement>('#nav'), progress = one<HTMLElement>('#prog');
    const top = one<HTMLElement>('#totop'), hero = one<HTMLElement>('#hero'), heading = one<HTMLElement>('#h1');
    const blobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i');
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2, smoothX = mouseX, smoothY = mouseY;
    let lastDirection = scrollY, frameId = 0;
    on(window, 'pointermove', event => { mouseX = (event as PointerEvent).clientX; mouseY = (event as PointerEvent).clientY; });
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight;
      smoothX = lerp(smoothX, mouseX, .14); smoothY = lerp(smoothY, mouseY, .14);
      progress?.style.setProperty('transform', `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`);
      if (y > lastDirection + 6 && y > 140) nav?.classList.add('hide');
      else if (y < lastDirection - 6 || y < 140) nav?.classList.remove('hide');
      if (Math.abs(y - lastDirection) > 6) lastDirection = y;
      top?.classList.toggle('show', y > vh * 1.2);
      if (!reduced && hero && hero.getBoundingClientRect().bottom > 0) {
        const nx = smoothX / innerWidth - .5, ny = smoothY / innerHeight - .5;
        blobs.forEach(blob => {
          const depth = Number(blob.dataset.d) || 0;
          blob.style.transform = `translate3d(${-nx * 60 * depth}px,${-ny * 50 * depth - y * .22 * depth}px,0)`;
        });
        aurora.forEach((glow, index) => { glow.style.transform = `translate(${nx * (80 + index * 30)}px,${ny * (60 + index * 20) + Math.sin(now / 2600 + index) * 30}px)`; });
        if (heading) heading.style.transform = `translate(${nx * -14}px,${y * -.06}px)`;
      }
      scrubs.forEach(({ element, words }) => {
        const box = element.getBoundingClientRect();
        if (box.bottom < -50 || box.top > vh + 50) return;
        const amount = reduced ? 1 : clamp((vh * .86 - box.top) / (box.height + vh * .56));
        words.forEach((word, index) => { word.style.opacity = String(.14 + .86 * clamp((amount * 1.25 - index / words.length) * 7)); });
      });
      if (!reduced) parts.forEach(part => {
        let forceX = 0, forceY = 0;
        if (overLogo) {
          const dx = part.cx + part.x - pointerX, dy = part.cy + part.y - pointerY, distance = Math.hypot(dx, dy) || 1;
          if (distance < 210) {
            const force = (1 - distance / 210) ** 2 * 2.2;
            forceX = dx / distance * force * 22; forceY = dy / distance * force * 22;
          }
        }
        part.vx = (part.vx + forceX - part.x * .06) * .86;
        part.vy = (part.vy + forceY - part.y * .06) * .86;
        part.x += part.vx; part.y += part.vy;
        part.image.style.transform = `translate(${part.x / part.width * 100}%,${part.y / part.height * 100}%) rotate(${part.x * .12}deg)`;
      });
      polaroids.forEach(polaroid => {
        const box = polaroid.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        const amount = reduced ? 1 : clamp((vh * .92 - box.top) / (vh * .5));
        polaroid.querySelector<HTMLElement>('.ph')?.style.setProperty('--dev', amount >= 1 ? 'none' : `grayscale(${1 - amount}) sepia(${(1 - amount) * .7}) blur(${(1 - amount) * 10}px) brightness(${1 + (1 - amount) * .5})`);
      });
      if (hall) {
        const box = hall.getBoundingClientRect();
        const target = reduced || hallFocused || hallOpened ? 1 : clamp((vh * .78 - box.top) / (vh * .5)) * .45;
        curtain = reduced ? target : lerp(curtain, target, .06);
        hall.style.setProperty('--open', curtain.toFixed(3));
      }
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(frameId); cleanup.forEach(remove => remove()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign galeri-redesign" dangerouslySetInnerHTML={{ __html: galeriMarkup }} />;
}
