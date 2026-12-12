'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { sponsorshipMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './SponsorshipRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const SCHEMES = [
  {
    code: 'Skema 01 · Dana Produksi',
    title: 'Dukungan Finansial',
    description:
      'Kontribusi pendanaan untuk mendukung produksi program utama Artphoria, meliputi Musical Drama, Poster Competition, dan operasional area festival.',
    tags: ['Musical Drama', 'Poster Competition', 'Operasional Festival', 'Eksposur Penuh'],
    note: 'Fleksibel sesuai kategori paket sponsor.',
    color: 'var(--magenta)',
  },
  {
    code: 'Skema 02 · In-Kind',
    title: 'Dukungan Barang & Jasa',
    description:
      'Penyediaan kebutuhan produksi, konsumsi, perlengkapan panggung, merchandise, atau layanan penunjang kegiatan dengan nilai kontraprestasi yang disesuaikan.',
    tags: ['Konsumsi & F&B', 'Perlengkapan Panggung', 'Merchandise', 'Layanan Produksi'],
    note: 'Nilai kontraprestasi disesuaikan dengan valuasi dukungan.',
    color: 'var(--purple)',
  },
  {
    code: 'Skema 03 · Brand Experience',
    title: 'Aktivasi Brand & Ruang Stan',
    description:
      'Kehadiran langsung perusahaan atau merek melalui ruang stan eksibisi dan interaksi bersama pengunjung mahasiswa maupun masyarakat umum di lokasi festival.',
    tags: ['Ruang Stan Eksibisi', 'Sampling Produk', 'Aktivasi Interaktif', 'Branding Area'],
    note: 'Tersedia koordinasi tata letak stan bersama panitia.',
    color: 'var(--orange)',
  },
] as const;

