# PRIORITAS AKTIF — 24 Desember 2026

## Pemisahan domain data
- [x] Tentukan sumber otoritatif untuk akun/room/ledger versus konten statis, state sesi, dan event Realtime.
- [x] Tetapkan ContentPack JSON berversi dan tool pengolahan offline sebagai pilihan awal; belum perlu server/database kedua.
- [ ] Tambahkan validator paket dan satu contoh Map Pack lokal.
- [ ] Implementasikan content loader lokal dan adapter game tanpa akses Supabase langsung.
- Detail: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

## Baseline platform multi-game
- [x] Inventaris game Fun First dan fondasi HTML-first.
- [x] Kontrak katalog: mode bermain, peluncuran, dan kebijakan hasil.
- [x] Kontrak Map Pack modular untuk ekspansi peta/area.
- [ ] Implementasi adapter room game tambahan dan policy Broadcast send yang dibatasi membership.
- [ ] Misi Pulau sebagai game multiplayer pertama; berikutnya satu game lokal ringan seperti Tantangan Ingatan atau Puzzle Kata.
- Detail: [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md) dan [Inventaris Game](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).


**Production aktif; pengembangan tetap berjalan tanpa menunggu E2E.** Prinsip tetap: Fun First, sederhana, stabil, dan konsisten. Jaga alur Login → Lounge/Room → SIAP opsional → host mulai → countdown → lima soal/BOOST → finish → hasil/leaderboard.

1. **Game tambahan:** Dikejar Macan dan Charlie Sirkus 3D tetap tersedia sebagai pengalaman mandiri dengan pencatatan hasil satu kali di akhir.
2. **Game multiplayer tambahan:** game pertama yang diprioritaskan adalah Misi Pulau, petualangan labirin/puzzle co-op bergiliran. Reuse room Lounge dan private Realtime Broadcast; tanpa tabel state/log, Edge Function per aksi, atau vendor baru; policy otorisasi Broadcast mungkin memerlukan migration sempit, tanpa stream gerakan, dan tanpa request per soal. Grisan Circuit tetap tidak diubah. Detail: [Arah Multiplayer Game Tambahan](MULTIPLAYER_GAME_DIRECTION_2026-12-24.md).
3. **Bank soal CBT:** endpoint resmi `GET /api/integrations/grisan/questions` belum ditemukan pada branch main repo rekanan. Pertahankan generator soal server Grisan Circuit sebagai fallback.
4. **Verifikasi lapangan:** E2E dua akun/perangkat, reconnect, visual HP/desktop, hasil game santai → ledger → Hall of Fame, serta beban 20–100 pemain menunggu uji lapangan. Ini bukan alasan menghentikan audit source, CI, dokumentasi, atau arsip.
5. **Setiap batch:** periksa arsip lebih dahulu, lakukan perubahan sekecil mungkin, jalankan CI terkait, perbarui dokumen status, dan pastikan Code Archive terbaru SUCCESS. Deploy Production hanya melalui gerbang rilis yang disepakati.

## Status rilis dan integrasi

- [x] Supabase Production: 30/30 migration ledger cocok dengan file source.
- [x] Edge Functions Production: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v16 ACTIVE.
- [x] Vercel Production baseline dan UX Lounge sebelumnya READY; frontend integrasi game terbaru belum dideploy.
- [x] Hall of Fame mode Poin Universe membaca ledger season aktif, termasuk game santai; mode Hasil Balapan terpisah.
- [x] CI Mini Universe #608, Supabase Functions, dan Code Archive untuk commit `09b33d105940693159672651e857d0e2a8df1488` SUCCESS.
- [ ] E2E dua akun/perangkat dan pemeriksaan visual desktop/mobile.
- [ ] Uji kapasitas bertahap 20–100 pemain.

Detail: [Audit Rilis Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md), [Audit Terpadu](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md), [Kontrak Integrasi Game Universe](UNIVERSE_GAME_INTEGRATION_CONTRACT_2026-12-24.md), dan [Testing](TESTING.md).
---

# Roadmap Grisan Universe


## Status pemulihan room dan alat kendali pengelola — selesai di source

