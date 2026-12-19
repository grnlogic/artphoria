import { randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateSessionToken, getAdminPath, hashToken } from '@/lib/auth';
import { checkPublicFormRateLimit } from '@/lib/rate-limit';
import { events, maxProofSize, proofError, registration } from '@/lib/validations/registration';

function failure(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status });
}

function matchesFileType(bytes: Buffer, type: string) {
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'));
  if (type === 'image/jpeg') return bytes.subarray(0, 3).equals(Buffer.from('ffd8ff', 'hex'));
  return type === 'application/pdf' && bytes.subarray(0, 5).toString() === '%PDF-';
}

export async function POST(request: NextRequest) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return failure('Permintaan tidak diizinkan.', 403);
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const limit = checkPublicFormRateLimit('register:' + ip.trim(), 30);
  if (!limit.allowed) return failure('Terlalu banyak kiriman. Coba lagi dalam ' + limit.remainingSeconds + ' detik.', 429);

  const length = Number(request.headers.get('content-length'));
  if (!Number.isSafeInteger(length) || length <= 0) return failure('Ukuran unggahan tidak diketahui.', 411);
  if (length > maxProofSize + 16384) return failure('Ukuran bukti pembayaran maksimal 5 MB.', 413);
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data')) {
    return failure('Kirim data dan berkas melalui formulir pendaftaran.', 415);
  }
  const form = await request.formData().catch(() => null);
  if (!form) return failure('Berkas tidak dapat dibaca. Silakan pilih ulang.');
  const parsed = registration.safeParse({
    nama: form.get('nama'), email: form.get('email'), events: form.getAll('events'),
  });
  if (!parsed.success) return failure('Periksa nama, email, dan pilihan acara Anda.');
  const { nama, email, events: selected } = parsed.data;
  const file = form.get('proof');
  if (!(file instanceof File) || form.getAll('proof').length !== 1 ||
      [...form.values()].filter(value => value instanceof File).length !== 1) {
    return failure('Unggah satu bukti pembayaran untuk seluruh acara yang dipilih.');
  }
  const error = proofError(file);
  if (error) return failure(error);
  const proof = Buffer.from(await file.arrayBuffer());
  if (!matchesFileType(proof, file.type)) return failure('Isi berkas tidak sesuai format JPG, PNG, atau PDF.');

  const receipt = request.cookies.get('artphoria_receipt')?.value;
  const token = receipt && /^[a-f0-9]{64}$/.test(receipt) ? receipt : generateSessionToken();
  const receiptHash = hashToken(token);
  const [first, ...others] = selected.map(event => ({
    nama, email, event, receiptHash, proofType: file.type,
    code: events[event].prefix + '-' + randomBytes(6).toString('hex').toUpperCase(),
  }));

  try {
    // A nested write keeps the proof and every ticket in the same transaction.
    const fields = { event: true, code: true };
    const { sharedTickets, ...ticket } = await db.eventTicket.create({
      data: { ...first, proof, sharedTickets: { create: others } },
      select: { ...fields, sharedTickets: { select: fields, orderBy: { event: 'asc' } } },
    });
    const admin = getAdminPath();
    if (admin) revalidatePath('/' + admin + '/pendaftaran');
    const response = NextResponse.json({ success: true, data: [ticket, ...sharedTickets] }, { status: 201 });
    response.cookies.set('artphoria_receipt', token, {
      httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 90, path: '/',
    });
    return response;
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return failure('Email ini sudah terdaftar untuk salah satu acara yang dipilih. Cek status tiket Anda.', 409);
    }
    return failure('Pendaftaran belum dapat disimpan. Silakan coba lagi.', 503);
  }
}
