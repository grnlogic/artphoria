---
name: supabase-postgres-best-practices
description: "Panduan dan best practices Prisma ORM dan PostgreSQL untuk sistem Artphoria. Gunakan skill ini SEBELUM membuat atau mengubah prisma/schema.prisma, menjalankan migrasi, menulis query relasi Form/Question/Response/Answer, mengeksekusi prisma.$transaction, atau mengatur Next.js cache invalidation."
license: MIT
metadata:
  author: Artphoria Core Architecture
  version: "2.0.0"
  stack: "Prisma ORM (v6+) & PostgreSQL"
---

# Prisma ORM & PostgreSQL Best Practices — Artphoria

Dokumen ini adalah standar arsitektur dan panduan teknis pengelolaan database PostgreSQL menggunakan **Prisma ORM** pada sistem **Artphoria** (Website Festival Psikologi & Seni *"Echoes of the Mind"* beserta Sistem Form Builder, Ujian/Survei Publik, dan Analitik Respons).

Seluruh agen wajib mematuhi aturan ini sebelum menulis query Prisma, merancang schema, atau melakukan migrasi data.

---

## 1. Prinsip Utama Arsitektur Database (Prisma + PostgreSQL)

1. **Prisma Client Singleton di Next.js (`src/lib/db.ts`)**:
   - Selalu impor instance global `db` dari `@/lib/db`.
   - Dilarang membuat instance `new PrismaClient()` berulang di dalam Server Actions, Queries, atau Route Handlers guna mencegah *connection exhaustion* (kehabisan pool koneksi PostgreSQL, khususnya pada server dengan `connection_limit=10`).
   - Pengecualian hanya untuk script CLI standalone di `scripts/` (`seed.ts`, `seed-demo.ts`) yang langsung memanggil `prisma.$disconnect()` di `finally`.

2. **Pemisahan Layer & Batas Server/Client**:
   - Semua query Prisma (`db.form.findUnique`, `db.$transaction`, dll.) **HANYA BOLEH** dieksekusi di sisi server:
     - `src/lib/actions/` (`"use server"` Server Actions untuk mutasi + validasi Zod + otorisasi `requireAdminSession`)
     - `src/lib/queries/` (query baca ter-cache menggunakan `'use cache'`, `cacheTag`, `cacheLife`)
     - Server Components (`page.tsx`) atau API Route Handlers (`src/app/api/admin/[adminSlug]/...`)
   - Dilarang melakukan query database langsung dari React Client Component (`"use client"`).

3. **Integritas Transaksi Atomik (`db.$transaction`)**:
   - Operasi yang menyentuh lebih dari satu tabel atau mengganti set pertanyaan secara bersamaan **WAJIB** dijalankan di dalam `db.$transaction`:
     - Pembaruan metadata `Form` + sinkronisasi `Question` (update, create, hapus pertanyaan yang dibuang) di `updateFormAction`.
     - Duplikasi `Form` beserta seluruh `Question`-nya (`duplicateFormAction`).
     - Penyimpanan `Response` beserta seluruh `Answer[]` peserta (`submitFormResponseAction`).
   - Jika salah satu operasi gagal, seluruh transaksi di-*rollback* otomatis agar tidak ada data yatim (*orphaned records*).

---

## 2. Standar Skema Prisma (`prisma/schema.prisma`)

### A. Konfigurasi Datasource & Generator
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

### B. 7 Model & 2 Enum Utama Artphoria
1. **`User`** (`@@map("users")`): Akun administrator (`id`, `email` unik, `passwordHash`, `nama`, relasi `sessions`).
2. **`Session`** (`@@map("sessions")`): Sesi autentikasi admin berbasis hash SHA-256 (`tokenHash` unik, `userId`, `expiresAt`, index `[userId]`).
3. **`LoginAttempt`** (`@@map("login_attempts")`): Audit & rate limit percobaan login (`identifier`, `ipAddress`, `success`, `attemptedAt`, index `[identifier, attemptedAt]`).
4. **`Form`** (`@@map("forms")`): Master formulir/ujian (`slug` unik 4 digit atau custom, `judul`, `deskripsi`, `status` [`DRAFT` | `PUBLISHED` | `CLOSED`], `thankYouMsg`, index `[status]`).
5. **`Question`** (`@@map("questions")`): Pertanyaan milik form (`formId`, `tipe` `QuestionType`, `label`, `deskripsi`, `wajib`, `urutan`, `konfigurasi` `Json?`, index `[formId, urutan]`).
6. **`Response`** (`@@map("responses")`): Pengiriman jawaban peserta (`formId`, `submittedAt`, index `[formId, submittedAt]` dan `[submittedAt]`).
7. **`Answer`** (`@@map("answers")`): Jawaban per pertanyaan (`responseId`, `questionId`, `value`, `@@unique([responseId, questionId])`, index `[responseId]` dan `[questionId]`).

