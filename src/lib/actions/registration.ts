'use server';

import { headers, cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { hashToken, requireAdminSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { checkPublicFormRateLimit } from '@/lib/rate-limit';
import { participantEmail, ticketStatus, type PublicTicket } from '@/lib/validations/registration';
import type { ActionResponse } from './forms';

export async function lookupTickets(input: string): Promise<ActionResponse<PublicTicket[]>> {
  const email = participantEmail.safeParse(input);
  if (!email.success) return { success: false, error: 'Masukkan alamat email lengkap yang Anda pakai saat mendaftar.' };
  const requestHeaders = await headers();
  const ip = requestHeaders.get('cf-connecting-ip') || requestHeaders.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const limit = checkPublicFormRateLimit('lookup:' + ip.trim(), 90);
  if (!limit.allowed) return { success: false, error: 'Coba lagi dalam ' + limit.remainingSeconds + ' detik.' };
  const token = (await cookies()).get('artphoria_receipt')?.value;
  const receiptHash = token && hashToken(token);
  try {
    const tickets = await db.eventTicket.findMany({
      where: { email: email.data },
      select: { nama: true, event: true, code: true, status: true, createdAt: true, receiptHash: true },
      orderBy: { event: 'asc' },
    });
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta', year: 'numeric', month: 'long', day: 'numeric',
    });
    const [user, domain] = email.data.split('@');
    return { success: true, data: tickets.map(ticket => ({
      event: ticket.event,
      status: ticket.status,
      nama: ticket.nama.split(/\s+/).map(word => word[0] + '•'.repeat(Math.min(5, word.length - 1))).join(' '),
      email: user.slice(0, 2) + '•••@' + domain,
      date: formatter.format(ticket.createdAt),
      // Email alone lets a visitor check status, but not obtain an admission code.
      code: ticket.receiptHash === receiptHash ? ticket.code : ticket.code.split('-')[0] + '-••••' + ticket.code.slice(-4),
    })) };
  } catch {
    return { success: false, error: 'Status tiket belum dapat dimuat. Silakan coba lagi.' };
  }
}

export async function reviewTicket(
  adminSlug: string, id: string, updatedAt: string, status: string,
): Promise<ActionResponse> {
  try {
    await requireAdminSession(adminSlug);
    const review = z.object({ id: z.string().cuid(), updatedAt: z.string().datetime(), status: ticketStatus })
      .safeParse({ id, updatedAt, status });
    if (!review.success) return { success: false, error: 'Data tiket tidak valid.' };
    const updated = await db.$transaction(async tx => {
      const data = { status: review.data.status };
      const result = await tx.eventTicket.updateMany({
        where: { id, proofTicketId: null, updatedAt: new Date(updatedAt) }, data,
      });
      if (!result.count) return false;
      await tx.eventTicket.updateMany({ where: { proofTicketId: id }, data });
      return true;
    });
    if (!updated) return { success: false, error: 'Tiket sudah berubah. Periksa kembali statusnya.' };
    revalidatePath('/' + adminSlug);
    revalidatePath('/' + adminSlug + '/pendaftaran');
    return { success: true };
  } catch {
    return { success: false, error: 'Status belum tersimpan. Periksa sesi admin dan coba lagi.' };
  }
}

export async function deleteTicket(
  adminSlug: string, id: string,
): Promise<ActionResponse> {
  try {
    await requireAdminSession(adminSlug);
    const parsedId = z.string().cuid().safeParse(id);
    if (!parsedId.success) return { success: false, error: 'ID tiket tidak valid.' };

    const deleted = await db.$transaction(async tx => {
      await tx.eventTicket.deleteMany({ where: { proofTicketId: parsedId.data } });
      const res = await tx.eventTicket.deleteMany({ where: { id: parsedId.data, proofTicketId: null } });
      return res.count > 0;
    });

    if (!deleted) return { success: false, error: 'Tiket tidak ditemukan atau sudah dihapus.' };
    revalidatePath('/' + adminSlug);
    revalidatePath('/' + adminSlug + '/pendaftaran');
    return { success: true };
  } catch {
    return { success: false, error: 'Gagal menghapus pendaftaran tiket.' };
  }
}
