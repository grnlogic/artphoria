'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { getAdminPath, requireAdminSession } from '@/lib/auth';
import { checkPublicFormRateLimit } from '@/lib/rate-limit';
import {
  partnershipStatusEnum,
  partnershipSubmissionSchema,
  type PartnershipStatus,
  type PartnershipSubmissionInput,
} from '@/lib/validations/partnership';
import type { ActionResponse } from '@/lib/actions/forms';

/**
 * Publik: Mengirim pengajuan kemitraan dari /partnership, /partnership/sponsorship,
 * atau /partnership/media-partner ke database.
 */
export async function submitPartnershipAction(
  payload: PartnershipSubmissionInput,
  honeypot?: string
): Promise<ActionResponse<{ id: string }>> {
  if (honeypot && honeypot.trim().length > 0) {
    return {
      success: false,
      error: 'Pengiriman pengajuan ditolak karena terindikasi aktivitas otomatis.',
    };
  }

  const headerList = await headers();
  const cfIp = headerList.get('cf-connecting-ip')?.trim();
  const xff = headerList.get('x-forwarded-for')?.split(',')[0]?.trim();
  const clientIp = cfIp || xff || 'unknown';

  const rateLimit = checkPublicFormRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return {
      success: false,
      error: `Terlalu banyak pengiriman dalam waktu singkat. Harap tunggu ${rateLimit.remainingSeconds} detik sebelum mengirim kembali.`,
    };
  }

  const parsed = partnershipSubmissionSchema.safeParse(payload);
  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    const fieldErrors: Record<string, string> = {};
    if (flat.namaPic?.[0]) fieldErrors.namaPic = flat.namaPic[0];
    if (flat.organisasi?.[0]) fieldErrors.organisasi = flat.organisasi[0];
    if (flat.kontak?.[0]) fieldErrors.kontak = flat.kontak[0];
    if (flat.kategori?.[0]) fieldErrors.kategori = flat.kategori[0];
    if (flat.pesan?.[0]) fieldErrors.pesan = flat.pesan[0];

    return {
      success: false,
      error: 'Harap periksa kembali isian formulir kemitraan Anda.',
      fieldErrors,
    };
  }

  try {
    const created = await db.partnershipSubmission.create({
      data: {
        source: parsed.data.source,
        namaPic: parsed.data.namaPic,
        organisasi: parsed.data.organisasi,
        kontak: parsed.data.kontak,
        kategori: parsed.data.kategori,
        pesan: parsed.data.pesan,
      },
      select: { id: true },
    });

    const adminPath = getAdminPath();
    if (adminPath) {
      revalidatePath(`/${adminPath}`);
      revalidatePath(`/${adminPath}/kemitraan`);
    }

    return {
      success: true,
      data: { id: created.id },
    };
  } catch (error) {
    console.error('Gagal menyimpan pengajuan kemitraan:', error);
    return {
      success: false,
      error: 'Terjadi kendala pada server saat menyimpan pengajuan Anda. Silakan coba sesaat lagi.',
    };
  }
}

/**
 * Admin: Mengubah status pengajuan kemitraan (UNREAD / READ / RESOLVED).
 */
export async function updatePartnershipStatusAction(
  adminSlug: string,
  submissionId: string,
  nextStatus: PartnershipStatus
): Promise<ActionResponse<{ status: PartnershipStatus }>> {
  try {
    await requireAdminSession(adminSlug);

    const parsedStatus = partnershipStatusEnum.safeParse(nextStatus);
    if (!parsedStatus.success) {
      return {
        success: false,
        error: 'Status pengajuan kemitraan tidak valid.',
      };
    }

    const updated = await db.partnershipSubmission.update({
      where: { id: submissionId },
      data: { status: parsedStatus.data },
      select: { status: true },
    });

    revalidatePath(`/${adminSlug}`);
    revalidatePath(`/${adminSlug}/kemitraan`);

    return {
      success: true,
      data: { status: updated.status },
    };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return {
        success: false,
        error: 'Pengajuan kemitraan tidak ditemukan atau sudah dihapus.',
      };
    }
    console.error('Gagal memperbarui status pengajuan kemitraan:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Gagal memperbarui status pengajuan.',
    };
  }
}

/**
 * Admin: Menghapus pengajuan kemitraan.
 */
export async function deletePartnershipSubmissionAction(
  adminSlug: string,
  submissionId: string
): Promise<ActionResponse> {
  try {
    await requireAdminSession(adminSlug);

    await db.partnershipSubmission.delete({
      where: { id: submissionId },
    });

    revalidatePath(`/${adminSlug}`);
    revalidatePath(`/${adminSlug}/kemitraan`);

    return { success: true };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return {
        success: false,
        error: 'Pengajuan kemitraan tidak ditemukan atau sudah dihapus.',
      };
    }
    console.error('Gagal menghapus pengajuan kemitraan:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Gagal menghapus pengajuan kemitraan.',
    };
  }
}
