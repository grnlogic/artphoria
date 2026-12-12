import { z } from 'zod';
import type { ContactStatus } from '@prisma/client';

export type { ContactStatus };

export const CONTACT_CATEGORIES = [
  { value: 'general', label: 'Informasi Umum Acara' },
  { value: 'competition', label: 'Poster Competition' },
  { value: 'musical', label: 'Musical Drama & Tiket' },
  { value: 'partnership', label: 'Sponsorship & Partnership' },
  { value: 'other', label: 'Pertanyaan Lainnya' },
] as const;

export type ContactCategoryValue = (typeof CONTACT_CATEGORIES)[number]['value'];

export const CONTACT_CATEGORY_LABELS: Record<ContactCategoryValue, string> = {
  general: 'Informasi Umum Acara',
  competition: 'Poster Competition',
  musical: 'Musical Drama & Tiket',
  partnership: 'Sponsorship & Partnership',
  other: 'Pertanyaan Lainnya',
};

export function getContactCategoryLabel(value: string): string {
  return CONTACT_CATEGORY_LABELS[value as ContactCategoryValue] ?? value;
}

export const contactCategoryEnum = z.enum([
  'general',
  'competition',
  'musical',
  'partnership',
  'other',
]);

export const contactStatusEnum = z.enum(['UNREAD', 'READ', 'RESOLVED']);

export const contactSubmissionSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(2, { message: 'Nama lengkap minimal 2 karakter.' })
    .max(120, { message: 'Nama lengkap maksimal 120 karakter.' }),
  email: z
    .string()
    .trim()
    .email({ message: 'Masukkan format alamat email yang valid (contoh: nama@email.com).' })
    .max(160, { message: 'Alamat email maksimal 160 karakter.' }),
  kategori: contactCategoryEnum,
  pesan: z
    .string()
    .trim()
    .min(10, { message: 'Isi pertanyaan minimal 10 karakter agar panitia dapat membantu dengan tepat.' })
    .max(3000, { message: 'Isi pertanyaan maksimal 3000 karakter.' }),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export interface AdminContactMessageItem {
  id: string;
  nama: string;
  email: string;
  kategori: string;
  pesan: string;
  status: ContactStatus;
  createdAt: Date;
  updatedAt: Date;
}
