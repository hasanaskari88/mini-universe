# Grisan Universe

![Grisan Universe CI](https://github.com/heins14/grisan-universe/actions/workflows/ci.yml/badge.svg)

**Grisan Universe** adalah dunia permainan edukatif. Lounge menjadi ruang tunggu 3D, sedangkan **Grisan Circuit** adalah game balap kart dengan tantangan matematika.

## Status proyek
- Repository aktif: `heins14/grisan-universe`, branch `main`.
- Aplikasi: Next.js, TypeScript, Three.js, dan Supabase.
- Login kode pemain, profil, panel admin, kelas, kartu login, leaderboard, dan lounge sudah tersedia pada kode.
- Grisan Circuit menggunakan kart pemain, dua rival AI lokal, tiga lajur, rintangan, koin, lima soal matematika, BOOST, jeda, dan finish.
- Soal dibuat dan diperiksa di Supabase Edge Function. Jawaban benar tidak dikirim ke browser; reward dicatat di ledger server dengan idempotency.
- Rival AI bukan multiplayer online. Lounge Presence hanya menunjukkan pemain online; posisi balap lintas perangkat belum disinkronkan.
- Integrasi bank soal CBT sumber belum aktif; soal Grisan Circuit saat ini dibuat oleh server Grisan Universe.

## Prinsip
- Aplikasi dan database Grisan Universe terpisah dari CBT sumber.
- Kunci jawaban dan reward tetap di server.
- Hindari polling berulang, retry tanpa batas, dan deployment kecil berulang.
- Arsip perubahan dan keputusan dipelihara bersama kode.

## Dokumentasi
- [Arsip Induk](docs/PROJECT_MASTER.md)
- [Rancangan Grisan Circuit](docs/GRISAN_CIRCUIT.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Panduan pengembangan](docs/DEVELOPMENT_SETUP.md)
- [Arsitektur](docs/ARCHITECTURE.md)
- [Database](docs/DATABASE.md)
- [API](docs/API.md)
- [Keamanan](docs/SECURITY.md)
- [Pengujian](docs/TESTING.md)
- [Roadmap](docs/ROADMAP.md)
- [Log pengembangan](docs/DEVELOPMENT_LOG.md)
- [Changelog](docs/CHANGELOG.md)
- [Masalah diketahui](docs/KNOWN_ISSUES.md)

## Verifikasi dan rilis
GitHub Actions menjalankan TypeScript check dan production build. Hasil CI hanya membuktikan pemeriksaan kode/build, bukan pengujian visual atau gameplay di browser. Deployment Production harus diverifikasi terhadap commit yang tepat sebelum disebut live. Paket Vercel Hobby memiliki batas deployment harian; karena itu perubahan harus dikumpulkan dalam satu batch.

## Repository
https://github.com/heins14/grisan-universe
