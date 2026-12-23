# Audit Integrasi Gameplay — 23 Desember 2026

## Kesimpulan
Masukan kapasitas 15, grid, dan lebar lintasan harus menjadi pelengkap kode Grisan Circuit yang sudah berjalan. Implementasi harus memperluas sumber data dan engine yang ada, bukan membuat jalur paralel.

## Peta source saat audit
- `app/components/three-racing-scene.tsx`: satu scene Three.js yang menangani kart pemain, dua rival AI, tiga lane, obstacle, coin, lima gate, BOOST-driven speed, dan finish callback.
- `supabase/functions/racing-game/index.ts`: satu endpoint untuk `start`, `answer`, dan `fail`; memvalidasi soal, timer jawaban, BOOST, dan penyelesaian.
- `racing_attempts`: sumber attempt, current round, correct count, boost, status, dan riwayat.
- `racing_rooms` + `racing_room_players`: sumber room/lobby, anggota, ready, dan lifecycle.
- `app/lounge/room.tsx`: UI Lounge/room; tombol masuk lintasan saat ini hanya menuju `/racing` tanpa membawa room ID.
- `app/racing/page.tsx`: halaman balap solo; action start hanya mengirim `{ action: start, grade }`, sehingga attempt saat ini tidak terikat room.
- `app/admin/players/page.tsx` + `supabase/functions/admin-player-management`: administrasi peserta dan PIN.

## Perubahan yang benar-benar dilakukan
- Jalan 3-lane dilebarkan dari 15 ke 20 unit; jarak lane dari 4,5 ke 5,5 unit.
- Marka pemisah, obstacle, coin, quiz gate, dan finish diselaraskan dengan koordinat baru.
- Scenery pohon perlu digeser ke luar badan jalan setelah lebar jalan berubah; perbaikan posisi pohon termasuk dalam audit integrasi ini.
- Tidak ada engine baru, tabel skor baru, atau sistem lane baru.
- Source kapasitas room 15 dan pengelolaan PIN massal tetap merupakan fitur lobby/admin terpisah, bukan duplikasi gameplay.

## Yang belum diimplementasikan
- Penghubung dari Lounge ke balapan room (route saat ini masih membuka mode solo).
- Room race session dan attempt yang terikat room.
- Kualifikasi gratis satu kali per peserta per room.
- Grid 15 kart dan visual remote participants.
- Countdown bersama dan hasil race per room.
- Uji browser untuk kamera/collision, uji dua akun, dan uji 15 akun.

## Aturan implementasi selanjutnya
1. Pertahankan `racing-game` sebagai satu-satunya jalur start/answer/fail.
2. Tambahkan konteks room opsional ke `racing_attempts`; jangan buat tabel paralel untuk qualification/results.
3. Gunakan room membership dan `started_at` yang sudah ada; jangan buat sistem room/timer baru.
4. Pertahankan kontrol tiga lane dan fungsi koordinat lane tunggal.
5. Server menjadi sumber kebenaran untuk jawaban, BOOST, durasi, grid, dan hasil; client hanya mengatur rendering/interpolasi.
6. Jangan menulis posisi kart setiap frame ke database.
7. Integrasikan migration, Edge Function, UI, dan scene dalam satu batch; jangan deploy sebagian.

## Status rilis
Branch audit saja. Belum ada migration atau Edge Function baru untuk session, belum ada deployment Vercel, dan Production tidak berubah.


## Update source audit — kualifikasi room
- Portal Lounge sekarang meneruskan `roomId` dan kelas ke `/racing`; halaman yang sama membedakan solo dan kualifikasi.
- `racing-game` tetap satu endpoint dan menerima `roomId` opsional. Server memeriksa room menunggu, kelas, membership, serta menolak kualifikasi kedua.
- Migration menambah konteks ke `racing_attempts` yang sama; tidak ada tabel attempt/hasil paralel. Riwayat lama tetap sebagai `practice`.
- Implementasi ini hanya tahap kualifikasi. Belum ada status siap berbasis hasil kualifikasi, start host, countdown, grid, kart remote, atau race bersama.
- Migration source belum diterapkan ke DB aktif; DB aktif masih membatasi room 8. Tidak ada Supabase/Vercel deployment dan browser test.
- Arsip: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md).


