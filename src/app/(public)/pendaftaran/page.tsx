import type { Metadata } from 'next';
import { PendaftaranRedesign } from '@/components/PendaftaranRedesign/PendaftaranRedesign';

export const metadata: Metadata = {
  title: 'Pendaftaran — Artphoria',
  description:
    'Halaman pendaftaran Artphoria: Echoes of the Mind segera dibuka. Pantau informasi resmi untuk Poster Competition, Musical Drama, serta Tenant & Komunitas.',
};

export default function PendaftaranPage() {
  return <PendaftaranRedesign />;
}

