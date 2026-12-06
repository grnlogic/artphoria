import React from 'react';

interface ArtphoriaAuraProps {
  variant?: 'hero' | 'partnership' | 'sponsorship' | 'media';
  className?: string;
}

export function ArtphoriaSparkle({
  className = 'h-4 w-4',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`animate-artphoria-sparkle ${className}`}
    >
      <path
        d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z"
        fill="#F6D43C"
      />
    </svg>
  );
}

export function ArtphoriaAura({ variant = 'hero', className = '' }: ArtphoriaAuraProps) {
  if (variant === 'sponsorship') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div className="animate-artphoria-float absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#E5477A]/12 blur-3xl" />
        <div className="animate-artphoria-float-slow absolute top-1/3 -left-20 h-56 w-56 rounded-full bg-[#F6D43C]/14 blur-3xl" />
        <div className="animate-artphoria-float absolute -bottom-24 right-1/4 h-60 w-60 rounded-full bg-[#58428B]/10 blur-3xl" />
      </div>
    );
  }

  if (variant === 'media') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div className="animate-artphoria-float absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#3B9E9C]/14 blur-3xl" />
        <div className="animate-artphoria-float-slow absolute top-1/3 -left-20 h-56 w-56 rounded-full bg-[#1F64B5]/10 blur-3xl" />
        <div className="animate-artphoria-float absolute -bottom-24 right-1/4 h-60 w-60 rounded-full bg-[#4C9B63]/10 blur-3xl" />
      </div>
    );
  }

  if (variant === 'partnership') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div className="animate-artphoria-float absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#E5477A]/10 blur-3xl" />
        <div className="animate-artphoria-float-slow absolute top-24 -left-24 h-64 w-64 rounded-full bg-[#3B9E9C]/12 blur-3xl" />
        <div className="animate-artphoria-float absolute bottom-0 right-1/3 h-56 w-56 rounded-full bg-[#F6D43C]/10 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="animate-artphoria-float absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#58428B]/12 blur-3xl" />
      <div className="animate-artphoria-float-slow absolute top-8 -right-16 h-64 w-64 rounded-full bg-[#E5477A]/12 blur-3xl" />
      <div className="animate-artphoria-float absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#3B9E9C]/12 blur-3xl" />
      <div className="animate-artphoria-float-slow absolute bottom-4 right-1/4 h-48 w-48 rounded-full bg-[#F6D43C]/12 blur-3xl" />
    </div>
  );
}

export default ArtphoriaAura;