## Update lanjutan — status kualifikasi dan kesiapan
- Roster room mengambil attempt kualifikasi dari `racing_attempts` dan menampilkan status, jumlah benar, serta durasi.
- Status `SAYA SIAP` ditolak di UI dan server sebelum kualifikasi selesai.
- Edge Function balap menyiarkan `room_changed` setelah attempt kualifikasi selesai/gagal; tidak menambah polling cepat.
- `complete_racing_attempt` menyimpan `elapsed_ms` dalam transaksi yang sama dengan hasil/poin.
- Starting grid, host start, countdown, dan kart remote belum diimplementasikan. Belum deploy/migrate Production.


## Re-audit terpadu — 23 Desember 2026
Audit ini diselaraskan dengan keputusan mode qualification/solo-best/random dan mekanisme realtime hemat. Catatan ini memperbarui status lama: route Lounge sudah meneruskan `roomId` dan grade, kualifikasi sudah terhubung ke roster, dan Realtime room sudah event-driven. Namun belum ada mode solo-best/random, host start, countdown, official race attempts, kart remote, atau uji multi-akun.

Pemeriksaan Production read-only menunjukkan DB masih 18 migration, kapasitas 8, `racing_attempts` belum memiliki konteks room/type/grid/duration, `create_racing_room` masih menetapkan 8, dan RPC completion belum mencatat elapsed time. Trigger room broadcast dan `started_at` sudah tersedia. Jangan deploy source terbaru sebelum migration diterapkan secara terkoordinasi.

Satu temuan optimasi tambahan: `cleanupExpiredRooms` berjalan pada hampir semua aksi lobby termasuk get/ready/refresh; pindahkan agar operasi tulis tidak terjadi pada pembacaan room. Rancangan final dan urutan implementasi berada di `ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md`.


## Implementasi terpadu setelah re-audit — 23 Desember 2026
Catatan status sebelumnya di atas kini diperbarui oleh source branch audit:
- Migration source `20261223040000_unify_room_grid_and_atomic_start.sql` menambahkan grid_mode, RPC mode/ready atomik, reward gating, dan start room atomik.
- `racing-lobby` menyediakan mode grid, reset ready, roster dasar solo-best/fallback, refresh manual, dan cleanup hanya saat create.
- `racing-game` menyediakan `start_room`/`activate_room`, attempt race pada ledger yang sama, countdown bersama, dan status finished.
- Lounge menyediakan pilihan mode, status dasar grid, dan tombol start host.
- Satu Three.js scene merender kart remote melalui private Realtime Broadcast terbatas; tidak ada write gerak ke PostgreSQL.
- Supabase Functions CI #29 SUCCESS. Mini Universe CI #447 SUCCESS (TypeScript check dan production build).

Belum ada uji SQL non-production, browser, dua akun, 15 peserta, atau pengukuran Realtime. Production masih pada schema lama; tidak ada migration/deploy Production/Vercel dan main tetap tidak berubah. Lihat [ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md) untuk detail dan daftar gap.

## Status implementasi terbaru — 23 Desember 2026
Bagian audit sebelumnya yang menyatakan fitur multiplayer belum dibuat merupakan snapshot historis. Source audit terbaru sudah memiliki mode qualification/solo-best/random, host start atomik, countdown bersama, race attempts, remote kart Broadcast, standings, refresh manual, lock roster pada start, dan penutupan attempt saat pemain leave di tengah race. CI #447 dan Supabase Functions CI #29 SUCCESS.

Production masih pada 18 migration dan belum memiliki kolom konteks attempt/grid/durasi atau grid_mode; jangan deploy source sebelum migration teruji. Hanya project Production yang terhubung dan tidak ada development branch. Quotation branch adalah US$0.01344/jam; belum dibuat menunggu persetujuan. Browser test dua akun/15 peserta, reconnect visual penuh, serta host disconnect tanpa aksi leave masih pending.
