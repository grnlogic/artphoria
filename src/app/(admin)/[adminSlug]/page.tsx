import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { verifyAdminRouteAndSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { getSevenDaysAgoCutoff } from '@/lib/analytics';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';
import { Skeleton } from '@/components/ui/skeleton';
import type { AdminFormListItem, FormStatus } from '@/lib/types/form';

interface FormWithCounts {
  id: string;
  slug: string;
  judul: string;
  deskripsi: string | null;
  status: FormStatus;
  createdAt: Date;
  updatedAt: Date;
  _count: {
    questions: number;
    responses: number;
  };
  responses: {
    submittedAt: Date;
  }[];
}

interface AdminDashboardPageProps {
  params: Promise<{
    adminSlug: string;
  }>;
}

async function DashboardContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ adminSlug: string }>;
}) {
  const { adminSlug } = await paramsPromise;

  // 1. Validasi ADMIN_PATH dan sesi administrator
  const authSession = await verifyAdminRouteAndSession(adminSlug);

  if (!authSession) {
    redirect(`/${adminSlug}/login`);
  }

  const { user } = authSession;

  // 2. Query Form dan statistik dari database
  let rawForms: FormWithCounts[] = [];
  try {
    rawForms = await db.form.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            questions: true,
            responses: true,
          },
        },
        responses: {
          orderBy: { submittedAt: 'desc' },
          take: 1,
          select: {
            submittedAt: true,
          },
        },
      },
    });
  } catch (error) {
    console.error('Error saat membaca data formulir dari database:', error);
    rawForms = [];
  }

  // 3. Transformasi dan kalkulasi KPI
  const forms: AdminFormListItem[] = rawForms.map((f) => ({
    id: f.id,
    slug: f.slug,
    judul: f.judul,
    deskripsi: f.deskripsi,
    status: f.status,
    createdAt: f.createdAt,
    updatedAt: f.updatedAt,
    questionCount: f._count.questions,
    responseCount: f._count.responses,
    lastResponseAt: f.responses[0]?.submittedAt || null,
  }));

  const totalForms = forms.length;
  const publishedForms = forms.filter((f) => f.status === 'PUBLISHED').length;
  const totalResponses = forms.reduce((acc, f) => acc + f.responseCount, 0);

  // Respons 7 hari terakhir & ringkasan pesan kontak (/kontak)
  const sevenDaysAgo = getSevenDaysAgoCutoff();
  let responsesLast7Days = 0;
  let totalContactMessages = 0;
  let unreadContactMessages = 0;

  try {
    [responsesLast7Days, totalContactMessages, unreadContactMessages] = await Promise.all([
      db.response.count({
        where: {
          submittedAt: {
            gte: sevenDaysAgo,
          },
        },
      }),
      db.contactMessage.count(),
      db.contactMessage.count({
        where: {
          status: 'UNREAD',
        },
      }),
    ]);
  } catch {
    responsesLast7Days = 0;
    totalContactMessages = 0;
    unreadContactMessages = 0;
  }

  const avgResponsesPerForm =
    totalForms > 0 ? Math.round((totalResponses / totalForms) * 10) / 10 : 0;

  return (
    <>
      <AdminHeader
        adminSlug={adminSlug}
        user={user}
        activeNav="forms"
        unreadContactCount={unreadContactMessages}
      />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 w-full">
        {/* Banner Sapaan */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#E2E0EC] pb-5">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1533]">
              Dasbor Manajemen Formulir
            </h1>
            <p className="text-xs text-[#504E72] mt-1">
              Selamat datang kembali, <strong className="text-[#0F1533]">{user.nama}</strong> ({user.email})
            </p>
          </div>
        </div>

        <AdminDashboardClient
          adminSlug={adminSlug}
          forms={forms}
          totalForms={totalForms}
          publishedForms={publishedForms}
          totalResponses={totalResponses}
          responsesLast7Days={responsesLast7Days}
          avgResponsesPerForm={avgResponsesPerForm}
          totalContactMessages={totalContactMessages}
          unreadContactMessages={unreadContactMessages}
        />
      </main>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-[#FBFBFE]">
      <div className="h-16 border-b border-[#E2E0EC] bg-[#FBFBFE]" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function AdminDashboardPage({ params }: AdminDashboardPageProps) {
  return (
    <div className="min-h-screen bg-[#FBFBFE] flex flex-col">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent paramsPromise={params} />
      </Suspense>
    </div>
  );
}
