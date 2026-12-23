# Desain Sesi Balapan Room dan Kualifikasi — 23 Desember 2026

## Tujuan
Memungkinkan 2–15 pemain dari satu Lounge mengikuti kualifikasi gratis, memperoleh posisi starting grid dari hasil kualifikasi, lalu menjalani satu sesi Grisan Circuit bersama. Alur utama tetap Login → Lounge → Kualifikasi/Grisan Circuit → lima soal → BOOST → finish/hasil → leaderboard.

## Pilihan arsitektur paling ringan
Gunakan satu room sebagai satu event balapan. Jangan membuat server game terpisah dan jangan menulis posisi kart ke database setiap frame.

- `racing_rooms` sudah memiliki status `waiting/starting/racing/finished/cancelled` dan kolom `started_at`; gunakan lifecycle ini sebagai sumber waktu sesi.
- Tambahkan identitas room dan jenis attempt pada `racing_attempts`: `room_id`, `attempt_type` (`practice/qualification/race`), `grid_position`, dan `elapsed_ms`.
- Tambahkan tabel `racing_room_qualifications` dengan unique `(room_id, player_id)`. Satu pemain hanya memperoleh satu kualifikasi gratis dalam satu room. Catat attempt, skor, jawaban benar, BOOST, durasi server, dan waktu selesai.
- Tambahkan tabel `racing_room_results` dengan unique `(room_id, player_id)` untuk hasil race final dan waktu finish dari server.
- Solo practice yang sudah berjalan tetap memakai endpoint dan alur sekarang; perubahan hanya aktif jika request terikat ke room.

## Urutan permainan
1. Pemain bergabung ke room berkapasitas maksimum 15.
2. Setiap pemain menjalani satu kualifikasi gratis. Server menolak kualifikasi kedua untuk pemain yang sama di room itu.
3. Starting grid disusun server dari hasil kualifikasi: skor tertinggi lebih depan; jika sama, jumlah jawaban benar lebih tinggi; berikutnya durasi lebih singkat; terakhir player ID sebagai tie-break stabil.
4. Host hanya dapat memulai jika minimal dua anggota ada di room dan seluruh anggota yang ikut sudah siap serta memiliki hasil kualifikasi. Tidak ada peserta yang diam-diam tertinggal dari sesi.
5. Server mengubah room ke `starting` dan menetapkan `started_at` beberapa detik ke depan. Semua klien memakai timestamp yang sama untuk countdown.
6. Setelah countdown, peserta menjalankan lima soal yang sama tingkat kesulitannya; setiap attempt terikat ke room dan posisi grid. Server memvalidasi jawaban, BOOST, dan finish.
7. Server menyimpan hasil akhir dan memperbarui room menjadi `finished` setelah peserta race menyelesaikan sesi atau aturan batas waktu berakhir.

## Sinkronisasi ringan, bukan frame-by-frame
- Posisi kart lokal dihitung oleh browser seperti sekarang.
- Server mengirim Broadcast hanya setelah jawaban/checkpoint tervalidasi: player ID, round/progress, BOOST, dan status finish. Jangan kirim jawaban benar atau data rahasia soal.
- Klien menginterpolasi posisi avatar/kart lain di antara checkpoint. Tidak ada penulisan koordinat per frame ke database.
- Database menulis attempt ketika dimulai, setiap jawaban (maksimal lima), dan hasil akhir. Ini menjaga beban tetap kecil dan hasil tetap server-authoritative.
- Jika Broadcast terputus, klien memuat ulang snapshot room/results melalui Edge Function; jangan mengandalkan pesan realtime sebagai satu-satunya sumber kebenaran.

## Aturan hasil dan ketahanan
- Skor kualifikasi memakai rumus poin game yang sudah berlaku (`correct_count * 10 + floor(boost / 10)`); durasi server menjadi tie-break, bukan angka yang dikirim browser.
- Satu unique qualification per pemain/room menjadi pengaman dari refresh atau klik berulang.
- Satu unique race attempt dan satu unique result per pemain/room mencegah hasil ganda.
- Semua perubahan status, penentuan peserta, start timestamp, dan final result dijalankan melalui Edge Function/RPC dengan validasi host, membership, status, dan waktu server.
- Keluar room setelah status `starting` atau `racing` tidak boleh menghapus hasil; tetapkan status disconnect/timeout dan lanjutkan sesi peserta lain.

## Batas implementasi
Belum dibuat atau diterapkan. Ini adalah desain sebelum perubahan database dan Edge Functions. Implementasi harus dilakukan sebagai satu batch: migration, RPC/Edge Function, UI kualifikasi + countdown + grid + hasil room, lalu CI dan uji dua akun/15 akun. Jangan menampilkan tombol mulai bersama sebelum seluruh alur ini tersedia.

## Mengapa ini dipilih
Lebih sederhana dan hemat dibanding sinkronisasi posisi kart setiap frame atau server game khusus. Tetap mempertahankan tujuan balapan bersama, starting grid berdasarkan kualifikasi, lima soal, BOOST, dan hasil yang dapat dipercaya. Gerakan kart lain diperhalus dari checkpoint tervalidasi, bukan disimpan terus-menerus.
