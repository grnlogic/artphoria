import Link from 'next/link';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Kegiatan & Main Event — Artphoria',
  description: 'Daftar program utama dan program pendukung festival Artphoria: Musical Drama, Poster Competition, Booth Area, dan Psikoedukasi.',
};

export default function KegiatanPage() {
  return (
    <div className="relative overflow-hidden">
      <ArtphoriaAura variant="sponsorship" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header Halaman */}
        <FadeContent trigger="mount" duration={0.6}>
          <header className="border-b border-[#E2E0EC] pb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C93667]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Program Acara
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
              <span className="artphoria-text-gradient">Kegiatan Utama &amp; Program Pendukung</span>
            </h1>
            <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
              Rangkaian kegiatan Artphoria dirancang untuk mempertemukan edukasi psikologi dengan eksplorasi seni, memberikan ruang refleksi sekaligus pengalaman interaktif yang bermakna bagi pengunjung.
            </p>
          </header>
        </FadeContent>

        {/* Bagian 1: Kegiatan Utama */}
        <section className="mt-12">
          <div className="border-b border-[#E2E0EC] pb-4 mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E5477A]" />
              Bagian I
            </span>
            <h2 className="mt-1 text-xl font-semibold text-[#0F1533]">
              Kegiatan Utama (Main Event)
            </h2>
            <p className="mt-1 text-xs text-[#504E72]">
              Program inti yang diselenggarakan pada puncak pelaksanaan festival Artphoria.
            </p>
          </div>

          <FadeContent trigger="mount" duration={0.65}>
            <div className="space-y-6">
              {/* 1. Musical Drama */}
              <article className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#FBFBFE]/90 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#543B8A]">
                      Kolaborasi Teater Musikal
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-[#0F1533]">
                      Musical Drama
                    </h3>
                  </div>
                  <span className="inline-block text-[11px] font-medium text-[#543B8A] bg-[#543B8A]/8 border border-[#543B8A]/20 px-3 py-1 rounded-full">
                    Menunggu konfirmasi jadwal
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                  Pertunjukan kolaborasi antara KemapsiBaraya dan Kabaretungu Unisba (KBU). Pementasan ini memadukan akting, musik, olah vokal, gerak tubuh, penokohan, dan tata visual panggung untuk mengangkat perjalanan karakter serta konflik batin yang lekat dengan isu psikologi. Isu kesehatan mental tidak sekadar disampaikan lewat materi kata, tetapi dihadirkan nyata melalui empati pertunjukan.
                </p>
                <div className="mt-4 pt-4 border-t border-[#E2E0EC] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#504E72]">
                  <div><strong className="text-[#0F1533]">Penyelenggara:</strong> Kolaborasi KemapsiBaraya × Kabaretungu Unisba</div>
                  <div><strong className="text-[#0F1533]">Ketentuan Menonton:</strong> Menunggu pengumuman tiket &amp; registrasi</div>
                </div>
              </article>

              {/* 2. Poster Competition */}
              <article className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#E5477A] bg-[#FBFBFE]/90 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#C93667]">
                      Kompetisi Seni Visual
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-[#0F1533]">
                      Poster Competition
                    </h3>
                  </div>
                  <span className="inline-block text-[11px] font-medium text-[#B82E5D] bg-[#E5477A]/10 border border-[#E5477A]/25 px-3 py-1 rounded-full">
                    Menunggu pembukaan pendaftaran
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                  Ajang kompetisi bagi peserta untuk menyampaikan gagasan dan kepedulian terhadap isu psikologi melalui media visual. Peserta menggabungkan pesan edukasi yang mendalam dengan estetika desain poster yang komunikatif, terarah, dan mudah dipahami publik.
                </p>
                <div className="mt-4 pt-4 border-t border-[#E2E0EC] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#504E72]">
                  <div><strong className="text-[#0F1533]">Sasaran:</strong> Mahasiswa dan masyarakat umum</div>
                  <div><strong className="text-[#0F1533]">Petunjuk Teknis:</strong> Akan diumumkan melalui kanal resmi Artphoria</div>
                </div>
              </article>

              {/* 3. Booth Area */}
              <article className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#F2811D] bg-[#FBFBFE]/90 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#C76510]">
                      Eksibisi Hari-H
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-[#0F1533]">
                      Booth Area
                    </h3>
                  </div>
                  <span className="inline-block text-[11px] font-medium text-[#C76510] bg-[#F2811D]/10 border border-[#F2811D]/25 px-3 py-1 rounded-full">
                    Dalam tahap pematangan konsep
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
                  Area yang direncanakan untuk menghadirkan stan informasi edukatif, pameran karya, serta partisipasi mitra tenant dan komunitas pada hari pelaksanaan festival.
                </p>
                <div className="mt-4 pt-4 border-t border-[#E2E0EC] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#504E72]">
                  <div><strong className="text-[#0F1533]">Fokus Area:</strong> Stan informasi psikologi, pameran karya, dan tenant komunitas</div>
                  <div><strong className="text-[#0F1533]">Status:</strong> Dalam tahap pematangan konsep &amp; penjaringan tenant</div>
                </div>
              </article>
            </div>
          </FadeContent>
        </section>

        {/* Bagian 2: Program Pendukung */}
        <section className="mt-16">
          <div className="border-b border-[#E2E0EC] pb-4 mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B9E9C]" />
              Bagian II
            </span>
            <h2 className="mt-1 text-xl font-semibold text-[#0F1533]">
              Program Pendukung (Departemen &amp; BSO)
            </h2>
            <p className="mt-1 text-xs text-[#504E72]">
              Program kerja dari departemen dan Badan Semi Otonom (BSO) KemapsiBaraya di bawah payung Artphoria.
            </p>
          </div>

          <FadeContent trigger="scroll" duration={0.65}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#FBFBFE]/90 p-5">
                <span className="text-xs font-semibold text-[#543B8A]">Program 01</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Podcast Artphoria</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Kanal percakapan audio-visual yang mengulas topik psikologi, cerita pengalaman hidup, dan fenomena sehari-hari dengan pembawaan santai dan reflektif.
                </p>
              </div>

              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#3B9E9C] bg-[#FBFBFE]/90 p-5">
                <span className="text-xs font-semibold text-[#2C8482]">Program 02</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Psikoedukasi</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Program diseminasi informasi psikologi praktis kepada masyarakat secara lugas, ilmiah, dan mudah diterapkan dalam pengelolaan kesehatan mental harian.
                </p>
              </div>

              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#1F64B5] bg-[#FBFBFE]/90 p-5">
                <span className="text-xs font-semibold text-[#1F64B5]">Program 03</span>
                <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Kelas Psikodrama</h3>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Sesi edukatif khusus yang memadukan psikologi dan metode drama, difasilitasi oleh psikolog untuk membantu peserta mengeksplorasi emosi dan dinamika diri.
                </p>
              </div>
            </div>
          </FadeContent>
        </section>

        {/* Navigasi Bawah */}
        <div className="mt-16 flex items-center justify-between border-t border-[#E2E0EC] pt-6 text-xs">
          <Link href="/tentang" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
            ← Kembali ke Tentang
          </Link>
          <Link href="/timeline" className="font-semibold text-[#58428B] underline underline-offset-4 decoration-[#3B9E9C]/70 hover:text-[#483572] transition-colors">
            Lihat Peta Kegiatan &amp; Timeline ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
