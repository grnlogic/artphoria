'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Mail,
  MailOpen,
  CheckCircle2,
  Trash2,
  Handshake,
  ExternalLink,
  Clock,
  Tag,
  Building2,
  AlertCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { formatJakartaDateTime } from '@/lib/analytics';
import {
  PARTNERSHIP_SOURCES,
  getPartnershipSourceLabel,
  type AdminPartnershipItem,
  type PartnershipSource,
  type PartnershipStatus,
} from '@/lib/validations/partnership';
import {
  updatePartnershipStatusAction,
  deletePartnershipSubmissionAction,
} from '@/lib/actions/partnership';

interface PartnershipSubmissionsClientProps {
  adminSlug: string;
  initialSubmissions: AdminPartnershipItem[];
}

function PartnershipStatusBadge({ status }: { status: PartnershipStatus }) {
  if (status === 'UNREAD') {
    return (
      <Badge variant="purple" className="gap-1.5">
        <Mail className="h-3 w-3" aria-hidden="true" />
        <span>Belum Dibaca</span>
      </Badge>
    );
  }
  if (status === 'READ') {
    return (
      <Badge variant="draft" className="gap-1.5 bg-blue-50 text-blue-700 border-blue-200">
        <MailOpen className="h-3 w-3" aria-hidden="true" />
        <span>Sudah Dibaca</span>
      </Badge>
    );
  }
  return (
    <Badge variant="published" className="gap-1.5">
      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
      <span>Selesai</span>
    </Badge>
  );
}

function PartnershipSourceBadge({ source }: { source: PartnershipSource }) {
  if (source === 'SPONSORSHIP') {
    return (
      <Badge variant="outline" className="bg-amber-50/70 text-amber-800 border-amber-200">
        Sponsorship
      </Badge>
    );
  }
  if (source === 'MEDIA_PARTNER') {
    return (
      <Badge variant="outline" className="bg-teal-50/70 text-teal-800 border-teal-200">
        Media Partner
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="bg-[#F3E8FF]/60 text-[#58428B] border-[#E2E0EC]">
      Partnership Umum
    </Badge>
  );
}

function getContactHref(kontak: string): { href: string; label: string; external: boolean } | null {
  const trimmed = kontak.trim();
  if (!trimmed) return null;

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return {
      href: `mailto:${encodeURIComponent(trimmed)}`,
      label: 'Balas via Email',
      external: false,
    };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return {
      href: trimmed,
      label: 'Buka Tautan Kanal',
      external: true,
    };
  }

  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) {
    return {
      href: `https://${trimmed}`,
      label: 'Buka Tautan Kanal',
      external: true,
    };
  }

  return null;
}

