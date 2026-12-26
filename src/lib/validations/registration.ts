import type { TicketEvent, TicketStatus } from '@prisma/client';
import { z } from 'zod';

// Keep older tickets readable. Only the options in ticketEvent can be booked.
export const ticketEvent = z.enum(['TALKSHOW', 'MUSICAL_DRAMA', 'POSTER']);
export const events = {
  TALKSHOW: { name: 'Talkshow', prefix: 'TLK', blob: 'green', price: 35_000, qris: 'artphoria',
    description: 'Diskusi bersama narasumber tentang psikologi dan pengalaman sehari-hari.' },
  MUSICAL_DRAMA: { name: 'Musical Drama', prefix: 'MUS', blob: 'pink', price: 50_000, qris: 'aimee',
    description: 'Pertunjukan drama musikal yang mengangkat kisah tentang emosi manusia.' },
  POSTER: { name: 'Registrasi Lomba Poster', prefix: 'PST', blob: 'blue', price: 30_000, qris: 'aimee',
    description: 'Kompetisi desain poster untuk menyampaikan pesan edukatif tentang isu psikologi.' },
  ART: { name: 'Art Exhibition', blob: 'pink', price: null },
  PSIKO: { name: 'Psikoedukasi', blob: 'green', price: null },
} as const;

export const qrisAccounts = [
  { id: 'aimee', title: 'Lomba Poster & Pagelaran', merchant: 'AIMEE CLEOPUTRI AGUNG, COBLONG',
    image: '/pendaftaran/qris-aimee.jpg', width: 1129 },
  { id: 'artphoria', title: 'Talkshow', merchant: 'ARTPHORIA',
    image: '/pendaftaran/qris-artphoria.jpg', width: 1130 },
] as const;

export type SelectedEvent = z.infer<typeof ticketEvent>;

export function paymentsFor(selected: readonly SelectedEvent[]) {
  return qrisAccounts.map(account => {
    const items = ticketEvent.options.filter(key => selected.includes(key) && events[key].qris === account.id);
    const amount = items.reduce((sum, key) => sum + events[key].price, 0);
    const title = items.length === 1 ? events[items[0]].name : account.title;
    return { ...account, title, items, amount, field: 'proof-' + account.id };
  }).filter(payment => payment.items.length > 0);
}

export function rupiah(amount: number) {
  return 'Rp' + amount.toLocaleString('id-ID');
}

export function eventLabel(event: TicketEvent) {
  const { name, price } = events[event];
  return price === null ? name : name + ' · ' + rupiah(price);
}

export const ticketStates = {
  PENDING: 'Menunggu pengecekan admin',
  VERIFIED: 'Terverifikasi · tiket aktif',
  REJECTED: 'Perlu perbaikan bukti',
} as const;

export const ticketStatus = z.enum(['PENDING', 'VERIFIED', 'REJECTED']);
export const participantEmail = z.string().trim().email().max(160).toLowerCase();
export const participantName = z.string().trim().min(2).max(120).refine(value => !/\p{Cc}/u.test(value));
export const registration = z.object({
  nama: participantName,
  email: participantEmail,
  events: z.array(ticketEvent).min(1).max(ticketEvent.options.length).refine(list => new Set(list).size === list.length),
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
