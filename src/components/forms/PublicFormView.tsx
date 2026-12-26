'use client';

import * as React from 'react';
import Image from 'next/image';
import { FormRenderer } from '@/components/forms/FormRenderer';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { submitPublicFormAction } from '@/lib/actions/forms';
import type { RenderQuestionItem } from '@/components/forms/FormRenderer';
import { CheckCircle2, RotateCcw, Send, AlertCircle } from 'lucide-react';

interface PublicFormViewProps {
  slug: string;
  judul: string;
  deskripsi?: string | null;
  thankYouMsg?: string | null;
  questions: RenderQuestionItem[];
}

export function PublicFormView({
  slug,
  judul,
  deskripsi,
  thankYouMsg = 'Terima kasih, tanggapan Anda telah kami rekam.',
  questions,
}: PublicFormViewProps) {
  // State isian responden (questionId -> value)
  const [values, setValues] = React.useState<Record<string, string | string[]>>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = React.useState('');

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  // Hitung jumlah pertanyaan wajib yang telah diisi untuk progress bar
  const requiredQuestions = React.useMemo(
    () => questions.filter((q) => q.wajib),
    [questions]
  );

  const completedRequiredCount = React.useMemo(() => {
    let count = 0;
    for (const q of requiredQuestions) {
      const v = values[q.id];
      const isFilled =
        v !== undefined &&
        v !== null &&
        ((typeof v === 'string' && v.trim().length > 0) ||
          (Array.isArray(v) && v.length > 0));
      if (isFilled) count++;
    }
    return count;
  }, [requiredQuestions, values]);

  const progressPercentage =
    requiredQuestions.length > 0
      ? Math.round((completedRequiredCount / requiredQuestions.length) * 100)
      : 100;

  const handleChange = (questionId: string, val: string | string[]) => {
    setValues((prev) => ({ ...prev, [questionId]: val }));
    // Hapus pesan error bila user mulai mengisi
    if (errors[questionId]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[questionId];
        return next;
      });
    }
  };

  // Validasi Client-side sebelum mengirim
  const validateClientSide = (): boolean => {
    const newErrors: Record<string, string> = {};

    for (const q of questions) {
      const v = values[q.id];
      const isFilled =
        v !== undefined &&
        v !== null &&
        ((typeof v === 'string' && v.trim().length > 0) ||
          (Array.isArray(v) && v.length > 0));

      if (q.wajib && !isFilled) {
        newErrors[q.id] = 'Pertanyaan ini wajib dijawab.';
        continue;
      }

      if (isFilled && typeof v === 'string') {
        if (q.tipe === 'SHORT_TEXT' && v.trim().length > 500) {
          newErrors[q.id] = 'Jawaban teks singkat maksimal 500 karakter.';
        } else if (q.tipe === 'PARAGRAPH' && v.trim().length > 5000) {
          newErrors[q.id] = 'Jawaban paragraf maksimal 5000 karakter.';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClientSide()) {
      // Scroll ke error pertama
      const firstErrorEl = document.querySelector('[role="alert"]');
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await submitPublicFormAction(slug, values, honeypot);

      if (res.success) {
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
        }
        setServerError(res.error || 'Gagal mengirim tanggapan. Silakan periksa isian Anda.');
      }
    } catch {
      setServerError('Terjadi kendala pada koneksi jaringan. Silakan coba kembali.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setValues({});
    setErrors({});
    setServerError(null);
    setIsSuccess(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Layar Sukses Pengiriman
  if (isSuccess) {
    return (
      <div className="w-full max-w-2xl max-md:[overflow-wrap:anywhere] mx-auto px-4 py-12 sm:py-20 animate-in fade-in zoom-in-95 duration-300">
        <div className="rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-8 sm:p-12 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-6 border border-emerald-100">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <span className="text-xs font-semibold uppercase tracking-wider text-[#58428B]">
            Artphoria Festival 2026
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1533]">
            Tanggapan Berhasil Dikirim!
          </h1>

          <p className="mt-4 text-sm text-[#504E72] leading-relaxed max-w-md mx-auto">
            {thankYouMsg}
          </p>

          <div className="mt-8 pt-6 border-t border-[#E2E0EC]">
            <Button
              type="button"
              variant="outline"
              onClick={handleResetForm}
              className="h-10 px-5 border-[#E2E0EC] text-xs font-semibold text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/40 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-2" />
              <span>Kirim Tanggapan Lain</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl max-md:[overflow-wrap:anywhere] mx-auto px-4 py-8 sm:py-14">
      {/* Kartu Header Formulir */}
      <div className="rounded-2xl border border-[#E2E0EC] bg-[#FBFBFE] p-6 sm:p-8 shadow-xs mb-6 relative overflow-hidden">
        {/* Aksen strip atas bernuansa Artphoria */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#58428B] via-[#7B61B3] to-[#F3E8FF]" />

        <div className="flex items-center gap-3 mb-4">
          <Image
            src="/logo-artphoria.jpg"
            alt="Logo Artphoria"
            width={40}
            height={40}
            className="h-10 w-10 object-contain rounded"
            priority
          />
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#58428B] block">
              Artphoria &middot; Echoes of the Mind
            </span>
            <span className="text-xs text-[#504E72]">Formulir Resmi</span>
          </div>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-[#0F1533] tracking-tight">
          {judul}
        </h1>

        {deskripsi && (
          <p className="mt-2.5 text-xs sm:text-sm text-[#504E72] leading-relaxed whitespace-pre-line">
            {deskripsi}
          </p>
        )}

        {/* Indikator Progres Pertanyaan Wajib */}
        {requiredQuestions.length > 0 && (
          <div className="mt-6 pt-5 border-t border-[#E2E0EC]/80">
            <div className="flex max-md:flex-wrap max-sm:gap-2 items-center justify-between text-xs text-[#504E72] mb-2">
              <span className="font-medium max-sm:flex max-sm:flex-wrap max-sm:gap-x-1">
                Kelengkapan Pertanyaan Wajib: <span className="whitespace-nowrap"><strong className="text-[#0F1533]">{completedRequiredCount}</strong> dari {requiredQuestions.length}</span>
              </span>
              <span className="font-semibold text-[#58428B]">{progressPercentage}%</span>
            </div>
            <Progress value={progressPercentage} />
          </div>
        )}
      </div>

      {/* Pesan Kesalahan Server */}
      {serverError && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800 flex items-start gap-2.5 shadow-xs">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Form FormRenderer */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Honeypot field (tersembunyi dari manusia) */}
        <div style={{ display: 'none' }} aria-hidden="true">
          <input
            type="text"
            name="_art_hp"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <FormRenderer
          questions={questions}
          values={values}
          onChange={handleChange}
          errors={errors}
          disabled={isSubmitting}
        />

        {/* Tombol Kirim */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <p className="text-[11px] text-[#504E72] text-center sm:text-left">
            Tanda <span className="text-red-500 font-bold">*</span> menandakan pertanyaan wajib diisi.
          </p>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto min-w-[160px] h-11 px-6 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4 mr-2" />
            <span>{isSubmitting ? 'Mengirim Tanggapan...' : 'Kirim Tanggapan'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}

