import { SponsorshipRedesign } from '@/components/SponsorshipRedesign/SponsorshipRedesign';

export const metadata = {
  title: 'Laman Sponsorship — Partnership Artphoria',
  description: 'Informasi skema dukungan sponsorship, hak eksposur, alur pengajuan proposal, dan formulir kemitraan sponsorship Artphoria.',
  alternates: { canonical: '/partnership/sponsorship' },
};

export default function SponsorshipPage() {
  return <SponsorshipRedesign />;
}
