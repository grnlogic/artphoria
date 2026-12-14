import Image from 'next/image';
import Link from 'next/link';
import { LogoutButton } from '@/app/(admin)/[adminSlug]/LogoutButton';
import type { CurrentUser } from '@/lib/auth';
import { FileText, ChevronRight, Mail, Ticket } from 'lucide-react';

interface AdminHeaderProps {
  adminSlug: string;
  user: CurrentUser;
  currentPageTitle?: string;
  backHref?: string;
  activeNav?: 'forms' | 'pesan' | 'pendaftaran';
  unreadContactCount?: number;
}

export function AdminHeader({
  adminSlug,
  user,
  currentPageTitle,
  backHref,
  activeNav = 'forms',
  unreadContactCount = 0,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-[#E2E0EC] bg-[#FBFBFE] sticky top-0 z-30 shadow-2xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 py-2">
          {/* Sisi Kiri: Logo & Navigasi Breadcrumb */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Link
              href={`/${adminSlug}`}
              className="flex items-center gap-2.5 transition-opacity hover:opacity-85 shrink-0"
            >
              <Image
                src="/logo-artphoria.jpg"
                alt="Logo Artphoria"
                width={36}
                height={36}
                className="h-9 w-9 object-contain rounded"
                priority
              />
              <span className="font-semibold text-sm tracking-tight text-[#0F1533] hidden sm:inline">
                Artphoria Admin
              </span>
            </Link>

            {currentPageTitle && (
              <div className="flex items-center gap-1.5 text-xs text-[#504E72] min-w-0">
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#717295]" />
                {backHref ? (
                  <Link
                    href={backHref}
                    className="hover:text-[#0F1533] transition-colors truncate hidden md:inline"
                  >
                    Daftar Formulir
                  </Link>
                ) : (
                  <span className="truncate hidden md:inline">Daftar Formulir</span>
                )}
                {backHref && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#717295] hidden md:inline" />}
                <span className="font-medium text-[#0F1533] truncate">
                  {currentPageTitle}
                </span>
              </div>
            )}
          </div>

          {/* Sisi Kanan: Menu Cepat, Info Pengguna & Logout */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3.5">
            <nav aria-label="Navigasi Panel Admin" className="flex items-center gap-1 sm:gap-1.5">
              <Link
                href={`/${adminSlug}`}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors px-2.5 py-1.5 rounded-md ${
                  activeNav === 'forms'
                    ? 'bg-[#F3E8FF] text-[#58428B] font-semibold'
                    : 'text-[#504E72] hover:text-[#58428B] hover:bg-[#F6F5FA]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Semua Formulir</span>
                <span className="sr-only sm:not-sr-only md:hidden">Formulir</span>
              </Link>

              <Link
                href={`/${adminSlug}/pendaftaran`}
                aria-current={activeNav === 'pendaftaran' ? 'page' : undefined}
                className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#504E72] hover:bg-[#F6F5FA] aria-[current=page]:bg-[#F3E8FF] aria-[current=page]:text-[#58428B]"
              >
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pendaftaran</span>
              </Link>

              <Link
                href={`/${adminSlug}/pesan`}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors px-2.5 py-1.5 rounded-md ${
                  activeNav === 'pesan'
                    ? 'bg-[#F3E8FF] text-[#58428B] font-semibold'
                    : 'text-[#504E72] hover:text-[#58428B] hover:bg-[#F6F5FA]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Pesan Kontak</span>
                <span className="sr-only sm:not-sr-only md:hidden">Pesan</span>
                {unreadContactCount > 0 && (
                  <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#58428B] px-1 text-[10px] font-bold text-[#FBFBFE]">
                    {unreadContactCount}
                  </span>
                )}
              </Link>
            </nav>

            <div className="hidden lg:flex flex-col text-right border-l border-[#E2E0EC] pl-3">
              <span className="text-xs font-semibold text-[#0F1533] leading-tight">
                {user.nama}
              </span>
              <span className="text-[10px] text-[#504E72] truncate max-w-[150px]">
                {user.email}
              </span>
            </div>

            <LogoutButton adminSlug={adminSlug} />
          </div>
        </div>
      </div>
    </header>
  );
}

