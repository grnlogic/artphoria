import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { formatJakartaDateTime, getJakartaDateParts } from '@/lib/analytics';
import { events, qrisAccounts, ticketStates, ticketStatus } from '@/lib/validations/registration';

interface RouteContext {
  params: Promise<{
    adminSlug: string;
  }>;
}

function sanitizeCsvCell(val: string | number | null | undefined): string {
  if (val === null || val === undefined) return '""';
  let str = String(val).trim();
  const dangerousPrefixes = ['=', '+', '-', '@', '\t', '\r'];
  if (dangerousPrefixes.some((prefix) => str.startsWith(prefix))) {
    str = `'` + str;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export async function GET(request: Request, context: RouteContext) {
  const { adminSlug } = await context.params;
  const session = await verifyAdminRouteAndSession(adminSlug);
  if (!session) {
    return new NextResponse('Akses tidak diizinkan.', { status: 401 });
  }

  const url = new URL(request.url);
  const rawStatus = url.searchParams.get('status');
  const parsedStatus = rawStatus && rawStatus !== 'ALL' ? ticketStatus.safeParse(rawStatus) : null;
  const query = url.searchParams.get('q')?.trim() || '';

  const tickets = await db.eventTicket.findMany({
    where: {
      ...(parsedStatus?.success ? { status: parsedStatus.data } : {}),
      ...(query
        ? {
            OR: [
              { nama: { contains: query, mode: 'insensitive' } },
              { email: { contains: query, mode: 'insensitive' } },
              { code: { contains: query, mode: 'insensitive' } },
            ],
          }
        : {}),
    },
    orderBy: [{ createdAt: 'desc' }, { event: 'asc' }],
    select: {
      id: true,
      code: true,
      event: true,
      nama: true,
      email: true,
      status: true,
      proofType: true,
      createdAt: true,
    },
  });

  const qrisById = new Map<string, string>(qrisAccounts.map((q) => [q.id, q.merchant]));

  const headers = [
    sanitizeCsvCell('No'),
    sanitizeCsvCell('Kode Tiket'),
    sanitizeCsvCell('Acara'),
    sanitizeCsvCell('Nominal (Rp)'),
    sanitizeCsvCell('QRIS Penerima'),
    sanitizeCsvCell('Nama Peserta'),
    sanitizeCsvCell('Email'),
    sanitizeCsvCell('Status'),
    sanitizeCsvCell('Format Bukti'),
    sanitizeCsvCell('Waktu Daftar (WIB)'),
  ];

  const rows = [headers.join(',')];

  tickets.forEach((t, idx) => {
    const ev = events[t.event];
    const qrisId = 'qris' in ev ? ev.qris : undefined;
    const merchant = qrisId ? (qrisById.get(qrisId) ?? '') : '';
    const price = ev.price ?? 0;

    rows.push(
      [
        sanitizeCsvCell(idx + 1),
        sanitizeCsvCell(t.code),
        sanitizeCsvCell(ev.name),
        sanitizeCsvCell(price),
        sanitizeCsvCell(merchant),
        sanitizeCsvCell(t.nama),
        sanitizeCsvCell(t.email),
        sanitizeCsvCell(ticketStates[t.status]),
        sanitizeCsvCell(t.proofType),
        sanitizeCsvCell(formatJakartaDateTime(t.createdAt)),
      ].join(',')
    );
  });

  const csvContent = '\uFEFF' + rows.join('\r\n');
  const { dateStr } = getJakartaDateParts(new Date());
  const suffix = parsedStatus?.success ? parsedStatus.data.toLowerCase() : 'semua';
  const filename = `tiket-pendaftaran-${suffix}-${dateStr}.csv`;

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
