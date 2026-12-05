# Fakultas Crypto — Direktori Airdrop & Garapan

Direktori kurasi **airdrop / testnet / Web3 games** untuk crypto hunter Indonesia — lengkap dengan panduan langkah demi langkah, estimasi reward, status biaya, jaringan, dan berita.

> **Status**
> - ✅ **Fase 1 — Situs publik**: katalog + filter + pencarian, halaman detail (checklist interaktif), berita, ticker harga.
> - 🚧 **Fase 2 — Admin CMS** (login password + signed cookie, CRUD project/steps/news) — berikutnya.

## Fitur (Fase 1)

- **Home grid**: kartu project dengan tab **Hot / Latest / Retro‑Testnet / Web3 Games / Ended** + pencarian.
- **Kartu ringkas**: logo, nama, status, tipe reward (Confirmed / Potential / Estimated), biaya (Free / Gas Only / Paid), jaringan, tingkat kesulitan.
- **Halaman detail**: deskripsi & potensi, **backer/investor**, **checklist interaktif** (progress tersimpan di browser), link resmi & referral.
- **Berita**: daftar + halaman artikel.
- **Ticker harga**: CoinGecko public API (client-side, refresh 60s, graceful saat gagal).
- **Disclaimer** anti‑scam / DYOR.

## Tech Stack

| Layer | Pilihan |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack) |
| Bahasa | **TypeScript** |
| Styling | **Tailwind CSS v4** |
| DB / ORM | **PostgreSQL + Prisma** |
| Harga | CoinGecko public API (server/client cache) |

## Struktur

```
fakultas-crypto/
├─ prisma/
│  ├─ schema.prisma        # Project, Step, NewsArticle (+ enums)
│  └─ seed.mjs             # contoh data (ganti via CMS)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx, globals.css
│  │  ├─ garapan/[slug]/page.tsx      # detail + checklist
│  │  └─ berita/ (page.tsx, [slug]/page.tsx)
│  ├─ components/          # Nav, ProjectCard, CategoryTabs, Checklist, PriceTicker, Disclaimer
│  └─ lib/                 # prisma.ts, format.ts
├─ next.config.ts, tsconfig.json, eslint.config.mjs
├─ .env.example
└─ README.md
```

## Setup (lokal)

### 1) Database (PostgreSQL)
Pakai **Neon** / **Supabase** (gratis) atau Postgres lokal. Salin connection string.

### 2) Environment
```bash
cp .env.example .env.local
# isi DATABASE_URL (contoh Neon: ...?sslmode=require) dan NEXT_PUBLIC_SITE_URL
```

### 3) Install & siapkan skema
```bash
npm install            # juga menjalankan `prisma generate` (postinstall)
npx prisma db push     # buat tabel sesuai schema (atau: npx prisma migrate dev)
npm run db:seed        # isi contoh data
```

### 4) Jalankan
```bash
npm run dev            # http://localhost:3000
```

## Scripts

| Script | Fungsi |
|---|---|
| `npm run dev` | dev server |
| `npm run build` / `start` | production |
| `npm run lint` | ESLint |
| `npm run db:generate` | Prisma Client |
| `npm run db:push` | sinkron schema → DB (cepat) |
| `npm run db:migrate` | migration (produksi) |
| `npm run db:seed` | seed contoh data |
| `npm run db:studio` | Prisma Studio |

> Halaman yang memakai DB ditandai `dynamic = 'force-dynamic'`, jadi `next build` **tidak** butuh koneksi DB.

## Deploy (Vercel + Neon)

1. Import repo ke Vercel.
2. Set env: `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL`.
3. Jalankan `prisma db push` / `prisma migrate deploy` ke DB produksi (sekali), seed opsional.

## Roadmap (Fase 2 — Admin CMS)

- **Login admin**: password + **signed httpOnly cookie** (jose), proteksi `/admin/*`.
- **CRUD Project** (termasuk steps sebagai daftar berurutan), ubah **status/publish**, **CRUD Berita**.
- Upload logo via **URL** dulu (tanpa storage), validasi input (Zod).
- Lanjutan: sitemap/OG images, analytics, pencarian lanjutan.

## Disclaimer

Materi di Fakultas Crypto **edukatif**, **bukan nasihat keuangan**. Airdrop berisiko scam/kerugian.
Selalu verifikasi link resmi, jangan bagikan seed phrase, dan gunakan wallet terpisah untuk garapan.
Data `seed` bersifat **contoh** — ganti dengan kurasi Anda sendiri.
