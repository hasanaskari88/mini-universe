# Grisan Universe

![Grisan Universe CI](https://github.com/hasanaskari88/mini-universe/actions/workflows/ci.yml/badge.svg)

**Educational Multiplayer World** — dunia virtual edukatif yang menggabungkan pembelajaran, eksplorasi, tantangan, dan interaksi antarpemain.

## Status
Fondasi Next.js, homepage Grisan Universe, pemilih empat tema, dan animasi CSS ringan disatukan pada branch main. Setiap perubahan pada main menjalankan GitHub Actions untuk pemeriksaan TypeScript dan production build, kemudian satu deployment Vercel Production. Preview deployment dinonaktifkan untuk menghindari deployment ganda. Deployment Production tetap dilindungi Vercel SSO; belum menjadi peluncuran publik.

## Prinsip utama
- Aplikasi dan database Grisan Universe terpisah dari CBT sumber.
- CBT hanya menjadi sumber bank soal melalui integrasi baca yang terkendali.
- Kunci jawaban dan validasi skor tetap berada di server.
- Pengembangan modular, bertahap, hemat biaya, dan terdokumentasi.
- Setiap perubahan kode dan keputusan dicatat di docs/.

## Dokumentasi proyek
- [Arsip Induk](docs/PROJECT_MASTER.md) — rujukan utama proyek.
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
Next.js, React, TypeScript, Tailwind CSS, dan CSS Animation. Supabase, integrasi CBT, Three.js, serta layanan realtime ditambahkan pada fase berikutnya setelah kebutuhan, keamanan, kuota, dan biaya diverifikasi.

## Repository
https://github.com/hasanaskari88/mini-universe

## Aturan kontribusi
Periksa Arsip Induk sebelum mengubah arsitektur atau lingkup. Setiap perubahan pada main akan dideploy ke Production; tinjau diff sebelum commit dan pastikan CI berhasil. Jangan menaruh secret, token, password, atau kunci jawaban di repository maupun kode sisi klien.