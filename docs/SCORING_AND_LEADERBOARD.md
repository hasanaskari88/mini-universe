# Sistem Poin dan Peringkat Grisan Universe

## Tujuan
Setiap akun pemain memiliki rekam jejak poin sendiri agar pengelola dapat mengevaluasi perkembangan. Identitas akun tetap individual; penggunaan akun bersama akan mencampurkan hasil beberapa anak.

## Struktur data
- `game_profiles.class_id` menghubungkan akun ke kelas.
- `game_classes.school_name` dan `game_classes.name` menyediakan pengelompokan sekolah dan kelas.
- `player_point_events` mencatat perubahan poin per aktivitas, bukan hanya menyimpan angka total yang bisa kehilangan riwayat.
- Total poin adalah jumlah `points_delta` seluruh event untuk satu pemain.
- `reference_key` opsional harus unik untuk mencegah hadiah yang sama tercatat dua kali.

## Tingkat peringkat
1. **Peringkat kelas:** jumlah poin pemain dalam kelas yang sama.
2. **Peringkat global:** jumlah poin seluruh pemain di Grisan Universe.
3. **Peringkat sekolah:** jumlah poin pemain dalam sekolah yang sama; dapat diperluas ke banyak sekolah.

## Aturan integritas
- Hanya server/game yang menulis event poin. Browser pemain hanya membaca riwayat miliknya sendiri.
- Poin positif untuk reward; koreksi dapat dicatat sebagai event negatif dengan alasan yang jelas, bukan mengedit/menghapus riwayat lama.
- Jangan pernah mengirim kunci jawaban CBT ke browser.
- Leaderboard hanya menampilkan nama tampilan, kelas/sekolah, dan poin; jangan tampilkan PIN, email internal, atau data sensitif.
- Peringkat diaktifkan setelah game pertama memberi event poin nyata.

## Status
Fondasi database dan ringkasan profil sudah tersedia. Belum ada sumber aktivitas permainan yang menghasilkan event; karena itu angka awal 0 dan halaman leaderboard belum diterbitkan.


## Sumber poin pertama — Dikejar Buto Ijo (21 Desember 2026)
- Game pertama yang menulis poin adalah Dikejar Buto Ijo.
- Hanya attempt yang selesai penuh yang menghasilkan event.
- Rumus reward: `10 × jumlah benar + floor(total boost / 10)`.
- BOOST diberikan hanya untuk jawaban benar; kecepatan respons memengaruhi boost.
- Pembuatan soal, validasi jawaban, dan penulisan event dilakukan di Edge Function `racing-game`.
- `reference_key = racing:<attempt-id>` mencegah event hadiah ganda.
- Leaderboard belum diterbitkan; perlu halaman baca agregat yang aman setelah uji alur akun.


## Papan peringkat — 21 Desember 2026
- Halaman pemain: `/leaderboard`, ditautkan dari Lounge.
- Tab: Global, Kelas saya, dan Sekolah saya.
- Edge Function `leaderboard` menghitung poin dari seluruh ledger dan mengembalikan maksimal 100 baris untuk tampilan.
- Hanya pemain terautentikasi yang dapat meminta data; informasi login dan UUID tidak diekspos.
- Fungsi telah dideploy versi 1 dengan JWT verification aktif. Uji browser menunggu akun pemain nyata.

**Verifikasi CI:** GitHub Actions run `50736870155` sukses untuk TypeScript check dan production build. Edge Function `leaderboard` versi 2 ACTIVE, `verify_jwt=true`. Uji browser dengan akun pemain nyata masih diperlukan.


## Admin sebagai peserta uji — 21 Desember 2026
- Admin dapat bermain Racing dari sesi admin yang sama.
- Poin hasil permainan masuk ke ledger profil admin sendiri dan ikut ranking global.
- Role admin tidak diturunkan atau diubah menjadi player.
- Ranking kelas/sekolah admin hanya tersedia jika admin memang memiliki penempatan kelas yang valid.

**Verifikasi admin:** akun admin dapat memperoleh poin pada profil sendiri dan tampil di global leaderboard. Akun admin saat ini belum terpasang ke kelas, sehingga tab Kelas saya/Sekolah saya akan memberi pesan bahwa penempatan kelas belum diatur.


## Peringkat berdasarkan permainan — 21 Desember 2026
- Papan peringkat kini memiliki kategori **Total Poin** dan **Dikejar Buto Ijo**, masing-masing tetap dapat dilihat dalam lingkup Global, Kelas, dan Sekolah.
- Total Poin tetap menjumlahkan seluruh event hadiah pada `player_point_events`.
- Dikejar Buto Ijo memakai hasil terbaik per akun dari attempt yang selesai: jumlah benar tertinggi, lalu poin BOOST, lalu waktu total tercepat. Jika semuanya sama, hasil yang lebih awal menjadi pembeda.
- Poin Racing dihitung dengan rumus yang sama seperti reward game: `10 × jumlah benar + floor(boost / 10)`. Durasi dihitung server dari `created_at` hingga `completed_at`.
- Agregasi membaca `racing_attempts` hanya melalui Edge Function dengan service role; tabel attempt tetap tertutup bagi browser.
- Kategori Time Attack dan Point Battle disiapkan sebagai arah pengembangan, tetapi belum ditampilkan sebagai mode aktif sebelum game dan sumber skornya tersedia.
- Edge Function `leaderboard` versi 5 ACTIVE dengan `verify_jwt=true`. Total soal pada leaderboard diperbarui menjadi lima untuk Dikejar Buto Ijo.
\n\n## Dikejar Buto Ijo — pembaruan 21 Desember 2026\n- Lima pos kuis perkalian per sesi.\n- Kelas 3: faktor 1–5; kelas 4: 1–10; kelas 5: 1–12; kelas 6: 2–15.\n- Nilai belajar dihitung dari jumlah benar × 20 (skala 100).\n- Reward server tetap memakai rumus `10 × jumlah benar + floor(total boost / 10)`.\n- Leaderboard game menampilkan hasil terbaik per akun dengan metrik lima soal, bukan delapan soal prototipe lama.\n