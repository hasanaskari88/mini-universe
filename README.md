# Mini Universe

**Educational Multiplayer World** — dunia virtual edukatif yang menggabungkan pembelajaran, eksplorasi, tantangan, dan interaksi antarpemain.

## Status
Tahap persiapan fondasi dokumentasi. Fitur aplikasi dan database Mini Universe belum diimplementasikan.

## Prinsip utama
- Aplikasi dan database Mini Universe terpisah dari CBT sumber.
- CBT hanya menjadi sumber bank soal melalui integrasi baca yang terkendali.
- Kunci jawaban dan validasi skor tetap berada di server.
- Pengembangan modular, bertahap, hemat biaya, dan terdokumentasi.
- Perubahan keputusan dan pekerjaan dicatat di `docs/`.

## Dokumentasi proyek
- [Arsip Induk](docs/PROJECT_MASTER.md) — rujukan utama proyek.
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

## Teknologi yang direncanakan
Next.js, React, TypeScript, Tailwind CSS, Three.js / React Three Fiber, Supabase, Vercel, serta layanan realtime yang ditambahkan pada fase multiplayer.

## Repository
https://github.com/hasanaskari88/mini-universe

## Aturan kontribusi
Baca Arsip Induk sebelum mengubah arsitektur atau lingkup. Setiap perubahan harus diuji dan dicatat. Jangan menaruh secret, token, password, atau kunci jawaban di repository maupun kode sisi klien.
