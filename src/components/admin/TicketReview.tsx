'use client';

import { useState, useTransition } from 'react';
import type { TicketStatus } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { deleteTicket, reviewTicket } from '@/lib/actions/registration';

type Props = { adminSlug: string; id: string; status: TicketStatus; updatedAt: string; nama?: string };

export function TicketReview({ adminSlug, id, status, updatedAt, nama }: Props) {
  const [busy, start] = useTransition();
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  function update(next: TicketStatus) {
    setError('');
    start(async () => {
      try {
        const result = await reviewTicket(adminSlug, id, updatedAt, next);
        if (!result.success) setError(result.error || 'Gagal menyimpan status.');
      } catch {
        setError('Periksa koneksi Anda dan coba lagi.');
      }
    });
  }

  function remove() {
    setError('');
    start(async () => {
      try {
        const result = await deleteTicket(adminSlug, id);
        if (!result.success) {
          setError(result.error || 'Gagal menghapus pendaftaran.');
        }
      } catch {
        setError('Periksa koneksi Anda dan coba lagi.');
      } finally {
        setConfirmOpen(false);
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-busy={busy}>
      {status !== 'VERIFIED' && <Button disabled={busy} onClick={() => update('VERIFIED')}>Verifikasi</Button>}
      {status !== 'REJECTED' && <Button variant="outline" disabled={busy} onClick={() => update('REJECTED')}>Perlu perbaikan</Button>}
      {status !== 'PENDING' && <Button variant="ghost" disabled={busy} onClick={() => update('PENDING')}>Tinjau ulang</Button>}
      <Button
        variant="ghost"
        disabled={busy}
        onClick={() => setConfirmOpen(true)}
        className="text-red-700 hover:bg-red-50 hover:text-red-800"
      >
        Hapus
      </Button>
      {error && <p className="basis-full text-sm text-[#9E244D]" role="alert">{error}</p>}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus pendaftaran tiket?"
        description={`Pendaftaran ${nama ? `atas nama "${nama}" ` : ''}beserta bukti pembayarannya akan dihapus permanen dari database.`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        isDestructive
        isLoading={busy}
        onConfirm={remove}
      />
    </div>
  );
}
