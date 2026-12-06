import Link from 'next/link';
import Magnet from '@/components/Magnet/Magnet';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Laman Sponsorship — Partnership Artphoria',
  description: 'Informasi skema dukungan sponsorship, hak eksposur, alur pengajuan proposal, dan formulir kemitraan sponsorship Artphoria.',
};

const supportTypes = [
  {
    code: 'Skema 01',
    accent: 'border-t-[#E5477A]',
    codeColor: 'text-[#C93667]',
    title: 'Dukungan Finansial',
    description:
      'Kontribusi pendanaan untuk mendukung produksi program utama Artphoria, meliputi Musical Drama, Poster Competition, dan operasional area festival.',
  },
  {
    code: 'Skema 02',
    accent: 'border-t-[#543B8A]',
    codeColor: 'text-[#543B8A]',
    title: 'Dukungan Barang & Jasa (In-Kind)',
    description:
      'Penyediaan kebutuhan produksi, konsumsi, perlengkapan panggung, merchandise, atau layanan penunjang kegiatan dengan nilai kontraprestasi yang disesuaikan.',
  },
  {
    code: 'Skema 03',
    accent: 'border-t-[#F2811D]',
    codeColor: 'text-[#C76510]',
    title: 'Aktivasi Brand & Ruang Stan',
    description:
      'Kehadiran langsung perusahaan atau merek melalui ruang stan eksibisi dan interaksi bersama pengunjung di lokasi pelaksanaan festival.',
  },
];

const exposureBenefits = [
  {
    title: 'Pencantuman Logo Resmi',
    detail: 'Penempatan logo mitra pada materi publikasi digital, backdrop panggung, banner lokasi, dan perangkat visual resmi Artphoria.',
  },
  {
    title: 'Penyebutan pada Sesi Acara',
    detail: 'Ad-libs dan penyebutan resmi oleh pembawa acara (MC) selama rangkaian kegiatan serta kredit pada materi publikasi media sosial.',
  },
  {
    title: 'Ruang Stan Eksibisi',
    detail: 'Kesempatan menghadirkan stan promosi, distribusi produk, atau aktivitas interaksi langsung dengan peserta dan pengunjung.',
  },
  {
    title: 'Dokumentasi & Laporan Pasca-Acara',
    detail: 'Penyampaian dokumentasi pelaksanaan eksposur dan ringkasan kegiatan sebagai bentuk pertanggungjawaban kepada pihak sponsor.',
  },
];

const submissionSteps = [
  {
    step: '01',
    title: 'Pengajuan Minat & Permintaan Proposal',
    detail: 'Calon sponsor menghubungi narahubung atau mengisi formulir minat untuk memperoleh dokumen proposal resmi Artphoria.',
  },
  {
    step: '02',
    title: 'Diskusi Skema & Kontraprestasi',
    detail: 'Tim panitia bersama calon sponsor menyepakati bentuk dukungan (finansial, barang/jasa, atau aktivasi) serta rincian hak eksposur.',
  },
  {
    step: '03',
    title: 'Konfirmasi & Kesepakatan Kerja Sama',
    detail: 'Penyelesaian dokumen kesepakatan kemitraan (MoU/SPK) serta pengiriman aset logo dan panduan merek dari pihak sponsor.',
  },
  {
    step: '04',
    title: 'Pelaksanaan & Pelaporan',
    detail: 'Implementasi seluruh hak eksposur selama masa publikasi hingga hari pelaksanaan acara, ditutup dengan laporan dokumentasi.',
  },
];

