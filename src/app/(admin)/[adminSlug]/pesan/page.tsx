import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { ContactMessagesClient } from '@/components/admin/ContactMessagesClient';
import { Skeleton } from '@/components/ui/skeleton';
import type { AdminContactMessageItem } from '@/lib/validations/contact';

interface AdminContactMessagesPageProps {
  params: Promise<{
    adminSlug: string;
  }>;
}

async function ContactMessagesContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ adminSlug: string }>;
}) {
  const { adminSlug } = await paramsPromise;

  const authSession = await verifyAdminRouteAndSession(adminSlug);
  if (!authSession) {
    redirect(`/${adminSlug}/login`);
  }

  const { user } = authSession;

  let messages: AdminContactMessageItem[] = [];
  let unreadPartnershipCount = 0;
  let pendingTicketCount = 0;
  try {
    [messages, unreadPartnershipCount, pendingTicketCount] = await Promise.all([
      db.contactMessage.findMany({
        orderBy: { createdAt: 'desc' },
      }),
      db.partnershipSubmission.count({
        where: { status: 'UNREAD' },
      }),
      db.eventTicket.count({
        where: { status: 'PENDING', proofTicketId: null },
      }),
    ]);
  } catch (error) {
    console.error('Error saat membaca pesan kontak dari database:', error);
    messages = [];
    unreadPartnershipCount = 0;
    pendingTicketCount = 0;
  }

  const unreadContactCount = messages.filter((m) => m.status === 'UNREAD').length;

  return (
    <>
      <AdminHeader
        adminSlug={adminSlug}
        user={user}
        currentPageTitle="Pesan Kontak (/kontak)"
        backHref={`/${adminSlug}`}
        activeNav="pesan"
        unreadContactCount={unreadContactCount}
        unreadPartnershipCount={unreadPartnershipCount}
        pendingTicketCount={pendingTicketCount}
      />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#E2E0EC] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#58428B] mb-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F6D43C]" aria-hidden="true" />
              <span>Kotak Masuk Publik · /kontak</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1533]">
              Pertanyaan Pengunjung (/kontak)
            </h1>
            <p className="text-xs text-[#504E72] mt-1">
              Kelola pertanyaan dan pesan pengunjung dari formulir halaman Kontak Artphoria.
            </p>
          </div>
        </div>

        <ContactMessagesClient adminSlug={adminSlug} initialMessages={messages} />
      </main>
    </>
  );
}

function ContactMessagesSkeleton() {
  return (
    <div className="min-h-screen bg-[#FBFBFE]">
      <div className="h-16 border-b border-[#E2E0EC] bg-[#FBFBFE]" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-72 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function AdminContactMessagesPage({
  params,
}: AdminContactMessagesPageProps) {
  return (
    <div className="min-h-screen bg-[#FBFBFE] flex flex-col">
      <Suspense fallback={<ContactMessagesSkeleton />}>
        <ContactMessagesContent paramsPromise={params} />
      </Suspense>
    </div>
  );
}
