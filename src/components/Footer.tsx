'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { REDESIGN_ROUTES } from './Navbar';

export const Footer = () => {
  const pathname = usePathname();

  if (REDESIGN_ROUTES.includes(pathname)) return null;

  return (
    <footer className="relative overflow-hidden border-t border-[#E2E0EC] bg-[#F6F5FA] text-[#0F1533]">
      {/* Garis aksen spektrum tipis di tepi atas footer */}
      <div className="h-[2px] w-full artphoria-spectrum-bar opacity-75" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#3B9E9C]/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-16 -left-20 h-56 w-56 rounded-full bg-[#E5477A]/8 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Kolom 1: Identitas */}
          <div className="md:col-span-2">
            <div className="flex items-center">
              <span className="text-lg font-semibold tracking-tight text-[#543B8A]">Artphoria</span>
            </div>
            <p className="mt-3 text-xs italic text-[#58428B] max-w-sm">
              &ldquo;Every Mind Has a Story. Every Echo Deserves to Be Heard.&rdquo;
            </p>
            <p className="mt-3 text-xs text-[#504E72] max-w-md leading-relaxed">
              Sebuah festival psikologi yang memadukan edukasi, seni, hiburan, dan interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).
            </p>
            {/* Aksen titik palet warna logo */}
            <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#543B8A]" />
              <span className="h-2 w-2 rounded-full bg-[#E5477A]" />
              <span className="h-2 w-2 rounded-full bg-[#3B9E9C]" />
              <span className="h-2 w-2 rounded-full bg-[#F6D43C]" />
              <span className="h-2 w-2 rounded-full bg-[#F2811D]" />
              <span className="h-2 w-2 rounded-full bg-[#4C9B63]" />
            </div>
          </div>

          {/* Kolom 2: Halaman Navigasi */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F1533]">Navigasi</h2>
            <ul className="mt-3 space-y-2 text-xs text-[#504E72]">
              <li>
                <Link href="/" className="hover:text-[#58428B] transition-colors">Beranda</Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-[#58428B] transition-colors">Tentang Artphoria</Link>
              </li>
              <li>
                <Link href="/kegiatan" className="hover:text-[#58428B] transition-colors">Kegiatan &amp; Main Event</Link>
              </li>
              <li>
                <Link href="/timeline" className="hover:text-[#58428B] transition-colors">Peta &amp; Timeline</Link>
              </li>
              <li>
                <Link href="/pendaftaran" className="hover:text-[#58428B] transition-colors">Pendaftaran</Link>
              </li>
              <li>
                <Link href="/partnership" className="hover:text-[#58428B] transition-colors">Partnership</Link>
              </li>
              <li className="pl-3">
                <Link href="/partnership/sponsorship" className="hover:text-[#E5477A] transition-colors">↳ Laman Sponsorship</Link>
              </li>
              <li className="pl-3">
                <Link href="/partnership/media-partner" className="hover:text-[#3B9E9C] transition-colors">↳ Laman Media Partner</Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-[#58428B] transition-colors">Galeri &amp; Dokumentasi</Link>
              </li>
              <li>
                <Link href="/rekap-2025" className="hover:text-[#58428B] transition-colors">Acara Sebelumnya</Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-[#58428B] transition-colors">Kontak &amp; FAQ</Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Kanal Resmi */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#0F1533]">Kanal Informasi</h2>
            <p className="mt-3 text-xs text-[#504E72] leading-relaxed">
              Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-xs font-medium text-[#58428B]">
              <a
                href="https://www.instagram.com/artphoria_vol.01/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5477A] hover:underline underline-offset-4 transition-colors"
              >
                Instagram Resmi ↗
              </a>
              <a
                href="https://www.tiktok.com/@artphoria_vol01?_r=1&_t=ZS-9C0UgX4E23F"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#3B9E9C] hover:underline underline-offset-4 transition-colors"
              >
                TikTok Resmi ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E0EC] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#504E72]">
          <p>© 2026 Artphoria · Festival Psikologi &amp; Seni.</p>
          <p>Tema: Echoes of the Mind</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
