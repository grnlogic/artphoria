---
name: supabase
description: "Panduan database PostgreSQL dan Prisma ORM untuk Artphoria. Mengatur koneksi PostgreSQL, Prisma Client singleton, sinkronisasi skema, seeding, dan pengelolaan transaksi basis data."
metadata:
  author: Artphoria Team
  version: "2.0.0"
---

# Database & ORM Guide — Artphoria

Project **Artphoria** menggunakan **Prisma ORM** dengan database relasional **PostgreSQL** (lokal atau cloud PostgreSQL).

## Panduan Utama:
1. **Prisma ORM**: Rujukan utama skema, query, transaksi atomik, dan caching terdapat di [supabase-postgres-best-practices/SKILL.md](../supabase-postgres-best-practices/SKILL.md).
2. **Koneksi Database**: Menggunakan variabel lingkungan `DATABASE_URL` di `.env` (dengan parameter connection pool seperti `?connection_limit=10&pool_timeout=20` pada server ber-RAM terbatas sesuai `.env.example`).
3. **Instance Prisma Client**: Terpusat di `src/lib/db.ts` (ekspor `db` dan default export). Seluruh query dieksekusi di Server Actions (`src/lib/actions/`), cached queries (`src/lib/queries/`), Server Components, atau Route Handlers (`src/app/api/`).
4. **Sinkronisasi & Seeding**:
   - `npx prisma generate` untuk memperbarui Prisma Client (otomatis dijalankan juga saat `postinstall`).
   - `npx prisma db push` atau `npx prisma migrate dev` untuk menerapkan perubahan skema ke PostgreSQL.
   - `npm run db:seed` untuk membuat/memperbarui akun admin awal (`scripts/seed.ts`).
   - `npm run db:seed-demo` untuk mengisi formulir dan respons demo (`scripts/seed-demo.ts`).
