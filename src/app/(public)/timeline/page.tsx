import { TimelineRedesign } from '@/components/TimelineRedesign/TimelineRedesign';

export const metadata = {
  title: 'Peta Kegiatan & Timeline — Artphoria',
  description: 'Alur kegiatan Artphoria, rancangan jadwal hari pelaksanaan, dan denah area acara talkshow.',
  alternates: { canonical: '/timeline' },
};

export default function TimelinePage() {
  return <TimelineRedesign />;
}
