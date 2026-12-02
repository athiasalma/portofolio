# 🌸 Portofolio Full-Stack Manajemen SDM Aparatur & HR

Aplikasi web portofolio full-stack modern bergaya **Coquette-Minimalist** (Clean Cute, Soft Pink `#FFF5F7` & Soft Rose `#F472B6`) untuk mahasiswi *fresh graduate* jurusan **Manajemen Sumber Daya Manusia Aparatur (MSDMR / Administrasi Publik & HR)**.

Dibangun dengan **Next.js App Router (TypeScript)**, **Tailwind CSS**, **Shadcn UI**, **Lucide Icons**, **Framer Motion**, **Prisma ORM (Vercel Postgres)**, dan **Vercel Blob** untuk penyimpanan media (foto profil, thumbnail proyek/kegiatan, sertifikat, dan CV PDF).

---

## ✨ Fitur Utama

### 1. Halaman Publik (`/`)
- **Hero Section Estetik:** Bingkai foto profil *coquette-minimalist*, status dinamis **Open to Work**, dan tombol unduh CV PDF langsung dari Vercel Blob (**"Kepoin CV Aku Yuk!"**).
- **About Me & Core Skills:** Cerita profil profesional, highlight kepribadian kerja, dan daftar Hard Skills & Soft Skills dengan tab filter & bar penguasaan beranimasi.
- **Experience & Internship Timeline:** Linimasa pengalaman Magang, Organisasi Kampus, dan Kepanitiaan lengkap dengan filter kategori dan preview foto kegiatan.
- **Portfolio / Case Studies:** Galeri proyek riset, skripsi, inovasi sistem informasi SDM, dan infografis rekrutmen lengkap dengan filter kategori dan modal detail studi kasus.
- **Certificates & Achievements:** Grid sertifikat pelatihan & penghargaan dengan fitur lightbox klik-untuk-zoom gambar ukuran penuh.
- **Contact & Socials:** Kartu kontak interaktif (Email, WhatsApp, LinkedIn, Instagram) lengkap dengan fitur **one-click copy email** disertai notifikasi toast ramah.

### 2. Admin Panel (`/admin`)
- **Autentikasi Aman (`/admin/login`):** Login berbasis JWT `HttpOnly` cookie (`jose`) yang divalidasi lewat Next.js `proxy.ts` dan setiap endpoint API.
- **Pengaturan Web (`/admin/settings`):** Ubah teks Hero, Bio, link sosial media, toggle status **Open to Work**, pilih **5 preset warna pastel pink**, serta unggah foto profil & file CV PDF ke Vercel Blob.
- **CRUD Lengkap:** Tambah, edit, dan hapus data **Pengalaman**, **Portofolio & Riset**, **Keahlian (Skills)**, dan **Sertifikat**.
- **Drag-and-Drop Uploader (`FileUpload`):** Mengunggah gambar & PDF ke `/api/upload` (Vercel Blob) lengkap dengan *progress bar*, preview langsung, dan **penghapusan file lama secara otomatis** di Vercel Blob saat data diganti atau dihapus.

---

## 🗂️ Struktur Folder

```text
├── prisma/
│   ├── schema.prisma            # Skema database Postgres (SiteConfig, Skill, Experience, Project, Certificate)
│   └── seed.ts                  # Script pengisi data awal (starter MSDM Aparatur)
├── src/
│   ├── proxy.ts                 # Next.js 16 Proxy untuk proteksi route /admin
│   ├── lib/
│   │   ├── auth.ts              # Utilitas JWT cookie & validasi kredensial admin
│   │   ├── blob.ts              # Helper pembersihan file lama Vercel Blob
│   │   ├── default-data.ts      # Data contoh bawaan MSDMR & HR
│   │   ├── portfolio-data.ts    # Server data fetcher dengan graceful fallback
│   │   ├── prisma.ts            # Singleton Prisma Client
│   │   ├── themes.ts            # 5 preset tema warna aksen soft pink
│   │   ├── utils.ts             # Helper className & format WhatsApp
│   │   └── validators.ts        # Skema validasi Zod untuk semua API
│   ├── components/
│   │   ├── ui/                  # Komponen Shadcn UI + FileUpload drag-and-drop
│   │   ├── portfolio/           # Komponen frontend publik (Navbar, Hero, About, Experience, Projects, Certificates, Contact)
│   │   └── admin/               # Layout sidebar & shell dashboard admin
│   └── app/
│       ├── page.tsx             # Halaman publik portofolio
│       ├── loading.tsx          # Loading state ramah
│       ├── admin/               # Dashboard & halaman CRUD (/admin, /login, /settings, /experiences, /projects, /skills, /certificates)
│       └── api/                 # API Routes (auth, upload, portfolio, admin CRUD, seed)
├── .env.example                 # Template environment variables
└── next.config.ts               # Konfigurasi Next.js & domain gambar Vercel Blob
```

