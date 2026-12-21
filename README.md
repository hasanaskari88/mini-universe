# Grisan Universe

![Grisan Universe CI](https://github.com/heins14/grisan-universe/actions/workflows/ci.yml/badge.svg)

**Educational Multiplayer World** — dunia virtual edukatif yang menggabungkan pembelajaran, eksplorasi, tantangan, dan interaksi antarpemain.

## Status
Fondasi Next.js, Lounge, login kode pemain, profil, panel pengelola, dan game pertama Dikejar Macan sudah tersedia di branch main. CI untuk perubahan runner dan leaderboard lulus; deployment Production terbaru masih menunggu konfirmasi Vercel. Panel admin disusun dalam empat menu Ringkasan, Peserta, Kelas, dan Kartu PIN; fungsi provisioning massal, daftar/pencarian pemain, penempatan kelas, reset PIN, dan kartu login menggunakan Supabase Edge Function yang memverifikasi sesi serta role admin. UI bertab terbaru masih menunggu verifikasi build dan browser. Akun Auth pengelola pertama sudah ada dan profil admin telah dipasangkan pada `game_profiles`. Pendaftaran mandiri ditutup; akun pemain disiapkan oleh pengelola. Login/logout nyata tetap perlu diuji melalui browser. Setiap commit ke main dapat memicu deployment Production; Preview otomatis dinonaktifkan dan SSO tetap aktif.

## Prinsip utama
- Aplikasi dan database Grisan Universe terpisah dari CBT sumber.
- CBT hanya menjadi sumber bank soal melalui integrasi baca yang terkendali.
- Kunci jawaban dan validasi skor tetap berada di server.
- Pengembangan modular, bertahap, hemat biaya, dan terdokumentasi.
- Setiap perubahan kode dan keputusan dicatat di docs/.

## Dokumentasi proyek
- [Arsip Induk](docs/PROJECT_MASTER.md).
- [Bootstrap Pengelola Pertama](docs/ADMIN_BOOTSTRAP.md) — langkah membuat akun admin pertama. — rujukan utama proyek.
- [Deployment](docs/DEPLOYMENT.md) — aturan Production-first, SSO, dan verifikasi.
- [Panduan pengembangan tanpa Codespaces](docs/DEVELOPMENT_SETUP.md)
- [Keputusan Arsitektur](docs/DECISIONS.md)
- [Log Pengembangan](docs/DEVELOPMENT_LOG.md)
- [Catatan Perubahan](docs/CHANGELOG.md)
- [Arsitektur Sistem](docs/ARCHITECTURE.md)
- [Rancangan Database](docs/DATABASE.md)
- [Kontrak API](docs/API.md)
- [Keamanan](docs/SECURITY.md)
- [Pengujian](docs/TESTING.md)
- [Roadmap](docs/ROADMAP.md)
- [Masalah Diketahui](docs/KNOWN_ISSUES.md)

## Teknologi fondasi
Next.js, React, TypeScript, Tailwind CSS, Three.js, dan Supabase PostgreSQL/Auth. Scene 3D memakai Three.js; game pertama adalah Dikejar Macan dengan lima pos kuis perkalian dan pembagian kelas 3–6.

## Repository
https://github.com/heins14/grisan-universe

## Aturan kontribusi
Periksa Arsip Induk sebelum mengubah arsitektur atau lingkup. Setiap perubahan pada main akan dideploy ke Production; tinjau diff sebelum commit dan pastikan CI berhasil. Jangan menaruh secret, token, password, atau kunci jawaban di repository maupun kode sisi klien.

Fitur pengelolaan pemain juga menyediakan kartu login siap cetak. Password sementara dibuat otomatis, ditampilkan satu kali kepada admin, dan tidak disimpan sebagai teks biasa. Jika pemain lupa password, admin dapat melakukan reset untuk menerbitkan kartu baru.


## Tampilan 3D
Lounge dan Dikejar Macan kini menggunakan **Three.js/WebGL** untuk scene 3D real-time. Model awal dibangun dari geometri low-poly sederhana agar tidak membutuhkan aset 3D eksternal. Renderer membatasi pixel ratio, tidak memakai shadow map, dan menghormati preferensi reduced-motion. Perangkat tanpa dukungan WebGL mendapat pesan fallback; kontrol permainan dan soal tetap berupa UI HTML yang dapat digunakan.


### Pembaruan Dikejar Macan — 21 Desember 2026
Runner sekarang memiliki tiga nyawa, tabrakan rintangan, lompat/merunduk, swipe dan keyboard, koin, serta gerbang finish 3D dasar. Status attempt gagal dicatat di server tanpa reward. CI dan deployment untuk commit terakhir masih harus berstatus sukses/READY sebelum fitur dinyatakan live.

Pemeriksaan 21 Desember 2026: GitHub Actions run `50763015311` sukses (TypeScript check dan production build). Perubahan runner sudah ikut dalam source branch `main`; deployment Production terakhir yang diverifikasi berasal dari source `229e152` dan berstatus READY. Uji visual perangkat nyata tetap diperlukan.


## Status koneksi dan rilis — 21 Desember 2026
- Repository resmi: [heins14/grisan-universe](https://github.com/heins14/grisan-universe), branch Production: `main`.
- Integrasi GitHub ChatGPT kini terpasang pada akun pemilik repository `heins14`; akses baca/tulis telah berhasil diverifikasi melalui commit dokumentasi.
- Proyek Vercel yang dipakai tetap satu project dengan ID `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`; tidak membuat project duplikat.
- GitHub Actions run `50763015311` untuk commit `700e8c495b25f98f5554e1a8719cbbdfde2a2a73` lulus TypeScript check dan production build.
- Deployment Production dari commit arsip `229e1527dd2363905a3b8bfb1c60775c656848f8` telah berstatus READY; sumber Git dan SHA telah cocok.
- Preview otomatis tetap dinonaktifkan dan SSO Protection tidak diubah.


## Verifikasi Production terbaru — 21 Desember 2026
- Deployment: `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB`, status **READY**.
- Source: `heins14/grisan-universe`, branch `main`, commit `229e1527dd2363905a3b8bfb1c60775c656848f8`.
- Build Vercel berhasil: kompilasi Next.js, TypeScript, prerender 9 halaman, dan output deployment selesai.
- Alias yang dikonfirmasi Vercel: `mini-universe.vercel.app`, `grisan-universe-heins14-6684.vercel.app`, dan `grisan-universe-git-main-heins14-6684.vercel.app`.
- SSO Protection tetap aktif; domain tidak dibuka untuk publik.


## Status Racing — 21 Desember 2026
- Referensi gameplay: game dikejar macan.html di root repository.
- Kode Racing terbaru: commit 9bb6e43 (kecepatan 18, BOOST +9, lima gerbang dengan jeda 12 detik, dunia pause saat kuis, pengejar macan, tiga jenis rintangan, finish setelah segmen lari lanjutan, dan layout responsif).
- GitHub Actions run #318 SUCCESS untuk TypeScript dan production build.
- Production READY saat ini masih commit 318e9ea (unggahan referensi HTML). Deployment source kode terbaru ditolak Vercel dengan HTTP 402 api-deployments-free-per-day (>100 deployment harian; retry 24 jam), bukan kegagalan build/SSO. Dokumentasi Vercel menyebut batas Hobby 100 deployment/24 jam: https://vercel.com/docs/limits.
- Uji visual browser dan perangkat nyata belum dilakukan.


## Arah Racing — Grisan Circuit (22 Desember 2026)
Racing dialihkan dari runner bertema pengejaran menjadi balapan gokart. Lintasan diperlebar, kendaraan pemain dan dua rival AI ditampilkan, dan tombol jeda menghentikan dunia permainan. Mekanik kuis lima ronde, BOOST, koin, rintangan, finish, serta validasi/reward server dipertahankan. Perubahan berada di branch `feature/grisan-racing-redesign`; belum menjadi Production dan belum diuji visual di browser. Multiplayer antarpemain nyata masih pekerjaan lanjutan berbasis Supabase Realtime, bukan fitur yang sudah aktif.
