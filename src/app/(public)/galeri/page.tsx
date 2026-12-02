import Link from 'next/link';
import Image from 'next/image';
import TiltedCard from '@/components/TiltedCard/TiltedCard';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Galeri & Dokumentasi — Artphoria',
  description: 'Materi visual resmi, identitas logo, dan dokumentasi proses persiapan festival Artphoria.',
};

export default function GaleriPage() {
  return (
    <div className="relative overflow-hidden">
      <ArtphoriaAura variant="hero" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header Halaman */}
        <FadeContent trigger="mount" duration={0.6}>
          <header className="border-b border-[#E2E0EC] pb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C76510]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Visual &amp; Dokumentasi
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
              <span className="artphoria-text-gradient">Galeri &amp; Identitas Visual</span>
            </h1>
            <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
              Kumpulan aset visual resmi, filosofi identitas visual, dan catatan dokumentasi proses persiapan kolaborasi seni pertunjukan Artphoria.
            </p>
          </header>
        </FadeContent>

        {/* 1. Identitas Visual Resmi */}
        <section className="mt-10">
          <div className="border-b border-[#E2E0EC] pb-3 mb-6">
            <h2 className="text-lg font-semibold text-[#0F1533]">
              1. Identitas Visual Artphoria
            </h2>
            <p className="text-xs text-[#504E72] mt-0.5">
              Logo resmi dan representasi grafis tema &ldquo;Echoes of the Mind&rdquo;.
            </p>
          </div>

          <FadeContent trigger="scroll" duration={0.65}>
            <div className="relative overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#F3E8FF]/50 p-6 sm:p-8">
              <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
              <div className="flex items-center justify-center p-4 bg-[#FBFBFE] rounded-lg border border-[#E2E0EC] shadow-xs">
                <Image
                  src="/logo-artphoria.jpg"
                  alt="Logo Resmi Artphoria"
                  width={280}
                  height={280}
                  className="h-56 w-56 object-contain"
                />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#58428B]">
                  Filosofi Bentuk &amp; Warna
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#0F1533]">
                  Simbol Gema dan Percikan Emosi
                </h3>
                <p className="mt-3 text-xs text-[#504E72] leading-relaxed">
                  Tipografi Artphoria dirancang organik dengan percikan warna-warni yang merepresentasikan ragam spektrum emosi manusia. Sebagaimana konsep psikologi yang memandang setiap perasaan memiliki fungsi dan maknanya tersendiri, percikan warna tersebut menyatu mengelilingi nama Artphoria sebagai lambang keutuhan diri.
                </p>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Pendekatan visual ini selaras dengan arahan Departemen Media: ekspresif, hangat, komunikatif, dan terhubung erat dengan eksplorasi psikologis.
                </p>
                {/* Swatches palet warna resmi logo */}
                <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Palet warna logo Artphoria">
                  <span className="h-4 w-4 rounded-full bg-[#543B8A] ring-1 ring-black/10" title="Ungu Utama" />
                  <span className="h-4 w-4 rounded-full bg-[#E5477A] ring-1 ring-black/10" title="Magenta" />
                  <span className="h-4 w-4 rounded-full bg-[#3B9E9C] ring-1 ring-black/10" title="Teal" />
                  <span className="h-4 w-4 rounded-full bg-[#F6D43C] ring-1 ring-black/10" title="Kuning Kilau" />
                  <span className="h-4 w-4 rounded-full bg-[#F2811D] ring-1 ring-black/10" title="Oranye" />
                  <span className="h-4 w-4 rounded-full bg-[#4C9B63] ring-1 ring-black/10" title="Hijau" />
                  <span className="h-4 w-4 rounded-full bg-[#1F64B5] ring-1 ring-black/10" title="Biru" />
                </div>
              </div>
            </div>
          </FadeContent>
        </section>

        {/* 2. Dokumentasi Proses & Latihan */}
        <section className="mt-12">
          <div className="border-b border-[#E2E0EC] pb-3 mb-6">
            <h2 className="text-lg font-semibold text-[#0F1533]">
              2. Di Balik Layar (Behind the Scene)
            </h2>
            <p className="text-xs text-[#504E72] mt-0.5">
              Catatan proses persiapan menuju pementasan Musical Drama dan festival.
            </p>
          </div>

          <FadeContent trigger="scroll" duration={0.65}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <TiltedCard
                containerHeight="240px"
                containerWidth="100%"
                scaleOnHover={1.03}
                rotateAmplitude={10}
                glare={0.22}
                glareColor="#543B8A"
                shadow={0.12}
                showTooltip={false}
                radius={10}
                className="w-full"
              >
                <div className="h-full w-full rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#FBFBFE] p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#543B8A]">Proses 01</span>
                    <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Latihan Musical Drama</h3>
                    <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                      Proses pembacaan naskah (table read), latihan vokal, dan eksplorasi karakter oleh para pemeran Kabaretungu Unisba untuk menerjemahkan dinamika psikologis ke dalam panggung musikal.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                    Dokumentasi foto latihan akan diperbarui berkala.
                  </div>
                </div>
              </TiltedCard>

              <TiltedCard
                containerHeight="240px"
                containerWidth="100%"
                scaleOnHover={1.03}
                rotateAmplitude={10}
                glare={0.22}
                glareColor="#3B9E9C"
                shadow={0.12}
                showTooltip={false}
                radius={10}
                className="w-full"
              >
                <div className="h-full w-full rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#3B9E9C] bg-[#FBFBFE] p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#2C8482]">Proses 02</span>
                    <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Pengembangan Konsep Psikologi</h3>
                    <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                      Diskusi perumusan materi psikoedukasi dan penyusunan konten edukasi psikologi bersama tim KemapsiBaraya.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                    Dokumentasi diskusi kurasi materi.
                  </div>
                </div>
              </TiltedCard>

              <TiltedCard
                containerHeight="240px"
                containerWidth="100%"
                scaleOnHover={1.03}
                rotateAmplitude={10}
                glare={0.22}
                glareColor="#E5477A"
                shadow={0.12}
                showTooltip={false}
                radius={10}
                className="w-full"
              >
                <div className="h-full w-full rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#E5477A] bg-[#FBFBFE] p-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#C93667]">Proses 03</span>
                    <h3 className="mt-1 text-sm font-semibold text-[#0F1533]">Produksi Visual &amp; Poster</h3>
                    <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                      Perancangan identitas publikasi, panduan grafis tema emosi, dan persiapan materi kompetisi desain poster nasional.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E2E0EC] text-[11px] text-[#504E72]">
                    Materi grafis resmi dalam tahap finalisasi.
                  </div>
                </div>
              </TiltedCard>
            </div>
          </FadeContent>
        </section>

        {/* 3. Arsip Dokumentasi Hari Pelaksanaan */}
        <section className="relative overflow-hidden mt-12 rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#F2811D]/8 p-6 text-center">
          <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
          <div className="mx-auto max-w-lg">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Dokumentasi Pementasan &amp; Pasca-Acara
            </span>
            <p className="mt-2 text-sm font-semibold text-[#0F1533]">
              Dokumentasi Panggung Akan Diunggah Pasca-Acara
            </p>
            <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
              Foto panggung musical drama, karya pemenang poster competition, dan suasana booth akan diarsipkan di halaman ini setelah festival selesai diselenggarakan.
            </p>
          </div>
        </section>

        {/* Navigasi Bawah */}
        <div className="mt-16 flex items-center justify-between border-t border-[#E2E0EC] pt-6 text-xs">
          <Link href="/partnership" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
            ← Kembali ke Partnership
          </Link>
          <Link href="/kontak" className="font-semibold text-[#58428B] underline underline-offset-4 decoration-[#4C9B63]/70 hover:text-[#483572] transition-colors">
            Kontak &amp; FAQ ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
