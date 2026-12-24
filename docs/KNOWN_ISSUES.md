# Known Issues — status aktual

Tanggal pembaruan: 24 Desember 2026.

**Status Production sudah dirilis.** Daftar ini hanya memuat pekerjaan yang memang belum terbukti selesai; catatan bertanggal setelah bagian ini dipertahankan sebagai riwayat audit dan implementasi.

## Belum selesai

- [ ] Integrasi assignment paket soal ke runtime: endpoint resmi `GET /api/integrations/grisan/questions` belum ditemukan pada branch main CBT rekanan. Grisan Circuit tetap memakai generator soal server sebagai fallback.
- [ ] Dua game HTML masih standalone. Audit reuse menemukan `racing_attempts` dan RPC completion saat ini khusus Grisan Circuit; hasil mini-game memerlukan mode sesi dan validasi server tersendiri. Jangan mengirim skor browser ke ledger atau leaderboard. Detail: [Audit Reuse Sesi Server Game HTML](HTML_GAME_SERVER_SESSION_REUSE_AUDIT_2026-12-24.md).
- [ ] E2E dua akun/perangkat: create/join, SIAP opsional, countdown, lima soal, BOOST, finish, hasil, leaderboard, leave, host transfer, dan force-close admin.
- [ ] Reconnect Realtime dan pemeriksaan visual desktop/mobile.
- [ ] Uji kapasitas bertahap sampai target awal 20–100 pemain; jangan menganggap kapasitas terbukti dari CI.
- [ ] Integrasi hasil game HTML hanya dilanjutkan setelah ditemukan jalur sesi dan validasi server yang dapat digunakan tanpa menambah layanan/tabel yang tidak perlu.

## Sudah diperbaiki dan dirilis

- [x] Audit UX Lounge: akun aktif terlihat di browser room dan room aktif; portal game dibangun dari katalog; scroll browser room kembali natural.
- [x] Hall of Fame membedakan poin resmi ledger dari hasil balapan server dan menjelaskan kondisi seluruh poin masih nol.
- [x] Runtime UX Lounge sudah dideploy ke Production (`dpl_H9cRpPWdu64ZHKskGG81q3mheMsp`); HTTP smoke test `/lounge`, `/games`, `/leaderboard` memberi 200. E2E akun dan visual tetap pending.

- [x] Production Vercel READY pada deployment `dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh`.
- [x] Empat migration room/gameplay/admin/Presence sudah diterapkan; ledger Production dan file source sinkron 30/30.
- [x] Edge Functions racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10 ACTIVE dan source cocok persis.
- [x] Room baru tidak lagi memakai qualification/solo-best sebagai gerbang; SIAP opsional dan minimal dua pemain tetap dijaga server.
- [x] Private Realtime bootstrap, Presence, refresh snapshot, leave/recovery, transfer host, dan force-close room tersedia di source/Production.
- [x] Admin activity, daftar pemain/kelas, reset PIN massal, dan leaderboard membaca profil/kelas/ledger secara bertahap.
- [x] Riwayat attempt dan ledger poin dipertahankan; tidak ada hard-delete hasil evaluasi.
- [x] Mini Universe CI, Database Migration CI, dan Supabase Functions CI untuk source aplikasi SUCCESS. Code Archive otomatis aktif pada setiap push `main` dan menghasilkan artefak yang terikat ke commit.

## Batas klaim pengujian

- HTTP/SSR smoke test dan auth guard sudah diperiksa; itu bukan login valid atau uji interaksi dashboard.
- E2E dua akun/perangkat, reconnect, visual HP/desktop, dan beban belum diklaim lulus.
- Detail bukti dan langkah verifikasi: [Audit Rilis Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md), [Audit Terpadu](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md), dan [Strategi Pengujian](TESTING.md).

---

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


## Hub Game belum terhubung ke ledger — 24 Desember 2026
- Dua game HTML Hub masih menyimpan evaluasi/skor di browser dan belum memiliki sesi game server yang memvalidasi jawaban.
- Pemeriksaan Production read-only: 0 paket soal aktif, 0 soal aktif, 0 assignment universe_game_question_assignments; 2 event ledger yang ada semuanya grisan_racing.
- Skor browser tidak boleh langsung dimasukkan ke player_point_events; itu dapat dimanipulasi dan membuat klasemen tidak adil.
- Penyelesaian: sinkronkan paket soal dari CBT → tetapkan assignment game → sesi/validasi server → satu ringkasan hasil ke ledger → Hall of Fame. Sampai itu selesai, jangan tampilkan game Hub seolah-olah sudah memberi poin resmi.
- Pagination katalog Lounge saat ini hanya membatasi render dari konstanta lokal, bukan query Supabase.


