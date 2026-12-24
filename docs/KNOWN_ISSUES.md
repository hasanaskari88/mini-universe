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



- [x] Leave room memanggil RPC idempotent tanpa bergantung pada snapshot membership; kegagalan jaringan tetap ditampilkan dan UI tidak mengaku berhasil.
- [x] GANTI AKUN tersedia dari daftar room dan room aktif. Jika leave gagal saat outage, membership dapat tertinggal sampai expiry atau dipulihkan admin.
- [x] Konsol `/admin/rooms` menyediakan daftar room, filter, pencarian, pagination, dan force-close server-side dengan audit event.
- [x] Admin activity menyediakan pencarian, filter, sort, dan pagination. Penghapusan attempt/ledger tetap tidak tersedia untuk menjaga rekam evaluasi.
- [ ] Verifikasi browser dua akun/perangkat untuk leave/recovery, ganti akun, force close, reconnect, dan visual HP/desktop.

## 2026-12-24 — Room exit recovery and shortcut order
- Source audit confirmed the SQL RPC `leave_racing_room` already handles live-attempt closure, host transfer, and room deletion, but the Edge Function previously fetched and validated the room snapshot before invoking the RPC. A stale/missing membership or unavailable room snapshot could therefore block the exit path before its idempotent SQL handling ran.
- Updated `racing-lobby` so `leave` calls the server RPC directly after validating the room UUID. `left`, `room_deleted`, `not_member`, and `not_found` are now treated as confirmed exit outcomes; transient RPC failures remain errors and do not falsely clear the UI. No score/ledger deletion is performed.
- Reordered Panel Pengelola shortcuts to follow admin workflow: Rekap & Klasemen → Bank Soal → Hub Game. The room-management console remains planned, not represented by a dead shortcut.
- Verification still required: Deno check + CI, then manual two-account/two-device E2E for waiting/starting/racing/finished rooms, stale membership, network failure, and account switching. No database migration or deployment was performed in this batch.

