import type { CSSProperties } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Aurora from '@/components/Aurora/Aurora';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import MagicBento, { type MagicBentoItem } from '@/components/MagicBento/MagicBento';
import { ArtphoriaSparkle } from '@/components/ArtphoriaAura';
import { LandingPreloader } from '@/components/LandingPreloader/LandingPreloader';

const timelineStages = [
  {
    step: '01',
    dotClass: 'bg-[#543B8A]',
    title: 'Persiapan & Publikasi Identitas',
    detail:
      'Pengenalan tema "Echoes of the Mind", sosialisasi kolaborasi KemapsiBaraya × KBU, dan pembukaan informasi awal.',
    status: 'Menunggu konfirmasi jadwal',
  },
  {
    step: '02',
    dotClass: 'bg-[#3B9E9C]',
    title: 'Kompetisi & Program Pendukung',
    detail:
      'Penerimaan karya Poster Competition, siaran Podcast Artphoria, dan diseminasi materi psikoedukasi.',
    status: 'Menunggu konfirmasi jadwal',
  },
  {
    step: '03',
    dotClass: 'bg-[#E5477A]',
    title: 'Puncak Hari Pelaksanaan (Main Event)',
    detail:
      'Pementasan Musical Drama, pameran karya Poster Competition, dan pembukaan Booth Area kreatif.',
    status: 'Menunggu konfirmasi jadwal',
  },
  {
    step: '04',
    dotClass: 'bg-[#4C9B63]',
    title: 'Pasca-Acara & Dokumentasi',
    detail:
      'Publikasi dokumentasi panggung, pengumuman hasil kompetisi, dan perilisan arsip kegiatan festival.',
    status: 'Menunggu konfirmasi jadwal',
  },
];

const logoSwatches = [
  { color: '#543B8A', label: 'Ungu Utama' },
  { color: '#E5477A', label: 'Magenta' },
  { color: '#3B9E9C', label: 'Teal' },
  { color: '#F6D43C', label: 'Kuning Kilau' },
  { color: '#F2811D', label: 'Oranye' },
  { color: '#4C9B63', label: 'Hijau' },
  { color: '#1F64B5', label: 'Biru' },
];

const heroPlacardItems: MagicBentoItem[] = [
  {
    id: 'hero-placard',
    content: (
      <div className="flex h-full flex-col justify-between p-1">
        <div className="flex items-center gap-3.5 border-b border-[#E2E0EC] pb-4">
          <Image
            src="/logo-artphoria.jpg"
            alt="Logo Resmi Artphoria"
            width={48}
            height={48}
            className="h-12 w-12 rounded-md border border-[#E2E0EC] bg-[#FBFBFE] object-contain p-1"
            priority
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#58428B]">
              Katalog Festival 2026
            </p>
            <p className="text-sm font-semibold text-[#0F1533]">Artphoria — Echoes of the Mind</p>
          </div>
        </div>

        <dl className="divide-y divide-[#E2E0EC] text-xs">
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="font-medium text-[#504E72]">Fokus Utama</dt>
            <dd className="text-right font-semibold text-[#0F1533]">
              Psikologi, Seni &amp; Edukasi
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="font-medium text-[#504E72]">Jadwal &amp; Lokasi</dt>
            <dd className="text-right text-[#0F1533]">Menunggu konfirmasi panitia</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 pt-3">
            <dt className="font-medium text-[#504E72]">Formulir Peserta</dt>
            <dd className="text-right">
              <Link
                href="/f"
                className="font-semibold text-[#58428B] underline underline-offset-4 hover:text-[#483572]"
              >
                Masuk dengan kode 4 digit →
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    ),
  },
];

