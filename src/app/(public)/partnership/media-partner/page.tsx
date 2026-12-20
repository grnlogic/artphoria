import { MediaPartnerRedesign } from '@/components/MediaPartnerRedesign/MediaPartnerRedesign';

export const metadata = {
  title: 'Media Partner — Partnership Artphoria',
  description: 'Mitra publikasi resmi, kategori media, skema kerja sama, dan media kit Artphoria.',
  alternates: { canonical: '/partnership/media-partner' },
};

export default function MediaPartnerPage() {
  return <MediaPartnerRedesign />;
}
