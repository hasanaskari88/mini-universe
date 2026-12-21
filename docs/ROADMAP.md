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
Fokus aktif: uji pembuatan kelas, penempatan kelas pemain, PIN login pada kartu, tampilan profil dan riwayat poin. Setelah itu bangun satu permainan edukatif yang menulis event poin di server; leaderboard kelas/global/sekolah mengikuti setelah data aktivitas tersedia. Setelah alur akun terverifikasi, lanjutkan ke satu game edukatif yang memakai cache soal CBT baca-saja. Multiplayer penuh tetap tahap lanjutan; panel admin tetap terlindungi.

Perubahan urutan harus dicatat di [DECISIONS.md](DECISIONS.md) dan [Arsip Induk](PROJECT_MASTER.md).


## Pembaruan alur akun
Panel admin kini menerima daftar massal hingga 100 pemain (format kode | nama), membuat password sementara otomatis, menampilkan hasil sukses/gagal per baris, menyediakan pencarian pemain, dan mencetak kartu secara massal. Jika kartu hilang, admin melakukan reset untuk menerbitkan password baru; password lama tidak bisa ditampilkan kembali. Uji browser/printer dan login kredensial hasil kartu masih harus dilakukan.


## Kelas dan rekam jejak pemain
- [x] Tabel kelas dengan label sekolah, relasi kelas pada profil, serta pengelolaan kelas/penempatan pemain dari panel admin.
- [x] Ledger riwayat poin append-only dan tampilan total + riwayat per akun.
- [x] PIN numerik acak 8 digit untuk akun pemain baru/reset; password akun admin tidak diubah.
- [ ] Uji admin membuat kelas, membuat pemain dalam kelas, memindahkan kelas, dan cetak kartu.
- [ ] Implementasikan game pertama sebagai sumber event poin; setelah itu aktifkan peringkat kelas, global, dan sekolah.
