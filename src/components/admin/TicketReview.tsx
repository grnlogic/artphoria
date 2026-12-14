'use client';

import { useState, useTransition } from 'react';
import type { TicketStatus } from '@prisma/client';
import { Button } from '@/components/ui/button';
import { reviewTicket } from '@/lib/actions/registration';

type Props = { adminSlug: string; id: string; status: TicketStatus; updatedAt: string };

export function TicketReview({ adminSlug, id, status, updatedAt }: Props) {
  const [busy, start] = useTransition();
  const [error, setError] = useState('');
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
  return <div className="flex flex-wrap items-center gap-2" aria-busy={busy}>
    {status !== 'VERIFIED' && <Button disabled={busy} onClick={() => update('VERIFIED')}>Verifikasi</Button>}
    {status !== 'REJECTED' && <Button variant="outline" disabled={busy} onClick={() => update('REJECTED')}>Perlu perbaikan</Button>}
    {status !== 'PENDING' && <Button variant="ghost" disabled={busy} onClick={() => update('PENDING')}>Tinjau ulang</Button>}
    {error && <p className="basis-full text-sm text-[#9E244D]" role="alert">{error}</p>}
  </div>;
}
