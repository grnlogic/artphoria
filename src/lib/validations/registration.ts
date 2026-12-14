import type { TicketEvent, TicketStatus } from '@prisma/client';
import { z } from 'zod';

export const events = {
  ART: { name: 'Art Exhibition', prefix: 'ART', blob: 'pink', subtitle: 'Express Your Emotion Through Art',
    description: 'Workshop & pottery class, perlombaan seni, dan pameran karya.' },
  PSIKO: { name: 'Psikoedukasi', prefix: 'PSI', blob: 'green', subtitle: 'Seminar & sesi interaktif',
    description: 'Edukasi psikologis untuk pengembangan diri dalam bentuk seminar dan sesi interaktif.' },
} as const;

export const ticketStates = {
  PENDING: 'Menunggu pengecekan admin',
  VERIFIED: 'Terverifikasi · tiket aktif',
  REJECTED: 'Perlu perbaikan bukti',
} as const;

export const ticketEvent = z.enum(['ART', 'PSIKO']);
export const ticketStatus = z.enum(['PENDING', 'VERIFIED', 'REJECTED']);
export const participantEmail = z.string().trim().email().max(160).toLowerCase();
export const participantName = z.string().trim().min(2).max(120).refine(value => !/\p{Cc}/u.test(value));
export const registration = z.object({
  nama: participantName,
  email: participantEmail,
  events: z.array(ticketEvent).min(1).max(2).refine(list => new Set(list).size === list.length),
});

export const maxProofSize = 5 * 1024 * 1024;
export const proofTypes = ['image/jpeg', 'image/png', 'application/pdf'];

export function proofError(file: File) {
  if (!file.size) return 'Berkas kosong. Pilih berkas lain.';
  if (file.size > maxProofSize) return 'Ukuran berkas maksimal 5 MB.';
  if (!proofTypes.includes(file.type)) return 'Pilih berkas JPG, PNG, atau PDF.';
  return '';
}

export type TicketReceipt = { event: TicketEvent; code: string };
export type PublicTicket = TicketReceipt & {
  nama: string;
  email: string;
  date: string;
  status: TicketStatus;
};
