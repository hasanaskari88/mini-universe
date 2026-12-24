# Known Issues — status terkini

Tanggal pembaruan: 24 Desember 2026.

**Sumber status tunggal:** [BATCH_REPAIR_STATUS_2026-12-24.md](BATCH_REPAIR_STATUS_2026-12-24.md). Daftar di bawah hanya memuat hal yang memang belum selesai. Jangan menghidupkan kembali temuan selesai tanpa bukti regresi baru.

## Belum selesai

- [x] Paginasi profil/kelas pada admin activity, daftar peserta/kelas, reset PIN massal, dan leaderboard sudah diseragamkan. Mini Universe CI 51462469809 dan Supabase Functions CI 51462469871 SUCCESS.
- [ ] Assignment paket soal belum dapat digunakan runtime: endpoint GET /api/integrations/grisan/questions belum ditemukan pada branch main CBT rekanan. Grisan Circuit tetap memakai generator server; game HTML memakai soal statis.
- [ ] Dua game HTML masih standalone: skor/hasil dihitung lokal, tidak ada submit server. Tidak ada sesi/validator yang mengikat pemain, soal, dan hasil; jangan beri poin dari payload browser. Lanjutkan hanya setelah reuse jalur server yang ada terbukti aman.
- [ ] Satu rilis terkoordinasi masih diperlukan karena Production belum selaras dengan source terbaru. Jangan deploy database/function/UI secara parsial.
- [ ] E2E dua akun/perangkat: create/join, SIAP, countdown bersama, lima soal, BOOST, finish, hasil, leaderboard, leave, dan host transfer.
- [ ] Reconnect dan regresi visual HP/desktop belum diuji di browser.
- [ ] Uji kapasitas 20–100 pemain belum dilakukan.

Status audit pendukung: [Audit Terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md). Paginasi sudah diperbaiki; integrasi assignment menunggu endpoint CBT rekanan; game HTML tetap standalone sampai kontrak sesi/validator server aman tersedia.

## Sudah diperbaiki di source

- Mini Universe CI `51461359260` dan Supabase Functions CI `51461353094` sukses untuk batch konsistensi ledger poin.

- Ledger poin pada daftar peserta dan profil dibaca bertahap; rekap aktivitas tidak lagi berhenti pada 20.000 ledger / 5.000 attempt. Detail: [Audit Ledger Poin](POINT_LEDGER_AUDIT_2026-12-24.md).

- Alur room baru tidak lagi menggunakan qualification/solo-best.
- Private Realtime Lounge dan kart menunggu JWT pemain siap sebelum subscribe.
- Refresh room dikoaleskan agar burst event tidak membuat banyak snapshot request.
- Tombol SIAP, MULAI, dan KELUAR dapat menerima klik.
- Pemain yang finish lebih awal dapat menunggu hasil sementara di Lounge.
- Hasil room dan leaderboard global diselaraskan pada skor dan tie-break.
- Countdown tidak dihitung sebagai waktu balapan jika elapsed_ms server tersedia.
- Broadcast room_changed duplikat setelah start dihapus.
- Room waiting kedaluwarsa dibersihkan; attempt lama tetap menjadi histori.
- Attempt qualification yatim ditutup saat room dimulai; practice aktif tidak disentuh.
- Leave room dan transfer host ditangani RPC tanpa menghapus histori attempt.

## Batas rilis

- Migration clean reset CI #16 dan CI sebelumnya sudah sukses untuk migration yang ada pada saat itu.
- CI batch kode sukses; Code Archive dokumentasi final run 51461499895 sukses dan arsip perubahan dokumen terakhir sedang diproses.
- Tidak ada perubahan Production DB, Edge Function Production, Vercel Production, atau Preview deployment.



- [ ] Pemulihan room: Realtime error mempertahankan snapshot lama; jalur leave mensyaratkan membership masih ada sebelum RPC. Saat membership stale/hilang atau leave request gagal, UI dapat tetap menampilkan room lama. Penyebab kejadian akun aktual belum dibuktikan.
- [ ] Tidak ada logout/ganti akun langsung dari room; logout tidak otomatis membersihkan membership.
- [ ] Admin activity belum menyediakan sort/filter/select/delete; riwayat yang ditampilkan hanya 40 terbaru. Belum ada konsol semua room atau force close admin.
- [ ] Rencana batch berikutnya: leave idempotent/recovery UI, ganti akun, room console + force close aman, lalu kontrol riwayat. Detail: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).

## 2026-12-24 — Room exit recovery and shortcut order
- Source audit confirmed the SQL RPC `leave_racing_room` already handles live-attempt closure, host transfer, and room deletion, but the Edge Function previously fetched and validated the room snapshot before invoking the RPC. A stale/missing membership or unavailable room snapshot could therefore block the exit path before its idempotent SQL handling ran.
- Updated `racing-lobby` so `leave` calls the server RPC directly after validating the room UUID. `left`, `room_deleted`, `not_member`, and `not_found` are now treated as confirmed exit outcomes; transient RPC failures remain errors and do not falsely clear the UI. No score/ledger deletion is performed.
- Reordered Panel Pengelola shortcuts to follow admin workflow: Rekap & Klasemen → Bank Soal → Hub Game. The room-management console remains planned, not represented by a dead shortcut.
- Verification still required: Deno check + CI, then manual two-account/two-device E2E for waiting/starting/racing/finished rooms, stale membership, network failure, and account switching. No database migration or deployment was performed in this batch.
