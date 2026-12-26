import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { TicketReview } from '@/components/admin/TicketReview';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { formatJakartaDateTime } from '@/lib/analytics';
import { db } from '@/lib/db';
import { eventLabel, events, rupiah, ticketStates, ticketStatus } from '@/lib/validations/registration';

type Props = {
  params: Promise<{ adminSlug: string }>;
  searchParams: Promise<{ status?: string; page?: string }>;
};

async function TicketQueue({ params, searchParams }: Props) {
  const { adminSlug } = await params;
  const session = await verifyAdminRouteAndSession(adminSlug);
  if (!session) redirect('/' + adminSlug + '/login');
  const query = await searchParams;
  const status = ticketStatus.catch('PENDING').parse(query.status);
  const size = 20;
  const where = { status, proofTicketId: null };
  const count = await db.eventTicket.count({ where });
  const pages = Math.max(1, Math.ceil(count / size));
  const page = Math.min(pages, Math.max(1, parseInt(query.page || '1', 10) || 1));
  const tickets = await db.eventTicket.findMany({
    where, skip: (page - 1) * size, take: size,
    orderBy: [{ createdAt: status === 'PENDING' ? 'asc' : 'desc' }, { id: 'asc' }],
    select: {
      id: true, nama: true, email: true, code: true, event: true, proofType: true, createdAt: true, updatedAt: true,
      sharedTickets: { select: { code: true, event: true }, orderBy: { event: 'asc' } },
    },
  });
  const path = '/' + adminSlug + '/pendaftaran?status=';
  return <>
    <AdminHeader adminSlug={adminSlug} user={session.user} activeNav="pendaftaran" />
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold">Pendaftaran peserta</h1>
      <nav aria-label="Status pendaftaran" className="my-6 flex flex-wrap gap-2 text-sm">
        {ticketStatus.options.map(key => (
          <Link key={key} href={path + key} aria-current={key === status ? 'page' : undefined}
            className="rounded-lg border border-[#E2E0EC] px-3 py-2 hover:bg-[#F3E8FF] aria-[current=page]:bg-[#58428B] aria-[current=page]:text-white">
            {ticketStates[key]}{key === status && ' (' + count + ')'}
          </Link>
        ))}
      </nav>
      {!tickets.length && <p className="text-[#504E72]">Belum ada pendaftaran dengan status ini.</p>}
      <ul className="divide-y divide-[#E2E0EC]">
        {tickets.map(ticket => <li key={ticket.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
          <div className="min-w-0 text-sm">
            <h2 className="text-base font-semibold [overflow-wrap:anywhere]">{ticket.nama}</h2>
            <p className="text-[#504E72] [overflow-wrap:anywhere]">{ticket.email}</p>
            {[ticket, ...ticket.sharedTickets].map(item =>
              <p key={item.code} className="mt-1">{eventLabel(item.event)} · {item.code}</p>)}
            {ticket.sharedTickets.length > 0 && <p className="mt-2 font-semibold">
              Total {rupiah([ticket, ...ticket.sharedTickets].reduce((sum, item) => sum + (events[item.event].price ?? 0), 0))}
              {' · '}Verifikasi berlaku untuk semua tiket di atas.
            </p>}
            <time className="text-xs text-[#504E72]" dateTime={ticket.createdAt.toISOString()}>{formatJakartaDateTime(ticket.createdAt)}</time>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="text-sm font-semibold text-[#58428B] underline underline-offset-4" target="_blank" rel="noopener noreferrer"
              href={'/api/admin/' + adminSlug + '/pendaftaran/' + ticket.id + '/bukti'}>
              {ticket.proofType === 'application/pdf' ? 'Unduh bukti PDF' : 'Lihat bukti ↗'}
            </a>
            <TicketReview adminSlug={adminSlug} id={ticket.id} status={status} updatedAt={ticket.updatedAt.toISOString()} />
          </div>
        </li>)}
      </ul>
      {pages > 1 && <nav className="flex max-sm:flex-wrap justify-between gap-4 border-t pt-5 text-sm" aria-label="Halaman tiket">
        {page > 1 && <Link href={path + status + '&page=' + (page - 1)}>← Sebelumnya</Link>}
        <span className="max-sm:order-first max-sm:basis-full">Halaman {page} dari {pages}</span>
        {page < pages && <Link href={path + status + '&page=' + (page + 1)}>Berikutnya →</Link>}
      </nav>}
    </main>
  </>;
}

export default function RegistrationsPage(props: Props) {
  return <Suspense fallback={<p className="p-8">Memuat pendaftaran…</p>}><TicketQueue {...props} /></Suspense>;
}
