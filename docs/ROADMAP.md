# Roadmap

| Fase | Fokus | Status |
|---|---|---|
| 0 | Perencanaan, audit CBT, arsitektur, keamanan, dokumentasi | Berjalan |
| 1 | Repository, Next.js, desain dasar, Supabase terpisah, autentikasi | Supabase terpisah dan tabel profil dasar selesai; helper SSR tersedia; alur autentikasi/UI dan provisioning akun masih berjalan |
| 2 | Profil, avatar, XP, level, koin, inventory | Belum dimulai |
| 3 | API baca CBT, sinkronisasi, cache, validator server | Belum dimulai |
| 4 | Satu game edukatif dan reward | Belum dimulai |
| 5 | Room realtime, Battle Arena, load test 20–100 pemain | Belum dimulai |
| 6 | Adventure World, event, leaderboard, sosial, moderasi | Belum dimulai |

## Fokus aktif
Fokus aktif: selesaikan fondasi akun/profil pemain dengan model akun yang aman untuk pengguna usia sekolah, lalu uji autentikasi dan RLS. Proyek Supabase Grisan sudah dibuat dan migration profil dasar diterapkan. Setelah akun stabil, lanjutkan sinkronisasi soal CBT baca-saja. Jangan melompat ke multiplayer sebelum game edukatif pertama tervalidasi.

Perubahan urutan harus dicatat di [DECISIONS.md](DECISIONS.md) dan [Arsip Induk](PROJECT_MASTER.md).