export default function SponsorshipPage() {
  return (
    <div>
      {/* Header Halaman */}
      <FadeContent trigger="mount" duration={0.6}>
        <header className="border-b border-[#E2E0EC] pb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C93667]">
            <ArtphoriaSparkle className="h-3.5 w-3.5" />
            Partnership · Sponsorship
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
            Laman Sponsorship Artphoria
          </h1>
          <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
            Halaman khusus bagi perusahaan, lembaga, dan merek yang ingin berpartisipasi sebagai sponsor dalam mendukung penyelenggaraan festival psikologi dan seni Artphoria.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E5477A]/30 bg-[#E5477A]/8 px-3.5 py-1.5 text-[11px] font-medium text-[#B82E5D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5477A]" />
            Status: Paket dan rincian sponsorship sedang disusun oleh tim panitia
          </div>
        </header>
      </FadeContent>

      {/* 1. Bentuk Dukungan Sponsorship */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold text-[#0F1533] mb-4">
          1. Bentuk Dukungan yang Dapat Diajukan
        </h2>
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {supportTypes.map((item) => (
              <article
                key={item.code}
                className={`artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] ${item.accent} bg-[#FBFBFE]/90 p-5`}
              >
                <span className={`text-xs font-semibold ${item.codeColor}`}>{item.code}</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">{item.title}</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </FadeContent>
      </section>

      {/* 2. Hak Eksposur & Kontraprestasi */}
      <section className="mt-12">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#0F1533]">
            2. Gambaran Hak Eksposur &amp; Kontraprestasi
          </h2>
          <p className="mt-1 text-xs text-[#504E72]">
            Bentuk eksposur di bawah ini disesuaikan dengan kategori paket dan kesepakatan bersama tim panitia.
          </p>
        </div>
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {exposureBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="artphoria-card rounded-lg border border-[#E2E0EC] bg-[#FBFBFE]/90 p-5"
              >
                <h3 className="text-sm font-semibold text-[#0F1533]">{benefit.title}</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </FadeContent>
      </section>

      {/* 3. Alur Pengajuan & Permohonan Proposal */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold text-[#0F1533] mb-4">
          3. Alur Pengajuan Sponsorship
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {submissionSteps.map((item) => (
            <div
              key={item.step}
              className="artphoria-card rounded-lg border border-[#E2E0EC] border-l-[3px] border-l-[#E5477A] bg-[#F6F5FA]/90 p-5"
            >
              <span className="text-xs font-semibold text-[#C93667]">Tahap {item.step}</span>
              <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">{item.title}</h3>
              <p className="mt-2 text-xs text-[#504E72] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden mt-6 rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#E5477A]/8 p-6">
          <div className="h-[3px] w-full bg-gradient-to-r from-[#543B8A] via-[#E5477A] to-[#F6D43C] absolute top-0 left-0" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#C93667]">
            Dokumen Proposal
          </span>
          <h3 className="mt-1 text-base font-semibold text-[#0F1533]">
            Permintaan Proposal Sponsorship Resmi
          </h3>
          <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
            Untuk mendapatkan salinan proposal sponsorship lengkap beserta opsi paket yang tersedia, silakan hubungi narahubung kemitraan Artphoria secara langsung.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
            <Link
              href="/kontak"
              className="inline-flex h-9 items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#C93667] hover:bg-[#AD2955] transition-colors shadow-xs"
            >
              Minta Proposal via Kontak
            </Link>
            <span className="text-[#504E72]">
              Unduhan langsung proposal akan tersedia setelah rilis dokumen final.
            </span>
          </div>
        </div>
      </section>

      {/* 4. Formulir Khusus Pengajuan Sponsorship */}
      <section className="mt-12">
        <div className="border-b border-[#E2E0EC] pb-3 mb-6">
          <h2 className="text-lg font-semibold text-[#0F1533]">
            4. Formulir Minat Sponsorship
          </h2>
          <p className="text-xs text-[#504E72] mt-0.5">
            Isi rincian singkat perusahaan atau instansi Anda untuk memulai diskusi sponsorship.
          </p>
        </div>

        <div className="mb-6 rounded-r-md border border-[#E2E0EC] border-l-[3px] border-l-[#E5477A] bg-[#F6F5FA] p-3 text-xs text-[#504E72]">
          <strong className="text-[#0F1533]">Catatan Teknis:</strong> Formulir ini merupakan tampilan frontend antarmuka dan belum terhubung ke sistem pengiriman backend. Silakan gunakan narahubung resmi di halaman kontak untuk pengajuan langsung.
        </div>

        <form action="#" className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="sponsor-pic" className="block text-xs font-semibold text-[#0F1533]">
              Nama Lengkap Narahubung (PIC)
            </label>
            <input
              type="text"
              id="sponsor-pic"
              placeholder="Masukkan nama lengkap PIC"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            />
          </div>

          <div>
            <label htmlFor="sponsor-company" className="block text-xs font-semibold text-[#0F1533]">
              Nama Perusahaan / Merek / Instansi
            </label>
            <input
              type="text"
              id="sponsor-company"
              placeholder="Masukkan nama perusahaan atau merek"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            />
          </div>

          <div>
            <label htmlFor="sponsor-email" className="block text-xs font-semibold text-[#0F1533]">
              Alamat Email Resmi
            </label>
            <input
              type="email"
              id="sponsor-email"
              placeholder="nama@perusahaan.com"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            />
          </div>

          <div>
            <label htmlFor="sponsor-scheme" className="block text-xs font-semibold text-[#0F1533]">
              Bentuk Dukungan yang Diminati
            </label>
            <select
              id="sponsor-scheme"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            >
              <option value="financial">Dukungan Finansial (Dana Produksi)</option>
              <option value="in-kind">Dukungan Barang / Jasa (In-Kind)</option>
              <option value="booth-activation">Aktivasi Brand &amp; Ruang Stan</option>
              <option value="custom">Skema Kustom / Kombinasi</option>
            </select>
          </div>

          <div>
            <label htmlFor="sponsor-notes" className="block text-xs font-semibold text-[#0F1533]">
              Kebutuhan Proposal atau Catatan Tambahan
            </label>
            <textarea
              id="sponsor-notes"
              rows={4}
              placeholder="Tuliskan kebutuhan eksposur, pertanyaan, atau rencana kolaborasi sponsorship"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            />
          </div>

          <Magnet padding={30} magnetStrength={2}>
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-md px-5 text-xs font-semibold text-[#FBFBFE] bg-[#C93667] hover:bg-[#AD2955] shadow-xs transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5477A]"
            >
              Ajukan Minat Sponsorship
            </button>
          </Magnet>
        </form>
      </section>

      {/* Navigasi Bawah */}
      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E0EC] pt-6 text-xs">
        <Link href="/partnership" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
          ← Kembali ke Ringkasan Partnership
        </Link>
        <Link
          href="/partnership/media-partner"
          className="font-semibold text-[#2C8482] underline underline-offset-4 hover:text-[#1F6361] transition-colors"
        >
          Lihat Laman Media Partner →
        </Link>
      </div>
    </div>
  );
}