- [x] Leave room idempotent melalui RPC langsung; hasil `left`, `room_deleted`, `not_member`, dan `not_found` diperlakukan sebagai exit terkonfirmasi.
- [x] GANTI AKUN tersedia dari daftar room dan room aktif; sign-out tidak terkunci saat lobby offline.
- [x] Konsol `/admin/rooms` tersedia untuk semua status, filter, pencarian halaman, pagination, dan force-close server-side dengan audit event.
- [x] Rekap aktivitas admin memiliki pencarian, filter status/jenis, sort, dan pagination. Attempt serta ledger tidak dihapus.
- [ ] E2E dua akun/perangkat, force-close pada room nyata, reconnect, dan visual desktop/mobile masih menunggu.
- Detail implementasi dan batas pengujian tercatat pada [BATCH_REPAIR_STATUS_2026-12-24](BATCH_REPAIR_STATUS_2026-12-24.md).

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


## Pembaruan 24 Desember 2026 — Admin activity
- [x] Riwayat game admin: pencarian peserta, filter status/jenis, sort waktu/skor, pagination 20 baris.
- [x] Mini Universe CI `51470890053`, Supabase Functions CI `51470829739`, dan Code Archive `51470890151` sukses.
- [ ] E2E admin/player untuk room console dan kontrol riwayat.
- [ ] Tetapkan kebijakan retensi sebelum merancang penghapusan data historis. Jangan menghapus attempt/ledger sebagai pembersihan operasional.


## Koreksi kecil 24 Desember 2026
- [x] Memperbaiki pemuatan awal data pada halaman Rekap & Klasemen admin.
- [ ] Menunggu CI dan Code Archive untuk commit koreksi 6ee3331.

- [x] CI koreksi pemuatan awal 6ee3331 lulus (run 51471428749); Code Archive source lulus (run 51471428678, artifact 17721830406).


## Pembaruan 24 Desember 2026 — pemulihan akun Lounge
- [x] Tombol GANTI AKUN tersedia dari daftar room dan room aktif; leave dicoba sebelum sign-out, tetapi gangguan lobby tidak mengunci pemain di akun lama.
- [x] Mini Universe CI run 51471999159 SUCCESS; Code Archive run 51471999039 SUCCESS, artifact 17721975337 untuk source commit 4a95921.
- [ ] Uji manual dua akun/perangkat untuk keluar room, ganti akun, dan kondisi lobby offline.
- [ ] Setelah E2E dan sinkronisasi skema/Edge Function disetujui, baru pertimbangkan gerbang rilis. Tidak ada deploy Production/Preview pada batch ini.


## Pembaruan 24 Desember 2026 — room siap diuji
- [x] Lepas pemasangan token Realtime manual; sinkronisasi token mengikuti Supabase Auth client.
- [x] Refresh snapshot server setelah Realtime tersambung kembali.
- [x] Aksi room memiliki batas waktu agar UI tidak terkunci.
- [x] SIAP opsional; syarat mulai disederhanakan menjadi minimal dua pemain dan host, tanpa menghapus validasi server lain.
- [x] Clean migration CI dan Supabase Functions CI lulus; TypeScript check lulus.
- [ ] Tunggu hasil production build Mini Universe CI.
- [ ] E2E dua akun/perangkat: create/join, ready optional, host start, countdown, five-question race, leave/change account, disconnect/reconnect.
- [ ] Setelah E2E, baru evaluasi penerapan migration dan Edge Function Production.


### CI batch koneksi room — 24 Desember 2026
- [x] Mini Universe CI 51473683161 lulus, termasuk production build.
- [x] Database Migration CI 51473441190 lulus dari database lokal kosong.
- [x] Supabase Functions CI 51473501497 lulus.
- [x] Code Archive 51473683224 menghasilkan artifact 17722171230.
- [ ] Lakukan E2E dua akun/perangkat sebelum menganggap koneksi room stabil dan sebelum gerbang rilis.


### Penyelesaian koneksi room — koreksi 24 Desember 2026
- [x] Bootstrap token sesi pemain sebelum private channel subscribe; cek identitas akun.
- [x] Pertahankan pembaruan token otomatis Supabase Auth setelah bootstrap.
- [ ] Verifikasi status SUBSCRIBED dan penerimaan broadcast pada dua akun/perangkat.
- [ ] Setelah E2E, selesaikan gerbang migration/Edge Function dan deployment.


### Batch penyelesaian indikator online dan layout — 24 Desember 2026
- [x] Audit penuh sumber angka online, Realtime presence, RLS, CSS header, dan deployment Production.
- [x] Implement Presence pada private room channel dan online count berdasarkan Presence sync.
- [x] Tambah migration INSERT policy khusus extension presence dan membership room.
- [x] Pindahkan header ke normal flow; pindahkan badge ke action group; perbaiki ruang scene dan room browser.
- [ ] Migration CI dan Mini Universe CI harus lulus.
- [ ] Gerbang rilis: apply migration, deploy Production, lalu E2E dua akun/perangkat + visual desktop/mobile.


