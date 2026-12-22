# Grisan Universe

**Grisan Universe** adalah dunia permainan edukatif untuk anak. Lounge menjadi ruang tunggu/dunia 3D; **Grisan Circuit** adalah balapan kart edukatif.

## Status terverifikasi — 22 Desember 2026
- Repository: `heins14/grisan-universe`, branch `main`.
- HEAD arsip saat ini: `ecde0f2347fe99da21ea7fcf2d68db0295f543d4`.
- Stack aktif: Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
- Login kode pemain, profil, panel admin/pengelolaan peserta, kelas, kartu login, leaderboard, dan Lounge tersedia di kode.
- Lounge room-first: daftar room, kode undangan, roster, ready/unready, host transfer, leave, dan chat sementara yang divalidasi server.
- Grisan Circuit tetap **solo dengan rival AI lokal**: tiga lajur, lima soal server, BOOST, pause, finish, dan reward ledger atomik.
- Kustomisasi avatar tersimpan di `game_profiles.avatar_config`; editor Profil menyediakan pratinjau 3D, Acak, dan Atur ulang. Fallback WebGL tersedia.
- GitHub Actions #348 untuk commit `c469e3d` SUCCESS (TypeScript check dan production build). Commit HEAD `ecde0f2` sesudahnya hanya dokumentasi.
- Vercel Production terakhir yang terkonfirmasi READY adalah deployment `dpl_FyKmppx4qTVHMmxDLhaszuEjjm5p` untuk commit `9d500ec`. Fallback WebGL dan arsip setelahnya belum terbukti terpasang di Production.
- Percobaan deployment manual terakhir ditolak Vercel dengan HTTP 402 karena batas penggunaan deployment; bukan kegagalan build.
- Uji browser nyata, simpan/muat ulang avatar, dua akun, isolasi Realtime, gameplay end-to-end, dan performa perangkat masih pending.

## Batas produk yang wajib dijaga
- Alur: Login → Lounge/room → Grisan Circuit solo dengan AI rival → lima soal → BOOST → finish/hasil → leaderboard.
- Room/ready bukan multiplayer race. Countdown bersama, race session, dan sinkronisasi posisi kart lintas perangkat belum tersedia.
- Integrasi bank soal CBT sumber masih belum aktif; database Grisan tetap terpisah.
- Target 20–100 pemain adalah sasaran uji, bukan kapasitas terbukti.
- Jangan menyimpan posisi kart per frame ke PostgreSQL atau menambah layanan/dependensi tanpa kebutuhan terukur.

## Fokus berikutnya
1. Selesaikan rekonsiliasi arsip dan catat temuan audit.
2. Periksa satu kali lagi CI dan status deployment berdasarkan SHA.
3. Setelah deployment kuota memungkinkan, lakukan satu deployment Production dari `main`.
4. Uji browser: editor avatar, dua akun/room, satu sesi balapan penuh, desktop dan ponsel.
5. Jangan mulai fitur multiplayer kart sebelum fondasi ini lolos uji dasar.

## Dokumentasi
[Arsip Induk](docs/PROJECT_MASTER.md) · [Audit Kode](docs/CODE_AUDIT_2026-12-22.md) · [Rekonsiliasi Status](docs/STATE_RECONCILIATION_2026-12-22.md) · [Arsitektur](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API](docs/API.md) · [Keamanan](docs/SECURITY.md) · [Grisan Circuit](docs/GRISAN_CIRCUIT.md) · [Roadmap](docs/ROADMAP.md) · [Pengujian](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Log](docs/DEVELOPMENT_LOG.md) · [Keputusan](docs/DECISIONS.md)
