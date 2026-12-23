# Implementasi Kualifikasi Room — 23 Desember 2026

## Tujuan batch
Menghubungkan portal Lounge ke halaman Grisan Circuit yang sama untuk menjalankan satu kali kualifikasi per pemain per room. Ini adalah tahap fondasi sesi bersama, bukan klaim bahwa balapan multiplayer sudah selesai.

## Perubahan source pada branch audit
- `src/types/database.ts` diselaraskan dengan kolom dan relasi attempt room yang baru.
- Migration `20261223023000_add_room_context_to_racing_attempts.sql` menambahkan `room_id`, `attempt_type`, `grid_position`, dan `elapsed_ms` ke `racing_attempts` yang sudah ada.
- Riwayat lama tetap dipertahankan dan otomatis bertipe `practice`.
- Unique partial index mencegah lebih dari satu attempt `qualification` atau `race` untuk pemain yang sama pada room yang sama. Attempt gagal tetap menghabiskan kesempatan kualifikasi satu kali.
- Edge Function `racing-game` tetap menjadi satu-satunya endpoint start/answer/fail. Action `start` menerima `roomId` opsional, memvalidasi room masih menunggu, kelas cocok, dan pemain merupakan anggota room.
- Tanpa `roomId`, perilaku latihan solo tetap seperti sebelumnya.
- Portal dan tombol Lounge membawa `roomId` serta kelas room ke halaman `/racing`; tidak dibuat halaman atau engine kedua.
- Halaman balap menampilkan mode kualifikasi dan kembali ke Lounge setelah hasil/attempt gagal.
- `racing-lobby` membaca hasil kualifikasi dari `racing_attempts` yang sama dan menampilkannya pada roster: status, jumlah benar, dan waktu selesai.
- Roster mengurutkan hasil kualifikasi secara deterministik: jumlah jawaban benar terbanyak, waktu tercepat, lalu ID pemain sebagai pemutus seri; peringkat ditampilkan sebagai dasar starting grid, bukan grid balap yang sudah aktif.
- Tombol `SAYA SIAP` hanya aktif setelah kualifikasi selesai; Edge Function `racing-lobby` memvalidasi syarat yang sama di server.
- `racing-game` mengirim broadcast `room_changed` setelah kualifikasi selesai/gagal agar roster pemain lain ikut diperbarui tanpa polling cepat.
- Migration `20261223030000_record_racing_attempt_elapsed_time.sql` menyimpan durasi resmi pada `racing_attempts.elapsed_ms` ketika attempt selesai, untuk dasar pemeringkatan kualifikasi.

## Batas yang belum boleh dianggap selesai
- Status siap kini terkunci sampai kualifikasi selesai; belum ada host start yang memulai race bersama.
- Peringkat kualifikasi sudah dihitung dan ditampilkan; belum dipetakan ke starting grid 5×3 atau posisi kart dalam scene.
- Belum ada host start, countdown bersama, status room `starting/racing/finished`, remote kart, atau hasil race bersama.
- Scene masih memvisualisasikan kart lokal dan dua rival AI; belum menampilkan 14 peserta room.
- Migration kapasitas 15 yang sudah ada di source belum diterapkan ke database aktif.
- Migration konteks attempt, durasi, dan kapasitas 15 serta Edge Function source belum diterapkan/deploy ke Supabase.
- Belum ada deploy Vercel, browser test, dua akun, atau uji 15 akun.

## Validasi wajib sebelum rilis
1. Jalankan CI TypeScript + Next build dan Deno checks.
2. Uji solo: start, lima soal, BOOST, finish, poin, retry.
3. Uji room: anggota valid, non-anggota ditolak, room expired/closed ditolak, kelas mismatch ditolak.
4. Uji satu kualifikasi sukses dan satu kualifikasi gagal; keduanya harus menolak percobaan kedua.
5. Uji dua akun sebelum memperluas ke 15 akun.
6. Baru setelah seluruh sesi room, grid, dan remote karts selesai, jalankan migration dan deploy terkoordinasi.

## CI source check
- Supabase Functions CI run #7: **SUCCESS** — seluruh empat Edge Function lolos Deno check sebelum batch ini.
- Supabase Functions CI run #11: **SUCCESS** — keempat Edge Function lolos Deno check, termasuk peringkat kualifikasi dan broadcast room.
- Mini Universe CI run #397: **SUCCESS** — TypeScript check dan Next.js production build lulus.
- Mini Universe CI run #389: **SUCCESS** — TypeScript check dan Next.js production build lulus untuk batch sebelumnya.

## Prinsip yang dipertahankan
Satu `racing_attempts`, satu `racing-game`, satu scene balap, room lama tetap sumber membership, dan `racing_rooms.started_at` tetap disiapkan sebagai satu-satunya timestamp countdown. Tidak ada koordinat kart per frame yang ditulis ke database.


## Keputusan lanjutan sebelum kode final — 23 Desember 2026
Mode kualifikasi saat ini tidak lagi dianggap satu-satunya pilihan final. Host akan dapat memilih kualifikasi khusus, hasil solo/practice terbaik yang sudah tersimpan, atau starting grid acak. Dalam mode hasil solo, peserta tanpa hasil sah mendapat fallback undian server. Kelayakan siap harus mengikuti mode yang dipilih, bukan selalu mewajibkan qualification attempt.

Untuk pembaruan room, gunakan private Realtime Broadcast sebagai sinyal dan Edge Function sebagai sumber snapshot; tambahkan refresh manual di room sebagai fallback ketika kanal terputus. Jangan menambahkan polling berkala/agresif. Belum perlu layanan realtime terpisah. Detail kontrak dan urutan implementasi dicatat di [ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md](ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md).


> **Catatan sinkronisasi 23 Desember 2026:** Dokumen ini menjadi arsip keputusan/implementasi tahap sebelumnya. Untuk kontrak final yang menyatukan mode qualification, solo-best, random, host start atomik, countdown, attempt race, scene remote, dan optimasi beban DB, ikuti [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Audit terpadu tersebut mengungguli bagian dokumen ini jika ada perbedaan. Status Production tetap belum menerapkan batch audit.
