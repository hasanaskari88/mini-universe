# Grisan Universe

**Grisan Universe** adalah dunia permainan edukatif untuk anak. Lounge menjadi ruang tunggu/dunia 3D; **Grisan Circuit** adalah balapan kart edukatif.

## Status terverifikasi — 22 Desember 2026
- Repository: `heins14/grisan-universe`, branch `main`.
- HEAD source/avatar saat ini: `3363f99ec5ce2c2b491dd963e265ea26485b63b6`.
- Stack aktif: Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
- Login kode pemain, profil, panel admin/pengelolaan peserta, kelas, kartu login, leaderboard, dan Lounge tersedia di kode.
- Lounge room-first: daftar room, kode undangan, roster, ready/unready, host transfer, leave, dan chat sementara yang divalidasi server.
- Grisan Circuit tetap **solo dengan rival AI lokal**: tiga lajur, lima soal server, BOOST, pause, finish, dan reward ledger atomik.
- Avatar Studio memakai kartu visual dan swatch warna, gaya karakter maskulin/feminin, 7 model rambut, 4 model pakaian, dan 10 aksesori. Preview dan Lounge memakai builder 3D bersama. Migration avatar studio sudah diterapkan dan diverifikasi pada 3 profil.
- GitHub Actions #352 untuk commit `3363f99` masih menunggu hasil TypeScript check dan production build.
- Deployment Production untuk Avatar Studio belum dinyatakan siap; tunggu CI sukses dan cocokkan deployment SHA.

- Uji browser nyata, simpan/muat ulang avatar, dua akun, isolasi Realtime, gameplay end-to-end, dan performa perangkat masih pending.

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
