'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Mail,
  MailOpen,
  CheckCircle2,
  Trash2,
  Inbox,
  ExternalLink,
  Clock,
  Tag,
  AlertCircle,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { formatJakartaDateTime } from '@/lib/analytics';
import {
  CONTACT_CATEGORIES,
  getContactCategoryLabel,
  type AdminContactMessageItem,
  type ContactStatus,
} from '@/lib/validations/contact';
import {
  updateContactStatusAction,
  deleteContactMessageAction,
} from '@/lib/actions/contact';

interface ContactMessagesClientProps {
  adminSlug: string;
  initialMessages: AdminContactMessageItem[];
}

function ContactStatusBadge({ status }: { status: ContactStatus }) {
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

export function ContactMessagesClient({
  adminSlug,
  initialMessages,
}: ContactMessagesClientProps) {
  const router = useRouter();
  const [statusOverrides, setStatusOverrides] = React.useState<Record<string, ContactStatus>>({});
  const [deletedIds, setDeletedIds] = React.useState<string[]>([]);
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | ContactStatus>('ALL');
  const [categoryFilter, setCategoryFilter] = React.useState<string>('ALL');
  const [selectedId, setSelectedId] = React.useState<string | null>(
    initialMessages[0]?.id ?? null
  );
  const [updatingId, setUpdatingId] = React.useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminContactMessageItem | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);

  const messages = React.useMemo(() => {
    const deletedSet = new Set(deletedIds);
    return initialMessages
      .filter((m) => !deletedSet.has(m.id))
      .map((m) => (statusOverrides[m.id] ? { ...m, status: statusOverrides[m.id] } : m));
  }, [initialMessages, statusOverrides, deletedIds]);

  const counts = React.useMemo(() => {
    let unread = 0;
    let read = 0;
    let resolved = 0;
    for (const m of messages) {
      if (m.status === 'UNREAD') unread++;
      else if (m.status === 'READ') read++;
      else if (m.status === 'RESOLVED') resolved++;
    }
    return {
      total: messages.length,
      unread,
      read,
      resolved,
    };
  }, [messages]);

  const filteredMessages = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      const matchSearch =
        !q ||
        m.nama.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.pesan.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'ALL' || m.status === statusFilter;
      const matchCategory = categoryFilter === 'ALL' || m.kategori === categoryFilter;
      return matchSearch && matchStatus && matchCategory;
    });
  }, [messages, search, statusFilter, categoryFilter]);

  const selectedMessage = React.useMemo(() => {
    if (!selectedId) return filteredMessages[0] ?? null;
    return filteredMessages.find((m) => m.id === selectedId) ?? filteredMessages[0] ?? null;
  }, [filteredMessages, selectedId]);

  const handleStatusChange = async (messageId: string, nextStatus: ContactStatus) => {
    setActionError(null);
    setUpdatingId(messageId);
    const previousOverride = statusOverrides[messageId];

    // Optimistic update
    setStatusOverrides((prev) => ({ ...prev, [messageId]: nextStatus }));

    try {
      const res = await updateContactStatusAction(adminSlug, messageId, nextStatus);
      if (!res.success) {
        setStatusOverrides((prev) => {
          const copy = { ...prev };
          if (previousOverride) copy[messageId] = previousOverride;
          else delete copy[messageId];
          return copy;
        });
        setActionError(res.error || 'Gagal memperbarui status pesan.');
      } else {
        router.refresh();
      }
    } catch {
      setStatusOverrides((prev) => {
        const copy = { ...prev };
        if (previousOverride) copy[messageId] = previousOverride;
        else delete copy[messageId];
        return copy;
      });
      setActionError('Terjadi kendala saat memperbarui status pesan.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSelectMessage = (msg: AdminContactMessageItem) => {
    setSelectedId(msg.id);
    if (msg.status === 'UNREAD') {
      void handleStatusChange(msg.id, 'READ');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    setIsDeleting(true);

    try {
      const res = await deleteContactMessageAction(adminSlug, deleteTarget.id);
      if (res.success) {
        setDeletedIds((prev) => [...prev, deleteTarget.id]);
        if (selectedId === deleteTarget.id) {
          setSelectedId(null);
        }
        setDeleteTarget(null);
        router.refresh();
      } else {
        setActionError(res.error || 'Gagal menghapus pesan kontak.');
      }
    } catch {
      setActionError('Terjadi kendala saat menghapus pesan kontak.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Total Pesan</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#58428B]">
              <Inbox className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#0F1533]">{counts.total}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Dari formulir halaman /kontak</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Belum Dibaca</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#58428B] text-[#FBFBFE]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#58428B]">{counts.unread}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Menunggu peninjauan panitia</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Sudah Dibaca</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <MailOpen className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-[#0F1533]">{counts.read}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Dalam proses tindak lanjut</p>
        </div>

        <div className="rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-4.5 shadow-2xs">
          <div className="flex items-center justify-between text-[#504E72] mb-2">
            <span className="text-xs font-semibold">Selesai</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight text-emerald-700">{counts.resolved}</div>
          <p className="mt-1 text-[11px] text-[#504E72]">Pertanyaan sudah ditangani</p>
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
              aria-label="Cari pesan kontak"
              placeholder="Cari nama, email, atau isi pesan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-[#FBFBFE] border-[#E2E0EC] text-xs h-9"
            />
          </div>

          <select
            aria-label="Filter kategori pertanyaan"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-9 rounded-md border border-[#E2E0EC] bg-[#FBFBFE] px-3 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
          >
            <option value="ALL">Semua Kategori</option>
            {CONTACT_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div
          role="tablist"
          aria-label="Filter status pesan"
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

      {/* Daftar Pesan & Detail Panel */}
      {filteredMessages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E2E0EC] bg-[#F6F5FA] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3E8FF] text-[#58428B] mb-3">
            <Inbox className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-semibold text-[#0F1533]">
            {search || statusFilter !== 'ALL' || categoryFilter !== 'ALL'
              ? 'Tidak ada pesan yang sesuai filter'
              : 'Belum ada pesan masuk dari halaman /kontak'}
          </h2>
          <p className="mt-1 text-xs text-[#504E72] max-w-md mx-auto leading-relaxed">
            {search || statusFilter !== 'ALL' || categoryFilter !== 'ALL'
              ? 'Coba ubah kata kunci pencarian, kategori, atau filter status di atas.'
              : 'Pertanyaan yang dikirim pengunjung melalui formulir di halaman /kontak akan langsung tampil di sini.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Kolom Kiri: Tabel / Daftar Pesan */}
          <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE] shadow-2xs">
            <div
              tabIndex={0}
              role="region"
              aria-label="Daftar pesan kontak pengunjung"
              className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            >
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E2E0EC] bg-[#F6F5FA] text-[#504E72] font-semibold">
                    <th className="py-3 px-4">Pengirim</th>
                    <th className="py-3 px-3 hidden sm:table-cell">Kategori</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 hidden md:table-cell">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E0EC]">
                  {filteredMessages.map((msg) => {
                    const isSelected = selectedMessage?.id === msg.id;
                    return (
                      <tr
                        key={msg.id}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-[#F3E8FF]/45'
                            : msg.status === 'UNREAD'
                            ? 'bg-[#F6F5FA]/75 hover:bg-[#F3E8FF]/25'
                            : 'hover:bg-[#F6F5FA]/60'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <button
                            type="button"
                            onClick={() => handleSelectMessage(msg)}
                            className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] rounded cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`text-sm truncate max-w-[200px] ${
                                  msg.status === 'UNREAD'
                                    ? 'font-bold text-[#0F1533]'
                                    : 'font-semibold text-[#0F1533]'
                                }`}
                              >
                                {msg.nama}
                              </span>
                            </div>
                            <span className="block text-[11px] text-[#504E72] truncate max-w-[220px]">
                              {msg.email}
                            </span>
                            <p className="mt-1 text-[11px] text-[#504E72] line-clamp-1">
                              {msg.pesan}
                            </p>
                          </button>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap hidden sm:table-cell text-[#504E72]">
                          {getContactCategoryLabel(msg.kategori)}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <ContactStatusBadge status={msg.status} />
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap hidden md:table-cell text-[11px] text-[#504E72]">
                          {formatJakartaDateTime(new Date(msg.createdAt))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Kolom Kanan: Detail Pesan Terpilih */}
          {selectedMessage && (
            <div className="lg:col-span-5 rounded-xl border border-[#E2E0EC] bg-[#F6F5FA] p-5 sm:p-6 shadow-2xs md:sticky md:top-20 max-md:min-w-0 max-md:[overflow-wrap:anywhere]">
              <div className="flex items-start justify-between gap-3 border-b border-[#E2E0EC] pb-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <ContactStatusBadge status={selectedMessage.status} />
                    <span className="inline-flex items-center gap-1 rounded-md border border-[#E2E0EC] bg-[#FBFBFE] px-2 py-0.5 text-[11px] font-medium text-[#504E72]">
                      <Tag className="h-3 w-3 text-[#58428B]" aria-hidden="true" />
                      {getContactCategoryLabel(selectedMessage.kategori)}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#0F1533] break-words">
                    {selectedMessage.nama}
                  </h2>
                  <p className="text-xs text-[#58428B] font-medium break-all mt-0.5">
                    {selectedMessage.email}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex max-md:flex-wrap items-center gap-1.5 text-[11px] text-[#504E72]">
                <Clock className="h-3.5 w-3.5 text-[#717295]" aria-hidden="true" />
                <span>Dikirim {formatJakartaDateTime(new Date(selectedMessage.createdAt))}</span>
              </div>

              <div className="mt-4 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] p-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#504E72] mb-2">
                  Isi Pertanyaan
                </h3>
                <p className="text-xs sm:text-sm text-[#0F1533] leading-relaxed whitespace-pre-wrap break-words">
                  {selectedMessage.pesan}
                </p>
              </div>

              {/* Aksi Tindak Lanjut */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${encodeURIComponent(selectedMessage.email)}?subject=${encodeURIComponent(
                    `Balasan Pertanyaan Artphoria: ${getContactCategoryLabel(selectedMessage.kategori)}`
                  )}`}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-[#58428B] px-3.5 text-xs font-semibold text-[#FBFBFE] shadow-xs transition-colors hover:bg-[#483572] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Balas via Email</span>
                </a>

                {selectedMessage.status !== 'RESOLVED' && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={updatingId === selectedMessage.id}
                    onClick={() => handleStatusChange(selectedMessage.id, 'RESOLVED')}
                    className="h-9 gap-1.5 px-3 text-xs border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tandai Selesai</span>
                  </Button>
                )}

                {selectedMessage.status !== 'UNREAD' && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={updatingId === selectedMessage.id}
                    onClick={() => handleStatusChange(selectedMessage.id, 'UNREAD')}
                    className="h-9 gap-1.5 px-3 text-xs border-[#E2E0EC] bg-[#FBFBFE] text-[#504E72] hover:text-[#0F1533] cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Belum Dibaca</span>
                  </Button>
                )}

                <Button
                  type="button"
                  variant="outline"
                  disabled={updatingId === selectedMessage.id}
                  onClick={() => setDeleteTarget(selectedMessage)}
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

      {/* Dialog Konfirmasi Hapus Pesan */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Hapus Pesan Kontak?"
        description={
          deleteTarget
            ? `Pesan dari "${deleteTarget.nama}" (${deleteTarget.email}) akan dihapus permanen dari kotak masuk admin.`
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
