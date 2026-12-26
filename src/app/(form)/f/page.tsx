'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArtphoriaAura, ArtphoriaSparkle } from '@/components/ArtphoriaAura';
import { ArrowRight, KeyRound, ArrowLeft, BookOpen } from 'lucide-react';

export default function FormCodeLookupPage() {
  const router = useRouter();
  const [code, setCode] = React.useState('');
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    let cleanCode = code.trim();
    if (!cleanCode) {
      setError('Harap masukkan kode form atau kode ujian.');
      return;
    }

    // Jika pengguna menempelkan URL lengkap (misal: https://.../f/demo-artphoria-2026 atau /f/demo)
    if (cleanCode.includes('/f/')) {
      const parts = cleanCode.split('/f/');
      cleanCode = parts[parts.length - 1].split('?')[0].split('#')[0].trim();
    } else if (cleanCode.startsWith('f/')) {
      cleanCode = cleanCode.substring(2).trim();
    }

    // Bersihkan karakter garis miring di ujung
    cleanCode = cleanCode.replace(/^[\/]+|[\/]+$/g, '');

    if (!cleanCode) {
      setError('Format kode formulir tidak valid.');
      return;
    }

    router.push(`/f/${encodeURIComponent(cleanCode)}`);
  };

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col justify-between bg-[#FBFBFE]">
      <ArtphoriaAura variant="hero" />

      {/* Top Bar Navigasi Kembali */}
      <header className="relative z-10 border-b border-[#E2E0EC] bg-[#FBFBFE]/90 backdrop-blur-md">
        <div className="h-[3px] w-full artphoria-spectrum-bar" aria-hidden="true" />
        <div className="mx-auto max-w-4xl py-3.5 px-4 sm:px-6 flex items-center justify-between max-sm:gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-3 max-sm:px-1 max-sm:min-h-11 py-1.5 text-xs font-medium text-[#504E72] hover:bg-[#543B8A]/10 hover:text-[#543B8A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Website Artphoria</span>
          </Link>

          <Link href="/" className="flex max-sm:shrink-0 items-center gap-2">
            <Image
              src="/logo-artphoria.jpg"
              alt="Logo Artphoria"
              width={28}
              height={28}
              className="h-7 w-7 object-contain rounded"
            />
            <span className="max-[390px]:sr-only text-xs font-bold tracking-tight text-[#543B8A]">Artphoria</span>
          </Link>
        </div>
      </header>

      {/* Main Card Input Kode Form */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E0EC] bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-sm space-y-6">
            <div className="h-[3px] w-full artphoria-spectrum-bar absolute top-0 left-0" aria-hidden="true" />
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#543B8A]/12 via-[#E5477A]/12 to-[#3B9E9C]/12 text-[#58428B] mb-3 ring-1 ring-[#543B8A]/15">
                <KeyRound className="h-6 w-6" />
              </div>
              <h1 className="text-xl font-bold tracking-tight text-[#0F1533]">
                Akses Formulir &amp; Ujian
              </h1>
              <p className="text-xs text-[#504E72] leading-relaxed">
                Masukkan <strong>4 digit kode ujian</strong> atau formulir yang diberikan oleh guru/panitia.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="form-code" className="block text-xs font-semibold text-[#0F1533] text-center">
                  Kode Akses Formulir (4 Digit Angka)
                </label>
                <div className="relative max-w-[260px] mx-auto">
                  <Input
                    id="form-code"
                    type="text"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Contoh: 2026"
                    className="h-13 text-center font-mono text-2xl font-bold tracking-[0.25em] text-[#58428B] bg-[#F6F5FA] border-2 border-[#E2E0EC] focus:border-[#58428B] placeholder:tracking-normal placeholder:font-sans placeholder:text-sm placeholder:font-normal rounded-xl"
                    autoFocus
                  />
                </div>
                {error && (
                  <p className="text-[11px] text-[#C93667] font-medium text-center animate-in fade-in">
                    {error}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-[#58428B] hover:bg-[#483572] text-[#FBFBFE] text-xs sm:text-sm font-semibold rounded-xl shadow-xs transition-all hover:shadow-md cursor-pointer"
              >
                <span>Masuk ke Lembar Formulir</span>
                <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </form>

            {/* Quick Demo Hint */}
            <div className="rounded-xl border border-dashed border-[#3B9E9C]/40 bg-[#F6F5FA] p-3.5 text-xs text-[#504E72] space-y-1.5 text-center">
              <div className="flex items-center justify-center gap-1.5 font-semibold text-[#0F1533]">
                <ArtphoriaSparkle className="h-3.5 w-3.5" />
                <span>Kode Uji Coba:</span>
              </div>
              <p className="text-[11px] text-[#504E72] leading-relaxed">
                Ingin mencoba langsung? Klik tombol di bawah ini:
              </p>
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => setCode('2026')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#58428B] hover:text-[#483572] bg-white border border-[#E2E0EC] px-3 py-1 rounded-lg shadow-2xs hover:border-[#3B9E9C] transition-colors cursor-pointer"
                >
                  <span>Gunakan Kode: 2026</span>
                </button>
              </div>
            </div>

            {/* Ajakan membaca materi website terlebih dahulu */}
            <div className="pt-3 border-t border-[#E2E0EC] flex max-sm:flex-wrap max-sm:text-center items-center justify-center gap-1.5 text-xs text-[#504E72]">
              <BookOpen className="h-3.5 w-3.5 text-[#3B9E9C]" />
              <span>Belum membaca materi festival?</span>
              <Link href="/kegiatan" className="font-semibold text-[#58428B] hover:underline decoration-[#E5477A]">
                Pelajari di sini
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 text-center text-[11px] text-[#717295] border-t border-[#E2E0EC] bg-[#FBFBFE]/80">
        Artphoria Festival &middot; Echoes of the Mind
      </footer>
    </div>
  );
}
