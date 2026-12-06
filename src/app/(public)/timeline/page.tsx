import Link from 'next/link';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Peta Kegiatan & Timeline — Artphoria',
  description: 'Alur tahapan persiapan, rancangan jadwal hari pelaksanaan, dan gambaran tata letak area festival Artphoria.',
};

export default function TimelinePage() {
  return (
    <div className="relative overflow-hidden">
      <ArtphoriaAura variant="media" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header Halaman */}
        <FadeContent trigger="mount" duration={0.6}>
          <header className="border-b border-[#E2E0EC] pb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C8482]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Jadwal &amp; Lokasi
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
              <span className="artphoria-text-gradient">Peta Kegiatan &amp; Alur Waktu</span>
            </h1>
            <p className="mt-3 text-xs text-[#504E72] sm:text-sm max-w-2xl leading-relaxed">
              Struktur alur perencanaan rangkaian festival Artphoria dari masa persiapan hingga puncak hari pelaksanaan.
            </p>
          </header>
        </FadeContent>

        {/* Bagian 1: Timeline Alur Persiapan */}
        <section className="mt-10">
          <div className="border-b border-[#E2E0EC] pb-3 mb-6">
            <h2 className="text-lg font-semibold text-[#0F1533]">
              1. Alur Tahapan Rangkaian Acara
            </h2>
            <p className="text-xs text-[#504E72] mt-0.5">
              Tahapan resmi pelaksanaan kegiatan Artphoria.
            </p>
          </div>

          <FadeContent trigger="scroll" duration={0.65}>
            <div className="space-y-4">
              {/* Tahap 1 */}
              <div className="artphoria-card rounded-r-lg border border-[#E2E0EC] border-l-[3px] border-l-[#543B8A] px-5 py-4 bg-[#FBFBFE]/90">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0F1533]">Tahap 01: Sosialisasi &amp; Publikasi Identitas</span>
                  <span className="text-[11px] text-[#543B8A] font-medium">Jadwal: Menunggu konfirmasi panitia</span>
                </div>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Pengenalan tema besar &ldquo;Echoes of the Mind&rdquo;, pengumuman rangkaian kolaborasi KemapsiBaraya × KBU, dan pembukaan akses informasi umum.
                </p>
              </div>

              {/* Tahap 2 */}
              <div className="artphoria-card rounded-r-lg border border-[#E2E0EC] border-l-[3px] border-l-[#3B9E9C] px-5 py-4 bg-[#FBFBFE]/90">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0F1533]">Tahap 02: Pendaftaran Kompetisi &amp; Program Pendukung</span>
                  <span className="text-[11px] text-[#2C8482] font-medium">Jadwal: Menunggu konfirmasi panitia</span>
                </div>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Penerimaan karya Poster Competition, siaran konten Podcast Artphoria, serta diseminasi materi psikoedukasi kesehatan mental.
                </p>
              </div>

              {/* Tahap 3 */}
              <div className="artphoria-card rounded-r-lg border border-[#E2E0EC] border-l-[3px] border-l-[#E5477A] px-5 py-4 bg-[#FBFBFE]/90">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0F1533]">Tahap 03: Puncak Hari Pelaksanaan (Main Event)</span>
                  <span className="text-[11px] text-[#C93667] font-medium">Jadwal: Menunggu konfirmasi panitia</span>
                </div>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Pementasan Musical Drama, pameran karya Poster Competition, dan pembukaan Booth Area kreatif bagi pengunjung.
                </p>
              </div>

              {/* Tahap 4 */}
              <div className="artphoria-card rounded-r-lg border border-[#E2E0EC] border-l-[3px] border-l-[#4C9B63] px-5 py-4 bg-[#FBFBFE]/90">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-xs font-semibold text-[#0F1533]">Tahap 04: Pasca-Acara &amp; Dokumentasi</span>
                  <span className="text-[11px] text-[#397D4D] font-medium">Jadwal: Menunggu konfirmasi panitia</span>
                </div>
                <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                  Publikasi dokumentasi panggung, pengumuman hasil kompetisi, dan perilisan arsip evaluasi kegiatan festival.
                </p>
              </div>
            </div>
          </FadeContent>
        </section>

        {/* Bagian 2: Jadwal Hari Pelaksanaan */}
        <section className="mt-12">
          <div className="border-b border-[#E2E0EC] pb-3 mb-6">
            <h2 className="text-lg font-semibold text-[#0F1533]">
              2. Jadwal Hari Pelaksanaan (Rundown)
            </h2>
            <p className="text-xs text-[#504E72] mt-0.5">
              Rincian jam dan urutan sesi panggung pada Hari-H.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#FBFBFE] via-[#F6F5FA] to-[#3B9E9C]/8 p-6 text-center">
            <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
            <div className="mx-auto max-w-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
                <ArtphoriaSparkle className="h-3.5 w-3.5" />
                Status Rundown Acara
              </span>
              <p className="mt-2 text-sm font-semibold text-[#0F1533]">
                Menunggu Konfirmasi Resmi Panitia
              </p>
              <p className="mt-2 text-xs text-[#504E72] leading-relaxed">
                Rincian waktu mulai, jeda sesi, dan penataan panggung teater musikal sedang dimatangkan oleh tim teknis acara. Jadwal final akan dipublikasikan secara lengkap sebelum hari pelaksanaan.
              </p>
            </div>
          </div>
        </section>

        {/* Bagian 3: Gambaran Tata Letak Lokasi */}
        <section className="mt-12">
          <div className="border-b border-[#E2E0EC] pb-3 mb-6">
            <h2 className="text-lg font-semibold text-[#0F1533]">
              3. Rancangan Tata Letak Area (Peta Kegiatan)
            </h2>
            <p className="text-xs text-[#504E72] mt-0.5">
              Rencana alokasi zona pengunjung pada venue acara.
            </p>
          </div>

          <FadeContent trigger="scroll" duration={0.65}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#FBFBFE]/90 p-5">
                <h3 className="text-xs font-semibold text-[#543B8A]">Zona Panggung Utama</h3>
                <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                  Area pementasan Musical Drama. Dirancang dengan visibilitas optimal dan tata akustik yang mendukung penyampaian cerita.
                </p>
              </div>

              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#F2811D] bg-[#FBFBFE]/90 p-5">
                <h3 className="text-xs font-semibold text-[#C76510]">Zona Booth &amp; Komunitas</h3>
                <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                  Area ekshibisi untuk stan informasi psikologi, stan karya mahasiswa, dan stan mitra kolaborasi/sponsor.
                </p>
              </div>

              <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#3B9E9C] bg-[#FBFBFE]/90 p-5">
                <h3 className="text-xs font-semibold text-[#2C8482]">Meja Informasi &amp; Registrasi</h3>
                <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                  Pusat bantuan di pintu masuk untuk verifikasi pendaftaran pengunjung, penukaran tiket, dan pusat informasi umum.
                </p>
              </div>
            </div>
          </FadeContent>

          <p className="mt-4 text-xs italic text-[#504E72]">
            Catatan: Denah grafis resmi venue akan diunggah setelah perizinan lokasi dan tata letak disetujui secara final.
          </p>
        </section>

        {/* Navigasi Bawah */}
        <div className="mt-16 flex items-center justify-between border-t border-[#E2E0EC] pt-6 text-xs">
          <Link href="/kegiatan" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
            ← Kembali ke Kegiatan
          </Link>
          <Link href="/partnership" className="font-semibold text-[#58428B] underline underline-offset-4 decoration-[#E5477A]/70 hover:text-[#483572] transition-colors">
            Informasi Partnership ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
