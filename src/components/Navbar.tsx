'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Magnet from '@/components/Magnet/Magnet';

interface NavSubItem {
  href: string;
  label: string;
  dotColor: string;
  hoverClass: string;
  activeClass: string;
}

interface NavItem {
  href: string;
  label: string;
  hoverClass: string;
  activeClass: string;
  children?: NavSubItem[];
}

const navItems: NavItem[] = [
  {
    href: '/',
    label: 'Beranda',
    hoverClass: 'hover:bg-[#543B8A]/10 hover:text-[#543B8A]',
    activeClass: 'bg-[#543B8A]/12 text-[#543B8A] font-semibold ring-1 ring-[#543B8A]/20',
  },
  {
    href: '/tentang',
    label: 'Tentang',
    hoverClass: 'hover:bg-[#8A6BB8]/14 hover:text-[#543B8A]',
    activeClass: 'bg-[#8A6BB8]/16 text-[#543B8A] font-semibold ring-1 ring-[#8A6BB8]/30',
  },
  {
    href: '/kegiatan',
    label: 'Kegiatan',
    hoverClass: 'hover:bg-[#E5477A]/12 hover:text-[#C93667]',
    activeClass: 'bg-[#E5477A]/14 text-[#C93667] font-semibold ring-1 ring-[#E5477A]/25',
  },
  {
    href: '/timeline',
    label: 'Timeline',
    hoverClass: 'hover:bg-[#3B9E9C]/12 hover:text-[#257371]',
    activeClass: 'bg-[#3B9E9C]/14 text-[#257371] font-semibold ring-1 ring-[#3B9E9C]/25',
  },
  {
    href: '/f',
    label: 'Form & Ujian',
    hoverClass: 'hover:bg-[#1F64B5]/12 hover:text-[#1F64B5]',
    activeClass: 'bg-[#1F64B5]/14 text-[#1F64B5] font-semibold ring-1 ring-[#1F64B5]/25',
  },
  {
    href: '/partnership',
    label: 'Partnership',
    hoverClass: 'hover:bg-gradient-to-r hover:from-[#543B8A]/12 hover:to-[#E5477A]/12 hover:text-[#543B8A]',
    activeClass: 'bg-gradient-to-r from-[#543B8A]/14 to-[#E5477A]/14 text-[#543B8A] font-semibold ring-1 ring-[#543B8A]/20',
    children: [
      {
        href: '/partnership',
        label: 'Ringkasan Partnership',
        dotColor: 'bg-[#543B8A]',
        hoverClass: 'hover:bg-[#543B8A]/10 hover:text-[#543B8A]',
        activeClass: 'bg-[#543B8A]/12 text-[#543B8A] font-semibold',
      },
      {
        href: '/partnership/sponsorship',
        label: 'Laman Sponsorship',
        dotColor: 'bg-[#E5477A]',
        hoverClass: 'hover:bg-[#E5477A]/12 hover:text-[#C93667]',
        activeClass: 'bg-[#E5477A]/14 text-[#C93667] font-semibold',
      },
      {
        href: '/partnership/media-partner',
        label: 'Laman Media Partner',
        dotColor: 'bg-[#3B9E9C]',
        hoverClass: 'hover:bg-[#3B9E9C]/12 hover:text-[#257371]',
        activeClass: 'bg-[#3B9E9C]/14 text-[#257371] font-semibold',
      },
    ],
  },
  {
    href: '/galeri',
    label: 'Galeri',
    hoverClass: 'hover:bg-[#F2811D]/12 hover:text-[#B85B0A]',
    activeClass: 'bg-[#F2811D]/14 text-[#B85B0A] font-semibold ring-1 ring-[#F2811D]/25',
  },
  {
    href: '/rekap-2025',
    label: 'Acara Sebelumnya',
    hoverClass: 'hover:bg-[#4C9B63]/12 hover:text-[#2F7544]',
    activeClass: 'bg-[#4C9B63]/14 text-[#2F7544] font-semibold ring-1 ring-[#4C9B63]/25',
  },
  {
    href: '/kontak',
    label: 'Kontak & FAQ',
    hoverClass: 'hover:bg-[#4C9B63]/12 hover:text-[#2F7544]',
    activeClass: 'bg-[#4C9B63]/14 text-[#2F7544] font-semibold ring-1 ring-[#4C9B63]/25',
  },
];

