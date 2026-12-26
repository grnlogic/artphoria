'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormStatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { duplicateFormAction, deleteFormAction } from '@/lib/actions/forms';
import { formatJakartaDateTime } from '@/lib/analytics';
import type { AdminFormListItem, FormStatus } from '@/lib/types/form';
import {
  Search,
  Plus,
  Edit3,
  BarChart3,
  Copy,
  ExternalLink,
  Trash2,
  CopyPlus,
  Check,
  FileQuestion,
  Users,
  Calendar,
  Hash,
} from 'lucide-react';

interface FormListTableProps {
  adminSlug: string;
  initialForms: AdminFormListItem[];
  onCreateNewForm: () => void;
  isCreating: boolean;
}

export function FormListTable({
  adminSlug,
  initialForms,
  onCreateNewForm,
  isCreating,
}: FormListTableProps) {
  const router = useRouter();
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | FormStatus>('ALL');

  // State untuk Copy Toast
  const [copiedSlug, setCopiedSlug] = React.useState<string | null>(null);

  // State untuk Delete Dialog
  const [deleteTarget, setDeleteTarget] = React.useState<AdminFormListItem | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  // State untuk Duplication
  const [duplicatingId, setDuplicatingId] = React.useState<string | null>(null);

  const filteredForms = React.useMemo(() => {
    return initialForms.filter((f) => {
      const matchSearch =
        f.judul.toLowerCase().includes(search.toLowerCase()) ||
        f.slug.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'ALL' || f.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [initialForms, search, statusFilter]);

  const handleCopyLink = async (slug: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullUrl = `${origin}/f/${slug}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    } catch {
      // Fallback manual copy
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2500);
    }
  };

  const handleDuplicate = async (id: string) => {
    setDuplicatingId(id);
    try {
      const res = await duplicateFormAction(adminSlug, id);
      if (res.success && res.data?.newFormId) {
        router.refresh();
      } else {
        alert(res.error || 'Gagal menduplikasi formulir.');
      }
    } finally {
      setDuplicatingId(null);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await deleteFormAction(adminSlug, deleteTarget.id);
      if (res.success) {
        setDeleteTarget(null);
        router.refresh();
      } else {
        alert(res.error || 'Gagal menghapus formulir.');
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Baris Pencarian, Filter & Tombol Buat */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-1 items-center gap-2 sm:max-w-md">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#504E72]" />
            <Input
              type="text"
              placeholder="Cari formulir berdasarkan judul atau slug..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#FBFBFE] border-[#E2E0EC] text-xs h-9"
            />
          </div>
        </div>

        <div className="flex gap-2 max-sm:flex-col sm:items-center">
          {/* Status filter tabs */}
          <div className="inline-flex max-sm:grid max-sm:grid-cols-4 max-sm:[&>button]:min-h-11 max-sm:[&>button]:px-1 rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setStatusFilter('ALL')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                statusFilter === 'ALL'
                  ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                  : 'text-[#504E72] hover:text-[#0F1533]'
              }`}
            >
              Semua
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('PUBLISHED')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                statusFilter === 'PUBLISHED'
                  ? 'bg-white text-emerald-700 shadow-2xs font-semibold'
                  : 'text-[#504E72] hover:text-[#0F1533]'
              }`}
            >
              Aktif
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('DRAFT')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                statusFilter === 'DRAFT'
                  ? 'bg-white text-amber-700 shadow-2xs font-semibold'
                  : 'text-[#504E72] hover:text-[#0F1533]'
              }`}
            >
              Draf
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('CLOSED')}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                statusFilter === 'CLOSED'
                  ? 'bg-white text-slate-700 shadow-2xs font-semibold'
                  : 'text-[#504E72] hover:text-[#0F1533]'
              }`}
            >
              Ditutup
            </button>
          </div>

          <Button
            type="button"
            onClick={onCreateNewForm}
            disabled={isCreating}
            className="h-9 max-sm:h-11 gap-1.5 px-3.5 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-medium cursor-pointer shadow-xs"
          >
            <Plus className="h-4 w-4" />
            <span>{isCreating ? 'Membuat...' : 'Buat Form Baru'}</span>
          </Button>
        </div>
      </div>

      {/* Toast Feedback Salin Link */}
      {copiedSlug && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2 text-xs text-emerald-800 flex items-center gap-2 shadow-xs transition-all">
          <Check className="h-4 w-4 text-emerald-600" />
          <span>Tautan publik formulir berhasil disalin ke clipboard!</span>
        </div>
      )}

      {/* Tabel / Kartu Daftar Form */}
      {filteredForms.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#58428B] mb-3">
            <FileQuestion className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-[#0F1533]">
            {search || statusFilter !== 'ALL'
              ? 'Tidak ada formulir yang sesuai pencarian'
              : 'Belum ada formulir yang dibuat'}
          </h3>
          <p className="mt-1 text-xs text-[#504E72] max-w-sm mx-auto leading-relaxed">
            {search || statusFilter !== 'ALL'
              ? 'Coba ganti kata kunci pencarian atau ubah filter status di atas.'
              : 'Mulai buat formulir pendaftaran lomba, workshop, atau survei Artphoria dengan satu klik tombol di bawah.'}
          </p>
          {!search && statusFilter === 'ALL' && (
            <div className="mt-5">
              <Button
                type="button"
                onClick={onCreateNewForm}
                disabled={isCreating}
                className="h-9 px-4 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs font-medium cursor-pointer"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                <span>Buat Formulir Pertama</span>
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE] shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] font-semibold">
                  <th className="py-3 px-4">Formulir</th>
                  <th className="py-3 px-3">Kode Form</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Pertanyaan</th>
                  <th className="py-3 px-3">Respons</th>
                  <th className="py-3 px-3 hidden md:table-cell">Respons Terakhir</th>
                  <th className="py-3 px-3 hidden lg:table-cell">Dibuat</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E0EC]">
                {filteredForms.map((form) => (
                  <tr
                    key={form.id}
                    className="hover:bg-[#F6F5FA]/60 transition-colors group"
                  >
                    {/* Judul & Slug */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col min-w-0">
                        <Link
                          href={`/${adminSlug}/forms/${form.id}/edit`}
                          className="font-semibold text-sm text-[#0F1533] hover:text-[#58428B] transition-colors line-clamp-1"
                        >
                          {form.judul}
                        </Link>
                        <span className="text-[11px] font-mono text-[#504E72] mt-0.5">
                          /f/{form.slug}
                        </span>
                      </div>
                    </td>

                    {/* Kode Form */}
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono font-bold text-xs bg-[#F3E8FF] text-[#58428B] border border-[#E2E0EC] tracking-wider shadow-2xs">
                          <Hash className="h-3 w-3 text-[#58428B]" />
                          {form.slug}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(form.slug)}
                          title="Salin tautan formulir"
                          className="p-1 rounded text-[#717295] hover:text-[#58428B] hover:bg-[#F3E8FF] transition-colors cursor-pointer"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <FormStatusBadge status={form.status} />
                    </td>

                    {/* Jumlah Pertanyaan */}
                    <td className="py-3.5 px-3 text-[#0F1533] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <FileQuestion className="h-3.5 w-3.5 text-[#717295]" />
                        {form.questionCount}
                      </span>
                    </td>

                    {/* Jumlah Respons */}
                    <td className="py-3.5 px-3 text-[#0F1533] whitespace-nowrap">
                      <Link
                        href={`/${adminSlug}/forms/${form.id}/responses`}
                        title="Klik untuk melihat data tanggapan responden"
                        className="inline-flex items-center gap-1 font-semibold text-[#58428B] hover:text-[#483572] hover:underline"
                      >
                        <Users className="h-3.5 w-3.5 text-[#58428B]" />
                        <span>{form.responseCount}</span>
                      </Link>
                    </td>

                    {/* Respons Terakhir */}
                    <td className="py-3.5 px-3 text-[#504E72] whitespace-nowrap hidden md:table-cell">
                      {form.lastResponseAt ? (
                        formatJakartaDateTime(new Date(form.lastResponseAt))
                      ) : (
                        <span className="text-slate-400 italic">Belum ada</span>
                      )}
                    </td>

                    {/* Tanggal Dibuat */}
                    <td className="py-3.5 px-3 text-[#504E72] whitespace-nowrap hidden lg:table-cell">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#717295]" />
                        {new Intl.DateTimeFormat('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        }).format(new Date(form.createdAt))}
                      </span>
                    </td>

                    {/* Menu Aksi */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        {/* Edit */}
                        <Link
                          href={`/${adminSlug}/forms/${form.id}/edit`}
                          title="Buka Builder Formulir"
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/50 transition-colors"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Link>

                        {/* Lihat Respons */}
                        <Link
                          href={`/${adminSlug}/forms/${form.id}/responses`}
                          title="Lihat Data Respons & Analisis"
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/50 transition-colors"
                        >
                          <BarChart3 className="h-4 w-4" />
                        </Link>

                        {/* Salin Tautan Publik */}
                        <button
                          type="button"
                          title="Salin Tautan Publik"
                          onClick={() => handleCopyLink(form.slug)}
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/50 transition-colors cursor-pointer"
                        >
                          <Copy className="h-4 w-4" />
                        </button>

                        {/* Kunjungi Form Publik (bila PUBLISHED) */}
                        <a
                          href={`/f/${form.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Buka Form Publik di Tab Baru"
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/50 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>

                        {/* Duplikat */}
                        <button
                          type="button"
                          title="Duplikat Formulir Ini"
                          disabled={duplicatingId === form.id}
                          onClick={() => handleDuplicate(form.id)}
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-[#58428B] hover:bg-[#F3E8FF]/50 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <CopyPlus className="h-4 w-4" />
                        </button>

                        {/* Hapus */}
                        <button
                          type="button"
                          title="Hapus Formulir"
                          onClick={() => setDeleteTarget(form)}
                          className="p-1.5 rounded-lg text-[#504E72] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dialog Konfirmasi Hapus Form */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Formulir?"
        description={
          deleteTarget
            ? `Formulir "${deleteTarget.judul}" (${deleteTarget.responseCount} tanggapan) beserta seluruh pertanyaan dan jawaban terkait akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`
            : ''
        }
        confirmLabel="Hapus Permanen"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