export function PartnershipSubmissionsClient({
  adminSlug,
  initialSubmissions,
}: PartnershipSubmissionsClientProps) {
  const router = useRouter();
  const [statusOverrides, setStatusOverrides] = React.useState<Record<string, PartnershipStatus>>({});
  const [deletedIds, setDeletedIds] = React.useState<string[]>([]);
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | PartnershipStatus>('ALL');
  const [sourceFilter, setSourceFilter] = React.useState<'ALL' | PartnershipSource>('ALL');
  const [selectedId, setSelectedId] = React.useState<string | null>(
    initialSubmissions[0]?.id ?? null
  );
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminPartnershipItem | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);

  const submissions = React.useMemo(() => {
    const deletedSet = new Set(deletedIds);
    return initialSubmissions
      .filter((item) => !deletedSet.has(item.id))
      .map((item) =>
        statusOverrides[item.id] ? { ...item, status: statusOverrides[item.id] } : item
      );
  }, [initialSubmissions, statusOverrides, deletedIds]);

  const counts = React.useMemo(() => {
    let unread = 0;
    let read = 0;
    let resolved = 0;
    for (const s of submissions) {
      if (s.status === 'UNREAD') unread++;
      else if (s.status === 'READ') read++;
      else if (s.status === 'RESOLVED') resolved++;
    }
    return {
      total: submissions.length,
      unread,
      read,
      resolved,
    };
  }, [submissions]);

  const filteredSubmissions = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return submissions.filter((item) => {
      const matchSearch =
        !q ||
        item.namaPic.toLowerCase().includes(q) ||
        item.organisasi.toLowerCase().includes(q) ||
        item.kontak.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q) ||
        item.pesan.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'ALL' || item.status === statusFilter;
      const matchSource = sourceFilter === 'ALL' || item.source === sourceFilter;
      return matchSearch && matchStatus && matchSource;
    });
  }, [submissions, search, statusFilter, sourceFilter]);

  const selectedSubmission = React.useMemo(() => {
    if (!selectedId) return filteredSubmissions[0] ?? null;
    return filteredSubmissions.find((s) => s.id === selectedId) ?? filteredSubmissions[0] ?? null;
  }, [filteredSubmissions, selectedId]);

  const handleStatusChange = async (submissionId: string, nextStatus: PartnershipStatus) => {
    setActionError(null);
    setUpdatingId(submissionId);
    const previousOverride = statusOverrides[submissionId];

    setStatusOverrides((prev) => ({ ...prev, [submissionId]: nextStatus }));

    try {
      const res = await updatePartnershipStatusAction(adminSlug, submissionId, nextStatus);
      if (!res.success) {
        setStatusOverrides((prev) => {
          const copy = { ...prev };
          if (previousOverride) copy[submissionId] = previousOverride;
          else delete copy[submissionId];
          return copy;
        });
        setActionError(res.error || 'Gagal memperbarui status pengajuan.');
      } else {
        router.refresh();
      }
    } catch {
      setStatusOverrides((prev) => {
        const copy = { ...prev };
        if (previousOverride) copy[submissionId] = previousOverride;
        else delete copy[submissionId];
        return copy;
      });
      setActionError('Terjadi kendala saat memperbarui status pengajuan.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSelectSubmission = (item: AdminPartnershipItem) => {
    setSelectedId(item.id);
    if (item.status === 'UNREAD') {
      void handleStatusChange(item.id, 'READ');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    setIsDeleting(true);

    try {
      const res = await deletePartnershipSubmissionAction(adminSlug, deleteTarget.id);
      if (res.success) {
        setDeletedIds((prev) => [...prev, deleteTarget.id]);
        if (selectedId === deleteTarget.id) {
          setSelectedId(null);
        }
        setDeleteTarget(null);
        router.refresh();
      } else {
        setActionError(res.error || 'Gagal menghapus pengajuan kemitraan.');
      }
    } catch {
      setActionError('Terjadi kendala saat menghapus pengajuan kemitraan.');
    } finally {
      setIsDeleting(false);
    }
  };

  const contactAction = selectedSubmission ? getContactHref(selectedSubmission.kontak) : null;

  return (
    <div className="space-y-8">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Total Pengajuan</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#58428B]">
              <Handshake className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#0F1533]">{counts.total}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Partnership, Sponsorship, Media Partner</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Belum Dibaca</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#58428B] text-[#FBFBFE]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#58428B]">{counts.unread}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Menunggu peninjauan tim kemitraan</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Sudah Dibaca</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <MailOpen className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#0F1533]">{counts.read}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Dalam tahap koordinasi</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Selesai</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-emerald-700">{counts.resolved}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Pengajuan telah ditindaklanjuti</p>
        </div>
      </div>

      {actionError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Filter & Pencarian */}
      <search className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-2xl">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#504E72]"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Cari pengajuan kemitraan"
              placeholder="Cari PIC, instansi, email/tautan, atau pesan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#FBFBFE] border-[#E2E0EC] text-xs h-9"
            />
          </div>

          <select
            aria-label="Filter sumber halaman pengajuan"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'ALL' | PartnershipSource)}
            className="h-9 rounded-md border border-[#E2E0EC] bg-[#FBFBFE] px-3 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
          >
            <option value="ALL">Semua Sumber Halaman</option>
            {PARTNERSHIP_SOURCES.map((src) => (
              <option key={src.value} value={src.value}>
                {src.label}
              </option>
            ))}
          </select>
        </div>

        <div
          role="tablist"
          aria-label="Filter status pengajuan"
          className="inline-flex flex-wrap max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:[&>button]:min-h-11 rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] p-0.5 text-xs self-start lg:self-auto"
        >
          {(
            [
              { key: 'ALL', label: 'Semua' },
              { key: 'UNREAD', label: 'Belum Dibaca' },
              { key: 'READ', label: 'Dibaca' },
              { key: 'RESOLVED', label: 'Selesai' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={statusFilter === tab.key}
              onClick={() => setStatusFilter(tab.key)}
              className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                statusFilter === tab.key
                  ? 'bg-white text-[#58428B] shadow-2xs font-semibold'
                  : 'text-[#504E72] hover:text-[#0F1533]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </search>

      {/* Tabel Daftar & Detail Pengajuan */}
      {filteredSubmissions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#58428B] mb-3">
            <Handshake className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-semibold text-[#0F1533]">
            {search || statusFilter !== 'ALL' || sourceFilter !== 'ALL'
              ? 'Tidak ada pengajuan yang sesuai filter'
              : 'Belum ada pengajuan kemitraan masuk'}
          </h2>
          <p className="mt-1 text-xs text-[#504E72] max-w-md mx-auto leading-relaxed">
            {search || statusFilter !== 'ALL' || sourceFilter !== 'ALL'
              ? 'Coba ubah kata kunci pencarian, sumber halaman, atau filter status di atas.'
              : 'Pengajuan dari halaman /partnership, /partnership/sponsorship, dan /partnership/media-partner akan langsung tampil di sini.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Kolom Kiri: Daftar Pengajuan */}
          <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE] shadow-2xs">
            <div
              tabIndex={0}
              role="region"
              aria-label="Daftar pengajuan kemitraan Artphoria"
              className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            >
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] font-semibold">
                    <th className="py-3 px-4">Instansi &amp; Narahubung</th>
                    <th className="py-3 px-3 hidden sm:table-cell">Sumber</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 hidden md:table-cell">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E0EC]">
                  {filteredSubmissions.map((item) => {
                    const isSelected = selectedSubmission?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-[#F3E8FF]/45'
                            : item.status === 'UNREAD'
                            ? 'bg-[#F6F5FA]/75 hover:bg-[#F3E8FF]/25'
                            : 'hover:bg-[#F6F5FA]/60'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleSelectSubmission(item)}
                            className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] rounded cursor-pointer"
                          >
                            <span
                              className={`block text-sm truncate max-w-[240px] ${
                                item.status === 'UNREAD'
                                  ? 'font-bold text-[#0F1533]'
                                  : 'font-semibold text-[#0F1533]'
                              }`}
                            >
                              {item.organisasi}
                            </span>
                            <span className="block text-[11px] text-[#504E72] truncate max-w-[240px]">
                              PIC: {item.namaPic} &middot; {item.kontak}
                            </span>
                            <p className="mt-1 text-[11px] text-[#504E72] line-clamp-1">
                              {item.pesan}
                            </p>
                          </button>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap hidden sm:table-cell">
                          <PartnershipSourceBadge source={item.source} />
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <PartnershipStatusBadge status={item.status} />
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap hidden md:table-cell text-[11px] text-[#504E72]">
                          {formatJakartaDateTime(new Date(item.createdAt))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kolom Kanan: Detail Pengajuan Terpilih */}
          {selectedSubmission && (
            <div className="lg:col-span-5 rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-5 sm:p-6 shadow-2xs md:sticky md:top-20 max-md:min-w-0 max-md:[overflow-wrap:anywhere]">
              <div className="border-b border-[#E2E0EC] pb-4">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <PartnershipStatusBadge status={selectedSubmission.status} />
                  <PartnershipSourceBadge source={selectedSubmission.source} />
                </div>
                <h2 className="text-base font-bold text-[#0F1533] break-words flex max-md:flex-wrap items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-[#58428B] shrink-0" aria-hidden="true" />
                  <span>{selectedSubmission.organisasi}</span>
                </h2>
                <p className="text-xs font-medium text-[#0F1533] mt-1">
                  Narahubung: {selectedSubmission.namaPic}
                </p>
                <p className="text-xs text-[#58428B] font-medium break-all mt-0.5">
                  {selectedSubmission.kontak}
                </p>
              </div>

              <div className="mt-3 space-y-1.5 text-[11px] text-[#504E72]">
                <div className="flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-[#58428B] shrink-0" aria-hidden="true" />
                  <span>
                    {getPartnershipSourceLabel(selectedSubmission.source)} &middot;{' '}
                    <strong className="text-[#0F1533]">{selectedSubmission.kategori}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#717295] shrink-0" aria-hidden="true" />
                  <span>
                    Dikirim {formatJakartaDateTime(new Date(selectedSubmission.createdAt))}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] p-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#504E72] mb-2">
                  Pesan / Rencana Kolaborasi
                </h3>
                <p className="text-xs sm:text-sm text-[#0F1533] leading-relaxed whitespace-pre-wrap break-words">
                  {selectedSubmission.pesan}
                </p>
              </div>

              {/* Aksi Tindak Lanjut */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {contactAction && (
                  <a
                    href={contactAction.href}
                    target={contactAction.external ? '_blank' : undefined}
                    rel={contactAction.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-[#58428B] px-3.5 text-xs font-semibold text-[#FBFBFE] shadow-xs transition-colors hover:bg-[#483572] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{contactAction.label}</span>
                  </a>
                )}

                {selectedSubmission.status !== 'RESOLVED' && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={updatingId === selectedSubmission.id}
                    onClick={() => handleStatusChange(selectedSubmission.id, 'RESOLVED')}
                    className="h-9 gap-1.5 px-3 text-xs border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tandai Selesai</span>
                  </Button>
                )}

                {selectedSubmission.status !== 'UNREAD' && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={updatingId === selectedSubmission.id}
                    onClick={() => handleStatusChange(selectedSubmission.id, 'UNREAD')}
                    className="h-9 gap-1.5 px-3 text-xs border-[#E2E0EC] bg-[#FBFBFE] text-[#504E72] hover:text-[#0F1533] cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Belum Dibaca</span>
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  disabled={updatingId === selectedSubmission.id}
                  onClick={() => setDeleteTarget(selectedSubmission)}
                  className="h-9 gap-1.5 px-3 text-xs border-red-200 bg-[#FBFBFE] text-red-600 hover:bg-red-50 hover:text-red-700 ml-auto cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Dialog Konfirmasi Hapus */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Pengajuan Kemitraan?"
        description={
          deleteTarget
            ? `Pengajuan dari "${deleteTarget.organisasi}" (PIC: ${deleteTarget.namaPic}) akan dihapus permanen dari panel admin.`
            : ''
        }
        confirmLabel="Hapus Permanen"
        isDestructive
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
