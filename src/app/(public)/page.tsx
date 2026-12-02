import Link from 'next/link';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import LineWaves from '@/components/LineWaves/LineWaves';
import Magnet from '@/components/Magnet/Magnet';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 py-0 sm:gap-24">
      {/* 1. Hero Section with LineWaves & Aura Warna Logo Artphoria */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#E2E0EC] bg-gradient-to-b from-[#F8F5FF] via-[#FBFBFE] to-[#FBFBFE]">
        <ArtphoriaAura variant="hero" />

        <div className="absolute inset-0 pointer-events-none opacity-45">
          <LineWaves
            color1="#543B8A"
            color2="#E5477A"
            color3="#3B9E9C"
            speed={0.35}
            lineCount={24}
            lineWidth={1.5}
            glow={0.4}
            warpIntensity={0.5}
            enableMouseInteraction={true}
            lightMode={true}
            opacity={0.38}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 z-10">
          <FadeContent trigger="mount" duration={0.65}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E0EC] bg-[#FBFBFE]/90 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-[#504E72] shadow-xs">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              <span>Festival Psikologi &amp; Seni</span>
              <span className="text-[#E5477A]">•</span>
              <span>KemapsiBaraya × Kabaretungu Unisba</span>
            </div>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-[#0F1533] sm:text-5xl">
              <span className="artphoria-text-gradient">Echoes of the Mind</span>
            </h1>

            <p className="mt-4 text-base italic text-[#58428B] sm:text-lg">
              &ldquo;Every Mind Has a Story. Every Echo Deserves to Be Heard.&rdquo;
            </p>

            <p className="mt-6 text-sm text-[#504E72] sm:text-base leading-relaxed max-w-2xl mx-auto">
              Ruang bagi masyarakat untuk mengenal psikologi melalui cerita, pertunjukan, karya visual, dan interaksi yang dekat dengan kehidupan sehari-hari.
            </p>

            {/* Penanda Status Jadwal */}
            <div className="mt-6 inline-block rounded-r-md border border-[#E2E0EC] border-l-[3px] border-l-[#3B9E9C] bg-[#FBFBFE]/90 backdrop-blur-sm px-4 py-2.5 text-left text-xs text-[#504E72] shadow-xs">
              <p className="font-semibold text-[#0F1533]">Jadwal &amp; Lokasi Acara</p>
              <p className="mt-0.5">Menunggu konfirmasi panitia (akan diumumkan melalui kanal resmi).</p>
            </div>

            {/* Tombol Ajakan with Magnet */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Magnet padding={35} magnetStrength={2}>
                <Link
                  href="/kegiatan"
                  className="inline-flex h-10 items-center justify-center rounded-md px-5 text-xs font-semibold text-[#FBFBFE] bg-[#58428B] hover:bg-[#483572] transition-all shadow-xs hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                >
                  Jelajahi Rangkaian Kegiatan
                </Link>
              </Magnet>
              <Magnet padding={35} magnetStrength={2}>
                <Link
                  href="/partnership"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-[#58428B]/40 bg-[#FBFBFE]/90 backdrop-blur-sm px-5 text-xs font-semibold text-[#543B8A] hover:border-[#E5477A] hover:bg-[#F6F5FA] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58428B]"
                >
                  Peluang Kerja Sama
                </Link>
              </Magnet>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* 2. Pengenalan Singkat Artphoria */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="relative overflow-hidden rounded-lg border border-[#E2E0EC] bg-[#F6F5FA] p-6 sm:p-10">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#E5477A]/10 blur-2xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-12 right-16 h-36 w-36 rounded-full bg-[#3B9E9C]/10 blur-2xl" aria-hidden="true" />
            <div className="relative max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E5477A]" />
                Latar Belakang
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0F1533] sm:text-2xl">
                Memahami Manusia Melalui Seni dan Psikologi
              </h2>
              <p className="mt-4 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                Psikologi merupakan ilmu yang dekat dengan kehidupan sehari-hari: cara seseorang berpikir, merasakan emosi, mengambil keputusan, hingga menghadapi pengalaman hidup. Namun, pembahasannya sering disampaikan secara formal dan akademis.
              </p>
              <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                Di sisi lain, seni menjadi media yang mampu menyampaikan pengalaman manusia dengan cara yang lebih mudah diterima. Melalui kolaborasi antara KemapsiBaraya dan Kabaretungu Unisba (KBU), Artphoria menghadirkan ruang refleksi dan edukasi bersama.
              </p>
              <div className="mt-6">
                <Link
                  href="/tentang"
                  className="text-xs font-semibold text-[#58428B] underline underline-offset-4 decoration-[#E5477A]/70 hover:text-[#483572] transition-colors"
                >
                  Baca profil dan filosofi lengkap ↗
                </Link>
              </div>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 3. Sorotan Kegiatan Utama */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B9E9C]" />
              Rangkaian Program
            </span>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#0F1533] sm:text-2xl">
              Sorotan Kegiatan Utama
            </h2>
          </div>
          <Link
            href="/kegiatan"
            className="text-xs font-medium text-[#58428B] underline underline-offset-4 hover:text-[#483572] transition-colors"
          >
            Lihat semua program ↗
          </Link>
        </div>

        <FadeContent trigger="scroll" duration={0.7}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Card 1: Musical Drama */}
            <div className="artphoria-card overflow-hidden rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#F6F5FA] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#543B8A]">Kolaborasi Utama</span>
                <h3 className="mt-2 text-base font-semibold text-[#0F1533]">Musical Drama</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Pertunjukan kolaborasi KemapsiBaraya dan Kabaretungu Unisba yang memadukan akting, musik, vokal, dan visual panggung untuk menyampaikan cerita seputar isu psikologis.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                Status: Menunggu konfirmasi jadwal
              </div>
            </div>

            {/* Card 2: Poster Competition */}
            <div className="artphoria-card overflow-hidden rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#E5477A] bg-[#F6F5FA] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#C93667]">Kompetisi Kreatif</span>
                <h3 className="mt-2 text-base font-semibold text-[#0F1533]">Poster Competition</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Kompetisi desain poster edukatif yang memberikan ruang bagi peserta untuk menyampaikan gagasan mengenai isu psikologi melalui media visual.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                Status: Menunggu pengumuman pendaftaran
              </div>
            </div>

            {/* Card 3: Booth Area */}
            <div className="artphoria-card overflow-hidden rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#F2811D] bg-[#F6F5FA] p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#C76510]">Eksibisi Hari-H</span>
                <h3 className="mt-2 text-base font-semibold text-[#0F1533]">Booth Area</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Ruang eksibisi bagi pengunjung yang mencakup stan informasi psikologi, pameran karya mahasiswa, serta partisipasi tenant dan komunitas.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                Status: Dalam tahap pengembangan konsep
              </div>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 4. Ringkasan Timeline */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="rounded-lg border border-[#E2E0EC] bg-[#FBFBFE] p-6 sm:p-10 shadow-xs">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4C9B63]" />
                Jadwal Rangkaian
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0F1533] sm:text-2xl">
                Alur Pelaksanaan Artphoria
              </h2>
              <p className="mt-2 text-xs text-[#504E72] sm:text-sm">
                Rangkaian tahapan kegiatan dari perencanaan hingga puncak acara hari-H.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="border-l-2 border-[#543B8A] pl-4 py-1">
                <span className="text-xs font-semibold text-[#0F1533]">Tahap 1: Persiapan &amp; Publikasi Program</span>
                <p className="text-xs text-[#504E72] mt-0.5">Pengenalan tema, sosialisasi program kerja, dan pembukaan informasi pendaftaran.</p>
              </div>
              <div className="border-l-2 border-[#3B9E9C] pl-4 py-1">
                <span className="text-xs font-semibold text-[#0F1533]">Tahap 2: Pelaksanaan Kompetisi &amp; Program Pendukung</span>
                <p className="text-xs text-[#504E72] mt-0.5">Pengumpulan karya poster, siaran podcast, dan pelaksanaan kegiatan psikoedukasi.</p>
              </div>
              <div className="border-l-2 border-[#E5477A] pl-4 py-1">
                <span className="text-xs font-semibold text-[#0F1533]">Tahap 3: Hari-H Pelaksanaan Utama (Main Event)</span>
                <p className="text-xs text-[#504E72] mt-0.5">Pementasan Musical Drama, pameran karya poster, dan pembukaan area booth.</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2E0EC] flex items-center justify-between text-xs">
              <span className="text-[#504E72]">Tanggal pasti: Menunggu konfirmasi panitia</span>
              <Link
                href="/timeline"
                className="font-medium text-[#58428B] underline underline-offset-4 hover:text-[#483572] transition-colors"
              >
                Lihat detail peta kegiatan ↗
              </Link>
            </div>
          </div>
        </FadeContent>
      </section>

      {/* 5. Peluang Kemitraan (Partnership Section) */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-8">
        <FadeContent trigger="scroll" duration={0.65}>
          <div className="relative overflow-hidden rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#F6F5FA] via-[#FBFBFE] to-[#F3E8FF]/60 p-6 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
            <div className="relative max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
                <ArtphoriaSparkle className="h-3.5 w-3.5" />
                Kolaborasi &amp; Kemitraan
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#0F1533] sm:text-2xl">
                Membangun Ruang Bersama Melalui Kemitraan
              </h2>
              <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                Artphoria membuka kesempatan kerja sama bagi instansi, perusahaan, media, dan komunitas yang ingin berpartisipasi dalam menggaungkan kesadaran kesehatan mental melalui pendekatan seni.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium">
                <Link
                  href="/partnership/sponsorship"
                  className="rounded-full border border-[#E5477A]/35 bg-[#E5477A]/8 px-3 py-1 text-[#B82E5D] hover:bg-[#E5477A]/15 transition-colors"
                >
                  Laman Sponsorship →
                </Link>
                <Link
                  href="/partnership/media-partner"
                  className="rounded-full border border-[#3B9E9C]/35 bg-[#3B9E9C]/8 px-3 py-1 text-[#257371] hover:bg-[#3B9E9C]/15 transition-colors"
                >
                  Laman Media Partner →
                </Link>
              </div>
            </div>

            <div className="relative flex-shrink-0">
              <Magnet padding={30} magnetStrength={2}>
                <Link
                  href="/partnership"
                  className="inline-flex h-10 items-center justify-center rounded-md px-5 text-xs font-semibold text-[#FBFBFE] bg-[#58428B] hover:bg-[#483572] shadow-xs transition-all hover:shadow-md"
                >
                  Pelajari Bentuk Kemitraan
                </Link>
              </Magnet>
            </div>
          </div>
        </FadeContent>
      </section>
    </div>
  );
}
