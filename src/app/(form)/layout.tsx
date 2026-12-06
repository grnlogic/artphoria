import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-site min-h-screen flex flex-col bg-[#FBFBFE] text-[#0F1533]">
      <main className="flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}