### C. Konvensi Penamaan & Pemetaan
- **Nama Model**: PascalCase tunggal (`User`, `Form`, `Question`, `Response`, `Answer`).
- **Pemetaan Tabel PostgreSQL**: Selalu gunakan `@@map("nama_tabel_jamak_snake_case")` (`users`, `sessions`, `login_attempts`, `forms`, `questions`, `responses`, `answers`).
- **Cascade Delete**: Relasi anak ke induk (`Session -> User`, `Question -> Form`, `Response -> Form`, `Answer -> Response`, `Answer -> Question`) menggunakan `onDelete: Cascade` agar penghapusan form atau sesi bersih.

---

## 3. Caching Next.js 16 & Sinkronisasi DB

Project mengaktifkan `cacheComponents: true` di `next.config.ts`.
- Query baca publik yang sering diakses (`src/lib/queries/form.ts` -> `getCachedPublicForm(slug)`) menggunakan:
  ```ts
  'use cache';
  cacheTag(`form-${slug}`);
  cacheLife('hours');
  ```
- **WAJIB Invalidasi Cache**: Setiap mutasi admin yang mengubah form, status, slug, atau pertanyaannya (`updateFormAction`, `deleteFormAction`, `toggleFormStatusAction`) **WAJIB** memanggil `updateTag(\`form-\${slug}\`)` (dan `updateTag` untuk slug lama bila slug berubah) serta `revalidatePath` untuk rute terkait.

---

## 4. Query Performance, Indexing & Keamanan Data

1. **Constraint & Indexing Wajib**:
   - `Form.slug`, `User.email`, `Session.tokenHash` berstatus `@unique`.
   - `Answer` wajib menjaga `@@unique([responseId, questionId])` agar satu respons hanya memiliki satu jawaban per pertanyaan.
   - Pertahankan index komposit `[formId, urutan]` pada `Question` dan `[formId, submittedAt]` pada `Response` untuk mempercepat rendering form dan kalkulasi analitik di `src/lib/analytics.ts`.
2. **Mencegah N+1 Query**:
   - Gunakan `include` / `select` atau `_count` pada satu query Prisma daripada melakukan query berulang di dalam loop.
   - Untuk daftar form di dashboard admin, batasi sub-relasi (misal `responses: { orderBy: { submittedAt: 'desc' }, take: 1 }`) agar hemat memori.
3. **Validasi & Sanitasi Trust Boundary**:
   - Validasi seluruh input mutasi menggunakan Zod (`src/lib/validations/form.ts`) sebelum menyentuh Prisma.
   - Jangan pernah memercayai nilai `Question.konfigurasi` atau jawaban `CHECKBOX` (JSON array string) tanpa fallback/parsing aman (`try/catch`).
   - Untuk ekspor CSV (`/api/admin/[adminSlug]/forms/[id]/export-csv`), wajib melakukan sanitasi formula injection (`=`, `+`, `-`, `@`, `\t`, `\r`) dan menyertakan UTF-8 BOM (`\uFEFF`).

---

## 5. Penanganan Error Prisma

Tangkap error Prisma di Server Actions / API Routes dengan aman tanpa membocorkan detail skema database mentah ke pengguna publik:
```ts
import { Prisma } from '@prisma/client';

try {
  // Query Prisma
} catch (error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      // Tangani duplikasi unique constraint (misal slug form sudah dipakai)
    }
    if (error.code === 'P2025') {
      // Tangani record tidak ditemukan
    }
  }
  throw error;
}
```

---

## 6. Checklist Eksekusi Perubahan Database

- [ ] Perubahan skema di `prisma/schema.prisma` mempertahankan index, constraint `@unique`, dan `onDelete: Cascade`.
- [ ] Mutasi multi-tabel (Form+Question atau Response+Answer) dibungkus dalam `db.$transaction`.
- [ ] Cache publik di-invalidasi dengan `updateTag(\`form-\${slug}\`)` saat form dimodifikasi atau dihapus.
- [ ] Server Actions admin selalu memanggil `requireAdminSession(adminSlug)` sebelum query/mutasi.
- [ ] Menjalankan `npx prisma generate` setiap kali `schema.prisma` berubah.
- [ ] Menjalankan `npx prisma db push` atau migrasi untuk sinkronisasi ke PostgreSQL.
- [ ] Menjalankan `graphify update .` setelah perubahan kode selesai.