## 2026-12-24 — Admin Room Management (implementasi awal)
- Ditambahkan halaman `/admin/rooms` dan shortcut Panel Pengelola pada urutan: Rekap & Klasemen → Pengelolaan Room → Bank Soal → Hub Game.
- Daftar room membaca semua status (waiting, starting, racing, finished, cancelled), 50 data per halaman, filter status, pencarian kode/host/pemain pada halaman aktif, ringkasan anggota dan attempt.
- Force close hanya tersedia untuk room waiting/starting/racing. Edge Function memverifikasi sesi dan role admin; RPC `force_close_racing_room` memverifikasi admin lagi di database, mengunci room, menandai attempt aktif sebagai failed, mengubah status room menjadi cancelled, menghapus membership aktif, dan menyimpan event admin beserta alasan.
- Riwayat attempt dan ledger poin tidak dihapus. Room cancelled tetap tersimpan untuk pemeriksaan. Room finished tidak dapat dipaksa tutup.
- Migration baru: `20261224011035_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. Validasi otomatis source telah dikonfirmasi: Database Migration CI run 51470364244 SUCCESS (clean migration test), Supabase Functions CI run 51470392866 SUCCESS (Deno check). Mini Universe CI untuk beberapa commit UI perantara sempat cancelled karena ada push berikutnya; validasi penuh source terkini lulus pada run 51471999159. Migration tetap belum diterapkan ke Production dan Edge Function belum dideploy.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## 24 Desember 2026 — Batas riwayat aktivitas
- Riwayat admin sudah memiliki pencarian/filter/sort/pagination di source; CI dan Code Archive sukses (run `51470890053`, `51470829739`, `51470890151`), sedangkan uji browser masih menunggu.
- Penghapusan riwayat belum tersedia dengan sengaja. Attempt dan ledger adalah catatan evaluasi; hapus massal tanpa retensi dan audit dapat merusak rekap/klasemen.
- Migration admin room dan Edge Function room console masih belum diterapkan/deploy ke Production; verifikasi E2E tetap tertunda.


## 24 Desember 2026 — Admin activity initial load
- Pemuatan awal halaman Rekap & Klasemen sempat tidak dipicu karena escape literal pada baris efek React. Source sudah diperbaiki pada commit 6ee3331; CI dan verifikasi browser untuk koreksi ini masih menunggu.

- Koreksi pemuatan awal commit 6ee3331 sudah lulus Mini Universe CI dan Code Archive (run 51471428749 dan 51471428678). Uji browser tetap pending.


## 24 Desember 2026 — Akses ganti akun Lounge
- [x] Source menyediakan tombol GANTI AKUN dari daftar room dan room aktif; leave dicoba lebih dahulu, tetapi sign-out tidak diblokir jika lobby offline.
- [x] Mini Universe CI run 51471999159 dan Code Archive run 51471999039 SUCCESS; artifact 17721975337 mencakup source commit 4a95921.
- [ ] Uji manual: ganti akun saat daftar room, room waiting, room finished, serta saat leave gagal karena koneksi.
- Catatan: jika leave gagal saat outage, membership room dapat tertinggal sampai expiry atau ditangani admin. Tidak ada penghapusan attempt/ledger.


## 24 Desember 2026 — Koneksi room
- [x] Hapus pemasangan access token Realtime satu kali secara manual; gunakan sinkronisasi token oleh Supabase Auth client.
- [x] Setelah Realtime berhasil subscribe/reconnect, ambil satu snapshot room dari server untuk menyelaraskan status yang mungkin terlewat.
- [x] Realtime bukan syarat tombol SIAP/KELUAR/MULAI; tampilkan status TERHUBUNG/MENYAMBUNG.
- [x] Batasi waktu request lobby 12 detik dan sign-out 10 detik agar UI tidak terkunci tanpa batas.
- [x] Jadikan tombol SIAP penanda opsional; host cukup memerlukan minimal dua pemain untuk memulai, dengan validasi server lain tetap aktif.
- [ ] Telusuri penolakan private channel `Unauthorized` pada sesi browser nyata; log historis tidak menunjukkan klaim sub token.
- [ ] Uji dua akun/perangkat: reconnect, perubahan roster, siap opsional, host mulai, dan keluar saat koneksi putus.
- [ ] Terapkan migration hanya setelah gerbang pengujian dan persetujuan rilis; tidak ada perubahan Production pada batch ini.


### Validasi otomatis — 24 Desember 2026
- [x] Mini Universe CI run 51473683161 SUCCESS (TypeScript + production build).
- [x] Database Migration CI run 51473441190 SUCCESS (clean local database).
- [x] Supabase Functions CI run 51473501497 SUCCESS.
- [x] Code Archive run 51473683224 SUCCESS; artifact 17722171230.
- [ ] E2E dua akun/perangkat dan konfirmasi private-channel authorization pada browser nyata.


### Private Realtime channel — koreksi audit 24 Desember 2026
- [x] Bootstrap token pemain sebelum private channel subscribe dan validasi identitas sesi.
- [x] Pastikan pembaruan token berikutnya tetap ditangani Supabase Auth SDK.
- [ ] Buktikan subscribe private topic sukses dari browser nyata; HTTP WebSocket 101 saja belum cukup.
- [ ] Uji reconnect, perubahan roster, chat, dan leave dengan dua akun/perangkat.
- [ ] Production migration ledger masih tertinggal dari migration repo; belum ada apply/deploy.


### Indikator online dan layout Lounge — 24 Desember 2026
- [x] Akar penyebab badge lama dipetakan: angka sebelumnya jumlah membership, dot hijau statis.
- [x] RLS Production diperiksa: belum ada INSERT policy untuk Presence.
- [x] Source main menambahkan Presence tracking, online count dari presenceState, dan status fallback bila Presence gagal.
- [x] Header diubah menjadi normal flow dan badge dipindah ke action group agar tidak menutupi scene.
- [ ] Migration Presence CI lulus dan migration diterapkan melalui gerbang rilis.
- [ ] Deployment Production memuat commit UI terbaru.
- [ ] E2E dua akun/perangkat: join/leave/reconnect dan responsive desktop/mobile.
- Detail: docs/LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.


### Validasi final batch Lounge — 24 Desember 2026
- [x] Mini Universe CI 51475534686 SUCCESS (TypeScript + production build) untuk CSS final 361b09b.
- [x] Database Migration CI 51475186457 SUCCESS dari database kosong.
- [x] Code Archive 51475613557 SUCCESS, artifact 17722652443 untuk main commit 7cfa5fd.
- [ ] Terapkan migration Presence ke Production pada gerbang rilis.
- [ ] Deploy UI terbaru ke Production pada gerbang rilis.
- [ ] E2E dua akun/perangkat dan pemeriksaan visual desktop/mobile.


## Gap Production terverifikasi — 24 Desember 2026
- [x] Audit baca-saja memastikan `start_racing_room` Production masih memakai gate SIAP dan qualification/solo-best lama.
- [x] Objek question cache/assignment sudah ada, tetapi nomor migration ledger berbeda dari nomor file source. Jangan jalankan migration up sebelum rekonsiliasi.
- [x] `racing_room_admin_events`, `force_close_racing_room`, dan policy INSERT Presence belum ada di Production.
- [ ] Rekonsiliasi migration history, lalu rilis database → Edge Functions → Vercel sebagai satu rangkaian setelah persetujuan.
- Detail: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


## Koreksi migration ledger — 24 Desember 2026
- [x] Isi SQL dua migration question-cache/assignment cocok byte-for-byte dengan SQL tersimpan di Production.
- [x] Nama file source diselaraskan dengan versi ledger `20261223124703` dan `20261223125137`; tidak ada SQL yang diubah dan tidak ada migration yang dijalankan ulang.
- [ ] Empat migration room/admin/Presence yang benar-benar belum ada masih menunggu gerbang rilis terkoordinasi.
- Detail: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


## Status Production aktual — 24 Desember 2026
- [x] Empat migration room/gameplay/admin/Presence sudah diterapkan di Production; ledger 30/30 selaras dengan file migration source.
- [x] Edge Functions Production ACTIVE: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10; source terpasang cocok persis.
- [x] Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh READY; enam route publik/SSR yang diperiksa merespons HTTP 200.
- [ ] Yang belum terbukti hanya E2E autentikasi dua akun/perangkat dan visual desktop/mobile. Ini tahap verifikasi setelah rilis, bukan penghalang deployment.
- Detail: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.
