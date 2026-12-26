# Audit pipeline hasil Grisan Circuit dan HTML Hub Game

Diperbarui: 26 Desember 2026.

## Verifikasi rilis PR #80 dan audit hasil game — 26 Desember 2026
- PR #80 merged ke `main`, commit `bb1f8a3d81e001f05693ef22b786bdadd69cad5f`. Perubahan hanya komentar stale, regression tests peer/kart, dan dokumentasi; tidak ada perubahan runtime/database.
- Main CI run #51905788010 SUCCESS: Content Pack tests, game core/room protocol/regression tests, Content Pack validation, TypeScript, dan Production build seluruhnya lulus.
- Code Archive run #51905787913 SUCCESS; artifact `17895587347`, 728.535 bytes, SHA-256 `02e0066a9cd0c1cd92e4840bdd0fa80816cb905cbdcf9b6d4a4549175db84cc5`, retensi sampai 26 Maret 2027.
- Vercel Production deployment `dpl_3NYbVYPttnSgCvbU8wH4ywzCdpSn` READY untuk commit yang sama; alias `https://mini-universe.vercel.app` aktif. Smoke beranda, Lounge, Racing, Hub Game, dan Login HTTP 200; runtime error scan 1 jam bersih.
- Deployment ini juga membawa toolbar room ringkas dari PR #79 ke Production. PR #80 sendiri tidak menambah runtime behavior.

## Audit hasil Grisan Circuit dan HTML Hub Game — 26 Desember 2026
- Circuit: jawaban kelima memanggil `complete_racing_attempt` dengan expected round 5; RPC mengunci attempt milik pemain, memeriksa status/ronde dan rentang correctCount/BOOST, lalu menutup attempt. Poin balapan dihitung server sebagai `correctCount * 10 + floor(boost / 10)`; qualification tidak memberi poin. Ledger memakai reference key unik `racing:<attemptId>` dan `ON CONFLICT DO NOTHING`.
- Circuit: `fail_racing_attempt` dan `leave_racing_room` menutup attempt aktif sebagai failed tanpa memberi reward. Leave menutup attempt sebelum membership dihapus; host succession dan penutupan room tetap berada di RPC yang sudah ada.
- HTML Hub Game: bridge iframe mengirim satu ringkasan jawaban per sesi. Edge Function memanggil RPC `complete_universe_game_session`; RPC menghitung jawaban benar dari snapshot server, mengabaikan skor yang dikirim browser, mengunci sesi milik pemain, dan membuat ledger idempotent dengan reference key `universe-game:<sessionId>`. Pemanggilan ulang mengembalikan hasil lama, bukan poin baru.
- HTML Hub Game: array jawaban parsial/array kosong sudah didukung untuk Game Over sebelum lima soal; jumlah soal total tetap denominator hasil. Kedua game mengirim prefix jawaban yang sudah dikerjakan. Tidak ada polling per soal untuk penyimpanan poin; satu penyimpanan dilakukan saat ronde berakhir.
- Audit Production read-only: `complete_universe_game_session` hanya dapat dieksekusi oleh `service_role`; `anon` dan `authenticated` tidak memiliki EXECUTE. Edge Function memverifikasi sesi login dan kepemilikan profil sebelum aksi game.
- Multiplayer Hub Game: room mendukung shared start 2–15 pemain untuk Dikejar Macan dan Charlie Sirkus 3D. Setiap peserta tetap memiliki sesi dan progres permainan sendiri; ini model bermain bersama dengan start tersinkron, bukan simulasi gameplay real-time server-authoritative. Jangan menyebutnya full realtime multiplayer.
- Status game Production saat audit: `grisan-circuit=false`, `misi-pulau=true`, `dikejar-macan=true`, `charlie-sirkus-3d=true`; season aktif tersedia. Tidak ada perubahan DB pada audit ini.

## Batas verifikasi dan batch berikutnya
- Unit/regression tests dan CI mengunci kontrak kode. Smoke HTTP memeriksa route publik, bukan alur login, submit hasil autentik, atau tampilan WebGL.
- E2E dua akun/perangkat, visual QA WebGL, PostgreSQL integration test, serta verifikasi hasil di akun siswa masih pending dan tidak diklaim lulus.
- Circuit tetap nonaktif sampai gerbang aktivasi lengkap. Langkah berikutnya adalah menguji kontrak finish/fail/leave dan sinkronisasi roster/hasil secara lebih rinci, lalu aktivasi eksplisit kecil (allowlist + katalog + flag DB) hanya setelah seluruh pemeriksaan kode dan backend lulus. Jangan menjalankan ulang migration seed lama untuk aktivasi.


## Aktivasi Production Grisan Circuit — 26 Desember 2026
- PR #85 merged ke `main`, commit `75ce65008e04ad64a313f7de7343ec0446f9edba`.
- PR CI #51906961320 SUCCESS; Supabase Functions CI #51906961369 SUCCESS; Main CI #51907053184 SUCCESS termasuk seluruh game/regression tests, TypeScript, dan Production build.
- Code Archive #51907053210 SUCCESS; artifact `17895674311`, 734.020 bytes, SHA-256 `1a6acebe43605aab9387569a5bce1e532433f4fc4cd30dabd803b2a24df24529`, retensi sampai 26 Maret 2027.
- Supabase Edge Function `racing-lobby` versi 13 ACTIVE, `verify_jwt=false`, source allowlist mencakup `grisan-circuit`.
- Vercel Production deployment `dpl_5YYUKC1J3CUBkbva4ofsbTQnCuuc` READY pada alias `https://mini-universe.vercel.app`, commit yang sama.
- Setelah kedua deployment READY, satu baris `public.universe_games` diperbarui eksplisit: `grisan-circuit.is_active=true`. Tidak menjalankan ulang migration seed; tidak ada perubahan schema, Auth, RLS, atau data akun.
- Verifikasi pasca-aktivasi: flag DB `true`; route Lounge HTTP 200; HTML Lounge memuat opsi Grisan Circuit dan tautan Balapan Solo; runtime error scan 1 jam bersih.
- Status: Grisan Circuit aktif dan tersedia pada selector solo/room. Room backend mendukung 2–15 pemain, countdown bersama, remote kart, leaderboard, finish/fail, dan hasil server-side.

### Batas yang tetap terbuka
- E2E dua akun/perangkat (buat room, join, countdown, lima soal, finish, leaderboard, keluar) belum dilakukan secara nyata.
- Visual QA WebGL lintas perangkat/browser belum dilakukan. Tidak mengklaim keduanya lulus.
- Jika uji nyata menemukan masalah, perbaiki sebagai batch kecil dan simpan hasilnya; jangan mengubah database atau akun tanpa kebutuhan.
