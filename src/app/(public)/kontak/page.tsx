import { KontakRedesign } from '@/components/KontakRedesign/KontakRedesign';

export const metadata = {
  title: 'Kontak & FAQ — Artphoria',
  description: 'Pertanyaan yang sering diajukan (FAQ), informasi narahubung resmi, lokasi venue, dan formulir komunikasi panitia Artphoria.',
  alternates: { canonical: '/kontak' },
};

export default function KontakPage() {
  return <KontakRedesign />;
}
