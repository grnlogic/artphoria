---
trigger: always_on
description: Protokol wajib pemilihan dan aktivasi skills otomatis pada setiap prompt pengguna untuk proyek Artphoria (Website Festival Psikologi & Seni "Echoes of the Mind" serta Sistem Form Builder).
---

# Skill Routing & Auto-Activation Protocol — Artphoria

Setiap kali menerima prompt atau instruksi dari pengguna, sebelum mengeksekusi penulisan kode (`write_file`, `edit_file`) atau memberikan jawaban teknis, agen **WAJIB** melakukan evaluasi kebutuhan skill dan memuat petunjuknya.

## 1. Langkah Wajib Sebelum Bertindak (Mandatory Step 0)

1. **Analisa Kategori Tugas**: Identifikasi domain tugas pengguna (halaman publik festival psikologi & seni, sistem form/ujian `/f` & `/f/[slug]`, form builder & dasbor admin `/[adminSlug]`, analitik & ekspor CSV, database Prisma & PostgreSQL, caching Next.js 16, keamanan autentikasi/rate limit, atau copywriting).
2. **Pilih Skill yang Relevan**: Cocokkan dengan daftar skill yang terpasang di project (`.agents/skills/`).
3. **Baca SKILL.md**: Jika ada skill yang relevan, agen **WAJIB memanggil tool `read_file`** untuk membaca file `SKILL.md` terkait sebelum mulai menulis kode atau memodifikasi file.
4. **Konfirmasi Penggunaan**: Beri tahu pengguna secara singkat skill apa yang diaktifkan (misal: *"Mengaktifkan panduan skill `anti-ai-slop`, `better-colors`, & `ponytail`"*).

---

## 2. Matriks Pemetaan Tugas ke Skill

| Kategori Tugas | Skill yang Wajib Diaktifkan | Aksi yang Dijalankan |
| :--- | :--- | :--- |
| **Desain / Pembuatan / Modifikasi UI** | `anti-ai-slop`<br>`component-reference-design`<br>`ui-ux-pro-max` | Cegah UI AI slop (larang neon/gradient generik berlebihan, layout monoton, dekorasi tanpa makna). Pertahankan estetika editorial festival psikologi & seni **Artphoria** ("Echoes of the Mind") yang tenang, hangat, artistik, namun terstruktur rapi (memanfaatkan komponen `src/components/ui/` dan animasi `@react-bits` secukupnya). |
| **Warna, Kontras, & Palet Tema** | `better-colors` | Gunakan token warna resmi Artphoria di `src/app/globals.css` (`#FBFBFE` background, `#F6F5FA` card, `#0F1533` foreground, `#504E72` muted-foreground, `#58428B` primary deep lavender, `#F3E8FF` secondary, `#E2E0EC` border). Pastikan seluruh teks, badge status (`DRAFT`/`PUBLISHED`/`CLOSED`), dan grafik memenuhi kontras WCAG 2.2 AA. |
| **Tata Letak, Grid, & Responsif** | `better-layout` | Atur spacing, grid, dan adaptivitas mobile-first untuk halaman publik festival (`/`, `/tentang`, `/kegiatan`, `/timeline`, `/partnership`, `/galeri`, `/kontak`), gerbang PIN 4 digit (`/f`), pengisian form (`/f/[slug]`), split-view Form Builder (`editor` & `preview`), serta dasbor analitik admin. |
| **Tipografi, Font, & Hirarki Teks** | `better-typography` | Gunakan `Plus Jakarta Sans` (`--font-sans`) dengan type scale yang jelas, keterbacaan kutipan filosofis festival, kode akses 4 digit, label 7 tipe pertanyaan, serta KPI & tabel respons admin. |
| **Copywriting, Label, Pesan Error, CTA** | `better-writing` | Bahasa Indonesia yang empatik, reflektif, dan elegan untuk konten festival psikologi & seni, serta lugas, jelas, dan menenangkan untuk validasi form peserta/ujian (`/f`) dan antarmuka admin. |
| **Aksesibilitas & Keyboard Navigation** | `better-accessibility` | Pastikan ARIA roles, focus-visible ring (`#58428B`), label eksplisit pada ke-7 tipe pertanyaan form, navigasi keyboard di navbar/drawer mobile, dan dialog konfirmasi (`confirm-dialog`). |
| **Review / Polish Tampilan UI** | `better-interface`<br>`better-ui`<br>`interface-review` | Audit menyeluruh komponen, optical alignment, transisi `@react-bits` (`FadeContent`, `LineWaves`, `Magnet`, `TiltedCard`), live preview desktop/mobile Form Builder, dan chart distribusi respons. |
| **Penulisan Kode, Bugfix, & Fitur Baru** | `ponytail` | Prinsip *lazy senior dev*: pilih solusi terkecil yang menyelesaikan masalah secara tuntas tanpa over-engineering, abstraksi berlebih, atau mengulang helper yang sudah ada di `src/lib/`. |
| **Review & Audit Kualitas Kode** | `ponytail-review`<br>`ponytail-audit` | Evaluasi keamanan (`ADMIN_PATH` timing-safe, session HttpOnly, rate limit publik/login, sanitasi formula CSV), performa query & caching, serta penghapusan bloatware. |
| **Arsitektur & Navigasi Hubungan File** | `graphify` | Gunakan `graphify query` atau knowledge graph di `graphify-out/` untuk memahami keterkaitan antar modul. **Wajib auto-update:** jalankan `graphify update .` setiap selesai mengubah file kode. |
| **State Kompleks / Alur Multi-Step** | `state-machine` | Kelola transisi status formulir (`DRAFT` $\to$ `PUBLISHED` $\to$ `CLOSED`), validasi aturan publikasi (`validateFormForPublish`), state dirty/save di `FormBuilder`, serta alur submit & rate-limit form publik. |
| **Database, Relasi, Caching & Integritas Data** | `supabase`<br>`supabase-postgres-best-practices` | Best practices PostgreSQL & Prisma (`db` dari `@/lib/db`): index relasi (`Form`, `Question`, `Response`, `Answer`), transaksi atomik `prisma.$transaction`, penanganan error Prisma, dan invalidasi cache (`'use cache'`, `cacheTag`, `updateTag`). |

---

## 3. Aturan Eksekusi

- Jika tugas mencakup lebih dari satu domain (misal: menambah tipe pertanyaan baru dari schema hingga UI builder dan analitik), kombinasikan skill yang relevan (misal `supabase-postgres-best-practices` + `state-machine` + `better-accessibility` + `ponytail`).
- Dilarang mengabaikan instruksi di dalam `SKILL.md` yang telah dibaca.
- Selalu periksa juga `AGENTS.md` (termasuk aturan Next.js 16 di `node_modules/next/dist/docs/` bila ada perubahan API Next.js).
- Jika pengguna meminta perbaikan cepat atau refactoring, utamakan filosofi `ponytail` (perubahan terkecil yang tuntas dan aman).

