# Keputusan Starting Grid dan Realtime Room — 23 Desember 2026

## Tujuan
Menetapkan pilihan starting grid dan mekanisme pembaruan room sebelum menyusun kode final balapan bersama. Keputusan ini mempertahankan alur Login → Lounge/room → Grisan Circuit → lima soal → BOOST → finish/hasil, tanpa membuat engine atau sistem riwayat kedua.

## 1. Starting grid: tiga mode
Room nantinya menyediakan satu pilihan mode oleh host saat room dibuat (atau sebelum sesi dimulai):

1. **Kualifikasi room** — setiap pemain menjalankan satu kali kualifikasi khusus. Urutan grid ditentukan oleh jumlah jawaban benar terbanyak, waktu tersingkat, lalu pemutus seri stabil di server.
2. **Hasil balapan solo** — tidak perlu mengulang kualifikasi. Server mengambil hasil solo/practice yang sudah selesai dari `racing_attempts` untuk setiap pemain, lalu memilih hasil terbaik dengan aturan yang sama: benar terbanyak, waktu tersingkat, BOOST sebagai pemutus berikutnya, lalu waktu selesai/ID stabil. Attempt harus milik pemain tersebut, selesai, bukan attempt room, dan bukan race room lain.
3. **Acak** — server mengacak seluruh anggota yang ikut sesi dan menyimpan urutan tersebut pada `racing_attempts.grid_position` saat attempt race dibuat. Browser tidak menentukan posisi.

**Fallback mode hasil solo:** bila seorang pemain belum memiliki hasil solo yang sah, pemain tersebut ditempatkan melalui undian server setelah pemain yang memiliki hasil solo terurut. Dengan demikian sesi tetap dapat dimulai tanpa memaksa latihan/kualifikasi ulang. Fallback ini harus ditampilkan jelas pada roster sebelum host memulai.

Mode dipilih untuk satu sesi dan dikunci setelah sesi dimulai. Tidak ada pencampuran hasil yang dihitung browser.

## 2. Sumber data tetap satu
- `racing_rooms`: identitas room, host, status, kapasitas, mode grid, dan timestamp sesi yang sudah ada.
- `racing_room_players`: membership dan status siap.
- `racing_attempts`: practice solo, qualification bila dipilih, race resmi, jawaban, skor, durasi, dan `grid_position`.
- Tidak membuat tabel qualification, starting-grid, race-results, atau leaderboard paralel.
- Hasil solo diambil dari attempt `practice` yang sudah selesai dan `room_id IS NULL`; tidak menyalin atau mengubah histori lama.
- Pengurutan dan pengundian dilakukan server-side. `grid_position` pada attempt race menjadi snapshot urutan start sesi tersebut.

## 3. Pembaruan room tanpa polling agresif
Audit source Lounge saat ini menunjukkan roster room telah memakai private Supabase Realtime Broadcast `room_changed` untuk meminta browser mengambil snapshot terbaru melalui Edge Function. Chat juga memakai private Broadcast. Daftar room di browser sudah menyediakan tombol segarkan manual. Tidak perlu menambahkan interval polling berkala ke jalur ini.

Arah implementasi:
- **Normal:** event-driven melalui private Realtime channel; snapshot tetap dibaca dan divalidasi server melalui `racing-lobby`.
- **Cadangan:** tombol **Muat ulang room** yang dipicu pemain, termasuk saat Realtime terputus.
- **Koneksi gagal:** tampilkan status koneksi dan tombol manual; jangan membuat retry loop atau polling cepat.
- **Tidak ada polling per frame** dan tidak ada posisi kart yang ditulis ke PostgreSQL secara terus-menerus.
- Event hanya menjadi sinyal bahwa data berubah; event bukan sumber kebenaran dan browser tetap mengambil snapshot resmi.
- Saat race, pertukaran posisi kart menggunakan Broadcast berfrekuensi terbatas dan dibatasi pada room aktif; itu berbeda dari polling database. Frekuensi final ditentukan setelah prototipe diuji dan payload diukur.

## 4. Perlukah layanan realtime terpisah?
Belum. Supabase Realtime yang sudah terpasang cukup untuk roster, ready, dan event perubahan tahap awal. Memindahkan komunikasi ke layanan terpisah sekarang menambah konfigurasi, autentikasi, operasi, dan potensi dua sumber state. Cloudflare Durable Objects/layanan sejenis hanya dievaluasi bila uji nyata menunjukkan Supabase Realtime tidak memenuhi kebutuhan latency, jumlah peserta, atau batas kuota. Jika dievaluasi, layanan eksternal menangani state gerak sementara; PostgreSQL tetap menyimpan identitas room dan hasil final.

## 5. Aturan siap dan mulai
- Syarat minimum tetap dua pemain.
- Semua pemain yang akan ikut sesi harus siap; host tidak boleh memulai dengan peserta yang belum siap tanpa aturan eksplisit mengeluarkan peserta tersebut.
- Kelayakan siap mengikuti mode: kualifikasi selesai pada mode kualifikasi; hasil solo tersedia atau fallback undian diterima pada mode hasil solo; tidak ada syarat hasil pada mode acak.
- Server memvalidasi host, membership, status room, jumlah peserta, kesiapan, mode, dan urutan grid secara atomik.
- Countdown menggunakan `racing_rooms.started_at` yang sudah tersedia; tidak membuat timer/tabel baru.
- Race bersama belum dianggap selesai sampai host start, countdown, attempt race, grid, seluruh kart remote, reconnect, dan hasil akhir terhubung serta diuji dua akun.

## 6. Urutan implementasi paling sederhana
1. Tambahkan keputusan mode grid dan aturan fallback pada kontrak room/dokumentasi.
2. Perluas `racing-lobby` agar snapshot roster menampilkan mode dan status kelayakan sesuai mode.
3. Perluas validasi ready/host start secara server-side.
4. Saat host start, server menyusun grid dan membuat attempt race pada `racing_attempts`; gunakan `started_at` untuk countdown.
5. Hubungkan satu scene Grisan Circuit ke sesi race, lalu Broadcast snapshot gerak terbatas.
6. Tambahkan tombol manual refresh room dan indikator koneksi sebagai fallback.
7. Uji solo tidak berubah, lalu dua akun/perangkat; setelah stabil uji sampai 15 pemain.

## 7. Batas status saat ini
Dokumen ini adalah keputusan desain dan persiapan, bukan klaim fitur sudah diimplementasikan. Source saat ini masih menampilkan alur kualifikasi khusus dan belum memiliki mode solo-best/acak, host start, countdown bersama, grid 5×3 aktif, atau kart remote penuh. Belum ada migration/deploy untuk batch ini dan belum ada uji browser/multi-akun.


> **Catatan sinkronisasi 23 Desember 2026:** Dokumen ini menjadi arsip keputusan/implementasi tahap sebelumnya. Untuk kontrak final yang menyatukan mode qualification, solo-best, random, host start atomik, countdown, attempt race, scene remote, dan optimasi beban DB, ikuti [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Audit terpadu tersebut mengungguli bagian dokumen ini jika ada perbedaan. Status Production tetap belum menerapkan batch audit.