### Status final batch Lounge online/layout — 24 Desember 2026
- [x] Presence tracking + policy INSERT terbatas anggota room.
- [x] Header normal-flow, badge dipindah ke action group, media override mobile lama dibersihkan.
- [x] Mini Universe CI 51475534686 lulus.
- [x] Database Migration CI 51475186457 lulus.
- [x] Code Archive 51475613557 menghasilkan artifact 17722652443.
- [ ] Apply migration dan deploy Production pada gerbang rilis.
- [ ] E2E dua akun dan pemeriksaan visual desktop/mobile.


## Audit rekonsiliasi Production — 24 Desember 2026
- [x] Pemeriksaan baca-saja mengonfirmasi Production masih memakai `start_racing_room` dengan gate SIAP dan qualification lama.
- [x] Objek question cache/assignment sudah ada, tetapi versi migration ledger berbeda dari nomor file source; jangan menjalankan migration up sebelum rekonsiliasi.
- [x] Tabel/event admin room, fungsi force-close, dan policy INSERT Presence belum ada di Production.
- [ ] Rekonsiliasi ledger dan definisi objek, lalu rilis DB → Edge Functions → Vercel secara terkoordinasi setelah gerbang disetujui.
- Detail bukti dan urutan aman: [Audit Rekonsiliasi Supabase Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Koreksi migration ledger question-cache — 24 Desember 2026
Dua migration question-cache/assignment terbukti cocok byte-for-byte dengan SQL yang tersimpan di Production. Nama file source sudah diselaraskan ke versi ledger `20261223124703` dan `20261223125137` tanpa mengubah SQL. Gap Production yang tersisa hanya empat migration room/admin/Presence yang tercantum pada [audit rilis](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md). CI penyelarasan masih berjalan; tidak ada perubahan Production.


## Rilis Production — 24 Desember 2026
- [x] Empat migration room/gameplay/admin/Presence diterapkan dan diverifikasi pada Supabase Production.
- [x] Ledger Production dan nama file source diselaraskan; 30/30 versi migration memiliki pasangan source.
- [x] Edge Functions Production aktif: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10; file aktif cocok persis dengan source.
- [x] Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh READY pada commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e; route utama, login, games, leaderboard, admin rooms, dan lounge memberi HTTP 200.
- [ ] E2E dua akun/perangkat dan pemeriksaan visual desktop/mobile. Rilis tidak lagi ditahan sambil menunggu E2E.
- Detail bukti: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.


## Lounge visual dan Hub → Hall of Fame — 24 Desember 2026
- [x] Perbarui warna Lounge menjadi ceria, ringkas header identitas, dan pindahkan Jelajahi Universe ke dropdown.
- [x] Kartu game ringkas dengan pagination UI; saat ini katalog statis lokal, bukan data Supabase.
- [x] Hall of Fame menjadi sorotan kolom kanan pada desktop dan kembali satu kolom pada layar kecil.
- [ ] Sinkronkan kembali paket/soal dari sumber CBT: Production saat audit memiliki 0 paket aktif dan 0 soal aktif.
- [ ] Isi assignment universe_game_question_assignments untuk game yang sudah memiliki paket valid.
- [ ] Implementasikan sesi dan validasi jawaban server-side untuk Hub Game; baru setelah itu tulis satu event poin resmi dan tampilkan riwayatnya di Hall of Fame.
- [ ] E2E alur Hub Game → sesi server → hasil → ledger → Hall of Fame.


## Verifikasi rilis UX Lounge — 24 Desember 2026
- Mini Universe CI run 51486069602 SUCCESS: TypeScript check dan production build.
- Code Archive run 51486069568 SUCCESS; artifact 17727216578 (381,587 byte), source commit c02d5c7353922ca2fdb3c1b4c0d1c9442867ff60, berlaku sampai 24 Maret 2027.
- Vercel Production deployment dpl_BEP7EcBwFgTeoaQ7GAf5j4yiWVvC READY, alias grisan-universe-heins14-6684.vercel.app, source commit c02d5c7353922ca2fdb3c1b4c0d1c9442867ff60.
- Build logs mengonfirmasi kompilasi, TypeScript, static generation, dan finalisasi route selesai. HTTP smoke dari runtime ini tidak dapat dilakukan; login/E2E dan pemeriksaan visual perangkat nyata tetap belum diverifikasi.
- Rilis ini hanya mengubah UX Lounge; tidak ada perubahan Supabase Production. Status integrasi Hub Game tetap sebagaimana audit data: paket/soal/assignment kosong dan skor HTML belum masuk ledger.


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


## Bank soal mini-game dasar — 24 Desember 2026
- Memperbarui lima soal pada Dikejar Macan dan lima soal pada Charlie Sirkus 3D agar konsisten dengan materi awal: perkalian dan pembagian dasar, bilangan pengali/pembagi 1–10, hasil maksimal 100.
- Setiap game berisi campuran tiga soal perkalian dan dua soal pembagian. Teks pilihan, indeks jawaban benar, dan penjelasan diselaraskan; mekanik runner, ring/obstacle, skor lokal, serta alur finish tidak diubah.
- Commit source: Dikejar Macan `325b2cc761d9324bd290ffbe00990dc0b76eeb4a`; Charlie Sirkus 3D `4d5052ed71ebe763a9f03e2b12077331c0a10f08`.
- Batasan tetap: skor dua game masih lokal di browser dan belum menjadi poin resmi/riwayat Hall of Fame. Jangan mengirim skor browser ke ledger; integrasi menunggu sesi soal dan validasi server.
- Verifikasi browser gameplay belum dilakukan. Perubahan konten soal tidak membuktikan E2E, visual, atau integrasi poin.


## 24 Desember 2026 — Fondasi integrasi game Universe dinamis
- Menambahkan registry data-driven `universe_games` dan sesi privat `universe_game_sessions`; dua game awal didaftarkan melalui bank soal server.
- Menambahkan Edge Function generik `universe-games` v1 (JWT wajib): `catalog`, `start`, `check`, `complete`. Jawaban diperiksa dari snapshot server; satu submit akhir menghitung ulang skor dan memberi poin ke ledger season aktif. Aksi `check` tidak menulis row jawaban berulang.
- RPC `complete_universe_game_session` hanya dapat dieksekusi service_role, mengunci sesi, dan membuat ledger reference unik agar submit ulang tidak menggandakan poin.
- Edge Function `admin-player-management` v14 mendapat aksi admin `game-list` dan `game-save`; statistik Season juga menghitung sesi game Universe.
- Database Production sudah memiliki 2 game terdaftar; belum ada sesi atau poin game karena halaman HTML belum dihubungkan ke API. Hub/Lounge masih memakai katalog frontend statis; UI pengelolaan game belum dibuat.
- Grisan Circuit, tabel attempt balapan, dan rumus poin balapan tidak diubah. Integrasi penuh menunggu bridge HTML, katalog dinamis pada UI, dan E2E.


## Langkah lanjutan fondasi game dinamis — 24 Desember 2026
- [x] Registry `universe_games`, sesi privat, snapshot bank soal, validasi server, dan RPC pencatatan poin idempoten.
- [x] Hub Game membaca katalog aktif dari Edge Function dan registry database; state loading/error/kosong disediakan.
- [ ] Bridge reusable untuk dua game HTML: start session, pertanyaan server, check jawaban, dan complete satu kali.
- [ ] Uji retry/idempotensi, sesi kedaluwarsa, dan kepemilikan sesi per pemain.
- [ ] UI admin sederhana untuk tambah/edit/nonaktifkan game dan bank soal melalui `game-list/game-save`.
- [ ] Verifikasi E2E game → ledger → Hall of Fame pada akun penguji. Grisan Circuit tetap terpisah dan tidak diubah.


### Hasil validasi katalog dinamis — 24 Desember 2026
- [x] Mini Universe CI run `51495317886` SUCCESS (TypeScript + production build).
- [x] Database Migration CI run `51495176534` SUCCESS (clean local database, semua migration).
- [x] Code Archive run `51495317764` SUCCESS, artifact `17730658372`, source commit `4c01d286591c389168d8edc67292da7391f29404`.
- [ ] Bridge sesi/validasi/penyelesaian untuk game HTML.
- [ ] UI admin pengelolaan katalog dan bank soal.
- [ ] E2E autentikasi dan verifikasi poin → Hall of Fame.


## Jalur ringan Fun First — 24 Desember 2026
- [x] Tetapkan gameplay browser sebagai default; tanpa request per soal, session row, polling, atau validasi server per jawaban.
- [x] Tambahkan RPC satu kali `record_universe_game_result` untuk ledger hasil akhir; identitas dari `auth.uid()` dan retry idempoten via runId.
- [x] Tambahkan wrapper `/games/play/[slug]` dengan komunikasi same-origin dan retry penyimpanan tanpa mengulang permainan.
- [x] Hub Game meluncurkan game melalui wrapper.
- [x] Dikejar Macan dan Charlie Sirkus 3D mengirim skor lokal saat game over/finish.
- [x] Statistik Season menghitung event game dari ledger.
- [ ] Jalankan Mini Universe CI, Supabase Functions CI, Database Migration CI, dan Code Archive pada commit akhir.
- [ ] E2E browser: hasil satu kali terlihat di Poin Universe/Hall of Fame; retry tidak menggandakan event.
- [ ] Deploy Production setelah seluruh CI lulus; jangan menunggu E2E sebagai alasan untuk berhenti mengerjakan audit statis.


### Validasi jalur ringan selesai — 24 Desember 2026
- [x] Mini Universe CI #605 SUCCESS (TypeScript + production build).
- [x] Database Migration CI #31 SUCCESS.
- [x] Supabase Functions CI #63 SUCCESS; `admin-player-management` v15 aktif.
- [x] Code Archive #600 dan #601 SUCCESS; artifact terbaru saat catatan ini `17731058214`.
- [ ] Browser E2E terautentikasi dan verifikasi tampilan Hall of Fame.
- [ ] Deploy Production setelah gerbang E2E tersedia.


## Fun First — integrasi hasil game ringan dan rekap admin (24 Desember 2026)
- [x] Game santai berjalan lokal di browser tanpa request Supabase per soal/gerakan.
- [x] Hasil akhir dicatat satu kali melalui RPC idempoten; retry memakai runId yang sama.
- [x] Hall of Fame Poin Universe membaca ledger season aktif, termasuk event `universe_game`; mode hasil balapan tetap terpisah.
- [x] Rekap admin menggabungkan hasil game santai dan attempt Grisan Circuit pada total sesi, aktivitas terbaru, dan riwayat permainan.
- [ ] Browser E2E terautentikasi: selesai bermain → satu RPC → ledger → Hall of Fame dan riwayat admin.
- [ ] Multiplayer untuk game tambahan dipertimbangkan hanya dengan mekanisme ringan yang tidak mengubah alur inti atau menambah beban request selama bermain.


## Inventaris game dan strategi hemat Supabase — 24 Desember 2026

- [x] Inventaris lintas genre, prioritas, dan gerbang kualitas dicatat di [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).
- [x] Tetapkan HTML/JavaScript lokal sebagai bentuk utama game tambahan; game latihan lokal tidak perlu database.
- [x] Tetapkan multiplayer turn-based/co-op sebagai pilihan awal: satu private room channel, Broadcast diskret, tanpa penyimpanan per aksi.
- [ ] Audit izin Broadcast `send` pada private channel anggota room sebelum runtime multiplayer.
- [ ] Implementasikan Misi Pulau minimum dari Lounge tanpa mengubah status room menjadi racing dan tanpa memanggil racing-game start_room.
- [ ] Uji dua akun/perangkat, reconnect, host disconnect, dan jumlah pesan Realtime.
- [ ] Setelah game lokal ringan, tambahkan satu variasi non-runner yang tidak membutuhkan backend (Tantangan Ingatan atau Puzzle Kata).
- Game gerak kontinu bukan prioritas awal; cari bentuk ronde diskret lebih dahulu.


## ContentPack offline — 24 Desember 2026
- [x] Tambahkan validator JSON ContentPack tanpa dependency baru dan tanpa akses Supabase.
- [x] Tambahkan tes untuk paket valid, metadata/tanggal invalid, ID duplikat, sumber tidak didukung, dan bentuk items yang salah.
- [x] Jalankan validasi paket pada Mini Universe CI.
- [ ] Buat paket Map Pack pertama saat runtime Misi Pulau mulai dikerjakan; tidak membuat fixture konten palsu di production.
- [ ] Tambahkan loader hanya setelah format paket pertama dan kebutuhan runtime sudah nyata.


## Chat dan Broadcast — 24 Desember 2026
- [x] Audit policy Production `realtime.messages`: SELECT room membership dan Presence tersedia, INSERT Broadcast anggota room sebelumnya belum tersedia.
- [x] Tambahkan policy INSERT Broadcast terbatas ke anggota room dan policy SELECT untuk topic pengumuman global.
- [x] Tambahkan listener pengumuman pada root layout agar pesan muncul lintas route dan lintas room.
- [x] Tambahkan composer broadcast admin melalui Edge Function terproteksi role.
- [ ] Deploy Edge Function dan frontend setelah pemeriksaan CI serta gerbang deployment.
- [ ] E2E dua akun/perangkat: chat room privat, pengumuman lintas route, dan isolasi room.

## Langkah berikutnya setelah audit komunikasi — 24 Desember 2026
- [x] Satukan validasi pesan chat dan broadcast serta tambahkan tes otomatis.
- [x] Perkuat penanganan kegagalan jaringan pada composer dan lifecycle listener global.
- [ ] Selesaikan CI frontend, CI Edge Functions, dan Code Archive pada HEAD dokumentasi terbaru.
- [ ] Lakukan E2E dua akun/perangkat untuk isolasi chat room, penerimaan broadcast lintas route, role admin/player, dan reconnect.
- [ ] Setelah gerbang tersebut, lanjutkan Misi Pulau multiplayer co-op dengan private room channel dan Broadcast diskret; jangan menambah backend atau mengubah alur Grisan Circuit.

## Misi Pulau — implementasi bertahap
- [x] Core reducer deterministik untuk peta, gerakan, giliran, gerbang matematika, artefak, dan kondisi menang.
- [x] Tes otomatis untuk validasi event, urutan sequence, giliran, batas/tembok, jawaban salah/benar, immutability, dan keterjangkauan layout.
- [ ] Adapter Realtime pada private room channel yang sudah ada; host saja yang menerapkan aksi dan mengirim snapshot state.
- [ ] UI permainan minimum dan tombol peluncuran oleh host dari Lounge; seluruh anggota room menerima matchId yang sama.
- [ ] Penanganan host disconnect/reconnect dengan pause dan snapshot, tanpa host migration.
- [ ] Satu RPC hasil per pemain saat tim selesai; idempotency memakai matchId.
- [ ] CI/build/Code Archive untuk seluruh integrasi sebelum aktivasi katalog. E2E dua akun tetap gerbang terpisah.


## Misi Pulau — validasi protokol room (24 Desember 2026)
- [x] Helper validasi pesan aksi dan snapshot room tanpa dependency baru.
- [x] Guard room/match/host/roster/sequence, ukuran payload, struktur peta, artefak, gerbang, tantangan, dan status.
- [x] Tes otomatis protokol dimasukkan ke `test:games`.
- [ ] Sambungkan helper ke adapter Broadcast pada private room channel yang sudah ada.
- [ ] UI peluncuran host dan halaman game kooperatif.
- [ ] Pause/reconnect host dan satu RPC hasil per pemain setelah menang.
- [ ] CI dan Code Archive final untuk batch ini; E2E dua akun/perangkat tetap gerbang terpisah.

### Hasil gerbang kode protokol room
- [x] Mini Universe CI #663 SUCCESS: 23 tes, ContentPack tests/validation, TypeScript, production build.
- [x] Code Archive #777 SUCCESS pada source commit `c9df036ba764753fe3d591d0d3135e959320df62`.
- [ ] Adapter Realtime dan UI Misi Pulau belum dibuat; E2E dua akun tetap pending.

## Lounge — room berbasis pilihan game (24 Desember 2026)
- [x] Tambahkan katalog game room terpisah dari katalog game mandiri.
- [x] Tambahkan pilihan game saat host membuat room.
- [x] Daftar room menampilkan nama game, kode, host, jumlah pemain, dan status.
- [x] Pertahankan default Grisan Circuit untuk room lama.
- [x] Guard racing-game agar hanya menerima room Grisan Circuit.
- [ ] CI Mini Universe, Supabase Functions, Database Migration, dan Code Archive untuk HEAD batch ini.
- [ ] Setelah CI, terapkan migration dan deploy Edge Function/frontend dengan gerbang persetujuan terpisah.
- [ ] Aktifkan Misi Pulau sebagai game room hanya setelah adapter, UI, sinkronisasi, dan hasil selesai diuji kode.

### Gerbang kualitas Lounge room multi-game
- [x] Mini Universe CI #688 SUCCESS: 26 tes, ContentPack tests/validation, TypeScript, production build.
- [x] Supabase Functions CI #84 SUCCESS: seluruh Deno checks.
- [x] Database Migration CI #33 SUCCESS: clean local reset semua migration.
- [x] Code Archive #842 SUCCESS pada source commit `ecb3fc587952f828355a4b0cd8ceec731ead3539`.
- [ ] Terapkan migration dan deploy Edge Function/frontend setelah gerbang persetujuan.
- [ ] E2E dua akun/perangkat untuk game selection, room list/host, join, isolasi room, dan start.
- [ ] Setelah integrasi Misi Pulau selesai, aktifkan slug-nya dalam katalog room dan tes alur co-op end-to-end.

## Misi Pulau — integrasi runtime room (24 Desember 2026)
- [x] Host memulai dari room Lounge yang sama; server memvalidasi host dan mengunci join saat pertandingan dimulai.
- [x] Simpan `active_match_id` pada room agar anggota dapat melanjutkan setelah melewatkan Broadcast.
- [x] Implementasikan halaman kooperatif 6×6, tiga artefak, tiga gerbang matematika, dan roster 2–15 pemain.
- [x] Gunakan Broadcast room yang sama: turn_action, sync_request, state_sync. Tidak ada polling atau DB write per langkah.
- [x] RLS batasi aksi pada identitas anggota, snapshot pada host, dan SELECT metadata hanya read-only untuk anggota room.
- [x] Host dapat membantu giliran pemain yang offline; host disconnect membuat permainan pause, tanpa host migration.
- [x] Satu RPC hasil idempoten per akun saat tim menang.
- [x] Mini Universe CI #731 SUCCESS: ContentPack tests/validation, game/core/protocol/security tests, TypeScript, production build.
- [x] Supabase Functions CI #90 SUCCESS untuk Edge Functions yang berubah.
- [ ] Database Migration CI #44 dan Code Archive HEAD final: verifikasi sebelum mengunci batch.
- [ ] Terapkan migration/deploy hanya setelah gerbang persetujuan terpisah.
- [ ] E2E dua akun/perangkat: start event, roster, giliran, snapshot sync, host assist, host reconnect, hasil idempoten.

## Mode solo Misi Pulau dan AI Circuit (24 Desember 2026)
- [x] Misi Pulau core mendukung roster 1–15 pemain.
- [x] Hub memisahkan pilihan MAIN BERSAMA dan JELAJAH SENDIRI.
- [x] Mode solo memakai core yang sama, tanpa room, Realtime, atau polling.
- [x] Checkpoint per akun satu baris, payload ringkas posisi/status/artefak/gerbang.
- [x] Simpan saat milestone atau setiap lima aksi; antrikan checkpoint terbaru jika RPC sebelumnya masih berjalan.
- [x] Restore peta deterministic dan progres dari checkpoint.
- [x] Pastikan Circuit solo menggunakan dua AI lokal yang sudah ada; tidak membuat akun dummy.
- [ ] Mini Universe CI, Database Migration CI, dan Code Archive untuk batch solo: verifikasi final HEAD.
- [ ] Production migration/deploy: menunggu approval terpisah.
- [ ] E2E solo save/resume dan multiplayer dua perangkat tetap pending.


## Pembaruan status Misi Pulau — 24 Desember 2026
- [x] Mode JELAJAH SENDIRI dengan satu checkpoint per akun; tidak memakai Realtime, polling, atau write per gerakan.
- [x] Mode room dapat dimulai dengan 1–15 anggota; satu pawn tim dan giliran bersama tetap memakai room Lounge yang sama.
- [x] Grisan Circuit solo memakai dua rival AI lokal; race room tetap memakai peserta sebenarnya.
- [x] Perbaikan konteks pemanggilan Supabase RPC pada halaman solo dan multiplayer serta regression test.
- [x] Mini Universe CI #765 SUCCESS: 45 tes game/protokol/regresi, 4 tes Content Pack, TypeScript, production build.
- [x] Code Archive #1027 SUCCESS pada commit 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd.
- [ ] Terapkan migration yang diperlukan ke Production dan rilis frontend/Edge Function setelah gerbang serta persetujuan rilis.
- [ ] E2E dua perangkat, reconnect, dan uji kapasitas nyata tetap pending; pekerjaan kode tidak dihentikan menunggunya.

Catatan ini menjadi status terbaru dan mengoreksi checklist historis yang masih menyebut room Misi Pulau minimal dua pemain.


### Verifikasi koreksi roster satu pemain — 24 Desember 2026
- Snapshot Realtime kini menerima roster 1–15 pemain; regression test baru memastikan room satu pemain dapat memulihkan snapshot host.
- Mini Universe CI #770 (run 51523016788) SUCCESS pada commit c2627d7efcdf97417e1c0318d68e234592cb4a76: 46/46 game/protocol/regression tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Code Archive #1040 (run 51523016830) SUCCESS, artifact 17741869121, 482.371 byte, source SHA c2627d7efcdf97417e1c0318d68e234592cb4a76.
- Ini verifikasi kode dan build, bukan E2E. Migration Production, deployment, dan pengujian dua perangkat masih pending.


### Hardening checkpoint database — 24 Desember 2026
- Migration `20261224180000_harden_misi_pulau_checkpoint_validation.sql` membatasi payload checkpoint maksimal 512 byte dan tepat lima field resume-critical; objek posisi harus tepat dua koordinat.
- Database menolak status kemenangan yang tidak berada di exit (2,2) atau belum mengumpulkan tiga artefak, serta menolak state bermain yang sebenarnya sudah memenuhi kondisi finish.
- Regression suite kini 47/47 game/protocol/checkpoint tests dan 4/4 Content Pack tests; TypeScript serta production build lulus pada Mini Universe CI #773 (run `51524950403`, commit `aef63e4b6262ae9125fd8b56ca513c29e202ec1a`).
- Database Migration CI #49 (run `51524932582`) masih berjalan pada pemeriksaan terakhir; hasil clean reset belum diklaim. Migration tidak diterapkan ke Production.
- Code Archive #1054 (run `51525023344`) SUCCESS untuk source commit `aef63e4b6262ae9125fd8b56ca513c29e202ec1a`; arsip pasca-pembaruan dokumentasi akan dibuat berikutnya.


### Koreksi hasil migration CI — 24 Desember 2026
- Database Migration CI #49 menemukan sintaks SQL terpotong pada pemeriksaan koordinat di migration hardening (bagian `pos->>'x'`). Ini berasal dari penyusunan teks migrasi, bukan masalah Supabase Production.
- SQL diperbaiki pada commit `577ffb3ddae0cf850e735cb72b89edd49ae4e9d0`; validasi x dan y kini masing-masing lengkap dan regression test #775 memeriksa keduanya secara eksplisit.
- Database Migration CI #50 (run `51525228114`) sedang mengulang clean reset; pada pembaruan ini stack Supabase lokal masih dalam tahap start, jadi hasil migrasi belum diklaim lulus.
- Mini Universe CI #773 SUCCESS dengan 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, TypeScript, dan production build. Mini Universe CI #775 sedang berjalan untuk commit test koordinat terbaru.
- Tidak ada migration Production atau deployment yang dilakukan.


### Verifikasi setelah perbaikan SQL — 24 Desember 2026
- Mini Universe CI #775 (run `51525258038`) SUCCESS pada commit `332b8652fb9bee4d2de94ef673912957320fb77e`: 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Regression tests kini memastikan kedua ekspresi koordinat x/y tidak terpotong dan tetap membatasi nilai ke 0–5.
- Database Migration CI #50 (run `51525228114`) masih berada pada tahap menyalakan stack Supabase lokal; belum masuk ke langkah penerapan migration. Jadi status SQL clean reset masih pending, bukan lulus.
- Perbaikan migration telah diarsipkan di Code Archive #1063 pada commit `577ffb3ddae0cf850e735cb72b89edd49ae4e9d0`; arsip dokumentasi terbaru akan dibuat setelah catatan ini.


### Hasil akhir validasi migration checkpoint — 24 Desember 2026
- Database Migration CI #52 (run `51525619567`) berhasil melewati `Start disposable local Supabase` dan `Apply every migration from a clean database` pada commit `0d2f2fb11bd3a764c4bae586e0f08a561c70ea79`.
- SHA file migration hardening pada commit yang diuji identik dengan file di main saat ini (`1759948feccdb83a42edb1f9ecf4b298c04d615b`); migration yang diuji adalah fungsi tunggal 89 baris tanpa fragmen duplikat.
- Mini Universe CI #779 (run `51525720968`) SUCCESS pada commit `2ea401daf7a469816eedb3adb39e373bc8c4310c`: 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Code Archive #1084 (run `51525720788`) SUCCESS, artifact `17742263978`, 490.192 byte, source SHA `2ea401daf7a469816eedb3adb39e373bc8c4310c`. Archive #1085 berasal dari workflow_run CI sebelumnya; gunakan #1084 sebagai arsip push untuk source commit ini.
- Dengan demikian, kode terbaru dan seluruh migration telah lulus pemeriksaan otomatis di lingkungan lokal disposable. Ini bukan penerapan Production atau E2E dua perangkat.
