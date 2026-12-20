import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
import { getSiteUrl } from '@/lib/site-url';
import './globals.css';

const plusJakartaSans = localFont({
  src: [
    {
      path: './fonts/PlusJakartaSans-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/PlusJakartaSans-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/PlusJakartaSans-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-sans',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Artphoria — Echoes of the Mind | Festival Psikologi & Seni',
    template: '%s',
  },
  description:
    'Artphoria adalah festival psikologi dan seni "Echoes of the Mind" kolaborasi KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU): Musical Drama, Art Exhibition, Psikoedukasi, Poster Competition, dan Booth Area di Bandung.',
  keywords: [
    'Artphoria',
    'Echoes of the Mind',
    'Festival Psikologi',
    'Festival Seni Bandung',
    'KemapsiBaraya',
    'Kabaretungu Unisba',
    'Psikologi Unisba',
    'Musical Drama Bandung',
    'Art Exhibition Bandung',
    'Psikoedukasi',
    'Poster Competition',
  ],
  authors: [{ name: 'KemapsiBaraya × Kabaretungu Unisba (KBU)' }],
  creator: 'Artphoria — KemapsiBaraya × KBU',
  publisher: 'Artphoria',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteUrl,
    siteName: 'Artphoria',
    title: 'Artphoria — Echoes of the Mind | Festival Psikologi & Seni',
    description:
      'Every Mind Has a Story. Every Echo Deserves to Be Heard. Festival psikologi & seni kolaborasi KemapsiBaraya dan Kabaretungu Unisba.',
    images: [
      {
        url: '/logo-artphoria.jpg',
        width: 1080,
        height: 1080,
        alt: 'Logo Artphoria — Echoes of the Mind',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artphoria — Echoes of the Mind | Festival Psikologi & Seni',
    description:
      'Festival psikologi & seni kolaborasi KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).',
    images: ['/logo-artphoria.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FBFBFE] text-[#0F1533]">
        <Script id="artphoria-theme" strategy="beforeInteractive">
          {`try{document.documentElement.dataset.theme=localStorage.getItem('artphoria-theme')==='dark'?'dark':'light'}catch{document.documentElement.dataset.theme='light'}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
