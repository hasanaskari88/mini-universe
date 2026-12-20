# Roadmap

| Fase | Fokus | Status |
|---|---|---|
| 0 | Perencanaan, audit CBT, arsitektur, keamanan, dokumentasi | Berjalan |
| 1 | Repository, Next.js, desain dasar, Supabase terpisah, autentikasi | Supabase terpisah, tabel profil dasar, helper SSR, UI login kode pemain, profil dasar, RLS read-only, role admin, panel dasar, dan bootstrap pengelola pertama selesai; uji login/logout browser dan provisioning akun siswa masih berjalan |
| 2 | Profil, avatar, XP, level, koin, inventory | Belum dimulai |
| 3 | API baca CBT, sinkronisasi, cache, validator server | Belum dimulai |
| 4 | Satu game edukatif dan reward | Belum dimulai |
| 5 | Room realtime, Battle Arena, load test 20–100 pemain | Belum dimulai |
| 6 | Adventure World, event, leaderboard, sosial, moderasi | Belum dimulai |

## Fokus aktif
Fokus aktif: uji login/logout akun admin dan akses /admin melalui browser. Setelah berhasil, bangun provisioning akun pemain dan reset password melalui fungsi server terproteksi. UI login/profil dan penguncian RLS sudah tersedia. Setelah akun stabil, lanjutkan sinkronisasi soal CBT baca-saja. Jangan melompat ke multiplayer sebelum game edukatif pertama tervalidasi.

Perubahan urutan harus dicatat di [DECISIONS.md](DECISIONS.md) dan [Arsip Induk](PROJECT_MASTER.md).
