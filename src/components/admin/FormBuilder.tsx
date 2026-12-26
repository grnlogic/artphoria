'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormRenderer } from '@/components/forms/FormRenderer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge, FormStatusBadge } from '@/components/ui/badge';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { updateFormAction } from '@/lib/actions/forms';
import { validateFormForPublish } from '@/lib/validations/form';
import type {
  BuilderQuestion,
  FormStatus,
  QuestionType,
  QuestionKonfigurasi,
} from '@/lib/types/form';
import {
  Save,
  Plus,
  Trash2,
  Copy,
  ArrowUp,
  ArrowDown,
  Eye,
  Sliders,
  AlertCircle,
  Check,
  ExternalLink,
  CheckCircle2,
  BarChart3,
} from 'lucide-react';

interface FormBuilderProps {
  adminSlug: string;
  formId: string;
  initialSlug: string;
  initialJudul: string;
  initialDeskripsi: string | null;
  initialThankYouMsg: string | null;
  initialStatus: FormStatus;
  initialQuestions: BuilderQuestion[];
  responseCount: number;
}

export function FormBuilder({
  adminSlug,
  formId,
  initialSlug,
  initialJudul,
  initialDeskripsi,
  initialThankYouMsg,
  initialStatus,
  initialQuestions,
  responseCount,
}: FormBuilderProps) {
  const router = useRouter();

  // State Pengaturan Form
  const [slug, setSlug] = React.useState(initialSlug);
  const [judul, setJudul] = React.useState(initialJudul);
  const [deskripsi, setDeskripsi] = React.useState(initialDeskripsi || '');
  const [thankYouMsg, setThankYouMsg] = React.useState(
    initialThankYouMsg || 'Terima kasih, tanggapan Anda telah kami rekam.'
  );
  const [status, setStatus] = React.useState<FormStatus>(initialStatus);

  // State Daftar Pertanyaan
  const [questions, setQuestions] = React.useState<BuilderQuestion[]>(initialQuestions);

  // State Status Simpan & Perubahan (Dirty)
  const [isDirty, setIsDirty] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = React.useState<string | null>(null);
  const [validationErrors, setValidationErrors] = React.useState<Record<string, string>>({});

  // Mobile View Tab: 'editor' | 'preview'
  const [activeTab, setActiveTab] = React.useState<'editor' | 'preview'>('editor');

  // Preview form values state
  const [previewValues, setPreviewValues] = React.useState<Record<string, string | string[]>>({});

  // Dialog konfirmasi hapus pertanyaan bila ada respons
  const [deleteQuestionTarget, setDeleteQuestionTarget] = React.useState<{
    index: number;
    question: BuilderQuestion;
  } | null>(null);

  // State Toast Salin Link
  const [copiedLink, setCopiedLink] = React.useState(false);

  // Tandai isDirty setiap kali ada perubahan
  const markDirty = () => {
    if (!isDirty) setIsDirty(true);
    setSaveSuccessMsg(null);
  };

  // Warning saat meninggalkan halaman bila ada perubahan belum disimpan
  React.useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  // Tambah Pertanyaan Baru
  const handleAddQuestion = () => {
    markDirty();
    const tempId = `new-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const newQ: BuilderQuestion = {
      id: tempId,
      tipe: 'SHORT_TEXT',
      label: '',
      deskripsi: '',
      wajib: false,
      urutan: questions.length,
      konfigurasi: null,
      isNew: true,
    };
    setQuestions([...questions, newQ]);
  };

  // Ubah Pertanyaan
  const handleUpdateQuestion = (index: number, patch: Partial<BuilderQuestion>) => {
    markDirty();
    setQuestions((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], ...patch };
      return next;
    });
  };

  // Duplikat Pertanyaan
  const handleDuplicateQuestion = (index: number) => {
    markDirty();
    const source = questions[index];
    const tempId = `new-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const duplicate: BuilderQuestion = {
      ...source,
      id: tempId,
      label: `${source.label} (Salinan)`,
      urutan: index + 1,
      isNew: true,
    };
    const next = [...questions];
    next.splice(index + 1, 0, duplicate);
    // Tata ulang urutan
    setQuestions(next.map((q, i) => ({ ...q, urutan: i })));
  };

  // Minta Hapus Pertanyaan
  const requestDeleteQuestion = (index: number) => {
    const targetQ = questions[index];
    if (responseCount > 0 && !targetQ.isNew) {
      setDeleteQuestionTarget({ index, question: targetQ });
    } else {
      executeDeleteQuestion(index);
    }
  };

  const executeDeleteQuestion = (index: number) => {
    markDirty();
    const next = questions.filter((_, i) => i !== index);
    setQuestions(next.map((q, i) => ({ ...q, urutan: i })));
    setDeleteQuestionTarget(null);
  };

  // Naikkan Urutan Pertanyaan
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    markDirty();
    const next = [...questions];
    const temp = next[index - 1];
    next[index - 1] = next[index];
    next[index] = temp;
    setQuestions(next.map((q, i) => ({ ...q, urutan: i })));
  };

  // Turunkan Urutan Pertanyaan
  const handleMoveDown = (index: number) => {
    if (index >= questions.length - 1) return;
    markDirty();
    const next = [...questions];
    const temp = next[index + 1];
    next[index + 1] = next[index];
    next[index] = temp;
    setQuestions(next.map((q, i) => ({ ...q, urutan: i })));
  };

  // Helper opsi pilihan (MULTIPLE_CHOICE, CHECKBOX, DROPDOWN)
  const handleAddOption = (qIndex: number) => {
    markDirty();
    const q = questions[qIndex];
    const cfg = (q.konfigurasi as { options?: string[] }) || { options: [] };
    const currentOptions = cfg.options || [];
    const nextOptions = [...currentOptions, `Pilihan ${currentOptions.length + 1}`];
    handleUpdateQuestion(qIndex, {
      konfigurasi: { ...cfg, options: nextOptions },
    });
  };

  const handleUpdateOption = (qIndex: number, optIndex: number, value: string) => {
    markDirty();
    const q = questions[qIndex];
    const cfg = (q.konfigurasi as { options?: string[] }) || { options: [] };
    const nextOptions = [...(cfg.options || [])];
    nextOptions[optIndex] = value;
    handleUpdateQuestion(qIndex, {
      konfigurasi: { ...cfg, options: nextOptions },
    });
  };

  const handleRemoveOption = (qIndex: number, optIndex: number) => {
    markDirty();
    const q = questions[qIndex];
    const cfg = (q.konfigurasi as { options?: string[] }) || { options: [] };
    const nextOptions = (cfg.options || []).filter((_, i) => i !== optIndex);
    handleUpdateQuestion(qIndex, {
      konfigurasi: { ...cfg, options: nextOptions },
    });
  };

  // Ubah Tipe Pertanyaan dengan inisialisasi default yang rapi
  const handleChangeType = (qIndex: number, newType: QuestionType) => {
    markDirty();
    let newKonfigurasi: QuestionKonfigurasi = null;

    if (
      newType === 'MULTIPLE_CHOICE' ||
      newType === 'CHECKBOX' ||
      newType === 'DROPDOWN'
    ) {
      newKonfigurasi = {
        options: ['Pilihan 1', 'Pilihan 2', 'Pilihan 3'],
      };
    } else if (newType === 'LINEAR_SCALE') {
      newKonfigurasi = {
        min: 1,
        max: 5,
        minLabel: 'Sangat Tidak Setuju',
        maxLabel: 'Sangat Setuju',
      };
    }

    handleUpdateQuestion(qIndex, {
      tipe: newType,
      konfigurasi: newKonfigurasi,
    });
  };

  // Salin Tautan Publik
  const handleCopyLink = async () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullUrl = `${origin}/f/${slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Simpan Formulir (Explicit Save)
  const handleSave = async () => {
    setValidationErrors({});
    setSaveSuccessMsg(null);

    // Jika hendak disimpan sebagai PUBLISHED, cek aturan publikasi
    if (status === 'PUBLISHED') {
      const check = validateFormForPublish(questions);
      if (!check.valid) {
        setValidationErrors(check.errors);
        return;
      }
    }

    setIsSaving(true);
    try {
      const payload = {
        slug,
        judul,
        deskripsi: deskripsi || null,
        thankYouMsg: thankYouMsg || null,
        status,
        questions,
      };

      const res = await updateFormAction(adminSlug, formId, payload);
      if (res.success) {
        setIsDirty(false);
        setSaveSuccessMsg('Formulir berhasil disimpan.');
        router.refresh();
      } else {
        if (res.fieldErrors) {
          setValidationErrors(res.fieldErrors);
        }
        alert(res.error || 'Gagal menyimpan formulir.');
      }
    } catch {
      alert('Terjadi kesalahan saat menyimpan formulir.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Sticky Action Bar */}
      <div className="md:sticky md:top-16 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 bg-[#FBFBFE]/95 backdrop-blur-md border-b border-[#E2E0EC] flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex flex-col min-w-0">
            <div className="flex max-md:flex-wrap items-center gap-2">
              <h1 className="text-base font-bold text-[#0F1533] md:truncate max-md:basis-full max-md:[overflow-wrap:anywhere] max-w-xs sm:max-w-md">
                {judul || 'Formulir Tanpa Judul'}
              </h1>
              <FormStatusBadge status={status} />
              {isDirty ? (
                <Badge variant="draft" className="bg-amber-100 text-amber-800 border-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                  Belum Disimpan
                </Badge>
              ) : (
                <Badge variant="outline" className="text-emerald-700 bg-emerald-50 border-emerald-200">
                  <Check className="h-3 w-3" />
                  Tersimpan
                </Badge>
              )}
            </div>
            <span className="text-[11px] font-mono text-[#504E72] mt-0.5">
              /f/{slug} &middot; {questions.length} Pertanyaan &middot; {responseCount} Tanggapan
            </span>
          </div>
        </div>

        {/* Tab switcher untuk mobile / layar kecil */}
        <div className="flex lg:hidden max-md:[&>button]:min-h-10 items-center rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('editor')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              activeTab === 'editor'
                ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                : 'text-[#504E72]'
            }`}
          >
            Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`px-3 py-1 rounded-md font-medium transition-colors ${
              activeTab === 'preview'
                ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                : 'text-[#504E72]'
            }`}
          >
            Pratinjau
          </button>
        </div>

        {/* Tombol Simpan & Tautan */}
        <div className="flex max-md:flex-wrap max-md:[&>*]:min-h-11 items-center gap-2.5">
          <Link
            href={`/${adminSlug}/forms/${formId}/responses`}
            title="Lihat Data Respons & Analisis Jawaban"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] text-xs font-medium text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/30 transition-colors"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#58428B]" />
            <span className="hidden sm:inline">Lihat Respons ({responseCount})</span>
          </Link>

          <button
            type="button"
            onClick={handleCopyLink}
            title="Salin tautan formulir publik"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] text-xs font-medium text-[#504E72] hover:text-[#0F1533] hover:bg-[#F6F5FA] transition-colors cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Salin Link</span>
          </button>

          <a
            href={`/f/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Buka pratinjau halaman formulir publik"
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] text-xs font-medium text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/30 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Buka Form</span>
          </a>

          <Button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="h-9 px-4 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Save className="h-4 w-4 mr-1.5" />
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
          </Button>
        </div>
      </div>

      {/* Toast Feedback */}
      {copiedLink && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800 flex items-center gap-2 shadow-xs animate-in fade-in">
          <Check className="h-4 w-4 text-emerald-600" />
          <span>Tautan publik formulir (/f/{slug}) berhasil disalin ke clipboard!</span>
        </div>
      )}

      {saveSuccessMsg && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-800 flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {validationErrors._general && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-800 flex items-start gap-2 shadow-xs">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <span>{validationErrors._general}</span>
        </div>
      )}

      {/* Main Grid: Editor di Kiri, Live Preview di Kanan (Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Editor */}
        <div
          className={`space-y-6 lg:col-span-7 ${
            activeTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* 1. Pengaturan Utama Form */}
          <div className="rounded-2xl border border-[#E2E0EC] bg-[#F6F5FA] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#58428B] flex items-center gap-2">
              <Sliders className="h-4 w-4" />
              Pengaturan &amp; Status Formulir
            </h2>

            <div>
              <label htmlFor="form-judul" className="block text-xs font-semibold text-[#0F1533] mb-1">
                Judul Formulir <span className="text-red-500">*</span>
              </label>
              <Input
                id="form-judul"
                type="text"
                value={judul}
                onChange={(e) => {
                  markDirty();
                  setJudul(e.target.value);
                }}
                placeholder="Contoh: Pendaftaran Poster Competition Artphoria 2026"
                className="bg-[#FBFBFE] font-semibold text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="form-slug" className="block text-xs font-semibold text-[#0F1533]">
                  Kode Akses Formulir (4 Digit Angka / Slug) <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] font-mono text-[#58428B] font-medium">
                  Tautan: /f/{slug || '...'}
                </span>
              </div>
              <Input
                id="form-slug"
                type="text"
                value={slug}
                onChange={(e) => {
                  markDirty();
                  setSlug(e.target.value.trim());
                }}
                placeholder="Contoh: 2026"
                className="bg-[#FBFBFE] font-mono font-bold text-sm text-[#58428B] max-w-xs"
              />
              {validationErrors.slug && (
                <p className="mt-1 text-xs text-red-600">{validationErrors.slug}</p>
              )}
              <p className="mt-1 text-[11px] text-[#504E72]">
                Kode 4 digit ini dibagikan ke siswa atau peserta agar dapat langsung masuk ke formulir dari menu navbar <strong>Form &amp; Ujian</strong> (/f).
              </p>
            </div>

            <div>
              <label htmlFor="form-deskripsi" className="block text-xs font-semibold text-[#0F1533] mb-1">
                Deskripsi / Petunjuk Pengisian
              </label>
              <Textarea
                id="form-deskripsi"
                rows={3}
                value={deskripsi}
                onChange={(e) => {
                  markDirty();
                  setDeskripsi(e.target.value);
                }}
                placeholder="Berikan informasi singkat mengenai syarat, ketentuan, atau latar belakang formulir ini..."
                className="bg-[#FBFBFE] text-xs"
              />
            </div>

            <div>
              <label htmlFor="form-thanks" className="block text-xs font-semibold text-[#0F1533] mb-1">
                Pesan Terima Kasih (Setelah Berhasil Kirim)
              </label>
              <Input
                id="form-thanks"
                type="text"
                value={thankYouMsg}
                onChange={(e) => {
                  markDirty();
                  setThankYouMsg(e.target.value);
                }}
                placeholder="Terima kasih, tanggapan Anda telah kami rekam."
                className="bg-[#FBFBFE] text-xs"
              />
            </div>

            {/* Pilihan Status Formulir */}
            <div>
              <label className="block text-xs font-semibold text-[#0F1533] mb-2">
                Status Publikasi
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {/* DRAFT */}
                <label
                  className={`flex flex-col rounded-xl border p-3 text-xs cursor-pointer transition-all select-none ${
                    status === 'DRAFT'
                      ? 'border-amber-500 bg-amber-50/50 ring-1 ring-amber-400'
                      : 'border-[#E2E0EC] bg-[#FBFBFE] hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-amber-800">Draf (Draft)</span>
                    <input
                      type="radio"
                      name="form-status"
                      value="DRAFT"
                      checked={status === 'DRAFT'}
                      onChange={() => {
                        markDirty();
                        setStatus('DRAFT');
                      }}
                      className="sr-only"
                    />
                    <div
                      className={`h-3 w-3 rounded-full border ${
                        status === 'DRAFT' ? 'border-amber-600 bg-amber-500' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <span className="text-[11px] text-[#504E72] leading-relaxed">
                    Hanya dapat diakses dan diedit di admin. Publik tidak dapat melihat.
                  </span>
                </label>

                {/* PUBLISHED */}
                <label
                  className={`flex flex-col rounded-xl border p-3 text-xs cursor-pointer transition-all select-none ${
                    status === 'PUBLISHED'
                      ? 'border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-400'
                      : 'border-[#E2E0EC] bg-[#FBFBFE] hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-emerald-800">Aktif (Published)</span>
                    <input
                      type="radio"
                      name="form-status"
                      value="PUBLISHED"
                      checked={status === 'PUBLISHED'}
                      onChange={() => {
                        markDirty();
                        setStatus('PUBLISHED');
                      }}
                      className="sr-only"
                    />
                    <div
                      className={`h-3 w-3 rounded-full border ${
                        status === 'PUBLISHED' ? 'border-emerald-600 bg-emerald-500' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <span className="text-[11px] text-[#504E72] leading-relaxed">
                    Tersedia di tautan publik /f/{initialSlug} dan menerima tanggapan.
                  </span>
                </label>

                {/* CLOSED */}
                <label
                  className={`flex flex-col rounded-xl border p-3 text-xs cursor-pointer transition-all select-none ${
                    status === 'CLOSED'
                      ? 'border-slate-500 bg-slate-100 ring-1 ring-slate-400'
                      : 'border-[#E2E0EC] bg-[#FBFBFE] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-slate-800">Ditutup (Closed)</span>
                    <input
                      type="radio"
                      name="form-status"
                      value="CLOSED"
                      checked={status === 'CLOSED'}
                      onChange={() => {
                        markDirty();
                        setStatus('CLOSED');
                      }}
                      className="sr-only"
                    />
                    <div
                      className={`h-3 w-3 rounded-full border ${
                        status === 'CLOSED' ? 'border-slate-600 bg-slate-500' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  <span className="text-[11px] text-[#504E72] leading-relaxed">
                    Tautan publik menampilkan pemberitahuan bahwa formulir telah ditutup.
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* 2. Daftar Kartu Editor Pertanyaan */}
          <div className="space-y-4">
            <div className="flex max-sm:flex-col max-sm:items-start max-sm:gap-3 items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#0F1533]">
                  Daftar Pertanyaan ({questions.length})
                </h3>
                <p className="text-xs text-[#504E72]">
                  Susun pertanyaan dan tentukan tipe isian yang diharapkan dari audiens.
                </p>
              </div>

              <Button
                type="button"
                onClick={handleAddQuestion}
                className="h-8 px-3 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-medium cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 mr-1" />
                <span>Tambah Pertanyaan</span>
              </Button>
            </div>

            {questions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-8 text-center">
                <p className="text-xs text-[#504E72]">
                  Belum ada pertanyaan pada formulir ini. Klik tombol di atas untuk menambahkan pertanyaan pertama.
                </p>
              </div>
            ) : (
              questions.map((q, qIndex) => {
                const errorMsg = validationErrors[q.id];

                return (
                  <div
                    key={q.id || `q-${qIndex}`}
                    className={`rounded-2xl border bg-[#FBFBFE] p-5 shadow-xs transition-all ${
                      errorMsg ? 'border-red-400 ring-2 ring-red-100' : 'border-[#E2E0EC]'
                    }`}
                  >
                    {/* Header Kartu Pertanyaan */}
                    <div className="flex max-md:flex-wrap items-center justify-between gap-2 border-b border-[#E2E0EC] pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F3E8FF] font-mono text-xs font-bold text-[#58428B]">
                          {qIndex + 1}
                        </span>
                        <span className="text-xs font-semibold text-[#0F1533]">
                          Pertanyaan #{qIndex + 1}
                        </span>
                      </div>

                      {/* Tool bar pertanyaan */}
                      <div className="flex max-md:[&>button]:size-10 items-center gap-1">
                        <button
                          type="button"
                          title="Naikkan urutan"
                          disabled={qIndex === 0}
                          onClick={() => handleMoveUp(qIndex)}
                          className="p-1 rounded text-[#504E72] hover:bg-[#F6F5FA] hover:text-[#0F1533] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Turunkan urutan"
                          disabled={qIndex === questions.length - 1}
                          onClick={() => handleMoveDown(qIndex)}
                          className="p-1 rounded text-[#504E72] hover:bg-[#F6F5FA] hover:text-[#0F1533] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Duplikat pertanyaan ini"
                          onClick={() => handleDuplicateQuestion(qIndex)}
                          className="p-1 rounded text-[#504E72] hover:bg-[#F6F5FA] hover:text-[#58428B] cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Hapus pertanyaan"
                          onClick={() => requestDeleteQuestion(qIndex)}
                          className="p-1 rounded text-[#504E72] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Baris Label & Tipe */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                      <div className="sm:col-span-8">
                        <label className="block text-[11px] font-semibold text-[#0F1533] mb-1">
                          Label Pertanyaan <span className="text-red-500">*</span>
                        </label>
                        <Input
                          type="text"
                          value={q.label}
                          onChange={(e) => handleUpdateQuestion(qIndex, { label: e.target.value })}
                          placeholder="Contoh: Nama Lengkap Peserta"
                          className="bg-[#F6F5FA] text-xs h-9"
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label className="block text-[11px] font-semibold text-[#0F1533] mb-1">
                          Tipe Jawaban
                        </label>
                        <select
                          value={q.tipe}
                          onChange={(e) => handleChangeType(qIndex, e.target.value as QuestionType)}
                          className="flex h-9 w-full rounded-md border border-[#E2E0EC] bg-[#F6F5FA] px-3 py-1.5 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                        >
                          <option value="SHORT_TEXT">Teks Singkat (Short Text)</option>
                          <option value="PARAGRAPH">Paragraf (Paragraph)</option>
                          <option value="MULTIPLE_CHOICE">Pilihan Ganda (Radio)</option>
                          <option value="CHECKBOX">Kotak Centang (Checkbox)</option>
                          <option value="DROPDOWN">Menu Pilihan (Dropdown)</option>
                          <option value="LINEAR_SCALE">Skala Linear (Rating)</option>
                          <option value="DATE">Tanggal (Date)</option>
                        </select>
                      </div>
                    </div>

                    {/* Baris Deskripsi Petunjuk & Switch Wajib */}
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center">
                      <div className="sm:col-span-9">
                        <Input
                          type="text"
                          value={q.deskripsi || ''}
                          onChange={(e) => handleUpdateQuestion(qIndex, { deskripsi: e.target.value })}
                          placeholder="Petunjuk opsional untuk responden (misal: Sesuai KTP)..."
                          className="bg-[#F6F5FA] text-xs h-8 text-[#504E72]"
                        />
                      </div>

                      <div className="sm:col-span-3 flex items-center justify-end">
                        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={q.wajib}
                            onChange={(e) => handleUpdateQuestion(qIndex, { wajib: e.target.checked })}
                            className="h-4 w-4 rounded border-[#717295] text-[#58428B] focus:ring-[#58428B]"
                          />
                          <span className="text-xs font-medium text-[#0F1533]">Wajib diisi</span>
                        </label>
                      </div>
                    </div>

                    {/* Editor Opsi Khusus (MULTIPLE_CHOICE, CHECKBOX, DROPDOWN) */}
                    {(q.tipe === 'MULTIPLE_CHOICE' ||
                      q.tipe === 'CHECKBOX' ||
                      q.tipe === 'DROPDOWN') && (() => {
                      const cfg = (q.konfigurasi as { options?: string[] }) || { options: [] };
                      const options = cfg.options || [];

                      return (
                        <div className="mt-4 rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-3.5 space-y-2.5">
                          <div className="flex max-md:flex-wrap max-sm:gap-2 items-center justify-between">
                            <span className="text-xs font-semibold text-[#0F1533]">
                              Daftar Pilihan Jawaban ({options.length})
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAddOption(qIndex)}
                              className="text-xs text-[#58428B] hover:text-[#483572] font-semibold flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Tambah Opsi</span>
                            </button>
                          </div>

                          <div className="space-y-2">
                            {options.map((opt, optIndex) => (
                              <div key={optIndex} className="flex items-center gap-2">
                                <span className="text-[11px] font-mono text-[#717295] w-5 text-center">
                                  {optIndex + 1}.
                                </span>
                                <Input
                                  type="text"
                                  value={opt}
                                  onChange={(e) =>
                                    handleUpdateOption(qIndex, optIndex, e.target.value)
                                  }
                                  placeholder={`Opsi ${optIndex + 1}`}
                                  className="h-8 text-xs bg-white flex-1"
                                />
                                <button
                                  type="button"
                                  disabled={options.length <= 1}
                                  onClick={() => handleRemoveOption(qIndex, optIndex)}
                                  className="p-1 text-[#504E72] hover:text-red-600 disabled:opacity-30 cursor-pointer"
                                  title="Hapus opsi"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Editor Skala Linear */}
                    {q.tipe === 'LINEAR_SCALE' && (() => {
                      const cfg = (q.konfigurasi as {
                        min?: number;
                        max?: number;
                        minLabel?: string;
                        maxLabel?: string;
                      }) || { min: 1, max: 5 };

                      return (
                        <div className="mt-4 rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-3.5 space-y-3">
                          <span className="text-xs font-semibold text-[#0F1533] block">
                            Konfigurasi Rentang Skala
                          </span>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-semibold text-[#504E72] mb-1">
                                Nilai Minimum (0 atau 1)
                              </label>
                              <select
                                value={cfg.min ?? 1}
                                onChange={(e) => {
                                  markDirty();
                                  handleUpdateQuestion(qIndex, {
                                    konfigurasi: { ...cfg, min: parseInt(e.target.value, 10) },
                                  });
                                }}
                                className="h-8 w-full rounded-md border border-[#E2E0EC] bg-white px-2.5 text-xs text-[#0F1533]"
                              >
                                <option value={0}>0</option>
                                <option value={1}>1</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[10px] font-semibold text-[#504E72] mb-1">
                                Nilai Maksimum (2 sampai 10)
                              </label>
                              <select
                                value={cfg.max ?? 5}
                                onChange={(e) => {
                                  markDirty();
                                  handleUpdateQuestion(qIndex, {
                                    konfigurasi: { ...cfg, max: parseInt(e.target.value, 10) },
                                  });
                                }}
                                className="h-8 w-full rounded-md border border-[#E2E0EC] bg-white px-2.5 text-xs text-[#0F1533]"
                              >
                                {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                                  <option key={num} value={num}>
                                    {num}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-semibold text-[#504E72] mb-1">
                                Label Ujung Kiri (Skala {cfg.min ?? 1})
                              </label>
                              <Input
                                type="text"
                                value={cfg.minLabel || ''}
                                onChange={(e) => {
                                  markDirty();
                                  handleUpdateQuestion(qIndex, {
                                    konfigurasi: { ...cfg, minLabel: e.target.value },
                                  });
                                }}
                                placeholder="Contoh: Sangat Buruk"
                                className="h-8 text-xs bg-white"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-semibold text-[#504E72] mb-1">
                                Label Ujung Kanan (Skala {cfg.max ?? 5})
                              </label>
                              <Input
                                type="text"
                                value={cfg.maxLabel || ''}
                                onChange={(e) => {
                                  markDirty();
                                  handleUpdateQuestion(qIndex, {
                                    konfigurasi: { ...cfg, maxLabel: e.target.value },
                                  });
                                }}
                                placeholder="Contoh: Sangat Baik"
                                className="h-8 text-xs bg-white"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Pesan Error Per Pertanyaan */}
                    {errorMsg && (
                      <p className="mt-3 text-xs font-medium text-red-600 flex items-center gap-1.5">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errorMsg}</span>
                      </p>
                    )}
                  </div>
                );
              })
            )}

            {questions.length > 0 && (
              <div className="pt-2 flex justify-center">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddQuestion}
                  className="h-9 px-4 border-[#58428B] text-[#58428B] hover:bg-[#F3E8FF]/30 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="h-4 w-4 mr-1.5" />
                  <span>Tambah Pertanyaan Baru</span>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Kolom Live Preview (Desktop & Mobile Tab) */}
        <div
          className={`lg:col-span-5 ${
            activeTab === 'editor' ? 'hidden lg:block' : 'block'
          } md:sticky md:top-36`}
        >
          <div className="rounded-2xl border border-[#E2E0EC] bg-[#F6F5FA] p-5 sm:p-6 shadow-sm">
            <div className="flex max-md:flex-wrap max-sm:gap-2 items-center justify-between border-b border-[#E2E0EC] pb-3 mb-5">
              <div className="flex items-center gap-2 text-[#58428B]">
                <Eye className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Pratinjau Langsung (Live Preview)
                </span>
              </div>
              <span className="text-[10px] text-[#504E72]">
                Sesuai tampilan audiens
              </span>
            </div>

            {/* Render Header Form Simulasi */}
            <div className="rounded-xl border border-[#E2E0EC] bg-[#FBFBFE] p-5 shadow-xs mb-6">
              <h1 className="text-lg font-bold text-[#0F1533]">
                {judul || 'Formulir Tanpa Judul'}
              </h1>
              {deskripsi && (
                <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                  {deskripsi}
                </p>
              )}
            </div>

            {/* Komponen Render Form yang SAMA dengan Halaman Publik */}
            <FormRenderer
              questions={questions}
              values={previewValues}
              onChange={(qId, val) => {
                setPreviewValues((prev) => ({ ...prev, [qId]: val }));
              }}
              isPreview
            />
          </div>
        </div>
      </div>

      {/* Dialog Konfirmasi Hapus Pertanyaan Saat Sudah Punya Respons */}
      <ConfirmDialog
        open={!!deleteQuestionTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteQuestionTarget(null);
        }}
        title="Hapus Pertanyaan Berisi Respons?"
        description={
          deleteQuestionTarget
            ? `Formulir ini telah memiliki ${responseCount} tanggapan. Menghapus pertanyaan "${deleteQuestionTarget.question.label}" akan menyebabkan seluruh jawaban audiens untuk pertanyaan ini ikut terhapus dari basis data secara permanen.`
            : ''
        }
        confirmLabel="Tetap Hapus Pertanyaan"
        isDestructive
        onConfirm={() => {
          if (deleteQuestionTarget) {
            executeDeleteQuestion(deleteQuestionTarget.index);
          }
        }}
      />
    </div>
  );
}
