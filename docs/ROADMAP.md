# Roadmap

| Fase | Fokus | Status |
|---|---|---|
| 0 | Perencanaan, audit CBT, arsitektur, keamanan, dokumentasi | Berjalan |
| 1 | Repository, Next.js, desain dasar, Supabase terpisah, autentikasi | Login kode pemain, akun admin, profil, dan provisioning akun pemain melalui panel admin tersedia; pengujian end-to-end lintas role masih berjalan |
| 2 | Profil, avatar, XP, level, koin, inventory | Pengaturan nama dan avatar profil sudah tersedia; penyimpanan progres, XP, level, koin, dan inventory belum dimulai |
| 3 | API baca CBT, sinkronisasi, cache, validator server | Belum dimulai |
| 4 | Satu game edukatif dan reward | Belum dimulai |
| 5 | Room realtime, Battle Arena, load test 20–100 pemain | Belum dimulai |
| 6 | Adventure World, event, leaderboard, sosial, moderasi | Belum dimulai |

## Fokus aktif
Fokus aktif: uji pembuatan akun pemain, login pemain, dan penolakan akses admin untuk role player. Setelah alur akun terverifikasi, lanjutkan ke satu game edukatif yang memakai cache soal CBT baca-saja. Multiplayer penuh tetap tahap lanjutan; panel admin tetap terlindungi.

Perubahan urutan harus dicatat di [DECISIONS.md](DECISIONS.md) dan [Arsip Induk](PROJECT_MASTER.md).


## Pembaruan alur akun
Panel admin kini membuat password sementara otomatis dan menyediakan kartu login cetak. Jika kartu hilang, admin melakukan reset untuk menerbitkan password baru; password lama tidak bisa ditampilkan kembali. Uji browser/printer dan login kredensial hasil kartu masih harus dilakukan.
