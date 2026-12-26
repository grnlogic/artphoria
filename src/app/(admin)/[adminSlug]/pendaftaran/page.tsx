import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { TicketReview } from '@/components/admin/TicketReview';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { formatJakartaDateTime } from '@/lib/analytics';
import { db } from '@/lib/db';
import { eventLabel, events, qrisAccounts, rupiah, ticketStates, ticketStatus } from '@/lib/validations/registration';

type Props = {
  params: Promise<{ adminSlug: string }>;
  searchParams: Promise<{ status?: string; page?: string; q?: string }>;
};

const qrisById = new Map<string, string>(qrisAccounts.map((q) => [q.id, q.merchant]));

async function TicketQueue({ params, searchParams }: Props) {
  const { adminSlug } = await params;
  const session = await verifyAdminRouteAndSession(adminSlug);
  if (!session) redirect('/' + adminSlug + '/login');
  const query = await searchParams;
  const status = ticketStatus.catch('PENDING').parse(query.status);
  const q = query.q?.trim() || '';
  const size = 20;

  const where = {
    status,
    proofTicketId: null,
    ...(q
      ? {
          OR: [
            { nama: { contains: q, mode: 'insensitive' as const } },
            { email: { contains: q, mode: 'insensitive' as const } },
            { code: { contains: q, mode: 'insensitive' as const } },
            {
              sharedTickets: {
                some: {
                  code: { contains: q, mode: 'insensitive' as const },
                },
              },
            },
          ],
        }
      : {}),
  };

  const [count, unreadContactCount, unreadPartnershipCount, pendingTicketCount] = await Promise.all([
    db.eventTicket.count({ where }),
    db.contactMessage.count({ where: { status: 'UNREAD' } }),
    db.partnershipSubmission.count({ where: { status: 'UNREAD' } }),
    db.eventTicket.count({ where: { status: 'PENDING', proofTicketId: null } }),
  ]);

  const pages = Math.max(1, Math.ceil(count / size));
  const page = Math.min(pages, Math.max(1, parseInt(query.page || '1', 10) || 1));
  const tickets = await db.eventTicket.findMany({
    where,
    skip: (page - 1) * size,
    take: size,
    orderBy: [{ createdAt: status === 'PENDING' ? 'asc' : 'desc' }, { id: 'asc' }],
    select: {
      id: true,
      nama: true,
      email: true,
      code: true,
      event: true,
      proofType: true,
      createdAt: true,
      updatedAt: true,
      sharedTickets: { select: { code: true, event: true }, orderBy: { event: 'asc' } },
    },
  });

  const path = '/' + adminSlug + '/pendaftaran?status=';
  const qParam = q ? '&q=' + encodeURIComponent(q) : '';
  const exportHref = `/api/admin/${adminSlug}/pendaftaran/export-csv?status=${status}${qParam}`;

  return <>
    <AdminHeader
      adminSlug={adminSlug}
      user={session.user}
      currentPageTitle="Pendaftaran Peserta"
      backHref={`/${adminSlug}`}
      activeNav="pendaftaran"
      unreadContactCount={unreadContactCount}
      unreadPartnershipCount={unreadPartnershipCount}
      pendingTicketCount={pendingTicketCount}
    />
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pendaftaran peserta</h1>
          <p className="mt-1 text-xs text-[#504E72]">
            Verifikasi bukti pembayaran QRIS untuk mengaktifkan tiket peserta.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={exportHref}
            className="inline-flex h-9 items-center rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] px-3.5 text-xs font-semibold text-[#58428B] hover:bg-[#F3E8FF]/50"
          >
            Ekspor CSV ({ticketStates[status].split(' · ')[0]})
          </a>
          <a
            href={`/api/admin/${adminSlug}/pendaftaran/export-csv?status=ALL${qParam}`}
            className="inline-flex h-9 items-center rounded-lg bg-[#58428B] px-3.5 text-xs font-semibold text-[#FBFBFE] hover:bg-[#483572]"
          >
            Ekspor Semua Tiket CSV
          </a>
        </div>
      </div>

      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Status pendaftaran" className="flex flex-wrap gap-2 text-sm">
          {ticketStatus.options.map(key => (
            <Link key={key} href={path + key + qParam} aria-current={key === status ? 'page' : undefined}
              className="rounded-lg border border-[#E2E0EC] px-3 py-2 hover:bg-[#F3E8FF] aria-[current=page]:bg-[#58428B] aria-[current=page]:text-white">
              {ticketStates[key]}{key === status && ' (' + count + ')'}
            </Link>
          ))}
        </nav>

        <form method="GET" action={`/${adminSlug}/pendaftaran`} className="flex items-center gap-2">
          <input type="hidden" name="status" value={status} />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Cari nama, email, atau kode tiket..."
            className="h-9 w-64 rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] px-3 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
          />
          <button
            type="submit"
            className="h-9 rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] px-3 text-xs font-semibold text-[#0F1533] hover:bg-[#F3E8FF]"
          >
            Cari
          </button>
          {q && (
            <Link href={path + status} className="text-xs font-medium text-[#58428B] underline">
              Reset
            </Link>
          )}
        </form>
      </div>

      {!tickets.length && (
        <p className="text-[#504E72]">
          {q ? `Tidak ada pendaftaran yang cocok dengan "${q}" pada status ini.` : 'Belum ada pendaftaran dengan status ini.'}
        </p>
      )}
      <ul className="divide-y divide-[#E2E0EC]">
        {tickets.map(ticket => {
          const allItems = [ticket, ...ticket.sharedTickets];
          const totalAmount = allItems.reduce((sum, item) => sum + (events[item.event].price ?? 0), 0);
          const evMeta = events[ticket.event];
          const qrisId = 'qris' in evMeta ? evMeta.qris : undefined;
          const merchant = qrisId ? qrisById.get(qrisId) : undefined;

          return <li key={ticket.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
            <div className="min-w-0 text-sm">
              <h2 className="text-base font-semibold [overflow-wrap:anywhere]">{ticket.nama}</h2>
              <p className="text-[#504E72] [overflow-wrap:anywhere]">{ticket.email}</p>
              {allItems.map(item =>
                <p key={item.code} className="mt-1">{eventLabel(item.event)} · <span className="font-mono text-xs">{item.code}</span></p>)}
              <p className="mt-2 text-xs font-semibold text-[#0F1533]">
                Total {rupiah(totalAmount)}
                {merchant ? ` · QRIS ${merchant}` : ''}
                {ticket.sharedTickets.length > 0 ? ' · Verifikasi berlaku untuk semua tiket di atas.' : ''}
              </p>
              <time className="text-xs text-[#504E72]" dateTime={ticket.createdAt.toISOString()}>{formatJakartaDateTime(ticket.createdAt)}</time>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a className="text-sm font-semibold text-[#58428B] underline underline-offset-4" target="_blank" rel="noopener noreferrer"
                href={'/api/admin/' + adminSlug + '/pendaftaran/' + ticket.id + '/bukti'}>
                {ticket.proofType === 'application/pdf' ? 'Unduh bukti PDF' : 'Lihat bukti ↗'}
              </a>
              <TicketReview adminSlug={adminSlug} id={ticket.id} status={status} updatedAt={ticket.updatedAt.toISOString()} nama={ticket.nama} />
            </div>
          </li>;
        })}
      </ul>
      {pages > 1 && <nav className="flex max-sm:flex-wrap justify-between gap-4 border-t pt-5 text-sm" aria-label="Halaman tiket">
        {page > 1 && <Link href={path + status + qParam + '&page=' + (page - 1)}>← Sebelumnya</Link>}
        <span className="max-sm:order-first max-sm:basis-full">Halaman {page} dari {pages}</span>
        {page < pages && <Link href={path + status + qParam + '&page=' + (page + 1)}>Berikutnya →</Link>}
      </nav>}
    </main>
  </>;
}

export default function RegistrationsPage(props: Props) {
  return <Suspense fallback={<p className="p-8">Memuat pendaftaran…</p>}><TicketQueue {...props} /></Suspense>;
}