const programItems: MagicBentoItem[] = [
  {
    id: 'musical-drama',
    colSpan: 2,
    rowSpan: 2,
    content: (
      <article className="flex h-full flex-col justify-between p-2 sm:p-3">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#543B8A] tabular-nums">
              <span className="h-2 w-2 rounded-full bg-[#543B8A]" aria-hidden="true" />
              01 · Kolaborasi Utama
            </span>
            <span className="text-xs font-medium text-[#504E72]">Teater Musikal</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#0F1533]">
            Musical Drama
          </h3>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#504E72]">
            Pertunjukan kolaborasi KemapsiBaraya dan Kabaretungu Unisba (KBU) yang memadukan akting,
            musik, olah vokal, gerak tubuh, dan visual panggung untuk mengangkat perjalanan karakter
            serta konflik batin yang lekat dengan isu psikologis.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E0EC] pt-4 text-xs text-[#504E72]">
          <span>KemapsiBaraya × Kabaretungu Unisba</span>
          <span className="font-medium text-[#0F1533]">Status: Menunggu konfirmasi jadwal</span>
        </div>
      </article>
    ),
  },
  {
    id: 'poster-competition',
    colSpan: 1,
    rowSpan: 1,
    content: (
      <article className="flex h-full flex-col justify-between p-1">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#B82E5D] tabular-nums">
            <span className="h-2 w-2 rounded-full bg-[#E5477A]" aria-hidden="true" />
            02 · Kompetisi Kreatif
          </span>
          <h3 className="mt-2.5 text-lg font-semibold text-[#0F1533]">Poster Competition</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#504E72]">
            Kompetisi desain poster edukatif bagi mahasiswa dan publik untuk menyampaikan gagasan
            mengenai isu psikologi melalui media visual yang komunikatif.
          </p>
        </div>
        <div className="mt-5 border-t border-[#E2E0EC] pt-3 text-xs text-[#504E72]">
          Status: Menunggu pengumuman pendaftaran
        </div>
      </article>
    ),
  },
  {
    id: 'booth-area',
    colSpan: 1,
    rowSpan: 1,
    content: (
      <article className="flex h-full flex-col justify-between p-1">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#9A4D08] tabular-nums">
            <span className="h-2 w-2 rounded-full bg-[#F2811D]" aria-hidden="true" />
            03 · Eksibisi Hari-H
          </span>
          <h3 className="mt-2.5 text-lg font-semibold text-[#0F1533]">Booth Area</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#504E72]">
            Ruang eksibisi pengunjung yang mencakup stan informasi psikologi, pameran karya
            mahasiswa, serta partisipasi tenant dan komunitas.
          </p>
        </div>
        <div className="mt-5 border-t border-[#E2E0EC] pt-3 text-xs text-[#504E72]">
          Status: Dalam tahap pematangan konsep
        </div>
      </article>
    ),
  },
];

const visualIdentityItems: MagicBentoItem[] = [
  {
    id: 'visual-identity',
    content: (
      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
        <Image
          src="/logo-artphoria.jpg"
          alt="Identitas Visual Resmi Artphoria"
          width={200}
          height={200}
          className="h-44 w-44 object-contain"
        />
        <span className="mt-3 text-xs font-medium text-[#504E72]">
          Simbol Gema &amp; Percikan Emosi
        </span>
      </div>
    ),
  },
];

const partnershipCardItems: MagicBentoItem[] = [
  {
    id: 'partnership-cta',
    content: (
      <div className="relative p-2 sm:p-5">
        <div
          className="artphoria-spectrum-bar absolute -top-5 -left-6 -right-6 h-[3px]"
          aria-hidden="true"
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#D8CEF5]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Kolaborasi &amp; Kemitraan
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.015em] text-[#FBFBFE] sm:text-3xl">
              Membangun Ruang Bersama Melalui Kemitraan
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8D5E8]">
              Artphoria membuka kesempatan kerja sama bagi instansi, perusahaan, media, dan
              komunitas yang ingin berpartisipasi dalam menggaungkan kesadaran kesehatan mental
              melalui pendekatan seni.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 text-xs font-medium text-[#E9E4FA]">
              <Link
                href="/partnership/sponsorship"
                className="underline underline-offset-4 transition-colors hover:text-[#F6D43C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBFBFE]"
              >
                Laman sponsorship ↗
              </Link>
              <Link
                href="/partnership/media-partner"
                className="underline underline-offset-4 transition-colors hover:text-[#6EE7B7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBFBFE]"
              >
                Laman media partner ↗
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link
              href="/partnership"
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#FBFBFE] px-6 text-sm font-semibold text-[#0F1533] transition-colors duration-200 hover:bg-[#F3E8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBFBFE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1533]"
            >
              Pelajari bentuk kemitraan
            </Link>
            <Link
              href="/kontak"
              className="text-xs font-medium text-[#D8CEF5] underline underline-offset-4 transition-colors hover:text-[#FBFBFE]"
            >
              Atau hubungi panitia →
            </Link>
          </div>
        </div>
      </div>
    ),
  },
];

const lightBentoStyle = {
  '--mb-surface': 'linear-gradient(180deg, #FBFBFE 0%, #F6F5FA 100%)',
  '--mb-edge': '#E2E0EC',
  '--mb-highlight': 'rgba(255, 255, 255, 0.9)',
  '--mb-shadow': '0 10px 26px -20px rgba(15, 21, 51, 0.22)',
  '--mb-focus': '#58428B',
} as CSSProperties;

