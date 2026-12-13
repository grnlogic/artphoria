import { z } from 'zod';
import type { PartnershipSource, PartnershipStatus } from '@prisma/client';

export type { PartnershipSource, PartnershipStatus };

export const PARTNERSHIP_SOURCES = [
  { value: 'PARTNERSHIP', label: 'Partnership Umum' },
  { value: 'SPONSORSHIP', label: 'Sponsorship' },
  { value: 'MEDIA_PARTNER', label: 'Media Partner' },
] as const;

export const PARTNERSHIP_SOURCE_LABELS: Record<PartnershipSource, string> = {
  PARTNERSHIP: 'Partnership Umum',
  SPONSORSHIP: 'Sponsorship',
  MEDIA_PARTNER: 'Media Partner',
};

export function getPartnershipSourceLabel(source: PartnershipSource): string {
  return PARTNERSHIP_SOURCE_LABELS[source] ?? source;
}

export const partnershipSourceEnum = z.enum([
  'PARTNERSHIP',
  'SPONSORSHIP',
  'MEDIA_PARTNER',
]);

export const partnershipStatusEnum = z.enum(['UNREAD', 'READ', 'RESOLVED']);

const emailCheck = z.string().email();

export const partnershipSubmissionSchema = z
  .object({
    source: partnershipSourceEnum,
    namaPic: z
      .string()
      .trim()
      .min(2, { message: 'Nama lengkap narahubung minimal 2 karakter.' })
      .max(120, { message: 'Nama lengkap narahubung maksimal 120 karakter.' }),
    organisasi: z
      .string()
      .trim()
      .min(2, { message: 'Nama instansi, perusahaan, atau media minimal 2 karakter.' })
      .max(160, { message: 'Nama instansi, perusahaan, atau media maksimal 160 karakter.' }),
    kontak: z
      .string()
      .trim()
      .min(3, { message: 'Kontak narahubung wajib diisi.' })
      .max(255, { message: 'Kontak maksimal 255 karakter.' }),
    kategori: z
      .string()
      .trim()
      .min(2, { message: 'Pilih salah satu kategori kemitraan.' })
      .max(120, { message: 'Kategori maksimal 120 karakter.' }),
    pesan: z
      .string()
      .trim()
      .min(10, { message: 'Rincian pesan atau rencana kerja sama minimal 10 karakter.' })
      .max(3000, { message: 'Pesan maksimal 3000 karakter.' }),
  })
  .superRefine((data, ctx) => {
    if (data.source === 'PARTNERSHIP' || data.source === 'SPONSORSHIP') {
      if (!emailCheck.safeParse(data.kontak).success) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['kontak'],
          message: 'Masukkan alamat email resmi yang valid (contoh: nama@instansi.com).',
        });
      }
    } else if (data.source === 'MEDIA_PARTNER') {
      if (data.kontak.length < 4) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['kontak'],
          message: 'Masukkan tautan media sosial, website, atau akun media yang valid.',
        });
      }
    }
  });

export type PartnershipSubmissionInput = z.infer<typeof partnershipSubmissionSchema>;

export interface AdminPartnershipItem {
  id: string;
  source: PartnershipSource;
  namaPic: string;
  organisasi: string;
  kontak: string;
  kategori: string;
  pesan: string;
  status: PartnershipStatus;
  createdAt: Date;
  updatedAt: Date;
}
