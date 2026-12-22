# Grisan Universe

**Grisan Universe** adalah dunia permainan edukatif untuk anak. Lounge menjadi ruang tunggu/dunia 3D; **Grisan Circuit** adalah balapan kart edukatif.

## Status terverifikasi — 22 Desember 2026
- Repository: `heins14/grisan-universe`, branch `main`.
- HEAD source/avatar saat ini: `c27d0374775fc30b9ad905d602521ab1e5dea04d`.
- Stack aktif: Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
- Login kode pemain, profil, panel admin/pengelolaan peserta, kelas, kartu login, leaderboard, dan Lounge tersedia di kode.
- Lounge room-first: daftar room, kode undangan, roster, ready/unready, host transfer, leave, dan chat sementara yang divalidasi server.
- Grisan Circuit tetap **solo dengan rival AI lokal**: tiga lajur, lima soal server, BOOST, pause, finish, dan reward ledger atomik.
- Avatar Studio memakai kartu visual dan swatch warna, gaya karakter maskulin/feminin, 7 model rambut, 4 model pakaian, dan 10 aksesori. Preview dan Lounge memakai builder 3D bersama. Migration avatar studio sudah diterapkan dan diverifikasi pada 3 profil.
- GitHub Actions #354 untuk commit `c27d037` SUCCESS (TypeScript check dan production build).
- Vercel Production `dpl_6WMt6pan4yKJYd2spT6MjndacZLF` READY untuk source SHA `c27d0374775fc30b9ad905d602521ab1e5dea04d`.

- Migration avatar studio sudah diterapkan dan diverifikasi pada 3 profil. Uji browser nyata, simpan/muat ulang, dan pemeriksaan visual perangkat masih pending.

## Batas produk yang wajib dijaga
- Alur: Login → Lounge/room → Grisan Circuit solo dengan AI rival → lima soal → BOOST → finish/hasil → leaderboard.
- Room/ready bukan multiplayer race. Countdown bersama, race session, dan sinkronisasi posisi kart lintas perangkat belum tersedia.
- Integrasi bank soal CBT sumber masih belum aktif; database Grisan tetap terpisah.
- Target 20–100 pemain adalah sasaran uji, bukan kapasitas terbukti.
- Jangan menyimpan posisi kart per frame ke PostgreSQL atau menambah layanan/dependensi tanpa kebutuhan terukur.

## Fokus berikutnya
1. Selesaikan Avatar Studio: CI, satu deployment Production, lalu uji simpan/muat ulang dan konsistensi Lounge.
2. Perbaiki temuan visual avatar yang terbukti pada browser desktop/ponsel.
3. Setelah avatar dinyatakan selesai, baru kembali ke gameplay.

## Dokumentasi
[Avatar Studio](docs/AVATAR_STUDIO_2026-12-22.md) · [Arsip Induk](docs/PROJECT_MASTER.md) · [Audit Kode](docs/CODE_AUDIT_2026-12-22.md) · [Rekonsiliasi Status](docs/STATE_RECONCILIATION_2026-12-22.md) · [Arsitektur](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API](docs/API.md) · [Keamanan](docs/SECURITY.md) · [Grisan Circuit](docs/GRISAN_CIRCUIT.md) · [Roadmap](docs/ROADMAP.md) · [Pengujian](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Log](docs/DEVELOPMENT_LOG.md) · [Keputusan](docs/DECISIONS.md)
