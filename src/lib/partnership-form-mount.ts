import { submitPartnershipAction } from '@/lib/actions/partnership';
import {
  partnershipSubmissionSchema,
  type PartnershipSource,
} from '@/lib/validations/partnership';

export interface PartnershipFormMountConfig {
  source: PartnershipSource;
  formSelector?: string;
  picSelector: string;
  orgSelector: string;
  contactSelector: string;
  categoryName: string;
  notesSelector: string;
  honeypotSelector?: string;
  submitSelector?: string;
  toastSelector?: string;
  charCountSelector?: string;
  errorIds: {
    namaPic: string;
    organisasi: string;
    kontak: string;
    pesan: string;
  };
  defaultSubmitHtml: string;
  successMessage: (namaPic: string, organisasi: string) => string;
}

/**
 * Menghubungkan form kemitraan berbasis DOM markup ke validasi Zod dan Server Action.
 */
export function mountPartnershipForm(
  root: HTMLElement,
  config: PartnershipFormMountConfig
): () => void {
  const one = <T extends Element>(selector: string) => root.querySelector<T>(selector);

  const form = one<HTMLFormElement>(config.formSelector ?? '#fc');
  const picInput = one<HTMLInputElement>(config.picSelector);
  const orgInput = one<HTMLInputElement>(config.orgSelector);
  const contactInput = one<HTMLInputElement>(config.contactSelector);
  const notesInput = one<HTMLTextAreaElement>(config.notesSelector);
  const hpInput = one<HTMLInputElement>(config.honeypotSelector ?? '#partner-hp');
  const submitBtn = one<HTMLButtonElement>(config.submitSelector ?? '#fsub');
  const toast = one<HTMLElement>(config.toastSelector ?? '#toast');
  const charCount = config.charCountSelector
    ? one<HTMLElement>(config.charCountSelector)
    : null;

  const setFieldError = (
    input: HTMLInputElement | HTMLTextAreaElement | null,
    errId: string,
    msg: string
  ) => {
    const err = one<HTMLElement>(`#${errId}`);
    if (err) err.textContent = msg;
    input?.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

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

  const listeners: Array<() => void> = [];
  const bind = (target: EventTarget | null, type: string, handler: EventListener) => {
    target?.addEventListener(type, handler);
    listeners.push(() => target?.removeEventListener(type, handler));
  };

  bind(picInput, 'input', () => {
    if (picInput?.value.trim()) setFieldError(picInput, config.errorIds.namaPic, '');
  });
  bind(orgInput, 'input', () => {
    if (orgInput?.value.trim()) setFieldError(orgInput, config.errorIds.organisasi, '');
  });
  bind(contactInput, 'input', () => {
    if (contactInput?.value.trim()) setFieldError(contactInput, config.errorIds.kontak, '');
  });
  bind(notesInput, 'input', () => {
    if (charCount && notesInput) charCount.textContent = `${notesInput.value.length} / 3000`;
    if (notesInput?.value.trim()) setFieldError(notesInput, config.errorIds.pesan, '');
  });

  bind(form, 'submit', (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const checkedCategory = form?.querySelector<HTMLInputElement>(
      `input[name="${config.categoryName}"]:checked`
    );
    const kategori = checkedCategory?.value?.trim() || 'Lainnya';

    const parsed = partnershipSubmissionSchema.safeParse({
      source: config.source,
      namaPic: picInput?.value ?? '',
      organisasi: orgInput?.value ?? '',
      kontak: contactInput?.value ?? '',
      kategori,
      pesan: notesInput?.value ?? '',
    });

    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const picErr = flat.namaPic?.[0] ?? '';
      const orgErr = flat.organisasi?.[0] ?? '';
      const contactErr = flat.kontak?.[0] ?? '';
      const notesErr = flat.pesan?.[0] ?? '';

      setFieldError(picInput, config.errorIds.namaPic, picErr);
      setFieldError(orgInput, config.errorIds.organisasi, orgErr);
      setFieldError(contactInput, config.errorIds.kontak, contactErr);
      setFieldError(notesInput, config.errorIds.pesan, notesErr);

      const firstInvalid = picErr
        ? picInput
        : orgErr
        ? orgInput
        : contactErr
        ? contactInput
        : notesErr
        ? notesInput
        : null;
      firstInvalid?.focus();
      return;
    }

    setFieldError(picInput, config.errorIds.namaPic, '');
    setFieldError(orgInput, config.errorIds.organisasi, '');
    setFieldError(contactInput, config.errorIds.kontak, '');
    setFieldError(notesInput, config.errorIds.pesan, '');
    toast?.classList.remove('on', 'err');

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';
    }

    submitPartnershipAction(parsed.data, hpInput?.value ?? '')
      .then((res) => {
        if (res.success) {
          form?.reset();
          if (charCount) charCount.textContent = '0 / 3000';
          showStatus(
            config.successMessage(parsed.data.namaPic, parsed.data.organisasi),
            false
          );
        } else {
          if (res.fieldErrors) {
            setFieldError(picInput, config.errorIds.namaPic, res.fieldErrors.namaPic ?? '');
            setFieldError(orgInput, config.errorIds.organisasi, res.fieldErrors.organisasi ?? '');
            setFieldError(contactInput, config.errorIds.kontak, res.fieldErrors.kontak ?? '');
            setFieldError(notesInput, config.errorIds.pesan, res.fieldErrors.pesan ?? '');
          }
          showStatus(
            res.error || 'Gagal mengirim pengajuan. Silakan periksa kembali isian Anda.',
            true
          );
        }
      })
      .catch(() => {
        showStatus('Terjadi kendala koneksi jaringan. Silakan coba sesaat lagi.', true);
      })
      .finally(() => {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = config.defaultSubmitHtml;
        }
      });
  });

  return () => {
    clearTimeout(toastTimeout);
    listeners.forEach((remove) => remove());
  };
}
