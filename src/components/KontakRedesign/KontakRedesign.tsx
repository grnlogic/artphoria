'use client';

import { useEffect, useRef } from 'react';
import { mountThemeToggle } from '@/lib/public-theme';
import { mountPartnershipDropdown } from '@/lib/partnership-dropdown';
import { submitContactMessageAction } from '@/lib/actions/contact';
import { contactSubmissionSchema, type ContactCategoryValue } from '@/lib/validations/contact';
import { kontakMarkup } from './markup';
import '../LandingRedesign/LandingRedesign.css';
import './KontakRedesign.css';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function KontakRedesign() {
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

    // FAQ accordion + staggered category filter
    const faqItems = all<HTMLElement>('#faq-list .fq');
    const faqTabs = all<HTMLButtonElement>('#ftabs .ftab');
    const setFaqOpen = (item: HTMLElement, open: boolean) => {
      item.classList.toggle('on', open);
      item.querySelector<HTMLButtonElement>('.fq-btn')?.setAttribute('aria-expanded', String(open));
    };

    faqItems.forEach((item) => {
      const btn = item.querySelector<HTMLButtonElement>('.fq-btn');
      on(btn, 'click', () => {
        const willOpen = !item.classList.contains('on');
        faqItems.forEach((other) => {
          if (other !== item && other.classList.contains('on')) setFaqOpen(other, false);
        });
        setFaqOpen(item, willOpen);
      });
    });

    faqTabs.forEach((tab) => {
      on(tab, 'click', () => {
        const category = tab.dataset.cat ?? 'all';
        faqTabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle('on', active);
          item.setAttribute('aria-selected', String(active));
        });
        const visible: HTMLElement[] = [];
        faqItems.forEach((item) => {
          const match = category === 'all' || item.dataset.cat === category;
          item.classList.toggle('hid', !match);
          if (match) visible.push(item);
          else setFaqOpen(item, false);
        });
        if (visible.length && !visible.some((item) => item.classList.contains('on'))) {
          setFaqOpen(visible[0], true);
        }
        if (!reduced) {
          visible.forEach((item, index) => {
            item.classList.add('entering');
            const timer = window.setTimeout(() => item.classList.remove('entering'), index * 40 + 16);
            cleanup.push(() => clearTimeout(timer));
          });
        }
      });
    });

    // Crisp copy-handle buttons in Narahubung card
    all<HTMLButtonElement>('.copy-btn').forEach((button) => {
      let resetTimer = 0;
      on(button, 'click', () => {
        const value = button.dataset.copy ?? '';
        if (!value) return;
        navigator.clipboard?.writeText(value).catch(() => {});
        button.textContent = 'Tersalin ✓';
        button.classList.add('copied');
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          button.textContent = 'Salin';
          button.classList.remove('copied');
        }, 1800);
      });
      cleanup.push(() => clearTimeout(resetTimer));
    });

    // Magnetic CTA micro-motion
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

    // Form validation, live character counter, and backend submission via Server Action
    const form = one<HTMLFormElement>('#fc');
    const nameInput = one<HTMLInputElement>('#f1');
    const emailInput = one<HTMLInputElement>('#f2');
    const msgInput = one<HTMLTextAreaElement>('#f3');
    const hpInput = one<HTMLInputElement>('#contact-hp');
    const submitBtn = one<HTMLButtonElement>('#fsub');
    const charCount = one<HTMLElement>('#char-count');
    const toast = one<HTMLElement>('#toast');
    const setFieldError = (input: HTMLInputElement | HTMLTextAreaElement | null, errId: string, msg: string) => {
      const err = one<HTMLElement>(`#${errId}`);
      if (err) err.textContent = msg;
      input?.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };

    on(msgInput, 'input', () => {
      if (charCount && msgInput) charCount.textContent = `${msgInput.value.length} / 3000`;
      if (msgInput?.value.trim()) setFieldError(msgInput, 'f3-err', '');
    });
    on(nameInput, 'input', () => {
      if (nameInput?.value.trim()) setFieldError(nameInput, 'f1-err', '');
    });
    on(emailInput, 'input', () => {
      if (emailInput?.value.trim()) setFieldError(emailInput, 'f2-err', '');
    });

    let toastTimeout = 0;
    let isSubmitting = false;
    const showStatus = (text: string, isError = false) => {
      if (!toast) return;
      toast.textContent = text;
      toast.classList.toggle('err', isError);
      toast.classList.add('on');
      clearTimeout(toastTimeout);
      if (!isError) {
        toastTimeout = window.setTimeout(() => toast.classList.remove('on'), 6000);
      }
    };

    on(form, 'submit', (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const kategori = (form?.querySelector<HTMLInputElement>('input[name="cat"]:checked')?.value ?? 'general') as ContactCategoryValue;
      const parsed = contactSubmissionSchema.safeParse({
        nama: nameInput?.value ?? '',
        email: emailInput?.value ?? '',
        kategori,
        pesan: msgInput?.value ?? '',
      });

      if (!parsed.success) {
        const flat = parsed.error.flatten().fieldErrors;
        const namaErr = flat.nama?.[0] ?? '';
        const emailErr = flat.email?.[0] ?? '';
        const pesanErr = flat.pesan?.[0] ?? '';
        setFieldError(nameInput, 'f1-err', namaErr);
        setFieldError(emailInput, 'f2-err', emailErr);
        setFieldError(msgInput, 'f3-err', pesanErr);
        const firstInvalid = namaErr ? nameInput : emailErr ? emailInput : pesanErr ? msgInput : null;
        firstInvalid?.focus();
        return;
      }

      setFieldError(nameInput, 'f1-err', '');
      setFieldError(emailInput, 'f2-err', '');
      setFieldError(msgInput, 'f3-err', '');
      toast?.classList.remove('on', 'err');

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim...';
      }

      submitContactMessageAction(parsed.data, hpInput?.value ?? '')
        .then((res) => {
          if (res.success) {
            form?.reset();
            if (charCount) charCount.textContent = '0 / 3000';
            showStatus(
              `Pertanyaan berhasil dikirim. Terima kasih, ${parsed.data.nama} — tanggapan panitia akan dikirim ke ${parsed.data.email}.`,
              false,
            );
          } else {
            if (res.fieldErrors) {
              setFieldError(nameInput, 'f1-err', res.fieldErrors.nama ?? '');
              setFieldError(emailInput, 'f2-err', res.fieldErrors.email ?? '');
              setFieldError(msgInput, 'f3-err', res.fieldErrors.pesan ?? '');
            }
            showStatus(res.error || 'Gagal mengirim pertanyaan. Silakan periksa kembali isian Anda.', true);
          }
        })
        .catch(() => {
          showStatus('Terjadi kendala koneksi jaringan. Silakan coba sesaat lagi.', true);
        })
        .finally(() => {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Kirimkan Pertanyaan <span class="arrow">↗</span>';
          }
        });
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

  return <div ref={rootRef} className="landing-redesign kontak-redesign" dangerouslySetInnerHTML={{ __html: kontakMarkup }} />;
}
