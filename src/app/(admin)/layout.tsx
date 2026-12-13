import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Artphoria — Manajemen Festival',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFE] text-[#0F1533]">
      <div className="flex-1 flex flex-col">{children}</div>
      <footer className="border-t border-[#E2E0EC] bg-[#F6F5FA]/60 py-4 px-4">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#504E72]">
          <span>
            Artphoria Admin &middot; Festival Psikologi &amp; Seni &ldquo;Echoes of the Mind&rdquo;
          </span>
          <span className="inline-flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#543B8A]" />
            <span className="h-2 w-2 rounded-full bg-[#E5477A]" />
            <span className="h-2 w-2 rounded-full bg-[#3B9E9C]" />
            <span className="h-2 w-2 rounded-full bg-[#F6D43C]" />
            <span className="h-2 w-2 rounded-full bg-[#F2811D]" />
            <span className="h-2 w-2 rounded-full bg-[#4C9B63]" />
            <span className="h-2 w-2 rounded-full bg-[#1F64B5]" />
          </span>
        </div>
      </footer>
    </div>
  );
}

