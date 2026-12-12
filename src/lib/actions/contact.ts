'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { Prisma } from '@prisma/client';
import { db } from '@/lib/db';
import { getAdminPath, requireAdminSession } from '@/lib/auth';
import { checkPublicFormRateLimit } from '@/lib/rate-limit';
import {
  contactStatusEnum,
  contactSubmissionSchema,
  type ContactStatus,
  type ContactSubmissionInput,
} from '@/lib/validations/contact';
import type { ActionResponse } from '@/lib/actions/forms';

/**
 * Publik: Mengirim pesan pertanyaan dari halaman /kontak ke database.
 */
export async function submitContactMessageAction(
  payload: ContactSubmissionInput,
  honeypot?: string
): Promise<ActionResponse<{ id: string }>> {
  if (honeypot && honeypot.trim().length > 0) {
    return {
      success: false,
      error: 'Pengiriman pesan ditolak karena terindikasi aktivitas otomatis.',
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

  const parsed = contactSubmissionSchema.safeParse(payload);
  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors;
    const fieldErrors: Record<string, string> = {};
    if (flat.nama?.[0]) fieldErrors.nama = flat.nama[0];
    if (flat.email?.[0]) fieldErrors.email = flat.email[0];
    if (flat.kategori?.[0]) fieldErrors.kategori = flat.kategori[0];
    if (flat.pesan?.[0]) fieldErrors.pesan = flat.pesan[0];

    return {
      success: false,
      error: 'Harap periksa kembali isian formulir pertanyaan Anda.',
      fieldErrors,
    };
  }

  try {
    const created = await db.contactMessage.create({
      data: {
        nama: parsed.data.nama,
        email: parsed.data.email,
        kategori: parsed.data.kategori,
        pesan: parsed.data.pesan,
      },
      select: { id: true },
    });

    const adminPath = getAdminPath();
    if (adminPath) {
      revalidatePath(`/${adminPath}`);
      revalidatePath(`/${adminPath}/pesan`);
    }

    return {
      success: true,
      data: { id: created.id },
    };
  } catch (error) {
    console.error('Gagal menyimpan pesan kontak:', error);
    return {
      success: false,
      error: 'Terjadi kendala pada server saat menyimpan pesan Anda. Silakan coba sesaat lagi.',
    };
  }
}

/**
 * Admin: Mengubah status pesan kontak (UNREAD / READ / RESOLVED).
 */
export async function updateContactStatusAction(
  adminSlug: string,
  messageId: string,
  nextStatus: ContactStatus
): Promise<ActionResponse<{ status: ContactStatus }>> {
  try {
    await requireAdminSession(adminSlug);

    const parsedStatus = contactStatusEnum.safeParse(nextStatus);
    if (!parsedStatus.success) {
      return {
        success: false,
        error: 'Status pesan tidak valid.',
      };
    }

    const updated = await db.contactMessage.update({
      where: { id: messageId },
      data: { status: parsedStatus.data },
      select: { status: true },
    });

    revalidatePath(`/${adminSlug}`);
    revalidatePath(`/${adminSlug}/pesan`);

    return {
      success: true,
      data: { status: updated.status },
    };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return {
        success: false,
        error: 'Pesan kontak tidak ditemukan atau sudah dihapus.',
      };
    }
    console.error('Gagal memperbarui status pesan kontak:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Gagal memperbarui status pesan.',
    };
  }
}

/**
 * Admin: Menghapus pesan kontak.
 */
export async function deleteContactMessageAction(
  adminSlug: string,
  messageId: string
): Promise<ActionResponse> {
  try {
    await requireAdminSession(adminSlug);

    await db.contactMessage.delete({
      where: { id: messageId },
    });

    revalidatePath(`/${adminSlug}`);
    revalidatePath(`/${adminSlug}/pesan`);

    return { success: true };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
      return {
        success: false,
        error: 'Pesan kontak tidak ditemukan atau sudah dihapus.',
      };
    }
    console.error('Gagal menghapus pesan kontak:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Gagal menghapus pesan kontak.',
    };
  }
}
