import Link from 'next/link';
import Image from 'next/image';
import Magnet from '@/components/Magnet/Magnet';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Laman Media Partner — Partnership Artphoria',
  description: 'Daftar media partner resmi Artphoria, kategori media terbuka, skema publikasi bersama, dan pengajuan media kit Artphoria.',
};

const mediaPartners = [
  {
    name: 'BEM PSIKOLOGI UNISBA',
    logo: '/media-partners/bem-psikologi-unisba.jpg',
    accent: 'border-t-[#543B8A]',
  },
  {
    name: 'BEM PSIKOLOGI UNIVERSITAS TARUMANAGARA',
    logo: '/media-partners/bem-psikologi-universitas-tarumanagara.jpg',
    accent: 'border-t-[#3B9E9C]',
  },
  {
    name: 'DEMA F PSIKOLOGI UIN SGD BANDUNG',
    logo: '/media-partners/dema-f-psikologi-uin-sgd-bandung.jpg',
    accent: 'border-t-[#E5477A]',
  },
  {
    name: 'HIMA EXPSIBITION PSIKOLOGI UNIBI',
    logo: '/media-partners/hima-expsibition-psikologi-unibi.jpg',
    accent: 'border-t-[#F2811D]',
  },
  {
    name: 'HIMA MD UIN SGD BANDUNG',
    logo: '/media-partners/hima-md-uin-sgd-bandung.jpg',
    accent: 'border-t-[#4C9B63]',
  },
  {
    name: 'HIMA PSIKOLOGI INABA',
    logo: '/media-partners/hima-psikologi-inaba.jpg',
    accent: 'border-t-[#1F64B5]',
  },
  {
    name: 'HIMA PSIKOLOGI UMB',
    logo: '/media-partners/hima-psikologi-umb.jpg',
    accent: 'border-t-[#8A6BB8]',
  },
  {
    name: 'DEMA UIN SGD BANDUNG',
    logo: '/media-partners/dema-uin-sgd-bandung.jpg',
    accent: 'border-t-[#F6D43C]',
  },
];

const mediaCategories = [
  {
    code: 'Kategori 01',
    accent: 'border-t-[#3B9E9C]',
    codeColor: 'text-[#2C8482]',
    title: 'Media Kampus & Organisasi',
    description:
      'Lembaga pers mahasiswa, akun informasi kampus, himpunan jurusan, serta kanal publikasi di lingkungan perguruan tinggi.',
  },
  {
    code: 'Kategori 02',
    accent: 'border-t-[#4C9B63]',
    codeColor: 'text-[#397D4D]',
    title: 'Media Komunitas',
    description:
      'Komunitas kesadaran kesehatan mental, pegiat seni pertunjukan, desain grafis, musik, dan ruang kreatif anak muda.',
  },
  {
    code: 'Kategori 03',
    accent: 'border-t-[#1F64B5]',
    codeColor: 'text-[#1F64B5]',
    title: 'Kanal Publik & Media Digital',
    description:
      'Portal informasi acara (event info), media daring, radio, podcast, serta kanal edukasi yang menjangkau audiens umum.',
  },
];

const partnerContributions = [
  'Publikasi poster resmi dan informasi rangkaian acara melalui feed, story, atau portal berita media partner.',
  'Penyebaran pengumuman pembukaan pendaftaran kompetisi maupun pertunjukan utama sesuai jadwal rilis.',
  'Peliputan atau publikasi siaran pers (press release) pra-acara maupun pasca-acara sesuai kesepakatan bersama.',
];

const artphoriaBenefits = [
  'Pencantuman logo media partner pada materi publikasi resmi Artphoria (poster, media sosial, dan aset visual acara).',
  'Penyebutan dan apresiasi resmi kanal media partner melalui akun media sosial Artphoria.',
  'Penyediaan paket Media Kit lengkap (press release, aset grafis resmi, dan informasi jadwal kegiatan).',
  'Akses liputan kegiatan festival pada hari pelaksanaan sesuai koordinasi dengan tim Media & Publikasi.',
];

