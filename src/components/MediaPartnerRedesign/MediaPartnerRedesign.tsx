'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { mountPartnershipForm } from '@/lib/partnership-form-mount';
import { mediaPartnerMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './MediaPartnerRedesign.css';

const partners = [
  ['BEM PSIKOLOGI UNISBA', '#595959', 'bem-psikologi-unisba.jpg'],
  ['BEM PSIKOLOGI UNIVERSITAS TARUMANAGARA', '#9b4f54', 'bem-psikologi-universitas-tarumanagara.jpg'],
  ['DEMA F PSIKOLOGI UIN SGD BANDUNG', '#6b3e8b', 'dema-f-psikologi-uin-sgd-bandung.jpg'],
  ['HIMA EXPSIBITION PSIKOLOGI UNIBI', '#168f91', 'hima-expsibition-psikologi-unibi.jpg'],
  ['HIMA MD UIN SGD BANDUNG', '#b82b29', 'hima-md-uin-sgd-bandung.jpg'],
  ['HIMA PSIKOLOGI INABA', '#d4a52b', 'hima-psikologi-inaba.jpg'],
  ['HIMA PSIKOLOGI UMB', '#c07aab', 'hima-psikologi-umb.jpg'],
  ['DEMA UIN SGD BANDUNG', '#b7ac3a', 'dema-uin-sgd-bandung.jpg'],
  ['BEM UMBANDUNG', '#1d66b0', 'bem-umbandung.jpg'],
  ['HIMA PSIKOLOGI UNIVERSITAS BHAKTI KENCANA', '#5c2d91', 'hima-psikologi-universitas-bhakti-kencana.jpg'],
  ['MPK SMAN 1 Baleendah', '#6798c9', 'mpk-sman-1-baleendah.png'],
  ['SMAN 20 BANDUNG', '#00a0e3', 'sman-20-bandung.png'],
  ['SMAN 27 BANDUNG', '#003f8c', 'sman-27-bandung.png'],
] as const;

const categories = [
  { label: 'Kategori 01', title: 'Media Kampus & Organisasi', description: 'Lembaga pers mahasiswa, akun informasi kampus, himpunan jurusan, serta kanal publikasi di lingkungan perguruan tinggi.', tags: ['Lembaga pers mahasiswa', 'Akun informasi kampus', 'Himpunan jurusan', 'Kanal publikasi kampus'], color: '#57438a', shape: 'purple' },
  { label: 'Kategori 02', title: 'Media Komunitas', description: 'Komunitas kesadaran kesehatan mental, pegiat seni pertunjukan, desain grafis, musik, dan ruang kreatif anak muda.', tags: ['Kesadaran kesehatan mental', 'Seni pertunjukan', 'Desain grafis', 'Musik', 'Ruang kreatif'], color: '#d8517f', shape: 'pink' },
  { label: 'Kategori 03', title: 'Kanal Publik & Media Digital', description: 'Portal informasi acara (event info), media daring, radio, podcast, serta kanal edukasi yang menjangkau audiens umum.', tags: ['Portal event info', 'Media daring', 'Radio', 'Podcast', 'Kanal edukasi'], color: '#3fa39b', shape: 'teal' },
] as const;

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (start: number, end: number, amount: number) => start + (end - start) * amount;

export function MediaPartnerRedesign() {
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
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
    }), { threshold: .18 });
    all<HTMLElement>('.reveal').forEach(element => {
      if (element.closest('.hero')) {
        const timeout = window.setTimeout(() => element.classList.add('in'), reduced ? 0 : Number(element.dataset.delay) || 0);
        cleanup.push(() => clearTimeout(timeout));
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
      menu?.setAttribute('aria-label', 'Buka menu');
    }));
    all<HTMLAnchorElement>('a[href^="#"]').forEach(link => on(link, 'click', event => {
      const href = link.getAttribute('href');
      const target = href && href !== '#' ? one<HTMLElement>(href) : null;
      if (!target) return;
      event.preventDefault(); target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
    }));
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    const sphere = one<HTMLElement>('#sphere'), dome = one<HTMLElement>('#dome'), domeWrap = one<HTMLElement>('#domewrap');
    const count = one<HTMLElement>('#dcount');
    const viewer = one<HTMLElement>('#viewer'), card = one<HTMLElement>('#vcard');
    const viewerLogo = one<HTMLElement>('#vmono'), viewerName = one<HTMLElement>('#vname');
    const closeButton = one<HTMLButtonElement>('#vx');
    if (!sphere || !dome || !domeWrap || !viewer || !card || !viewerLogo || !viewerName || !closeButton) {
      cleanup.forEach(remove => remove());
      return;
    }
    viewer.inert = true;
    const tiles: Array<{ element: HTMLButtonElement; partner: number; longitude: number; latitude: number }> = [];
    for (let row = 0; row < 5; row++) for (let column = 0; column < 24; column++) {
      const longitude = column * 15 + (row % 2 ? 7.5 : 0), latitude = (row - 2) * 15.5;
      const index = (column + row * 3) % partners.length, partner = partners[index];
      const tile = document.createElement('button'); tile.type = 'button'; tile.className = 'tile'; tile.tabIndex = -1;
      tile.setAttribute('aria-label', partner[0]);
      tile.style.transform = `rotateY(${longitude}deg) rotateX(${latitude}deg) translateZ(-1000px)`;
      const face = document.createElement('span'); face.className = 'tc'; face.style.setProperty('--c', partner[1]);
      const image = document.createElement('img'); image.src = `/media-partners/${partner[2]}`; image.alt = '';
      const name = document.createElement('b'); name.textContent = partner[0];
      face.append(image, name); tile.append(face); sphere.append(tile);
      tiles.push({ element: tile, partner: index, longitude, latitude });
    }
    cleanup.push(() => sphere.replaceChildren());

    let trigger: HTMLElement | null = null;
    const openViewer = (index: number, element: HTMLElement) => {
      trigger = element; const partner = partners[index];
      card.style.setProperty('--c', partner[1]);
      const image = document.createElement('img'); image.src = `/media-partners/${partner[2]}`; image.alt = `Logo ${partner[0]}`;
      viewerLogo.replaceChildren(image); viewerName.textContent = partner[0];
      viewer.inert = false; viewer.setAttribute('aria-hidden', 'false'); viewer.classList.add('on');
      closeButton.focus();
    };
    const closeViewer = () => {
      if (!viewer.classList.contains('on')) return;
      viewer.classList.remove('on'); viewer.setAttribute('aria-hidden', 'true'); viewer.inert = true;
      trigger?.focus();
    };
    on(closeButton, 'click', closeViewer);
    on(one('.vback'), 'click', closeViewer);

    const listGrid = one<HTMLUListElement>('#mplist-grid');
    const listTotal = one<HTMLElement>('#mplist-total');
    if (listTotal) listTotal.textContent = `${partners.length} Mitra Terkonfirmasi`;
    if (listGrid) {
      partners.forEach((partner, index) => {
        const item = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'mplist-item';
        button.style.setProperty('--c', partner[1]);
        button.setAttribute('aria-label', `Lihat logo ${partner[0]}`);
        const num = document.createElement('span');
        num.className = 'mplist-num';
        num.textContent = String(index + 1).padStart(2, '0');
        const dot = document.createElement('span');
        dot.className = 'mplist-dot';
        dot.setAttribute('aria-hidden', 'true');
        const name = document.createElement('span');
        name.className = 'mplist-name';
        name.textContent = partner[0];
        const arrow = document.createElement('span');
        arrow.className = 'mplist-arr';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        button.append(num, dot, name, arrow);
        on(button, 'click', () => openViewer(index, button));
        item.append(button);
        listGrid.append(item);
      });
      cleanup.push(() => listGrid.replaceChildren());
    }
    on(window, 'keydown', event => {
      const key = (event as KeyboardEvent).key;
      if (key === 'Escape') closeViewer();
      if (key === 'Tab' && viewer.classList.contains('on')) {
        event.preventDefault(); closeButton.focus();
      }
    });

    let rotationY = -8, rotationX = -4, velocityX = 0, velocityY = 0;
    let dragging = false, moved = 0, lastX = 0, lastY = 0, idleTime = 0;
    on(domeWrap, 'pointerdown', event => {
      const pointer = event as PointerEvent;
      dragging = true; moved = 0; lastX = pointer.clientX; lastY = pointer.clientY;
      domeWrap.classList.add('drag');
      domeWrap.setPointerCapture(pointer.pointerId);
    });
    on(domeWrap, 'pointermove', event => {
      if (!dragging) return;
      const pointer = event as PointerEvent, dx = pointer.clientX - lastX, dy = pointer.clientY - lastY;
      lastX = pointer.clientX; lastY = pointer.clientY; moved += Math.abs(dx) + Math.abs(dy);
      rotationY -= dx * .2; rotationX = Math.max(-16, Math.min(16, rotationX + dy * .12));
      velocityX = -dx * .2; velocityY = dy * .12; idleTime = 0;
    });
    on(domeWrap, 'pointerup', event => {
      dragging = false; domeWrap.classList.remove('drag');
      if (moved >= 6) return;
      const pointer = event as PointerEvent;
      const tile = document.elementFromPoint(pointer.clientX, pointer.clientY)?.closest<HTMLButtonElement>('.media-partner-redesign .tile');
      const selected = tiles.find(item => item.element === tile);
      if (selected) openViewer(selected.partner, selected.element);
    });
    on(domeWrap, 'pointercancel', () => { dragging = false; domeWrap.classList.remove('drag'); });

    const panel = one<HTMLElement>('#kp'), tabs = all<HTMLButtonElement>('#kt button');
    const setCategory = (index: number) => {
      if (!panel) return;
      const category = categories[index]; panel.style.setProperty('--c', category.color);
      tabs.forEach((tab, tabIndex) => {
        tab.classList.toggle('on', index === tabIndex);
        tab.setAttribute('aria-pressed', String(index === tabIndex));
      });
      const content = document.createElement('div'); content.className = 'in';
      const label = document.createElement('small'); label.textContent = category.label;
      const title = document.createElement('h3'); title.className = 'disp'; title.textContent = category.title;
      const description = document.createElement('p'); description.textContent = category.description;
      content.append(label, title, description);
      const tags = document.createElement('div'); tags.className = 'cs';
      category.tags.forEach((text, tagIndex) => {
        const tag = document.createElement('span'); tag.textContent = text; tag.style.setProperty('--i', String(tagIndex)); tags.append(tag);
      });
      const shape = document.createElement('img'); shape.src = `/landing-redesign/${category.shape}.webp`; shape.alt = '';
      panel.replaceChildren(content, tags, shape);
    };
    tabs.forEach((tab, index) => {
      on(tab, 'pointerenter', () => setCategory(index));
      on(tab, 'focus', () => setCategory(index));
      on(tab, 'click', () => setCategory(index));
    });
    setCategory(0);

    const exchange = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); exchange.unobserve(entry.target); }
    }), { threshold: .3 });
    all<HTMLElement>('.xc').forEach(item => reduced ? item.classList.add('in') : exchange.observe(item));
    cleanup.push(() => exchange.disconnect());
    cleanup.push(
      mountPartnershipForm(root, {
        source: 'MEDIA_PARTNER',
        picSelector: '#f1',
        orgSelector: '#f2',
        contactSelector: '#f3',
        categoryName: 'cat',
        notesSelector: '#f4',
        errorIds: {
          namaPic: 'f1-err',
          organisasi: 'f2-err',
          kontak: 'f3-err',
          pesan: 'f4-err',
        },
        defaultSubmitHtml: 'Ajukan Kerja Sama Media Partner <span class="arrow">↗</span>',
        successMessage: (namaPic, organisasi) =>
          `Pengajuan media partner dari ${namaPic} (${organisasi}) berhasil dikirim dan masuk ke panel panitia Artphoria.`,
      })
    );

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
      if (reduced || (event.target as Element).closest('a,button,input,textarea,label')) return;
      const pointer = event as MouseEvent, color = colors[Math.floor(Math.random() * colors.length)];
      for (let index = 0; index < 7; index++) {
        const spot = document.createElement('span'), size = index ? 6 + Math.random() * 16 : 38 + Math.random() * 24;
        const angle = Math.random() * Math.PI * 2, distance = index ? 40 + Math.random() * 90 : 0;
        spot.className = 'splat';
        spot.style.cssText = `left:${pointer.clientX - size / 2}px;top:${pointer.clientY - size / 2}px;width:${size}px;height:${size}px;background:${color}`;
        root.append(spot);
        spot.animate([
          { transform: 'translate(0,0) scale(.1)', opacity: .95 },
          { transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(1)`, opacity: .85, offset: .4 },
          { transform: `translate(${Math.cos(angle) * distance * 1.2}px,${Math.sin(angle) * distance * 1.2 + 30}px) scale(${index ? .4 : 1.5})`, opacity: 0 },
        ], { duration: 1500, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => spot.remove();
      }
    });

    const nav = one<HTMLElement>('#nav'), progress = one<HTMLElement>('#prog'), top = one<HTMLElement>('#totop');
    const hero = one<HTMLElement>('#hero'), heading = one<HTMLElement>('#h1');
    const blobs = all<HTMLElement>('.hero .hb'), aurora = all<HTMLElement>('#aurora i');
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2, smoothX = mouseX, smoothY = mouseY;
    let lastDirection = scrollY, previousTime = 0, counted = 0, frameId = 0;
    on(window, 'pointermove', event => { mouseX = (event as PointerEvent).clientX; mouseY = (event as PointerEvent).clientY; });
    const frame = (now: number) => {
      const y = scrollY, vh = innerHeight, delta = Math.min(50, now - previousTime || 16); previousTime = now;
      smoothX = lerp(smoothX, mouseX, .14); smoothY = lerp(smoothY, mouseY, .14);
      progress?.style.setProperty('transform', `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`);
      if (y > lastDirection + 6 && y > 140) nav?.classList.add('hide');
      else if (y < lastDirection - 6 || y < 140) nav?.classList.remove('hide');
      if (Math.abs(y - lastDirection) > 6) lastDirection = y;
      top?.classList.toggle('show', y > vh * 1.2);
      if (!reduced && hero && hero.getBoundingClientRect().bottom > 0) {
        const nx = smoothX / innerWidth - .5, ny = smoothY / innerHeight - .5;
        blobs.forEach(blob => { const depth = Number(blob.dataset.d) || 0; blob.style.transform = `translate3d(${-nx * 60 * depth}px,${-ny * 50 * depth - y * .22 * depth}px,0)`; });
        aurora.forEach((glow, index) => { glow.style.transform = `translate(${nx * (80 + index * 30)}px,${ny * (60 + index * 20) + Math.sin(now / 2600 + index) * 30}px)`; });
        if (heading) heading.style.transform = `translate(${nx * -14}px,${y * -.06}px)`;
      }
      const domeBox = dome.getBoundingClientRect();
      if (domeBox.bottom > 0 && domeBox.top < vh) {
        if (!dragging && !reduced) {
          rotationY += velocityX; rotationX += velocityY;
          velocityX *= .94; velocityY *= .9;
          if (Math.abs(velocityX) < .02 && Math.abs(velocityY) < .02) {
            idleTime += delta; if (idleTime > 600) rotationY += delta * .004;
          }
          rotationX = lerp(rotationX, Math.max(-12, Math.min(12, rotationX)), .1);
        }
        sphere.style.transform = `translateZ(860px) rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
        if (counted < 1 && domeBox.top < vh * .7) {
          counted = Math.min(1, counted + delta / 1400);
          if (count) count.textContent = String(Math.round(partners.length * (1 - (1 - counted) ** 3)));
        }
      }
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(frameId); cleanup.forEach(remove => remove()); };
  }, []);

  return <div ref={rootRef} className="landing-redesign media-partner-redesign" dangerouslySetInnerHTML={{ __html: mediaPartnerMarkup }} />;
}
