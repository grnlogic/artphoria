import { randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateSessionToken, getAdminPath, hashToken } from '@/lib/auth';
import { checkPublicFormRateLimit } from '@/lib/rate-limit';
import { events, maxProofSize, paymentsFor, proofError, qrisAccounts, registration } from '@/lib/validations/registration';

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
  if (length > maxProofSize * qrisAccounts.length + 16384) return failure('Ukuran maksimal 5 MB per bukti pembayaran.', 413);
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
  const payments = paymentsFor(selected);
  if ([...form.values()].filter(value => value instanceof File).length !== payments.length) {
    return failure('Unggah satu bukti pembayaran untuk setiap QRIS yang digunakan.');
  }

  const receipt = request.cookies.get('artphoria_receipt')?.value;
  const token = receipt && /^[a-f0-9]{64}$/.test(receipt) ? receipt : generateSessionToken();
  const receiptHash = hashToken(token);
  const registrations = [];
  for (const payment of payments) {
    const files = form.getAll(payment.field);
    const file = files[0];
    if (files.length !== 1 || !(file instanceof File)) {
      return failure('Unggah satu bukti pembayaran untuk ' + payment.title + '.');
    }
    const error = proofError(file);
    if (error) return failure(error);
    const proof = Buffer.from(await file.arrayBuffer());
    if (!matchesFileType(proof, file.type)) return failure('Isi berkas tidak sesuai format JPG, PNG, atau PDF.');

    const [first, ...others] = payment.items.map(event => ({
      nama, email, event, receiptHash, proofType: file.type,
      code: events[event].prefix + '-' + randomBytes(6).toString('hex').toUpperCase(),
    }));
    registrations.push({ ...first, proof, sharedTickets: { create: others } });
  }

  try {
    // Each QRIS has a separate review, while the whole registration succeeds or fails together.
    const fields = { event: true, code: true };
    const groups = await db.$transaction(registrations.map(data => db.eventTicket.create({
      data, select: { ...fields, sharedTickets: { select: fields, orderBy: { event: 'asc' } } },
    })));
    const tickets = groups.flatMap(({ sharedTickets, ...ticket }) => [ticket, ...sharedTickets]);
    const admin = getAdminPath();
    if (admin) revalidatePath('/' + admin + '/pendaftaran');
    const response = NextResponse.json({ success: true, data: tickets }, { status: 201 });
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
