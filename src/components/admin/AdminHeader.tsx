import Image from 'next/image';
import Link from 'next/link';
import { LogoutButton } from '@/app/(admin)/[adminSlug]/LogoutButton';
import type { CurrentUser } from '@/lib/auth';
import { FileText, ChevronRight, Mail, Handshake } from 'lucide-react';

interface AdminHeaderProps {
  adminSlug: string;
  user: CurrentUser;
  currentPageTitle?: string;
  backHref?: string;
  activeNav?: 'forms' | 'pesan' | 'kemitraan';
  unreadContactCount?: number;
  unreadPartnershipCount?: number;
}

export function AdminHeader({
  adminSlug,
  user,
  currentPageTitle,
  backHref,
  activeNav = 'forms',
  unreadContactCount = 0,
  unreadPartnershipCount = 0,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-[#E2E0EC] bg-[#FBFBFE]/95 backdrop-blur-xs sticky top-0 z-30 shadow-2xs">
      <div className="h-[3px] w-full artphoria-spectrum-bar" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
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
                className="h-9 w-9 object-contain rounded-lg border border-[#E2E0EC]"
                priority
              />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="font-semibold text-sm tracking-tight text-[#0F1533]">
                  Artphoria Admin
                </span>
                <span className="text-[10px] text-[#504E72]">
                  Echoes of the Mind
                </span>
              </div>
            </Link>

            {currentPageTitle && (
              <div className="flex items-center gap-1.5 text-xs text-[#504E72] min-w-0">
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#717295]" />
                {backHref ? (
                  <Link
                    href={backHref}
                    className="hover:text-[#0F1533] transition-colors truncate hidden md:inline"
                  >
                    Dasbor
                  </Link>
                ) : (
                  <span className="truncate hidden md:inline">Dasbor</span>
                )}
                {backHref && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#717295] hidden md:inline" />}
                <span className="font-medium text-[#0F1533] truncate">
                  {currentPageTitle}
                </span>
              </div>
            )}
          </div>

          {/* Sisi Kanan: Menu Cepat, Info Pengguna & Logout */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <nav aria-label="Navigasi Panel Admin" className="flex items-center gap-1 sm:gap-1.5">
              <Link
                href={`/${adminSlug}`}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors px-3 py-1.5 rounded-full ${
                  activeNav === 'forms'
                    ? 'bg-[#F3E8FF] text-[#58428B] font-semibold ring-1 ring-[#58428B]/20'
                    : 'text-[#504E72] hover:text-[#58428B] hover:bg-[#F6F5FA]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Semua Formulir</span>
                <span className="md:hidden">Formulir</span>
              </Link>

              <Link
                href={`/${adminSlug}/pesan`}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors px-3 py-1.5 rounded-full ${
                  activeNav === 'pesan'
                    ? 'bg-[#F3E8FF] text-[#58428B] font-semibold ring-1 ring-[#58428B]/20'
                    : 'text-[#504E72] hover:text-[#58428B] hover:bg-[#F6F5FA]'
                }`}
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Pesan Kontak</span>
                <span className="md:hidden">Pesan</span>
                {unreadContactCount > 0 && (
                  <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#58428B] px-1 text-[10px] font-bold text-[#FBFBFE]">
                    {unreadContactCount}
                  </span>
                )}
              </Link>

              <Link
                href={`/${adminSlug}/kemitraan`}
                className={`flex items-center gap-1.5 text-xs font-medium transition-colors px-3 py-1.5 rounded-full ${
                  activeNav === 'kemitraan'
                    ? 'bg-[#F3E8FF] text-[#58428B] font-semibold ring-1 ring-[#58428B]/20'
                    : 'text-[#504E72] hover:text-[#58428B] hover:bg-[#F6F5FA]'
                }`}
              >
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Kemitraan</span>
                <span className="md:hidden">Mitra</span>
                {unreadPartnershipCount > 0 && (
                  <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#58428B] px-1 text-[10px] font-bold text-[#FBFBFE]">
                    {unreadPartnershipCount}
                  </span>
                )}
              </Link>
            </nav>

            <div className="hidden sm:flex flex-col text-right border-l border-[#E2E0EC] pl-3">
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