## Season Hall of Fame — 24 Desember 2026
- Ditambahkan `universe_seasons` dengan satu season aktif; season lama diarsipkan, bukan dihapus. Season 1 dibentuk sebagai wadah untuk seluruh poin dan attempt historis yang sudah ada.
- `player_point_events` dan `racing_attempts` kini memiliki `season_id`. Trigger database otomatis memasang season aktif pada attempt baru dan event baru; event reward Grisan Racing mewarisi season dari attempt asal.
- Fungsi `leaderboard` hanya menghitung poin dan hasil balapan pada season aktif, serta mengirim nama season kepada Hall of Fame.
- Admin > Hall of Fame & Season menyediakan riwayat season, ringkasan peserta/poin/game selesai, dan aksi dua tahap untuk memulai season baru. Memulai season baru mengarsipkan season berjalan dan memulai klasemen baru tanpa menghapus histori.
- Fungsi admin memvalidasi peran admin sebelum membaca/memulai season; RPC database juga memvalidasi `auth.uid()` dan mengunci rotasi season agar hanya ada satu season aktif.
- Migration Production tercatat `20261224015819_add_universe_seasons_and_season_scoped_points`. Pemeriksaan read-only: tepat 1 season aktif, 0 event tanpa season, 0 attempt tanpa season. Belum ada season arsip karena ini season awal.
- Edge Functions aktif: `leaderboard` v10 dan `admin-player-management` v12.
- Belum ada E2E login admin untuk memulai season kedua atau pengujian end-to-end hasil season setelah rotasi; tidak mengklaim itu lulus.


## Penguatan akses Season — 24 Desember 2026
- RPC rotasi season diperketat pada migration `20261224020100_restrict_season_rotation_to_service_role`: hanya `service_role` yang dapat mengeksekusi SECURITY DEFINER RPC. Edge Function memverifikasi role admin dan mengirim ID admin sebagai argumen; database memeriksa ulang ID tersebut terhadap `game_profiles`.
- Supabase security lint setelah perubahan tidak lagi melaporkan SECURITY DEFINER season RPC yang dapat dipanggil role authenticated. Satu peringatan lama yang tidak terkait tetap ada: Leaked Password Protection Auth belum diaktifkan.
- Edge Function `admin-player-management` aktif v13; `leaderboard` aktif v10.


## 24 Desember 2026 — Fondasi integrasi game Universe dinamis
- Menambahkan registry data-driven `universe_games` dan sesi privat `universe_game_sessions`; dua game awal didaftarkan melalui bank soal server.
- Menambahkan Edge Function generik `universe-games` v1 (JWT wajib): `catalog`, `start`, `check`, `complete`. Jawaban diperiksa dari snapshot server; satu submit akhir menghitung ulang skor dan memberi poin ke ledger season aktif. Aksi `check` tidak menulis row jawaban berulang.
- RPC `complete_universe_game_session` hanya dapat dieksekusi service_role, mengunci sesi, dan membuat ledger reference unik agar submit ulang tidak menggandakan poin.
- Edge Function `admin-player-management` v14 mendapat aksi admin `game-list` dan `game-save`; statistik Season juga menghitung sesi game Universe.
- Database Production sudah memiliki 2 game terdaftar; belum ada sesi atau poin game karena halaman HTML belum dihubungkan ke API. Hub/Lounge masih memakai katalog frontend statis; UI pengelolaan game belum dibuat.
- Grisan Circuit, tabel attempt balapan, dan rumus poin balapan tidak diubah. Integrasi penuh menunggu bridge HTML, katalog dinamis pada UI, dan E2E.


## Catatan jalur hasil game ringan — 24 Desember 2026
- Skor game tambahan diproses di browser dan diterima sebagai ringkasan gamifikasi. Nilai dapat dimodifikasi oleh pengguna teknis; hal ini disengaja untuk menjaga permainan ringan dan tidak menambah beban validasi Supabase.
- Jangan gunakan jalur ini untuk ujian resmi, penilaian akademik, hadiah bernilai uang, atau kompetisi yang memerlukan integritas hasil. Jika kebutuhan itu muncul, pilih validasi server khusus hanya untuk game tersebut.
- Bila koneksi gagal saat game selesai, wrapper menyediakan tombol coba simpan lagi dengan runId yang sama. E2E retry browser masih menunggu.
- `universe_game_sessions` dan API `start/check/complete` adalah jalur legacy/opsional; game santai baru tidak boleh diwajibkan memakai jalur itu.
