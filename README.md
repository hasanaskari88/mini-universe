# Mini Universe

![Mini Universe CI](https://github.com/hasanaskari88/mini-universe/actions/workflows/ci.yml/badge.svg)

**Educational Multiplayer World** — dunia virtual edukatif yang menggabungkan pembelajaran, eksplorasi, tantangan, dan interaksi antarpemain.

## Status
Fondasi aplikasi Next.js telah lolos pemeriksaan TypeScript dan production build melalui GitHub Actions. Deployment Preview awal di Vercel berstatus READY dan halaman utama mengembalikan HTTP 200.\n\n**Preview (memerlukan akses Vercel tim):** https://mini-universe-i7lvq9pqs-heins14-6684.vercel.app\n\nDeployment otomatis dari branch `main` dinonaktifkan; Vercel SSO Protection aktif untuk semua target. Belum ada peluncuran publik.

## Prinsip utama
- Aplikasi dan database Mini Universe terpisah dari CBT sumber.
- CBT hanya menjadi sumber bank soal melalui integrasi baca yang terkendali.
- Kunci jawaban dan validasi skor tetap berada di server.
- Pengembangan modular, bertahap, hemat biaya, dan terdokumentasi.
- Perubahan keputusan dan pekerjaan dicatat di `docs/`.

## Dokumentasi proyek
- [Arsip Induk](docs/PROJECT_MASTER.md) — rujukan utama proyek.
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
Next.js, React, TypeScript, dan Tailwind CSS. Integrasi Supabase, CBT, dan layanan realtime akan ditambahkan pada fase berikutnya setelah kebutuhan dan konfigurasi diverifikasi.

## Repository
https://github.com/hasanaskari88/mini-universe

## Aturan kontribusi
Baca Arsip Induk sebelum mengubah arsitektur atau lingkup. Setiap perubahan harus diuji dan dicatat. Jangan menaruh secret, token, password, atau kunci jawaban di repository maupun kode sisi klien.
