'use client';

import * as React from 'react';
import { CheckCircle2, AlertCircle, Send, RotateCcw } from 'lucide-react';
import Magnet from '@/components/Magnet/Magnet';
import { submitContactMessageAction } from '@/lib/actions/contact';
import {
  CONTACT_CATEGORIES,
  contactSubmissionSchema,
  type ContactCategoryValue,
} from '@/lib/validations/contact';

type ContactField = 'nama' | 'email' | 'kategori' | 'pesan';

const INITIAL_VALUES: {
  nama: string;
  email: string;
  kategori: ContactCategoryValue;
  pesan: string;
} = {
  nama: '',
  email: '',
  kategori: 'general',
  pesan: '',
};

export function ContactForm() {
  const [values, setValues] = React.useState(INITIAL_VALUES);
  const [touched, setTouched] = React.useState<Partial<Record<ContactField, boolean>>>({});
  const [errors, setErrors] = React.useState<Partial<Record<ContactField, string>>>({});
  const [honeypot, setHoneypot] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = React.useState<{
    nama: string;
    email: string;
  } | null>(null);

  const namaRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const kategoriRef = React.useRef<HTMLSelectElement>(null);
  const pesanRef = React.useRef<HTMLTextAreaElement>(null);

  const validateSingleField = (
    field: ContactField,
    nextValues = values
  ): string | undefined => {
    const parsed = contactSubmissionSchema.safeParse(nextValues);
    if (parsed.success) return undefined;
    const fieldErr = parsed.error.flatten().fieldErrors[field]?.[0];
    return fieldErr;
  };

  const handleFieldChange = <K extends ContactField>(
    field: K,
    val: (typeof INITIAL_VALUES)[K]
  ) => {
    const nextValues = { ...values, [field]: val };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, [field]: true }));

    // Hapus pesan error saat pengguna memperbaiki input
    if (errors[field]) {
      const err = validateSingleField(field, nextValues);
      setErrors((prev) => {
        const copy = { ...prev };
        if (err) {
          copy[field] = err;
        } else {
          delete copy[field];
        }
        return copy;
      });
    }
  };

  const handleBlur = (field: ContactField) => {
    if (!touched[field]) return;
    const err = validateSingleField(field);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) {
        copy[field] = err;
      } else {
        delete copy[field];
      }
      return copy;
    });
  };

  const focusFirstInvalid = (fieldErrors: Partial<Record<ContactField, string>>) => {
    if (fieldErrors.nama) {
      namaRef.current?.focus();
    } else if (fieldErrors.email) {
      emailRef.current?.focus();
    } else if (fieldErrors.kategori) {
      kategoriRef.current?.focus();
    } else if (fieldErrors.pesan) {
      pesanRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);

    const parsed = contactSubmissionSchema.safeParse(values);
    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const nextErrors: Partial<Record<ContactField, string>> = {
        nama: flat.nama?.[0],
        email: flat.email?.[0],
        kategori: flat.kategori?.[0],
        pesan: flat.pesan?.[0],
      };
      setErrors(nextErrors);
      setTouched({ nama: true, email: true, kategori: true, pesan: true });
      focusFirstInvalid(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitContactMessageAction(parsed.data, honeypot);

      if (res.success) {
        setSubmittedInfo({
          nama: parsed.data.nama,
          email: parsed.data.email,
        });
        setValues(INITIAL_VALUES);
        setTouched({});
        setErrors({});
        setHoneypot('');
      } else {
        if (res.fieldErrors) {
          const serverFieldErrors: Partial<Record<ContactField, string>> = {
            nama: res.fieldErrors.nama,
            email: res.fieldErrors.email,
            kategori: res.fieldErrors.kategori,
            pesan: res.fieldErrors.pesan,
          };
          setErrors(serverFieldErrors);
          focusFirstInvalid(serverFieldErrors);
        }
        setServerError(
          res.error || 'Gagal mengirim pertanyaan. Silakan periksa kembali isian Anda.'
        );
      }
    } catch {
      setServerError('Terjadi kendala koneksi jaringan. Silakan coba sesaat lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    setSubmittedInfo(null);
    setServerError(null);
  };

  if (submittedInfo) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="artphoria-card max-w-xl rounded-xl border border-[#E2E0EC] bg-[#FBFBFE]/95 p-6 sm:p-7"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-[#0F1533] sm:text-base">
              Pertanyaan Berhasil Dikirim
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#504E72]">
              Terima kasih, <strong className="text-[#0F1533]">{submittedInfo.nama}</strong>. Pesan
              Anda telah kami terima dan diteruskan ke panel panitia Artphoria. Tanggapan lebih
              lanjut akan dikirimkan ke <span className="font-medium text-[#0F1533]">{submittedInfo.email}</span>.
            </p>
            <div className="mt-4">
              <button
                type="button"
                onClick={handleSendAnother}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E2E0EC] bg-[#F6F5FA] px-3.5 text-xs font-semibold text-[#58428B] transition-colors hover:bg-[#F3E8FF]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kirim Pertanyaan Lain</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="space-y-4 max-w-xl"
    >
      {/* Honeypot anti-spam (tersembunyi dari pengguna dan pembaca layar) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-hp">Jangan isi kolom ini</label>
        <input
          id="contact-hp"
          type="text"
          name="_contact_hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label htmlFor="faq-name" className="block text-xs font-semibold text-[#0F1533]">
          Nama Lengkap <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          ref={namaRef}
          type="text"
          id="faq-name"
          name="nama"
          required
          autoComplete="name"
          enterKeyHint="next"
          maxLength={120}
          value={values.nama}
          onChange={(e) => handleFieldChange('nama', e.target.value)}
          onBlur={() => handleBlur('nama')}
          aria-invalid={errors.nama ? 'true' : 'false'}
          aria-describedby={errors.nama ? 'faq-name-error' : undefined}
          placeholder="Masukkan nama lengkap Anda"
          disabled={isSubmitting}
          className="mt-1.5 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2.5 text-base sm:text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] aria-[invalid=true]:border-red-500 disabled:opacity-60"
        />
        {errors.nama && (
          <p id="faq-name-error" className="mt-1 text-xs text-red-700">
            {errors.nama}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="faq-email" className="block text-xs font-semibold text-[#0F1533]">
          Alamat Email <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          ref={emailRef}
          type="email"
          id="faq-email"
          name="email"
          required
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          maxLength={160}
          value={values.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'faq-email-error' : undefined}
          placeholder="nama@email.com"
          disabled={isSubmitting}
          className="mt-1.5 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2.5 text-base sm:text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] aria-[invalid=true]:border-red-500 disabled:opacity-60"
        />
        {errors.email && (
          <p id="faq-email-error" className="mt-1 text-xs text-red-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="faq-category" className="block text-xs font-semibold text-[#0F1533]">
          Kategori Pertanyaan <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <select
          ref={kategoriRef}
          id="faq-category"
          name="kategori"
          required
          value={values.kategori}
          onChange={(e) => handleFieldChange('kategori', e.target.value as ContactCategoryValue)}
          onBlur={() => handleBlur('kategori')}
          aria-invalid={errors.kategori ? 'true' : 'false'}
          aria-describedby={errors.kategori ? 'faq-category-error' : undefined}
          disabled={isSubmitting}
          className="mt-1.5 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2.5 text-base sm:text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] aria-[invalid=true]:border-red-500 disabled:opacity-60"
        >
          {CONTACT_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
        {errors.kategori && (
          <p id="faq-category-error" className="mt-1 text-xs text-red-700">
            {errors.kategori}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="faq-message" className="block text-xs font-semibold text-[#0F1533]">
          Isi Pertanyaan <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <textarea
          ref={pesanRef}
          id="faq-message"
          name="pesan"
          required
          rows={4}
          maxLength={3000}
          value={values.pesan}
          onChange={(e) => handleFieldChange('pesan', e.target.value)}
          onBlur={() => handleBlur('pesan')}
          aria-invalid={errors.pesan ? 'true' : 'false'}
          aria-describedby={errors.pesan ? 'faq-message-error' : 'faq-message-hint'}
          placeholder="Tuliskan pertanyaan atau informasi yang ingin Anda tanyakan"
          disabled={isSubmitting}
          className="mt-1.5 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2.5 text-base sm:text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] aria-[invalid=true]:border-red-500 disabled:opacity-60"
        />
        {errors.pesan ? (
          <p id="faq-message-error" className="mt-1 text-xs text-red-700">
            {errors.pesan}
          </p>
        ) : (
          <p id="faq-message-hint" className="mt-1 text-[11px] text-[#504E72]">
            Minimal 10 karakter. Pesan akan ditinjau langsung oleh panitia Artphoria.
          </p>
        )}
      </div>

      <div className="pt-1">
        <Magnet padding={30} magnetStrength={2}>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#58428B] px-5 text-xs font-semibold text-[#FBFBFE] shadow-xs transition-colors hover:bg-[#483572] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isSubmitting ? 'Mengirim Pertanyaan...' : 'Kirimkan Pertanyaan'}</span>
          </button>
        </Magnet>
      </div>
    </form>
  );
}
