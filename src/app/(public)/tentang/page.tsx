import Link from 'next/link';
import { FadeContent } from '@/components/FadeContent/FadeContent';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';

export const metadata = {
  title: 'Tentang Artphoria — Profil, Visi, Misi & Tema',
  description: 'Mengenal latar belakang, tema Echoes of the Mind, visi, misi, dan pilar konsep Artphoria.',
};

export default function TentangPage() {
  return (
    <div className="relative overflow-hidden">
      <ArtphoriaAura variant="hero" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Header Halaman */}
        <FadeContent trigger="mount" duration={0.6}>
          <header className="border-b border-[#E2E0EC] pb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Tentang Artphoria
            </span>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1533] sm:text-4xl">
              <span className="artphoria-text-gradient">Ruang Memahami Manusia Melalui Psikologi dan Seni</span>
            </h1>
            <p className="mt-3 text-sm italic text-[#58428B]">
              &ldquo;Every Mind Has a Story. Every Echo Deserves to Be Heard.&rdquo;
            </p>
          </header>
        </FadeContent>

        {/* 1. Profil & Pengertian */}
        <section className="mt-10 space-y-4">
          <h2 className="text-lg font-semibold text-[#0F1533]">1. Pengertian Artphoria</h2>
          <p className="text-xs text-[#504E72] sm:text-sm leading-relaxed">
            Artphoria merupakan festival psikologi yang menggabungkan psikologi, seni, edukasi, hiburan, dan interaksi dalam satu rangkaian kegiatan terpadu. Acara ini dikembangkan melalui kolaborasi antara KemapsiBaraya (Keluarga Mahasiswa Psikologi Unisba) dan Kabaretungu Unisba (KBU).
          </p>
          <p className="text-xs text-[#504E72] sm:text-sm leading-relaxed">
            Artphoria tidak hanya berfokus pada penyampaian materi psikologi teoretis. Berbagai bentuk kegiatan dirancang agar psikologi dapat disampaikan melalui cerita, pertunjukan panggung, karya visual, area booth, maupun program psikoedukasi.
          </p>
        </section>

        {/* 2. Latar Belakang */}
        <section className="mt-10 space-y-4">
          <h2 className="text-lg font-semibold text-[#0F1533]">2. Latar Belakang</h2>
          <p className="text-xs text-[#504E72] sm:text-sm leading-relaxed">
            Psikologi merupakan ilmu yang sangat lekat dengan kehidupan manusia sehari-hari. Mulai dari cara seseorang berpikir, merasakan emosi, mengambil keputusan, menjalin hubungan dengan sesama, hingga berproses saat menghadapi peristiwa hidup. Namun, pembahasan psikologi kerap kali disajikan dalam format yang sangat akademis dan formal, sehingga belum tentu terasa dekat bagi publik.
          </p>
          <p className="text-xs text-[#504E72] sm:text-sm leading-relaxed">
            Di sisi lain, seni memiliki kekuatan sebagai media penyampaian pengalaman manusia yang luwes dan mudah diterima. Lewat alur cerita, lantunan musik, akting panggung, dan eksplorasi visual, seseorang diajak melihat suatu persoalan batin dari sudut pandang yang lebih kaya dan berempati. Artphoria hadir untuk mempertemukan kedua dunia ini dalam harmoni edukatif.
          </p>
        </section>

        {/* 3. Tema & Makna */}
        <FadeContent trigger="scroll" duration={0.65}>
          <section className="relative overflow-hidden mt-10 rounded-lg border border-[#E2E0EC] bg-gradient-to-br from-[#F6F5FA] via-[#FBFBFE] to-[#F3E8FF]/55 p-6 sm:p-8">
            <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#58428B]">
              <ArtphoriaSparkle className="h-3.5 w-3.5" />
              Tema Resmi
            </span>
            <h2 className="mt-1 text-xl font-semibold text-[#0F1533]">
              &ldquo;Echoes of the Mind&rdquo;
            </h2>
            <p className="mt-3 text-xs text-[#504E72] sm:text-sm leading-relaxed">
              Tema ini menggambarkan jejak pengalaman hidup yang pernah dialami seseorang dan meninggalkan &ldquo;gema&rdquo; di dalam pikiran maupun perasaannya.
            </p>
            <p className="mt-2 text-xs text-[#504E72] sm:text-sm leading-relaxed">
              Gema tersebut hadir dalam beragam wujud: kenangan masa lalu, pengalaman yang membekas, emosi yang belum sempat tersampaikan, pergulatan overthinking, proses berdamai dengan diri sendiri maupun orang lain, serta harapan yang terus diperjuangkan.
            </p>
            <p className="mt-3 text-xs font-medium text-[#0F1533]">
              Melalui tema ini, Artphoria menegaskan bahwa setiap pikiran dan perasaan memiliki ruang yang layak untuk didengarkan, dipahami, dan direfleksikan bersama.
            </p>
          </section>
        </FadeContent>

        {/* 4. Visi dan Misi */}
        <section className="mt-10 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#0F1533]">3. Visi</h2>
            <div className="mt-3 rounded-r-md border border-[#E2E0EC] border-l-[3px] border-l-[#543B8A] px-4 py-3 bg-[#F6F5FA]/90">
              <p className="text-xs text-[#0F1533] sm:text-sm font-medium leading-relaxed">
                &ldquo;Menjadi festival kreatif berkelanjutan yang mengintegrasikan psikologi, seni, dan berbagai pendekatan inovatif untuk meningkatkan kesadaran serta kepedulian terhadap kesehatan mental.&rdquo;
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#0F1533]">4. Misi</h2>
            <FadeContent trigger="scroll" duration={0.65}>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#543B8A] bg-[#FBFBFE]/90 p-5">
                  <span className="text-xs font-semibold text-[#543B8A]">Misi 01</span>
                  <h3 className="mt-1 text-xs font-semibold text-[#0F1533] sm:text-sm">Edukasi yang Inklusif</h3>
                  <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                    Menghadirkan edukasi kesehatan mental melalui seni, media kreatif, dan berbagai kegiatan edukatif yang inklusif serta mudah diakses.
                  </p>
                </div>

                <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#E5477A] bg-[#FBFBFE]/90 p-5">
                  <span className="text-xs font-semibold text-[#C93667]">Misi 02</span>
                  <h3 className="mt-1 text-xs font-semibold text-[#0F1533] sm:text-sm">Ruang Ekspresi &amp; Empati</h3>
                  <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                    Menciptakan ruang ekspresi, apresiasi, dan refleksi untuk menumbuhkan pemahaman serta empati terhadap pengalaman psikologis manusia.
                  </p>
                </div>

                <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#3B9E9C] bg-[#FBFBFE]/90 p-5">
                  <span className="text-xs font-semibold text-[#2C8482]">Misi 03</span>
                  <h3 className="mt-1 text-xs font-semibold text-[#0F1533] sm:text-sm">Kolaborasi Lintas Bidang</h3>
                  <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                    Membangun kolaborasi lintas bidang, komunitas, dan institusi untuk memperluas jangkauan kampanye kesehatan mental di masyarakat.
                  </p>
                </div>

                <div className="artphoria-card rounded-lg border border-[#E2E0EC] border-t-[3px] border-t-[#F2811D] bg-[#FBFBFE]/90 p-5">
                  <span className="text-xs font-semibold text-[#C76510]">Misi 04</span>
                  <h3 className="mt-1 text-xs font-semibold text-[#0F1533] sm:text-sm">Tumbuh Berkelanjutan</h3>
                  <p className="mt-1.5 text-xs text-[#504E72] leading-relaxed">
                    Mengembangkan Artphoria sebagai festival yang adaptif dan inovatif melalui pengembangan program, kemitraan, serta regenerasi yang berkelanjutan.
                  </p>
                </div>
              </div>
            </FadeContent>
          </div>
        </section>

        {/* 5. Empat Pilar Konsep */}
        <section className="mt-10 border-t border-[#E2E0EC] pt-8">
          <h2 className="text-lg font-semibold text-[#0F1533]">5. Empat Pilar Konsep Artphoria</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="rounded-r-md border-l-[3px] border-l-[#543B8A] bg-[#FBFBFE]/80 pl-3.5 pr-2 py-2">
              <h3 className="text-xs font-semibold text-[#543B8A]">Edukasi</h3>
              <p className="mt-1 text-xs text-[#504E72]">Pengetahuan psikologi dengan bahasa sederhana dan relevan.</p>
            </div>
            <div className="rounded-r-md border-l-[3px] border-l-[#E5477A] bg-[#FBFBFE]/80 pl-3.5 pr-2 py-2">
              <h3 className="text-xs font-semibold text-[#C93667]">Seni</h3>
              <p className="mt-1 text-xs text-[#504E72]">Media ekspresi lewat teater musikal, musik, dan karya visual.</p>
            </div>
            <div className="rounded-r-md border-l-[3px] border-l-[#F2811D] bg-[#FBFBFE]/80 pl-3.5 pr-2 py-2">
              <h3 className="text-xs font-semibold text-[#C76510]">Hiburan</h3>
              <p className="mt-1 text-xs text-[#504E72]">Pengalaman festival yang berkesan dan menyenangkan.</p>
            </div>
            <div className="rounded-r-md border-l-[3px] border-l-[#3B9E9C] bg-[#FBFBFE]/80 pl-3.5 pr-2 py-2">
              <h3 className="text-xs font-semibold text-[#2C8482]">Interaksi</h3>
              <p className="mt-1 text-xs text-[#504E72]">Aktivitas langsung yang melibatkan audiens dalam refleksi.</p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between pt-4 border-t border-[#E2E0EC] text-xs">
            <Link href="/" className="text-[#504E72] hover:text-[#0F1533] transition-colors">
              ← Kembali ke Beranda
            </Link>
            <Link href="/kegiatan" className="font-semibold text-[#58428B] underline underline-offset-4 decoration-[#E5477A]/70 hover:text-[#483572] transition-colors">
              Lihat Rangkaian Kegiatan ↗
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
