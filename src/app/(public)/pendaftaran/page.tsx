import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PendaftaranRedesign } from '@/components/PendaftaranRedesign/PendaftaranRedesign';

export const metadata: Metadata = {
  title: 'Pendaftaran Acara — Artphoria',
  description: 'Daftar untuk Talkshow, Musical Drama, atau Lomba Poster Artphoria. Unggah bukti pembayaran dan cek status tiket Anda.',
  alternates: { canonical: '/pendaftaran' },
};

export default function PendaftaranPage() {
  return <PendaftaranRedesign hasQris={existsSync(join(process.cwd(), 'public', 'qris.png'))} />;
}

