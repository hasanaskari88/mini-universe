# Panduan Pengembangan Tanpa Codespaces

## Tujuan
Pengembangan Mini Universe dilakukan langsung melalui GitHub repository dan konektor GitHub. GitHub Codespaces bukan prasyarat untuk mengubah file atau mengarsipkan pekerjaan.

## Alur kerja
1. Periksa Arsip Induk dan Log Pengembangan sebelum memulai sesi.
2. Periksa branch `main` dan file yang akan diubah.
3. Buat perubahan melalui GitHub.
4. Simpan perubahan sebagai commit dengan pesan yang menjelaskan tujuannya.
5. GitHub Actions menjalankan pemeriksaan otomatis.
6. Baca hasil workflow dan log kegagalan sebelum menyatakan pekerjaan selesai.
7. Perbarui Log Pengembangan, Catatan Perubahan, dan Arsip Induk jika status atau struktur berubah.

## Workflow CI saat ini
File: `.github/workflows/ci.yml`

Pemicu:
- Push ke branch `main`.
- Pull request yang menargetkan `main`.
- Pemicu manual melalui tab Actions.

Pemeriksaan:
- Instalasi dependensi Node.js.
- TypeScript typecheck.
- Next.js production build.

Workflow pertama belum dianggap lulus sebelum status run diperiksa. Karena repository belum memiliki lockfile, workflow menggunakan `npm install`; setelah lingkungan build pertama diverifikasi, strategi lockfile dapat ditetapkan.

## Cara memeriksa CI di browser
1. Buka [repository Mini Universe](https://github.com/hasanaskari88/mini-universe).
2. Pilih tab **Actions**.
3. Buka workflow **Mini Universe CI** yang paling baru.
4. Periksa apakah job **Type check and production build** berstatus hijau.
5. Jika gagal, buka langkah yang merah dan simpan pesan error untuk proses perbaikan.

## Batasan tahap ini
- Belum ada deployment Vercel.
- Belum ada koneksi Supabase atau secret aplikasi.
- Belum ada integrasi CBT.
- Belum ada fitur login atau multiplayer.
- GitHub Actions memeriksa kode, bukan pengganti pengujian UI di browser.

## Keamanan
Jangan menambahkan password, access token, service-role key, refresh token, atau kunci jawaban ke source code, commit, issue, maupun log workflow. Simpan secret hanya pada pengelola environment/secret yang sesuai setelah layanan dipilih.

Lihat [Arsip Induk](PROJECT_MASTER.md) dan [Log Pengembangan](DEVELOPMENT_LOG.md).
