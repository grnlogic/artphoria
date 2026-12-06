<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Artphoria ("Echoes of the Mind")

Dokumen ini adalah panduan teknis, arsitektur, dan aturan wajib bagi seluruh agen AI dalam mengembangkan dan memelihara platform **Artphoria** — Festival Psikologi & Seni *"Echoes of the Mind"* (kolaborasi **KemapsiBaraya × Kabaretungu Unisba**), yang mencakup website informasi festival publik, gerbang & pengisian formulir/ujian peserta, serta sistem Form Builder & analitik respons administrator.

Rujukan daftar halaman dan fitur utama: [daftar_halaman.txt](file:///c:/project%20artphoria/daftar_halaman.txt).

---

## 1. Pemilihan & Penggunaan Skills Otomatis (Skill Routing)

Sebelum mulai menulis kode, memodifikasi file, atau menjawab instruksi teknis, agen **WAJIB** mengecek daftar skill di `.agents/skills/` dan protokol di `.agents/rules/skill-router.md`:
- **UI / Frontend / Styling**: Wajib mengaktifkan `anti-ai-slop`, `ui-ux-pro-max`, `component-reference-design`, dan rangkaian `better-*` (`better-colors`, `better-typography`, `better-layout`, `better-ui`, `better-writing`, `better-accessibility`).
- **Identitas Visual & Desain**: Estetika editorial festival psikologi & seni — tenang, empatik, reflektif, hangat, dan terstruktur rapi (palet *light-first* `#FBFBFE` & deep lavender `#58428B` dengan `Plus Jakarta Sans`). Dilarang UI *AI slop* (neon generik, gradient ungu berlebihan, dekorasi tanpa konteks).
- **Penulisan Kode & Bug Fix**: Wajib menerapkan prinsip `ponytail` (`.agents/rules/ponytail.md` — perubahan terkecil yang menyelesaikan masalah secara tuntas tanpa bloatware atau over-engineering).
- **Integritas Database & Caching**: Terapkan `supabase` dan `supabase-postgres-best-practices` untuk skema Prisma (`prisma/schema.prisma`), transaksi atomik `db.$transaction`, indexing PostgreSQL, dan invalidasi cache Next.js 16 (`'use cache'`, `cacheTag`, `updateTag`).
- **Arsitektur & Navigasi**: Wajib memeriksa knowledge graph `graphify` di `graphify-out/`. **WAJIB AUTO-UPDATE**: Setiap kali selesai melakukan penulisan, modifikasi, atau penghapusan file kode, agen **WAJIB LANGSUNG** menjalankan `graphify update .` di terminal agar knowledge graph selalu mutakhir.
- Agen **WAJIB** membaca file `SKILL.md` terkait dengan `read_file` sebelum mengeksekusi instruksi.

---

## 2. Struktur Project (Next.js 16 App Router)

Project ini menggunakan **Next.js 16.4.5** (`output: "standalone"`, `cacheComponents: true`, `partialPrefetching: true`), **React 19**, **Tailwind CSS v4**, **shadcn/ui (`base-nova` + `@base-ui/react`)**, dan **Prisma ORM + PostgreSQL**.

### A. Route Groups & App Layer (`src/app/`)
1. **Website Publik Festival (`src/app/(public)/`)**:
   - `/` (Beranda), `/tentang`, `/kegiatan`, `/timeline`, `/partnership`, `/galeri`, `/kontak`.
   - Menggunakan layout bersama (`Navbar.tsx`, `Footer.tsx`) dan komponen gerak ringan `@react-bits` (`FadeContent`, `LineWaves`, `Magnet`, `TiltedCard`).
2. **Gerbang & Pengisian Formulir/Ujian (`src/app/(form)/`)**:
   - `/f` — Gerbang masuk 4 digit kode akses form/ujian (`src/app/(form)/f/page.tsx`).
   - `/f/[slug]` — Halaman pengisian formulir publik (`PublicFormView.tsx`, `FormRenderer.tsx`).
3. **Panel Administrator (`src/app/(admin)/[adminSlug]/`)**:
   - Path admin diamankan oleh environment variable `ADMIN_PATH` dan divalidasi secara *timing-safe* melalui `verifyAdminRouteAndSession(adminSlug)` di `src/lib/auth.ts`.
   - Halaman: `/[adminSlug]/login`, `/[adminSlug]` (Dasbor KPI & tabel formulir), `/[adminSlug]/forms/[id]/edit` (`FormBuilder`), `/[adminSlug]/forms/[id]/responses` (`ResponsesDashboardClient`).
4. **API Route Handlers (`src/app/api/admin/[adminSlug]/`)**:
   - `GET /api/admin/[adminSlug]/forms/[id]/export-csv` — Ekspor respons CSV terproteksi sesi admin dengan UTF-8 BOM (`\uFEFF`) dan sanitasi formula injection.

### B. Komponen UI & Fitur (`src/components/`)
- **`src/components/ui/`**: HANYA untuk komponen generik reusable (`badge.tsx`, `button.tsx`, `card.tsx`, `confirm-dialog.tsx`, `input.tsx`, `label.tsx`, `progress.tsx`, `skeleton.tsx`, `tabs.tsx`, `textarea.tsx`). Cek folder ini sebelum membuat komponen UI baru agar tidak duplikat.
- **`src/components/admin/`**: Komponen dasbor & form builder admin (`AdminDashboardClient.tsx`, `AdminHeader.tsx`, `FormBuilder.tsx`, `FormListTable.tsx`, `ResponsesDashboardClient.tsx`).
- **`src/components/forms/`**: Renderer formulir publik & live preview (`FormRenderer.tsx`, `PublicFormView.tsx`).
- **`src/components/`**: Komponen layout & animasi (`Navbar.tsx`, `Footer.tsx`, `FadeContent/`, `LineWaves/`, `Magnet/`, `TiltedCard/`).

### C. Business Logic, Validasi & Data Layer (`src/lib/`)
- **`src/lib/db.ts`**: Singleton `PrismaClient` (`db`). Dilarang membuat instance `new PrismaClient()` di tempat lain di `src/`.
- **`src/lib/actions/`**: Server Actions (`"use server"`), misal `auth.ts` (`loginAction`, `logoutAction`) dan `forms.ts` (`createFormAction`, `updateFormAction`, dll.) dengan pola `ActionResponse<T>`.
- **`src/lib/queries/`**: Query baca ter-cache (`form.ts` -> `getCachedPublicForm(slug)` dengan `'use cache'`, `cacheTag`, `cacheLife('hours')`).
- **`src/lib/validations/`**: Skema Zod dan aturan bisnis validasi (`form.ts` -> `saveFormSchema`, `validateFormForPublish`).
- **`src/lib/types/`**: Kontrak TypeScript eksplisit (`form.ts` -> `BuilderQuestion`, `SaveFormPayload`, `AdminFormListItem`, `FormDetailWithQuestions`, dll.).
- **`src/lib/auth.ts`**: Manajemen sesi cookie HttpOnly (`artphoria_admin_session`), hashing token SHA-256, `ADMIN_PATH` timing-safe check, dan rate limiting login (`LoginAttempt`).
- **`src/lib/rate-limit.ts`**: In-memory sliding window rate limiter untuk submit form publik (`FORM_RATE_LIMIT_MAX`, default 600 / 10 menit per IP untuk mendukung NAT WiFi sekolah/acara).
- **`src/lib/analytics.ts`**: Kalkulasi KPI, tren harian 14/30 hari, distribusi jam WIB, dan analisis per pertanyaan dalam zona waktu `Asia/Jakarta`.

---

## 3. Database & ORM (`prisma/schema.prisma`)

- **Platform**: PostgreSQL dengan Prisma ORM (`@prisma/client` & `prisma`).
- **7 Model Utama**:
  1. `User` (`users`) — Akun administrator (`email` unik, `passwordHash`, `nama`).
  2. `Session` (`sessions`) — Sesi login (`tokenHash` unik, `expiresAt`, cascade ke `User`).
  3. `LoginAttempt` (`login_attempts`) — Pencatatan percobaan login & proteksi brute-force (`[identifier, attemptedAt]`).
  4. `Form` (`forms`) — Formulir/ujian (`slug` unik 4 digit / custom, `judul`, `deskripsi`, `status` `FormStatus`, `thankYouMsg`).
  5. `Question` (`questions`) — Pertanyaan terurut (`formId`, `tipe` `QuestionType`, `label`, `deskripsi`, `wajib`, `urutan`, `konfigurasi` `Json?`).
  6. `Response` (`responses`) — Pengiriman jawaban publik (`formId`, `submittedAt`).
  7. `Answer` (`answers`) — Jawaban per pertanyaan (`responseId`, `questionId`, `value`, unik `[responseId, questionId]`).
- **Enums**:
  - `FormStatus`: `DRAFT`, `PUBLISHED`, `CLOSED`
  - `QuestionType`: `SHORT_TEXT`, `PARAGRAPH`, `MULTIPLE_CHOICE`, `CHECKBOX`, `DROPDOWN`, `DATE`, `LINEAR_SCALE`

---

## 4. Aturan Keamanan, Validasi & Cache Kritis (Wajib)

1. **Proteksi Rute Admin (`ADMIN_PATH`)**:
   - Semua Server Component halaman admin wajib memanggil `verifyAdminRouteAndSession(adminSlug)` (yang memanggil `notFound()` jika slug tidak cocok).
   - Semua Server Action & Route Handler admin wajib memanggil `requireAdminSession(adminSlug)` di baris awal sebelum membaca atau memodifikasi data.
2. **Keamanan Login & Brute-Force**:
   - Gunakan `bcrypt.compare` (termasuk dummy compare jika user tidak ditemukan untuk mencegah *timing attack*) dan pesan error generik agar tidak membocorkan keberadaan akun.
   - Hormati `checkLoginRateLimit` (maksimal 5 gagal dalam 15 menit).
3. **Validasi Publikasi Formulir (`validateFormForPublish`)**:
   - Formulir hanya boleh berstatus `PUBLISHED` jika memiliki minimal 1 pertanyaan, seluruh label terisi, tipe pilihan (`MULTIPLE_CHOICE`, `CHECKBOX`, `DROPDOWN`) memiliki minimal 2 opsi valid, dan `LINEAR_SCALE` memiliki `min` (0/1) `<` `max` (2–10).
4. **Invalidasi Cache Form Publik**:
   - Setiap perubahan, publikasi, penutupan, atau penghapusan form oleh admin wajib memanggil `updateTag(\`form-\${slug}\`)` (serta slug lama jika diubah) dan `revalidatePath`.
5. **Keamanan Ekspor CSV**:
   - Wajib menyertakan UTF-8 BOM (`\uFEFF`) dan mensanitasi karakter awal berbahaya (`=`, `+`, `-`, `@`, `\t`, `\r`) untuk mencegah CSV Formula Injection.

---

## 5. Tema & Identitas Visual Artphoria

Project ini mengusung palet **Light-first Editorial Psikologi & Seni** yang terdefinisi di `src/app/globals.css`:
- `--background`: `#FBFBFE` | `--card`: `#F6F5FA` | `--foreground`: `#0F1533` | `--muted-foreground`: `#504E72`
- `--primary`: `#58428B` (Deep Lavender) | `--secondary` / `--muted`: `#F3E8FF` | `--border`: `#E2E0EC` | `--input`: `#717295`
- Tipografi utama: `Plus Jakarta Sans` (`--font-sans` via `next/font/local`).
- Pastikan seluruh komponen baru memiliki rasio kontras minimum **WCAG 2.2 AA** dan focus state yang jelas (`:focus-visible` dengan outline `--primary`).

---

## 6. Testing, Build, Seeding & Knowledge Graph

- **Seeding Database**:
  - `npm run db:seed` (`scripts/seed.ts`) untuk inisialisasi akun admin dari `.env`.
  - `npm run db:seed-demo` (`scripts/seed-demo.ts`) untuk data contoh formulir & respons.
  - Script di `scripts/` bersifat *standalone* dan tidak boleh di-import oleh kode di `src/`.
- **Verifikasi Wajib Sebelum Selesai**:
  - Jalankan `npx tsc --noEmit` atau `npm run build` serta `npm run lint` bila mengubah kode aplikasi.
- **Auto-Update Knowledge Graph**:
  - Setiap selesai melakukan penulisan, modifikasi, atau penghapusan file kode, **WAJIB LANGSUNG** menjalankan `graphify update .` di terminal.

---

## 7. Konvensi Kode

- TypeScript strict mode, **dilarang memakai tipe `any`** (kecuali penyesuaian skema JSON tervalidasi yang tidak terhindarkan; utamakan interface/type eksplisit di `src/lib/types/`).
- Penamaan: `camelCase` untuk variabel/fungsi, `PascalCase` untuk komponen React & interface/type, `@@map("snake_case")` untuk nama tabel Prisma.
- Zona waktu & lokal: Seluruh format tanggal/analitik menggunakan `Asia/Jakarta` (`WIB`) dan bahasa Indonesia yang ramah, jelas, dan profesional (gunakan helper di `src/lib/analytics.ts` seperti `getJakartaDateParts` dan `formatJakartaDateTime`).
- Konsistensi Server Action: Kembalikan `ActionResponse<T>` (`{ success: boolean; error?: string; fieldErrors?: Record<string, string>; data?: T }`).
