import { KegiatanRedesign } from '@/components/KegiatanRedesign/KegiatanRedesign';

export const metadata = {
  title: 'Kegiatan & Main Event — Artphoria',
  description: 'Daftar program utama dan program pendukung festival Artphoria: Musical Drama, Poster Competition, Booth Area, dan Psikoedukasi.',
  alternates: { canonical: '/kegiatan' },
};

export default function KegiatanPage() {
  return <KegiatanRedesign />;
}