export default function MediaPartnerPage() {
  return (
    <div>
      {/* Header Halaman */}
      <FadeContent trigger="mount" duration={0.6}>
        <header className="border-b border-[#E2E0EC] pb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
            <ArtphoriaSparkle className="h-3.5 w-3.5" />
            Partnership · Media Partner
          </span>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
            <span className="artphoria-text-gradient">Laman Media Partner Artphoria</span>
          </h1>
          <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
            Ruang kolaborasi publikasi bagi media kampus, komunitas, dan kanal publik untuk memperluas jangkauan pesan kesehatan mental dan seni pertunjukan Artphoria kepada audiens yang lebih luas.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#3B9E9C]/35 bg-[#3B9E9C]/10 px-3.5 py-1.5 text-[11px] font-medium text-[#257371]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B9E9C]" />
            Status: Terbuka untuk media kampus, komunitas, dan kanal publik
          </div>
        </header>
      </FadeContent>

      {/* Marquee Logo Loop ke Samping (Ukuran Seragam) */}
      <section className="mt-8" aria-label="Deretan Logo Media Partner Artphoria">
        <div className="artphoria-marquee-container relative overflow-hidden rounded-xl border border-[#E2E0EC] bg-[#FBFBFE]/85 backdrop-blur-sm py-5 shadow-xs">
          {/* Gradasi lembut di tepi kiri & kanan */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#FBFBFE] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#FBFBFE] to-transparent"
            aria-hidden="true"
          />

          <div className="artphoria-marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
              >
                {mediaPartners.map((partner) => (
                  <div
                    key={`${dupIndex}-${partner.name}`}
                    title={partner.name}
                    className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-xl border border-[#E2E0EC] bg-white p-2 shadow-2xs transition-transform duration-200 hover:scale-105"
                  >
                    <Image
                      src={partner.logo}
                      alt={`Logo ${partner.name}`}
                      width={96}
                      height={96}
                      className="h-full w-full rounded-md object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daftar Media Partner Resmi (Logo + Nama Responsif) */}
      <section className="mt-10">
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B9E9C]" />
              Mitra Publikasi Resmi
            </span>
            <h2 className="mt-1 text-lg font-semibold text-[#0F1533]">
              Media Partner Artphoria
            </h2>
          </div>
          <span className="text-xs text-[#504E72]">
            {mediaPartners.length} Media Partner Terkonfirmasi
          </span>
        </div>

        <FadeContent trigger="mount" duration={0.65}>
          <div className="flex flex-wrap justify-center gap-3.5 sm:gap-5">
            {mediaPartners.map((partner) => (
              <article
                key={partner.name}
                className={`artphoria-card w-[calc(50%-0.45rem)] sm:w-[calc(33.333%-0.85rem)] md:w-[calc(25%-0.95rem)] flex flex-col items-center rounded-xl border border-[#E2E0EC] border-t-[3px] ${partner.accent} bg-[#FBFBFE]/95 p-4 text-center`}
              >
                <div className="flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-xl border border-[#E2E0EC]/80 bg-white p-2.5 shadow-2xs">
                  <Image
                    src={partner.logo}
                    alt={`Logo ${partner.name}`}
                    width={112}
                    height={112}
                    className="h-full w-full rounded-md object-contain"
                  />
                </div>
                <h3 className="mt-3 text-[11px] sm:text-xs font-semibold text-[#0F1533] leading-snug">
                  {partner.name}
                </h3>
              </article>
            ))}
          </div>
        </FadeContent>
      </section>

      {/* 1. Kategori Media Partner */}
      <section className="mt-14">
        <h2 className="text-lg font-semibold text-[#0F1533] mb-4">
          1. Kategori Media yang Terbuka
        </h2>
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {mediaCategories.map((category) => (
              <article
                key={category.code}
                className={`artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] ${category.accent} bg-[#FBFBFE]/90 p-5`}
              >
                <span className={`text-xs font-semibold ${category.codeColor}`}>{category.code}</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">{category.title}</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">{category.description}</p>
              </article>
            ))}
          </div>
        </FadeContent>
      </section>

      {/* 2. Skema Pertukaran Publikasi */}
      <section className="mt-12">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-[#0F1533]">
            2. Skema Kolaborasi &amp; Hak Bersama
          </h2>
          <p className="mt-1 text-xs text-[#504E72]">
            Kolaborasi media partner dijalankan dengan prinsip saling mendukung dan dapat disesuaikan dengan format masing-masing kanal.
          </p>
        </div>
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-l-[3px] border-l-[#3B9E9C] bg-[#FBFBFE]/90 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
                Peran Media Partner
              </span>
              <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">
                Bentuk Dukungan Publikasi
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs text-[#504E72] leading-relaxed list-disc pl-4">
                {partnerContributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-l-[3px] border-l-[#1F64B5] bg-[#FBFBFE]/90 p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#1F64B5]">
                Kontraprestasi Artphoria
              </span>
              <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">
                Hak &amp; Fasilitas yang Diterima
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs text-[#504E72] leading-relaxed list-disc pl-4">
                {artphoriaBenefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 3. Media Kit & Press Release */}
      <section className="relative overflow-hidden mt-12 rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#3B9E9C]/10 p-6 sm:p-8">
        <div className="h-[3px] w-full bg-gradient-to-r from-[#4C9B63] via-[#3B9E9C] to-[#1F64B5] absolute top-0 left-0" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
          Aset Publikasi
        </span>
        <h2 className="mt-1 text-xl font-semibold text-[#0F1533]">
          Permohonan Media Kit &amp; Siaran Pers
        </h2>
        <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
          Tim Media &amp; Partnership Artphoria menyediakan paket materi publikasi resmi berisi logo, poster, takarir (caption) rujukan, dan siaran pers bagi media partner yang telah terkonfirmasi.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
          <Link
            href="/kontak"
            className="inline-flex h-9 items-center justify-center rounded-md px-4 text-xs font-semibold text-[#FBFBFE] bg-[#2C8482] hover:bg-[#226B69] transition-colors shadow-xs"
          >
            Hubungi Tim Media Partner
          </Link>
          <span className="text-[#504E72]">
            Materi Media Kit dibagikan langsung setelah konfirmasi kerja sama.
          </span>
        </div>
      </section>

      {/* 4. Formulir Khusus Pengajuan Media Partner */}
      <section className="mt-12">
        <div className="border-b border-[#E2E0EC] pb-3 mb-6">
          <h2 className="text-lg font-semibold text-[#0F1533]">
            3. Formulir Pendaftaran Media Partner
          </h2>
          <p className="text-xs text-[#504E72] mt-0.5">
            Daftarkan kanal media atau komunitas Anda untuk berkolaborasi dalam publikasi Artphoria.
          </p>
        </div>

        <div className="mb-6 rounded-r-md border border-[#E2E0EC] border-l-[3px] border-l-[#3B9E9C] bg-[#F6F5FA] p-3 text-xs text-[#504E72]">
          <strong className="text-[#0F1533]">Catatan Teknis:</strong> Formulir ini merupakan tampilan frontend antarmuka dan belum terhubung ke sistem pengiriman backend. Silakan gunakan narahubung resmi di halaman kontak untuk pengajuan langsung.
        </div>

        <form action="#" className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="media-pic" className="block text-xs font-semibold text-[#0F1533]">
              Nama Narahubung Media
            </label>
            <input
              type="text"
              id="media-pic"
              placeholder="Masukkan nama narahubung"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            />
          </div>

          <div>
            <label htmlFor="media-name" className="block text-xs font-semibold text-[#0F1533]">
              Nama Media / Kanal Publikasi
            </label>
            <input
              type="text"
              id="media-name"
              placeholder="Contoh: Pers Mahasiswa / Event Info / Komunitas"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            />
          </div>

          <div>
            <label htmlFor="media-link" className="block text-xs font-semibold text-[#0F1533]">
              Tautan Media Sosial atau Website
            </label>
            <input
              type="url"
              id="media-link"
              placeholder="https://instagram.com/namamedia"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            />
          </div>

          <div>
            <label htmlFor="media-category" className="block text-xs font-semibold text-[#0F1533]">
              Kategori Media
            </label>
            <select
              id="media-category"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            >
              <option value="campus">Media Kampus &amp; Organisasi Mahasiswa</option>
              <option value="community">Media Komunitas (Psikologi / Seni / Kreatif)</option>
              <option value="public-channel">Kanal Publik / Event Info / Media Digital</option>
              <option value="other">Kategori Media Lainnya</option>
            </select>
          </div>

          <div>
            <label htmlFor="media-plan" className="block text-xs font-semibold text-[#0F1533]">
              Rencana Bentuk Publikasi atau Peliputan
            </label>
            <textarea
              id="media-plan"
              rows={4}
              placeholder="Jelaskan kanal publikasi yang tersedia (misalnya Instagram Feed/Story, TikTok, artikel web, atau peliputan hari-H)"
              className="mt-1 block w-full rounded-md border border-[#717295]/60 bg-[#FBFBFE] px-3 py-2 text-xs text-[#0F1533] placeholder:text-[#504E72]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            />
          </div>

          <Magnet padding={30} magnetStrength={2}>
            <button
              type="submit"
              className="inline-flex h-9 items-center justify-center rounded-md px-5 text-xs font-semibold text-[#FBFBFE] bg-[#2C8482] hover:bg-[#226B69] shadow-xs transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B9E9C]"
            >
              Ajukan Kerja Sama Media Partner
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
          href="/partnership/sponsorship"
          className="font-semibold text-[#C93667] underline underline-offset-4 hover:text-[#9E244D] transition-colors"
        >
          Lihat Laman Sponsorship →
        </Link>
      </div>
    </div>
  );
}