export const REDESIGN_ROUTES = [
  '/',
  '/tentang',
  '/kegiatan',
  '/timeline',
  '/galeri',
  '/rekap-2025',
  '/partnership',
  '/partnership/sponsorship',
  '/partnership/media-partner',
  '/kontak',
];

export const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // These pages render their own floating navigation and footer.
  if (REDESIGN_ROUTES.includes(pathname)) return null;

  const isPathActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E0EC] bg-[#FBFBFE]/92 backdrop-blur-md">
      {/* Garis spektrum warna khas logo Artphoria */}
      <div className="h-[3px] w-full artphoria-spectrum-bar" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3 rounded-lg px-1.5 py-1 transition-colors hover:bg-[#543B8A]/6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]">
          <Image
            src="/logo-artphoria.jpg"
            alt="Logo Artphoria"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-[#543B8A]">Artphoria</span>
            <span className="text-[11px] text-[#504E72]">Echoes of the Mind</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:gap-1.5" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const isActive = isPathActive(item.href);

            if (item.children) {
              return (
                <div key={item.href} className="relative group py-2">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? item.activeClass
                        : `text-[#504E72] ${item.hoverClass}`
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </Link>

                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-1 w-56 z-50">
                    <div className="overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE]/95 backdrop-blur-md p-1.5 shadow-lg">
                      {item.children.map((subItem) => {
                        const isSubActive = pathname === subItem.href;
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs transition-all duration-150 ${
                              isSubActive
                                ? subItem.activeClass
                                : `text-[#504E72] ${subItem.hoverClass}`
                            }`}
                          >
                            <span className={`h-2 w-2 rounded-full ${subItem.dotColor}`} aria-hidden="true" />
                            <span>{subItem.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? item.activeClass
                    : `text-[#504E72] ${item.hoverClass}`
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex md:items-center">
          <Magnet padding={25} magnetStrength={1.5}>
            <Link
              href="/kontak"
              className="inline-flex h-9 items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#58428B] hover:bg-[#483572] shadow-xs transition-all hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            >
              Hubungi Panitia
            </Link>
          </Magnet>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E0EC] text-[#0F1533] hover:bg-[#543B8A]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            aria-expanded={isOpen}
            aria-label="Buka menu navigasi"
          >
            <span className="sr-only">Menu</span>
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.75"
              stroke="currentColor"
              aria-hidden="true"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="border-b border-[#E2E0EC] bg-[#FBFBFE] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Navigasi Seluler">
            {navItems.map((item) => {
              const isActive = isPathActive(item.href);
              return (
                <div key={item.href} className="flex flex-col gap-1">
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? item.activeClass
                        : `text-[#504E72] ${item.hoverClass}`
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#E2E0EC] pl-3">
                      {item.children
                        .filter((sub) => sub.href !== item.href)
                        .map((subItem) => {
                          const isSubActive = pathname === subItem.href;
                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={() => setIsOpen(false)}
                              className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                                isSubActive
                                  ? subItem.activeClass
                                  : `text-[#504E72] ${subItem.hoverClass}`
                              }`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${subItem.dotColor}`} aria-hidden="true" />
                              <span>{subItem.label}</span>
                            </Link>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="pt-2">
              <Link
                href="/kontak"
                onClick={() => setIsOpen(false)}
                className="inline-flex h-9 w-full items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#58428B] hover:bg-[#483572] transition-colors"
              >
                Hubungi Panitia
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
