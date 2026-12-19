import type { Metadata } from 'next';
import { LandingRedesign } from '@/components/LandingRedesign/LandingRedesign';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Artphoria',
        alternateName: 'Artphoria — Echoes of the Mind',
        url: siteUrl,
        logo: `${siteUrl}/logo-artphoria.jpg`,
        description:
          'Festival psikologi dan seni kolaborasi KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).',
        sameAs: [
          'https://www.instagram.com/artphoria_vol.01/',
          'https://www.tiktok.com/@artphoria_vol01?_r=1&_t=ZS-9C0UgX4E23F',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Artphoria — Echoes of the Mind',
        inLanguage: 'id-ID',
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'Festival',
        '@id': `${siteUrl}/#event`,
        name: 'Artphoria: Echoes of the Mind',
        description:
          'Festival psikologi dan seni yang memadukan Musical Drama, Art Exhibition, Psikoedukasi, Poster Competition, dan Booth Area.',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: 'Bandung',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bandung',
            addressRegion: 'Jawa Barat',
            addressCountry: 'ID',
          },
        },
        image: [`${siteUrl}/logo-artphoria.jpg`],
        organizer: { '@id': `${siteUrl}/#organization` },
        url: siteUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingRedesign />
    </>
  );
}