---

## 🚀 Cara Menjalankan di Lokal

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Siapkan file environment:**
   Salin `.env.example` menjadi `.env.local` lalu isi nilainya:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   DATABASE_URL="postgresql://..."
   BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."
   ADMIN_EMAIL="admin@athia.id"
   ADMIN_PASSWORD="password-rahasia-kamu"
   NEXTAUTH_SECRET="string-acak-minimal-32-karakter"
   ```
   > **Catatan Pengembangan Lokal:** Jika `BLOB_READ_WRITE_TOKEN` belum diisi saat mode `development`, upload file akan otomatis disimpan sementara di `public/uploads/`. Begitu token Vercel Blob diisi, semua unggahan otomatis masuk ke Vercel Blob.

3. **Sinkronisasi skema database & isi data awal (seed):**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   - Halaman Publik: [http://localhost:3000](http://localhost:3000)
   - Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## ☁️ Panduan Deploy ke Vercel (Vercel Postgres + Vercel Blob)

Ikuti langkah berikut agar portofolio langsung online dan siap dipakai:

### Langkah 1: Push Proyek ke GitHub
Buat repository baru di GitHub, lalu push seluruh kode proyek ini ke repository tersebut.

### Langkah 2: Import ke Vercel
1. Buka [vercel.com/new](https://vercel.com/new) dan pilih repository GitHub proyek ini.
2. Biarkan pengaturan framework **Next.js** secara default (build command `npm run build` sudah otomatis menjalankan `prisma generate && next build`).
3. Sebelum atau sesudah deploy pertama, tambahkan Storage di langkah berikutnya.

### Langkah 3: Setup Vercel Postgres (Database)
1. Di Dashboard proyek Vercel, buka tab **Storage** → klik **Create Database**.
2. Pilih **Postgres** (powered by Neon / Vercel Postgres), beri nama database (misal `portofolio-db`), lalu klik **Create** dan **Connect to Project**.
3. Vercel otomatis menyuntikkan environment variable `DATABASE_URL` ke proyek.
4. Untuk membuat tabel di database produksi, tarik env ke lokal atau jalankan sekali dari terminal lokal dengan `DATABASE_URL` produksi:
   ```bash
   npx vercel env pull .env.local
   npx prisma db push
   npm run db:seed
   ```
   *(Alternatif: Setelah `npx prisma db push`, kamu juga bisa login ke `/admin` lalu klik tombol **"Isi Data Contoh Starter"** langsung dari dashboard!)*

### Langkah 4: Setup Vercel Blob (Media Storage)
1. Di Dashboard proyek Vercel, buka tab **Storage** → klik **Create Database** → pilih **Blob**.
2. Beri nama store (misal `portofolio-media`), pilih akses **Public**, lalu klik **Create** dan **Connect to Project**.
3. Vercel otomatis menambahkan `BLOB_READ_WRITE_TOKEN` ke Environment Variables proyek.

### Langkah 5: Atur Environment Variables Admin
Di Dashboard Vercel → **Settings** → **Environment Variables**, tambahkan:
- `ADMIN_EMAIL` → Email login admin (contoh: `admin@athia.id`)
- `ADMIN_PASSWORD` → Password kuat untuk login `/admin/login`
- `NEXTAUTH_SECRET` → String acak minimal 32 karakter (bisa generate lewat `openssl rand -base64 32`)

### Langkah 6: Redeploy & Mulai Pakai! ✨
Klik **Redeploy** pada deployment terbaru di Vercel. Setelah selesai:
1. Buka `https://domain-kamu.vercel.app/admin/login` dan login memakai `ADMIN_EMAIL` & `ADMIN_PASSWORD`.
2. Masuk ke menu **Pengaturan Web** untuk mengunggah **Foto Profil**, **File CV PDF**, dan memilih warna aksen pastel pink favorit aku.
3. Selesai! Portofolio siap dibagikan ke LinkedIn, CV, dan rekruter.

---

*Dibuat dengan penuh cinta, kopi, dan sedikit revisi ✨*
