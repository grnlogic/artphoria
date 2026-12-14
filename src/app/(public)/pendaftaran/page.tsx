import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PendaftaranRedesign } from '@/components/PendaftaranRedesign/PendaftaranRedesign';

export const metadata: Metadata = {
  title: 'Pendaftaran Acara — Artphoria',
  description: 'Daftar untuk Art Exhibition dan Psikoedukasi, unggah bukti pembayaran, dan cek status tiket Artphoria Anda.',
};

export default function PendaftaranPage() {
  return <PendaftaranRedesign hasQris={existsSync(join(process.cwd(), 'public', 'qris.png'))} />;
}

