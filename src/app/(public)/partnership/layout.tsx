import { ArtphoriaAura } from '@/components/ArtphoriaAura';

export default function PartnershipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <ArtphoriaAura variant="partnership" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        {children}
      </div>
    </div>
  );
}
