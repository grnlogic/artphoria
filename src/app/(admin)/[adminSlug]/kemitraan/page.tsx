import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { PartnershipSubmissionsClient } from '@/components/admin/PartnershipSubmissionsClient';
import { Skeleton } from '@/components/ui/skeleton';
import type { AdminPartnershipItem } from '@/lib/validations/partnership';

interface AdminPartnershipPageProps {
  params: Promise<{
    adminSlug: string;
  }>;
}

async function PartnershipContent({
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

  let submissions: AdminPartnershipItem[] = [];
  let unreadContactCount = 0;
  let pendingTicketCount = 0;

  try {
    [submissions, unreadContactCount, pendingTicketCount] = await Promise.all([
      db.partnershipSubmission.findMany({
        orderBy: { createdAt: 'desc' },
      }),
      db.contactMessage.count({
        where: { status: 'UNREAD' },
      }),
      db.eventTicket.count({
        where: { status: 'PENDING', proofTicketId: null },
      }),
    ]);
  } catch (error) {
    console.error('Error saat membaca pengajuan kemitraan dari database:', error);
    submissions = [];
    unreadContactCount = 0;
    pendingTicketCount = 0;
  }

  const unreadPartnershipCount = submissions.filter((s) => s.status === 'UNREAD').length;

  return (
    <>
      <AdminHeader
        adminSlug={adminSlug}
        user={user}
        currentPageTitle="Pengajuan Kemitraan"
        backHref={`/${adminSlug}`}
        activeNav="kemitraan"
        unreadContactCount={unreadContactCount}
        unreadPartnershipCount={unreadPartnershipCount}
        pendingTicketCount={pendingTicketCount}
      />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#E2E0EC] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#58428B] mb-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F6D43C]" aria-hidden="true" />
              <span>Kemitraan &amp; Kolaborasi · Artphoria</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1533]">
              Kotak Masuk Pengajuan Kemitraan
            </h1>
            <p className="text-xs text-[#504E72] mt-1">
              Kelola pengajuan dari halaman /partnership, /partnership/sponsorship, dan /partnership/media-partner.
            </p>
          </div>
        </div>

        <PartnershipSubmissionsClient adminSlug={adminSlug} initialSubmissions={submissions} />
      </main>
    </>
  );
}

function PartnershipSkeleton() {
  return (
    <div className="min-h-screen bg-[#FBFBFE]">
      <div className="h-16 border-b border-[#E2E0EC] bg-[#FBFBFE]" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <Skeleton className="h-8 w-72" />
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

export default function AdminPartnershipPage({ params }: AdminPartnershipPageProps) {
  return (
    <div className="min-h-screen bg-[#FBFBFE] flex flex-col">
      <Suspense fallback={<PartnershipSkeleton />}>
        <PartnershipContent paramsPromise={params} />
      </Suspense>
    </div>
  );
}