export default function HomePage() {
  return (
    <div className="flex flex-col gap-14 sm:gap-20">
      <LandingPreloader />
      {/* 1. Hero Editorial Split + Aurora (Inside Out palette) */}
      <section className="relative overflow-hidden bg-[#FBFBFE] pt-10 pb-12 sm:pt-16 sm:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Aurora
            colorStops={['#3D85E6', '#5CC46E', '#F7D13D', '#E85046', '#8F62D9']}
            amplitude={1}
            blend={0.55}
            height={0.55}
            scale={1}
            glow={0.6}
            brightness={1}
            layers={2}
            direction="top"
            speed={0.65}
            lightMode={true}
            opacity={0.46}
            mouseInteraction={true}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <FadeContent trigger="mount" duration={0.6}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              {/* Kolom Kiri: Pernyataan Kuratorial & CTA Utama */}
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#504E72]">
                  <ArtphoriaSparkle className="h-3.5 w-3.5 shrink-0" />
                  <span>Festival Psikologi &amp; Seni · KemapsiBaraya × Kabaretungu Unisba</span>
                </p>

                <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#0F1533] sm:text-6xl">
                  Echoes of the Mind
                </h1>

                <p className="mt-4 text-base italic text-[#58428B] sm:text-lg">
                  &ldquo;Every Mind Has a Story. Every Echo Deserves to Be Heard.&rdquo;
                </p>

                <p className="mt-5 max-w-prose text-sm leading-relaxed text-[#504E72] sm:text-base">
                  Ruang bagi masyarakat untuk mengenal psikologi melalui cerita, pertunjukan, karya
                  visual, dan interaksi yang dekat dengan kehidupan sehari-hari.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    href="/kegiatan"
                    className="inline-flex h-11 items-center justify-center rounded-md bg-[#58428B] px-6 text-sm font-semibold text-[#FBFBFE] shadow-xs transition-colors duration-200 hover:bg-[#483572] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B] focus-visible:ring-offset-2"
                  >
                    Jelajahi rangkaian kegiatan
                  </Link>
                  <Link
                    href="/partnership"
                    className="text-sm font-medium text-[#0F1533] underline decoration-[#58428B]/50 underline-offset-4 transition-colors hover:text-[#58428B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                  >
                    Peluang kerja sama ↗
                  </Link>
                </div>
              </div>

              {/* Kolom Kanan: Plakat Katalog Pameran dengan MagicBento */}
              <aside className="lg:col-span-5" aria-label="Informasi ringkas festival">
                <MagicBento
                  items={heroPlacardItems}
                  columns={1}
                  rowHeight={200}
                  radius={12}
                  theme="light"
                  glowColor="#58428B"
                  enableBorderGlow={true}
                  enableSpotlight={true}
                  spotlightRadius={280}
                  clickEffect={true}
                  intro={false}
                  textAutoHide={false}
                  style={{
                    ...lightBentoStyle,
                    '--mb-surface': 'rgba(251, 251, 254, 0.92)',
                  } as CSSProperties}
                />
              </aside>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* 2. Catatan Kuratorial (Split Terbuka tanpa kotak) */}
      <section className="mx-auto max-w-5xl px-4 py-2 sm:px-6 sm:py-4">
        <FadeContent trigger="scroll" duration={0.6}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#58428B]">
                Catatan Kuratorial
              </span>
              <h2 className="mt-2 text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F1533] sm:text-3xl">
                Memahami Manusia Melalui Seni dan Psikologi
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <p className="max-w-prose text-sm leading-relaxed text-[#504E72] sm:text-base">
                Psikologi merupakan ilmu yang dekat dengan kehidupan sehari-hari: cara seseorang
                berpikir, merasakan emosi, mengambil keputusan, hingga menghadapi pengalaman hidup.
                Namun, pembahasannya sering disampaikan secara formal dan akademis.
              </p>
              <p className="max-w-prose text-sm leading-relaxed text-[#504E72] sm:text-base">
                Di sisi lain, seni menjadi media yang mampu menyampaikan pengalaman manusia dengan
                cara yang lebih mudah diterima. Melalui kolaborasi antara KemapsiBaraya dan
                Kabaretungu Unisba (KBU), Artphoria menghadirkan ruang refleksi dan edukasi
                bersama.
              </p>
              <div className="pt-2">
                <Link
                  href="/tentang"
                  className="text-sm font-semibold text-[#58428B] underline decoration-[#E5477A]/60 underline-offset-4 transition-colors hover:text-[#483572]"
                >
                  Baca profil dan filosofi lengkap ↗
                </Link>
              </div>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 3. Sorotan Program Utama (MagicBento Asymmetric Showcase) */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#58428B]">
              Rangkaian Program
            </span>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F1533] sm:text-3xl">
              Sorotan Kegiatan Utama
            </h2>
          </div>
          <Link
            href="/kegiatan"
            className="text-sm font-medium text-[#58428B] underline underline-offset-4 transition-colors hover:text-[#483572]"
          >
            Lihat semua program ↗
          </Link>
        </div>

        <MagicBento
          items={programItems}
          columns={3}
          rowHeight={200}
          gap={20}
          radius={12}
          theme="light"
          glowColor="#58428B"
          enableBorderGlow={true}
          enableSpotlight={true}
          spotlightRadius={320}
          clickEffect={true}
          intro={true}
          textAutoHide={false}
          style={lightBentoStyle}
        />
      </section>

      {/* 4. Full-Bleed Break: Identitas Visual & Spektrum Emosi */}
      <section className="w-full border-y border-[#E2E0EC] bg-[#F6F5FA] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeContent trigger="scroll" duration={0.65}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <MagicBento
                  items={visualIdentityItems}
                  columns={1}
                  rowHeight={280}
                  radius={12}
                  theme="light"
                  glowColor="#58428B"
                  enableBorderGlow={true}
                  enableSpotlight={true}
                  spotlightRadius={280}
                  enableTilt={true}
                  clickEffect={true}
                  intro={true}
                  textAutoHide={false}
                  style={{
                    ...lightBentoStyle,
                    '--mb-surface': '#FBFBFE',
                  } as CSSProperties}
                />
              </div>

              <div className="space-y-4 lg:col-span-7">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#58428B]">
                  Identitas Visual
                </span>
                <h2 className="text-2xl font-semibold tracking-[-0.015em] text-[#0F1533] sm:text-3xl">
                  Spektrum Warna yang Merangkul Setiap Perasaan
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-[#504E72] sm:text-base">
                  Tipografi Artphoria dirancang organik dengan percikan warna-warni yang
                  merepresentasikan ragam emosi manusia—dari ketenangan, kegelisahan, hingga
                  harapan. Sebagaimana psikologi memandang setiap perasaan memiliki makna, seluruh
                  spektrum warna ini menyatu sebagai lambang keutuhan diri.
                </p>

                <div
                  className="flex flex-wrap items-center gap-3 pt-2"
                  aria-label="Palet warna logo Artphoria"
                >
                  {logoSwatches.map((swatch) => (
                    <span
                      key={swatch.label}
                      className="inline-flex items-center gap-1.5 text-xs text-[#504E72]"
                    >
                      <span
                        className="h-3 w-3 rounded-full ring-1 ring-black/10"
                        style={{ backgroundColor: swatch.color }}
                        aria-hidden="true"
                      />
                      <span>{swatch.label}</span>
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    href="/galeri"
                    className="text-sm font-semibold text-[#58428B] underline underline-offset-4 transition-colors hover:text-[#483572]"
                  >
                    Jelajahi galeri dan di balik layar ↗
                  </Link>
                </div>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* 5. Ringkasan Timeline (Editorial Hairline Ledger) */}
      <section className="mx-auto w-full max-w-5xl px-4 py-2 sm:px-6">
        <FadeContent trigger="scroll" duration={0.6}>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1F6866]">
                Peta Kegiatan
              </span>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F1533] sm:text-3xl">
                Alur Pelaksanaan Artphoria
              </h2>
            </div>
            <Link
              href="/timeline"
              className="text-sm font-medium text-[#58428B] underline underline-offset-4 transition-colors hover:text-[#483572]"
            >
              Lihat detail peta kegiatan ↗
            </Link>
          </div>

          <ol className="divide-y divide-[#E2E0EC] border-y border-[#E2E0EC]">
            {timelineStages.map((stage) => (
              <li
                key={stage.step}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#504E72] tabular-nums sm:col-span-2">
                  <span className={`h-2 w-2 rounded-full ${stage.dotClass}`} aria-hidden="true" />
                  <span>Tahap {stage.step}</span>
                </div>
                <div className="text-sm font-semibold text-[#0F1533] sm:col-span-4">
                  {stage.title}
                </div>
                <div className="space-y-1 sm:col-span-6">
                  <p className="text-sm leading-relaxed text-[#504E72]">{stage.detail}</p>
                  <p className="text-xs font-medium text-[#58428B]">{stage.status}</p>
                </div>
              </li>
            ))}
          </ol>
        </FadeContent>
      </section>

      {/* 6. Penutup Kontras Tinggi: Peluang Kemitraan dengan MagicBento */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16">
        <MagicBento
          items={partnershipCardItems}
          columns={1}
          rowHeight={220}
          radius={12}
          theme="dark"
          glowColor="#8F62D9"
          enableBorderGlow={true}
          enableSpotlight={true}
          spotlightRadius={360}
          clickEffect={true}
          intro={true}
          textAutoHide={false}
          style={{
            '--mb-surface': '#0F1533',
            '--mb-edge': 'rgba(243, 232, 255, 0.14)',
            '--mb-highlight': 'rgba(255, 255, 255, 0.08)',
            '--mb-focus': '#FBFBFE',
          } as CSSProperties}
        />
      </section>
    </div>
  );
}
