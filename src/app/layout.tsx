import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Script from 'next/script';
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

export const metadata: Metadata = {
  title: 'Artphoria — Echoes of the Mind',
  description: 'Festival psikologi yang memadukan psikologi, seni, edukasi, hiburan, dan interaksi. Every Mind Has a Story. Every Echo Deserves to Be Heard.',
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