export function SponsorshipRedesign() {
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
      { threshold: 0.14 },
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
    all<HTMLAnchorElement>('a[href^="#"]').forEach((link) =>
      on(link, 'click', (event) => {
        const href = link.getAttribute('href');
        const target = href && href !== '#' ? one<HTMLElement>(href) : null;
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
      }),
    );
    on(one('#totop'), 'click', () => scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }));

    // Section 01: Interactive Skema Showcase synced to Form radios
    const skemaStage = one<HTMLElement>('#skema-stage');
    const skemaTabs = all<HTMLButtonElement>('#skema-tabs .skema-tab');
    const renderSkema = (index: number) => {
      if (!skemaStage) return;
      const item = SCHEMES[index];
      skemaStage.style.setProperty('--c', item.color);
      skemaTabs.forEach((tab, tabIndex) => {
        const active = tabIndex === index;
        tab.classList.toggle('on', active);
        tab.setAttribute('aria-selected', String(active));
      });

      const body = document.createElement('div');
      body.className = 'skema-body';
      const small = document.createElement('small');
      small.textContent = item.code;
      const heading = document.createElement('h3');
      heading.className = 'disp';
      heading.textContent = item.title;
      const desc = document.createElement('p');
      desc.textContent = item.description;
      const chips = document.createElement('div');
      chips.className = 'skema-chips';
      item.tags.forEach((tag, tagIndex) => {
        const chip = document.createElement('span');
        chip.textContent = tag;
        chip.style.setProperty('--i', String(tagIndex));
        chips.append(chip);
      });
      body.append(small, heading, desc, chips);

      const foot = document.createElement('div');
      foot.className = 'skema-foot';
      const note = document.createElement('span');
      note.textContent = item.note;
      const pick = document.createElement('button');
      pick.type = 'button';
      pick.className = 'skema-pick';
      pick.textContent = 'Pilih Skema Ini di Formulir ↓';
      pick.addEventListener('click', () => {
        const radio = one<HTMLInputElement>(`input[name="scheme"][data-skema-val="${index}"]`);
        if (radio) radio.checked = true;
        one<HTMLElement>('#form')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' });
        one<HTMLInputElement>('#sp-pic')?.focus({ preventScroll: true });
      });
      foot.append(note, pick);

      skemaStage.replaceChildren(body, foot);
    };

    skemaTabs.forEach((tab, index) => {
      on(tab, 'click', () => renderSkema(index));
      on(tab, 'keydown', (event) => {
        const key = (event as KeyboardEvent).key;
        if (key === 'ArrowDown' || key === 'ArrowRight') {
          event.preventDefault();
          const next = (index + 1) % skemaTabs.length;
          renderSkema(next);
          skemaTabs[next]?.focus();
        } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
          event.preventDefault();
          const prev = (index - 1 + skemaTabs.length) % skemaTabs.length;
          renderSkema(prev);
          skemaTabs[prev]?.focus();
        }
      });
    });
    renderSkema(0);

    // Section 02: Subtle pointer-follow glare on exposure cards
    all<HTMLElement>('.exp-card').forEach((card) => {
      on(card, 'pointermove', (event) => {
        if (reduced) return;
        const pointer = event as PointerEvent;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${pointer.clientX - box.left}px`);
        card.style.setProperty('--my', `${pointer.clientY - box.top}px`);
      });
    });

    // Section 03: Interactive 4-step stepper + auto-fan proposal deck on view
    const stepCards = all<HTMLButtonElement>('#step-grid .st-card');
    const stepBar = one<HTMLElement>('#step-bar');
    const stepReadout = one<HTMLElement>('#step-readout');
    let activeStep = 0;
    const setStep = (index: number) => {
      activeStep = (index + stepCards.length) % stepCards.length;
      stepCards.forEach((card, cardIndex) => {
        const active = cardIndex === activeStep;
        card.classList.toggle('on', active);
        card.setAttribute('aria-pressed', String(active));
      });
      if (stepBar) stepBar.style.transform = `scaleX(${(activeStep + 1) / stepCards.length})`;
      if (stepReadout) stepReadout.textContent = `Tahap 0${activeStep + 1} / 0${stepCards.length}`;
    };
    stepCards.forEach((card, index) => on(card, 'click', () => setStep(index)));
    on(one('#step-prev'), 'click', () => setStep(activeStep - 1));
    on(one('#step-next'), 'click', () => setStep(activeStep + 1));
    setStep(0);

    const propDeck = one<HTMLElement>('#prop-deck');
    if (propDeck) {
      const deckObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              propDeck.classList.add('open');
              deckObserver.disconnect();
            }
          });
        },
        { threshold: 0.35 },
      );
      deckObserver.observe(propDeck);
      cleanup.push(() => deckObserver.disconnect());
    }

    // Magnetic micro-motion on CTA buttons
    all<HTMLElement>('[data-mag]').forEach((button) => {
      on(button, 'pointermove', (event) => {
        if (reduced) return;
        const pointer = event as PointerEvent;
        const box = button.getBoundingClientRect();
        button.style.transform = `translate(${(pointer.clientX - box.left - box.width / 2) * 0.22}px,${(pointer.clientY - box.top - box.height / 2) * 0.3}px)`;
      });
      on(button, 'pointerleave', () => {
        button.style.transform = '';
      });
    });

    // Section 04: Inline validation, char counter & sponsorship draft copier
    const form = one<HTMLFormElement>('#fc');
    const picInput = one<HTMLInputElement>('#sp-pic');
    const companyInput = one<HTMLInputElement>('#sp-company');
    const emailInput = one<HTMLInputElement>('#sp-email');
    const notesInput = one<HTMLTextAreaElement>('#sp-notes');
    const charCount = one<HTMLElement>('#char-count');
    const toast = one<HTMLElement>('#toast');

    const setFieldError = (input: HTMLInputElement | HTMLTextAreaElement | null, errId: string, msg: string) => {
      const err = one<HTMLElement>(`#${errId}`);
      if (err) err.textContent = msg;
      input?.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };

    on(picInput, 'input', () => { if (picInput?.value.trim()) setFieldError(picInput, 'sp-pic-err', ''); });
    on(companyInput, 'input', () => { if (companyInput?.value.trim()) setFieldError(companyInput, 'sp-company-err', ''); });
    on(emailInput, 'input', () => { if (emailInput?.value.trim()) setFieldError(emailInput, 'sp-email-err', ''); });
    on(notesInput, 'input', () => {
      if (charCount && notesInput) charCount.textContent = `${notesInput.value.length} / 500`;
      if (notesInput?.value.trim()) setFieldError(notesInput, 'sp-notes-err', '');
    });

    let toastTimeout = 0;
    on(form, 'submit', (event) => {
      event.preventDefault();
      const pic = picInput?.value.trim() ?? '';
      const company = companyInput?.value.trim() ?? '';
      const email = emailInput?.value.trim() ?? '';
      const notes = notesInput?.value.trim() ?? '';
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      let firstInvalid: HTMLElement | null = null;
      if (!pic) {
        setFieldError(picInput, 'sp-pic-err', 'Tuliskan nama lengkap narahubung (PIC).');
        firstInvalid ??= picInput;
      } else setFieldError(picInput, 'sp-pic-err', '');

      if (!company) {
        setFieldError(companyInput, 'sp-company-err', 'Tuliskan nama perusahaan, merek, atau instansi.');
        firstInvalid ??= companyInput;
      } else setFieldError(companyInput, 'sp-company-err', '');

      if (!email || !emailValid) {
        setFieldError(emailInput, 'sp-email-err', 'Masukkan alamat email resmi yang valid.');
        firstInvalid ??= emailInput;
      } else setFieldError(emailInput, 'sp-email-err', '');

      if (!notes) {
        setFieldError(notesInput, 'sp-notes-err', 'Tuliskan kebutuhan proposal atau catatan singkat Anda.');
        firstInvalid ??= notesInput;
      } else setFieldError(notesInput, 'sp-notes-err', '');

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const scheme = form?.querySelector<HTMLInputElement>('input[name="scheme"]:checked')?.value ?? 'Dukungan Finansial';
      const draft = `Halo Tim Partnership Artphoria,\nPIC: ${pic}\nInstansi/Merek: ${company}\nEmail: ${email}\nSkema Minat: ${scheme}\nCatatan: ${notes}`;

      const showStatus = (text: string) => {
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('on');
        clearTimeout(toastTimeout);
        toastTimeout = window.setTimeout(() => toast.classList.remove('on'), 4800);
      };

      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(draft)
          .then(() => showStatus('Draf minat sponsorship tersalin ke papan klip. Kirimkan langsung ke narahubung Artphoria.'))
          .catch(() => showStatus('Draf siap dikirim — silakan salin teks Anda ke narahubung resmi Artphoria.'));
      } else {
        showStatus('Draf siap dikirim — silakan salin teks Anda ke narahubung resmi Artphoria.');
      }
    });
    cleanup.push(() => clearTimeout(toastTimeout));

    // Scroll progress and nav auto-hide
    const nav = one<HTMLElement>('#nav');
    const progress = one<HTMLElement>('#prog');
    const top = one<HTMLElement>('#totop');
    let lastY = scrollY;
    let frameId = 0;

    const frame = () => {
      const y = scrollY;
      const vh = innerHeight;
      progress?.style.setProperty(
        'transform',
        `scaleX(${clamp(y / Math.max(1, document.documentElement.scrollHeight - vh))})`,
      );
      if (y > lastY + 6 && y > 140) nav?.classList.add('hide');
      else if (y < lastY - 6 || y < 140) nav?.classList.remove('hide');
      if (Math.abs(y - lastY) > 6) lastY = y;
      top?.classList.toggle('show', y > vh * 1.2);
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);
      cleanup.forEach((remove) => remove());
    };
  }, []);

  return <div ref={rootRef} className="landing-redesign sponsorship-redesign" dangerouslySetInnerHTML={{ __html: sponsorshipMarkup }} />;
}

