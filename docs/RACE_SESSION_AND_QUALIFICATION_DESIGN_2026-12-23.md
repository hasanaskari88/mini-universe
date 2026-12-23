# Desain Sesi Balapan Room dan Kualifikasi — Revisi Integrasi 23 Desember 2026

## Prinsip integrasi
Rancangan ini melengkapi game yang sudah ada. Tidak membuat racing engine kedua, tabel skor paralel, atau sistem attempt yang terpisah. Solo practice tetap berjalan dengan alur, soal, BOOST, lima gate, dan penyelesaian yang sekarang.

## Sumber data tunggal
Gunakan tabel yang sudah ada:
- `racing_rooms`: lifecycle room (`waiting/starting/racing/finished/cancelled`) dan `started_at` sebagai waktu countdown bersama.
- `racing_room_players`: membership dan status siap.
- `racing_attempts`: satu-satunya sumber attempt, jawaban, skor, BOOST, status, dan hasil race. Tambahkan konteks opsional ke baris yang sama: `room_id` nullable, `attempt_type` (`practice/qualification/race`), `grid_position` nullable, dan `elapsed_ms` nullable.
- `game_profiles`: identitas pemain stabil; nama tampilan bukan primary identity.

Jangan membuat `racing_room_qualifications` atau `racing_room_results` sebagai tabel baru. Hasil kualifikasi dan race diturunkan dari `racing_attempts` yang sudah ada. Leaderboard dan riwayat tetap membaca sumber data yang sama.

## Titik integrasi UI yang sudah diaudit
- Tombol dari Lounge saat ini mengarah ke `/racing` tanpa room ID.
- Halaman `/racing` memanggil action `start` tanpa konteks room; ini memang masih mode solo.
- Batch multiplayer harus menambahkan konteks room secara eksplisit tanpa mengubah perilaku default solo. Jangan membuat halaman atau tombol race kedua yang terpisah.

## Batasan untuk mencegah bentrok
1. Attempt lama tanpa `room_id` diperlakukan sebagai `practice`; histori yang ada tidak diubah.
2. Solo practice tetap memakai action `start/answer/fail` yang sekarang. Parameter room hanya opsional dan divalidasi di server.
3. Kualifikasi dan race memakai fungsi/aturan soal, timer jawaban, BOOST, serta penyelesaian attempt yang sama. Jangan menduplikasi rumus skor atau membuat endpoint answer kedua.
4. Unique partial index pada `(room_id, player_id, attempt_type)` hanya untuk attempt room agar satu kualifikasi dan satu race per pemain per room. Pertahankan unique active attempt per player yang sudah ada.
5. Validasi membership, host, room status, dan urutan ronde dilakukan di server. Client tidak boleh menentukan skor, durasi resmi, grid position, atau hasil final.
6. Gunakan `racing_rooms.started_at` untuk countdown; jangan menambah timer room kedua.
7. Tidak ada penulisan koordinat kart per frame ke database. Data room dikirim hanya setelah event soal/checkpoint tervalidasi. Hindari loop polling rapat.

## Alur lengkap yang menyatu
1. Login → Lounge/room (maksimum 15 anggota).
2. Setiap anggota menjalani satu attempt kualifikasi gratis melalui scene Grisan Circuit yang sama.
3. Server mengurutkan attempt kualifikasi dari poin, jumlah benar, durasi server, lalu ID pemain sebagai tie-break stabil.
4. Host dapat memulai bila minimal dua anggota siap dan sudah memenuhi syarat kualifikasi. Server menetapkan posisi grid serta `started_at`.
5. Semua peserta memakai countdown server yang sama.
6. Setiap peserta menjalani lima gate/soal pada engine yang sama. BOOST dan jawaban tetap diproses oleh `racing-game`.
7. Hasil akhir tersimpan sebagai attempt bertipe `race` di `racing_attempts`; leaderboard/riwayat mengambilnya dari sana.

## Rancangan grid dan scene
- Kapasitas 15 adalah kapasitas room/lobby, bukan bukti bahwa 15 kart sudah tampil di lintasan.
- Geometri jalan yang diperlebar dan tiga lane adalah perubahan visual yang sudah masuk source audit.
- Grid 5 baris × 3 kolom adalah rancangan awal. Koordinat, jarak antarbaris, kamera, dan visual 15 kart harus diuji sebelum dianggap final.
- Scene saat ini masih menampilkan kart lokal dan dua rival AI; belum menampilkan 14 pemain room. Jangan menambahkan 15 kart sampai data session/grid tersedia.

## Sinkronisasi gerak hemat
Broadcast hanya untuk perubahan progres yang sudah tervalidasi (misalnya ronde selesai, BOOST, finish). Interpolasi visual terjadi di klien. Broadcast bukan sumber skor. Jika pesan hilang, server snapshot dari room dan attempts adalah sumber kebenaran.

## Implementasi sebagai satu batch
Migration + RPC/Edge Function + UI room/kualifikasi/countdown/grid/hasil + scene remote karts harus dikembangkan sebagai satu rangkaian terintegrasi. CI TypeScript dan Deno wajib lulus. Setelah itu lakukan uji dua akun terlebih dahulu, baru uji kapasitas 15 akun. Jangan tampilkan tombol start bersama sebelum seluruh alur siap.

## Belum dilakukan
Belum ada migration room-session yang diterapkan, multiplayer race session, grid 15 kart, countdown bersama, Broadcast progres, uji browser, atau uji dua/15 akun. Migration kapasitas 15 dan PIN massal juga masih menunggu rilis terkoordinasi; tidak ada perubahan Production dari batch ini.


## Implementasi fondasi terbaru — 23 Desember 2026
Tahap kualifikasi room mulai dihubungkan pada source audit: Lounge meneruskan `roomId` dan kelas ke halaman Grisan Circuit; `racing-game` memvalidasi membership/status/kelas; satu kualifikasi per pemain-room disimpan pada `racing_attempts` melalui kolom `room_id` dan `attempt_type`. Riwayat lama menjadi `practice`; solo tetap tidak berubah. Ini belum menjalankan race bersama atau menentukan grid. Detail perubahan dan pengujian wajib ada di [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md).
