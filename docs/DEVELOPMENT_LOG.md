# Log Pengembangan

Catatan kronologis sesi kerja. Setiap entri mencatat tujuan, perubahan, hasil verifikasi, kendala, dan langkah berikutnya.

## 20 Desember 2026 — Sesi 0: Persiapan repository dan arsip

**Tujuan:** memastikan repository terpisah dan menyiapkan dokumentasi proyek.

**Pemeriksaan:**
- Akun GitHub terhubung: `hasanaskari88`.
- Repository Mini Universe: `hasanaskari88/mini-universe`.
- Hak akses yang terdeteksi: admin, pull, dan push.
- Branch default: `main`.
- Repository CBT sumber: `hasanaskari88/tka-platform`.
- Repository CBT tidak diubah.

**Keputusan:** repository Mini Universe tetap Public untuk saat ini.

**Perubahan dokumentasi:** README dan dokumen awal di folder `docs/` dibuat melalui GitHub.

**Hasil:** dokumentasi dasar disiapkan; aplikasi, database, dan fitur permainan belum dibuat.

**Kendala:** upaya membuat README sebagai file baru ditolak karena file tersebut sudah ada; file kemudian diperbarui menggunakan SHA terkini.

**Langkah berikutnya:** verifikasi seluruh dokumen dan lanjutkan ke fondasi aplikasi Next.js setelah dokumentasi terkonfirmasi.


## Verifikasi dokumentasi — 20 Desember 2026

**Pemeriksaan:** seluruh 12 file berikut berhasil dibaca kembali dari branch default repository:
- `README.md`
- `docs/PROJECT_MASTER.md`
- `docs/DECISIONS.md`
- `docs/DEVELOPMENT_LOG.md`
- `docs/CHANGELOG.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE.md`
- `docs/API.md`
- `docs/SECURITY.md`
- `docs/TESTING.md`
- `docs/ROADMAP.md`
- `docs/KNOWN_ISSUES.md`

**Hasil:** semua file ditemukan dan dapat diakses melalui koneksi GitHub. Arsip Induk memuat indeks tautan untuk seluruh dokumen turunan.

**Status akhir sesi:** fondasi dokumentasi tersedia dan terverifikasi. Belum ada kode aplikasi, database, atau fitur permainan yang dibuat.


## 20 Desember 2026 — Sesi 1: Fondasi aplikasi langsung melalui GitHub

**Tujuan:** memulai implementasi tanpa Codespaces agar pengembangan tidak bergantung pada kuota Codespaces.

**Perubahan kode:**
- Menambahkan `package.json` dengan Next.js, React, TypeScript, dan Tailwind CSS.
- Menambahkan konfigurasi Next.js, TypeScript, PostCSS, dan `.gitignore`.
- Menambahkan `app/layout.tsx`, `app/page.tsx`, dan `app/globals.css` sebagai halaman awal Mini Universe.
- Menambahkan `.env.example` tanpa kredensial.
- Menambahkan `.github/workflows/ci.yml` untuk menjalankan pemeriksaan TypeScript dan production build pada push ke main, pull request, atau pemicu manual.

**Perubahan dokumentasi:**
- Memperbarui README dan Arsip Induk ke versi 1.2.
- Menambahkan [Panduan Pengembangan](DEVELOPMENT_SETUP.md) ke indeks Arsip Induk.
- Memperbarui catatan perubahan, arsitektur, dan log sesi ini.

**Keputusan dan batasan:**
- Tidak menggunakan Codespaces sebagai prasyarat.
- GitHub Actions menjadi pemeriksaan otomatis awal.
- Belum menghubungkan Vercel, Supabase, CBT API, atau layanan multiplayer.
- Belum membuat tabel database, autentikasi, akun pemain, atau fitur permainan.
- Tidak mengubah repository CBT sumber.

**Verifikasi:** file dan commit berhasil dikirim melalui GitHub API. Build dan typecheck belum dinyatakan lulus sampai workflow GitHub Actions selesai dijalankan.

**Langkah berikutnya:** periksa hasil workflow CI pada tab Actions; jika gagal, baca log dan perbaiki sebelum melanjutkan fitur berikutnya.
