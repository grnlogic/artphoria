import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Artphoria — Echoes of the Mind',
    short_name: 'Artphoria',
    description:
      'Festival Psikologi & Seni kolaborasi KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).',
    start_url: '/',
    display: 'standalone',
    background_color: '#FBFBFE',
    theme_color: '#58428B',
    lang: 'id',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

