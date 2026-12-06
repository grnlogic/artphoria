import Link from 'next/link';
import Magnet from '@/components/Magnet/Magnet';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Partnership & Kemitraan — Artphoria',
  description: 'Peluang kolaborasi sponsorship, media partner, dan komunitas bersama festival psikologi dan seni Artphoria.',
};

export default function PartnershipPage() {
  return (
    <div>
      {/* Header Halaman */}
      <FadeContent trigger="mount" duration={0.6}>
        <header className="border-b border-[#E2E0EC] pb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
            <ArtphoriaSparkle className="h-3.5 w-3.5" />
            Kolaborasi
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
            <span className="artphoria-text-gradient">Peluang Kemitraan &amp; Sponsorship</span>
          </h1>
          <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
            Artphoria membuka ruang kolaborasi bagi perusahaan, institusi, media, dan komunitas kreatif yang ingin bersama-sama menyuarakan pesan kesehatan mental melalui seni pertunjukan dan edukasi.
          </p>
        </header>
      </FadeContent>

      {/* 1. Pengantar Kemitraan */}
      <section className="mt-10 space-y-4">
        <h2 className="text-lg font-semibold text-[#0F1533]">1. Nilai Kolaborasi Bersama Artphoria</h2>
        <p className="text-xs text-[#504E72] sm:text-sm leading-relaxed">
          Kemitraan di Artphoria dibangun atas dasar saling mendukung dalam menyebarkan kesadaran psikologi yang inklusif dan ramah masyarakat. Melalui perpaduan seni pertunjukan, pameran karya visual, dan ruang booth, mitra mendapatkan ruang komunikasi yang relevan, bermakna, dan dekat dengan kalangan mahasiswa serta masyarakat umum.
        </p>
      </section>

      {/* 2. Bentuk-Bentuk Kerja Sama */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold text-[#0F1533] mb-4">2. Bentuk Kolaborasi yang Terbuka</h2>
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Sponsorship */}
            <div className="artphoria-card flex flex-col justify-between rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#E5477A] bg-[#FBFBFE]/90 p-5">
              <div>
                <span className="text-xs font-semibold text-[#C93667]">Bentuk 01</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Sponsorship</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Dukungan finansial atau barang/jasa untuk mendukung kelancaran produksi acara. Bentuk eksposur mencakup pencantuman logo, ruang stan eksibisi, dan penyebutan pada materi publikasi resmi sesuai kesepakatan.
                </p>
                <p className="mt-3 text-[11px] italic text-[#504E72]">
                  Status: Paket sponsorship sedang disusun oleh tim panitia.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E0EC]">
                <Link
                  href="/partnership/sponsorship"
                  className="inline-flex items-center text-xs font-semibold text-[#C93667] hover:text-[#9E244D] underline underline-offset-4 transition-colors"
                >
                  Buka Laman Sponsorship →
                </Link>
              </div>
            </div>

            {/* Media Partner */}
            <div className="artphoria-card flex flex-col justify-between rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#3B9E9C] bg-[#FBFBFE]/90 p-5">
              <div>
                <span className="text-xs font-semibold text-[#2C8482]">Bentuk 02</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Media Partner</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Pertukaran materi promosi, siaran pers, dan peliputan kegiatan acara untuk memperluas jangkauan informasi festival kepada audiens yang lebih luas.
                </p>
                <p className="mt-3 text-[11px] italic text-[#504E72]">
                  Status: Terbuka untuk media kampus, komunitas, dan kanal publik.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E0EC]">
                <Link
                  href="/partnership/media-partner"
                  className="inline-flex items-center text-xs font-semibold text-[#2C8482] hover:text-[#1F6361] underline underline-offset-4 transition-colors"
                >
                  Buka Laman Media Partner →
                </Link>
              </div>
            </div>

            {/* Komunitas & Tenant */}
            <div className="artphoria-card flex flex-col justify-between rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#F2811D] bg-[#FBFBFE]/90 p-5">
              <div>
                <span className="text-xs font-semibold text-[#C76510]">Bentuk 03</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Komunitas &amp; Tenant</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Partisipasi aktif komunitas psikologi, pegiat seni, serta penyedia produk kreatif dalam mengisi area stan dan aktivitas pada hari pelaksanaan.
                </p>
                <p className="mt-3 text-[11px] italic text-[#504E72]">
                  Status: Menunggu pengumuman alur kurasi tenant.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E0EC]">
                <Link
                  href="/kontak"
                  className="inline-flex items-center text-xs font-medium text-[#504E72] hover:text-[#0F1533] transition-colors"
                >
                  Tanyakan Info Tenant →
                </Link>
              </div>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 3. Media Kit & Proposal */}
      <section className="relative overflow-hidden mt-12 rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#F3E8FF]/50 p-6 sm:p-8">
        <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[#58428B]">
          Dokumen Kemitraan
        </span>
        <h2 className="mt-1 text-xl font-semibold text-[#0F1533]">
          Permohonan Proposal Sponsorship &amp; Media Kit
        </h2>
        <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
          Dokumen proposal resmi yang memuat profil lengkap, estimasi jangkauan audiens, rincian hak kontraprestasi, dan opsi skema kemitraan dapat diminta secara langsung kepada tim kerja sama Artphoria.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium">
          <Link
            href="/partnership/sponsorship"
            className="inline-flex h-9 items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#C93667] hover:bg-[#AD2955] transition-colors"
          >
            Info Sponsorship
          </Link>
          <Link
            href="/partnership/media-partner"
            className="inline-flex h-9 items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#2C8482] hover:bg-[#226B69] transition-colors"
          >
            Info Media Partner
          </Link>
          <Link
            href="/kontak"
            className="inline-flex h-9 items-center justify-center rounded-md border border-[#58428B]/40 px-4 text-xs font-semibold text-[#543B8A] bg-[#FBFBFE] hover:bg-[#F3E8FF]/50 transition-colors"
          >
            Hubungi Narahubung Partnership
          </Link>
        </div>
        <p className="mt-3 text-[11px] text-[#504E72]">
          Tautan unduhan dokumen resmi akan diaktifkan setelah rilis proposal final.
        </p>
      </section>

      {/* 4. Formulir Pengajuan Minat Kemitraan (Tampilan Frontend) */}
      <section className="mt-12">
        <div className="border-b border-[#E2E0EC] pb-3 mb-6">
          <h2 className="text-lg font-semibold text-[#0F1533]">
            Formulir Pengajuan Minat Kerja Sama
          </h2>
          <p className="text-xs text-[#504E72] mt-0.5">
            Sampaikan ketertarikan instansi atau komunitas Anda untuk memulai komunikasi awal.
          </p>
        </div>

        {/* Pemberitahuan Status Frontend */}
        <div className="mb-6 rounded-r-md border border-[#E2E0EC] border-l-[3px] border-l-[#58428B] bg-[#F6F5FA] p-3 text-xs text-[#504E72]">
          <strong className="text-[#0F1533]">Catatan Teknis:</strong> Formulir ini merupakan tampilan frontend antarmuka dan belum terhubung ke sistem pengiriman backend. Silakan gunakan narahubung resmi di halaman kontak untuk pengajuan langsung.
        </div>

        <form action="#" className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="partner-name" className="block text-xs font-semibold text-[#0F1533]">
              Nama Lengkap Narahubung
            </label>
            <input
              type="text"
              id="partner-name"
              placeholder="Masukkan nama Anda"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            />
          </div>

          <div>
            <label htmlFor="partner-org" className="block text-xs font-semibold text-[#0F1533]">
              Nama Perusahaan / Komunitas / Instansi
            </label>
            <input
              type="text"
              id="partner-org"
              placeholder="Masukkan nama organisasi atau perusahaan"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            />
          </div>

          <div>
            <label htmlFor="partner-email" className="block text-xs font-semibold text-[#0F1533]">
              Alamat Email Resmi
            </label>
            <input
              type="email"
              id="partner-email"
              placeholder="nama@instansi.com"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            />
          </div>

          <div>
            <label htmlFor="partner-type" className="block text-xs font-semibold text-[#0F1533]">
              Bentuk Minat Kemitraan
            </label>
            <select
              id="partner-type"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            >
              <option value="sponsorship">Sponsorship / Pendanaan</option>
              <option value="media-partner">Media Partner / Publikasi</option>
              <option value="community-tenant">Komunitas / Stan Tenant</option>
              <option value="other">Bentuk Kolaborasi Lainnya</option>
            </select>
          </div>

          <div>
            <label htmlFor="partner-message" className="block text-xs font-semibold text-[#0F1533]">
              Pesan atau Gambaran Kerja Sama
            </label>
            <textarea
              id="partner-message"
              rows={4}
              placeholder="Tuliskan gambaran singkat rencana kerja sama yang ingin diajukan"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            />
          </div>

          <Magnet padding={30} magnetStrength={2}>
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-md px-5 text-xs font-semibold text-[#FBFBFE] bg-[#58428B] hover:bg-[#483572] shadow-xs transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
            >
              Kirimkan Pengajuan Minat
            </button>
          </Magnet>
        </form>
      </section>

      {/* Navigasi Bawah */}
      <div className="mt-16 flex items-center justify-between border-t border-[#E2E0EC] pt-6 text-xs">
        <Link href="/timeline" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
          ← Kembali ke Timeline
        </Link>
        <Link href="/galeri" className="font-semibold text-[#58428B] underline underline-offset-4 hover:text-[#483572] transition-colors">
          Lihat Galeri &amp; Dokumentasi ↗
        </Link>
      </div>
    </div>
  );
}
