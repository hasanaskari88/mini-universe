
## Profil Pemain dan Avatar — audit source 24 Desember 2026
- [x] Source `main` diperiksa: halaman profil, server action, Avatar Studio, builder 3D bersama, thumbnail SVG, dan helper login.
- [x] Alur simpan profil tetap memvalidasi nama dan setiap opsi avatar dengan allowlist server; perubahan hanya disimpan saat tombol Simpan digunakan.
- [x] Preview editor dan avatar Lounge memakai builder model yang sama; thumbnail memakai SVG lokal.
- [ ] Uji browser simpan/muat ulang profil dan kesesuaian preview, thumbnail, serta avatar Lounge.
- [ ] Uji fallback WebGL dan tampilan desktop/HP.
- [ ] Uji dua akun pada room yang sama untuk memastikan identitas avatar masing-masing tetap benar.
- Tidak ada perubahan runtime/backend/database pada audit ini; Misi Pulau tetap dibekukan sementara.

## Perbaikan source terbaru — Lounge Hall of Fame — 24 Desember 2026
- [x] PR #15 merged ke `main` (`d37aa6c6a9e63014c1f43885c3cad3fef2edd650`): literal `\\n` di antara tombol tab dihapus; struktur JSX sudah normal.
- Code Archive #1337 SUCCESS: run `51581661311`, artifact `17766586138`, 575,585 bytes, SHA-256 `a14efac5fbd83966ed8a1cf0d4ae596886cf2800ec84cd4de029a1121bb5b5ea`; source docs commit `c3014d404732a74912ad02b048f150e9f1b8c873`; retensi sampai 24 Maret 2027.
- Vercel Production READY: deployment `dpl_7Ugo6aF5W88LVfS76p3Rn7iHqQ1d`, URL `https://mini-universe.vercel.app`, source runtime merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`; alias utama terpasang, `aliasError: null`.
- [x] PR CI run `51581409723` SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- [ ] Verifikasi visual Lounge/Hall of Fame pada browser desktop dan HP masih menunggu uji nyata.
- Tidak ada perubahan backend/Supabase; Misi Pulau dibekukan sementara sesuai prioritas kerja.

# Known Issues — pembaruan 24 Desember 2026

## Status rilis kamera Misi Pulau terbaru
- PR #14 merged ke `main`; runtime source commit `ab584c5b48db8ce9aa857c97e57c63544db355c2`.
- Kamera 3D kini memakai interpolasi posisi `2.8` (sebelumnya `3.8`), dengan dead zone 3,5 unit dan batas follow 4,5 unit/detik.
- Main CI #892 (run `51574093775`) SUCCESS: 98/98 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_ESkE1mZVZYy4dhUgLxUNGJvxVyF8`; source SHA cocok dengan runtime; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` aktif.
- Code Archive #1326 SUCCESS: run `51574093720`, artifact `17762798834`, 573,652 bytes, SHA-256 `7a6d8e1288fcf2b0bbd70ec9a4a0d8c36ccae224793309879da81b7a3079723b`; source SHA cocok dengan runtime; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, migration, schema, RPC, Edge Function, Realtime, atau dependency.
- E2E WebGL desktop/HP, kamera setelah tuning, kontrol sentuh, dan dua akun/perangkat tetap pending; CI/build bukan klaim E2E.

## Belum selesai

- [ ] Verifikasi visual kamera WebGL desktop/HP setelah interpolasi 2,8; uji dua akun/perangkat dan siklus 20 soal tetap pending.

## Misi Pulau Free-Roam — status verifikasi 24 Desember 2026
- [x] Gerak continuous dengan animasi avatar, kamera mengikuti, keyboard, dan touch D-pad press-and-hold.
- [x] Pulau 60×60 dengan 20 soal unik dan portal akhir.
- [x] Multiplayer independent movement/progress/timer; tidak ada giliran tunggal.
- [x] RLS untuk Broadcast posisi/selesai; tidak ada write DB per frame.
- [x] Hasil selesai disimpan idempotent dan masuk Poin Universe; rekor waktu tercepat memiliki tab Hall of Fame sendiri.
- [x] Migration Production applied; leaderboard Edge Function v11 ACTIVE.
- [x] Mini Universe CI #865 dan Supabase Functions CI #118 SUCCESS. Database Migration CI #82 SUCCESS untuk SQL yang sama; validasi ulang main setelah rename file migration masih berjalan.
- [x] Vercel Production READY; alias mini-universe.vercel.app dan grisan-universe-heins14-6684.vercel.app terverifikasi.
- [ ] Uji visual WebGL desktop/HP dan E2E dua akun/perangkat; belum dilakukan, jangan klaim lulus.

## Status rilis Misi Pulau full-screen — 24 Desember 2026
- [x] Source PR #4 merged; CI #841 dan CI main lulus.
- [x] Vercel Production READY `dpl_DG1LigUW5okcEDtAQM461MCbwNfo` dari commit `f80ed4ba9936550e29b82656943c75a5708e28ec`.
- [x] Code Archive #1267 SUCCESS, artifact `17753108250`.
- [ ] Visual WebGL desktop/HP dan E2E dua akun/perangkat belum diverifikasi nyata.

## Pemeriksaan setelah batch Misi Pulau full-screen — 24 Desember 2026
- [x] UI Misi Pulau solo/room diubah menjadi dunia 3D full-viewport dengan kamera mengikuti avatar; panel samping dipindah menjadi HUD dan popup.
- [x] Peta mini dibuka dari ikon; roster tim dan petunjuk juga memakai popup.
- [x] CI PR #841 lulus 79/79 game tests, 4/4 Content Pack tests, validator, TypeScript, dan production build.
- [ ] Pemeriksaan visual WebGL desktop/HP dan E2E dua akun/perangkat tetap menunggu uji nyata.
- Catatan mekanik: gerak masih turn-based pada peta logis 6×6; perubahan ini tidak mengklaim free-roam fisika penuh.

## Pemeriksaan lanjutan setelah rilis 24 Desember 2026
- Tampilan Lounge di perangkat desktop/HP, navigasi admin dengan akun admin nyata, pengelolaan bank soal melalui browser, dan balapan dengan dua akun/perangkat perlu diverifikasi secara nyata.
- CI kode #812, Functions #95, dan Database Migration #60 telah lulus; migration Production dan bank 20 soal sudah diverifikasi melalui query. Status ini tidak menggantikan E2E browser.
- Tidak ada bug runtime yang diketahui dari pengujian otomatis pada batch ini.

# Known Issues — status aktual

Tanggal pembaruan: 24 Desember 2026. Backend Production sudah tersinkron dengan migration dan Edge Functions batch Misi Pulau; frontend batch terbaru sedang diproses.

**Production aktif.** Daftar ini hanya memuat pekerjaan yang belum terbukti selesai; catatan historis setelah pemisah tetap dipertahankan sebagai arsip.

## Belum selesai

- [ ] Tool validasi/impor/ekspor ContentPack JSON dan content loader lokal belum dibuat. Keputusan awal: jalankan offline/lokal tanpa koneksi database Production; belum ada kebutuhan terbukti untuk database atau service kedua. Detail: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

- [ ] Integrasi assignment paket soal CBT ke runtime: endpoint resmi `GET /api/integrations/grisan/questions` belum ditemukan pada branch main CBT rekanan. Grisan Circuit tetap memakai generator soal server sebagai fallback.
- [ ] Implementasi baseline multi-game: adapter room untuk game tambahan, Map Pack runtime, dan peluncuran host. Metadata katalog sudah disiapkan; game baru belum diaktifkan.
- [x] Misi Pulau solo dan multiplayer room 1–15 pemain tersedia pada source dan backend Production. Keenam migration telah diterapkan; Edge Functions terkait ACTIVE. E2E reconnect/dua perangkat tetap pending. Detail: [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md) dan [Arah Multiplayer Game Tambahan](MULTIPLAYER_GAME_DIRECTION_2026-12-24.md).
- [ ] E2E dua akun/perangkat: create/join room, SIAP opsional, countdown, lima soal, BOOST, finish, hasil, leaderboard, leave, host transfer, force-close admin, dan hasil game santai → ledger → Hall of Fame/riwayat.
- [ ] Reconnect Realtime dan pemeriksaan visual desktop/mobile.
- [ ] Uji kapasitas bertahap sampai target awal 20–100 pemain; jangan menganggap kapasitas terbukti dari CI.

## Sudah diperbaiki di source/Production

- [x] Hall of Fame Poin Universe menjumlahkan seluruh event ledger pada season aktif, termasuk `universe_game`; mode Hasil Balapan tetap terpisah.
- [x] Dikejar Macan dan Charlie Sirkus 3D mengirim satu ringkasan akhir melalui RPC idempoten; retry memakai runId yang sama.
- [x] Rekap admin menggabungkan hasil game santai dan attempt Grisan Circuit dalam total sesi, aktivitas terbaru, dan riwayat permainan.
- [x] Edge Function `admin-player-management` v16 ACTIVE; Mini Universe CI #608, Supabase Functions CI, dan Code Archive untuk commit `09b33d105940693159672651e857d0e2a8df1488` SUCCESS.
- [x] Batch frontend Production `dpl_6okXHhcR2zcNCvtF6ae8jYPMYhk6` READY dari source commit `f93d8c5793c4d4ee80cb16ab14e6e7b1ce38cc9b`.

## Batas klaim pengujian

- Skor game santai bersifat trust-based/gamifikasi, bukan nilai ujian resmi atau kompetisi berhadiah.
- CI, pemeriksaan source, dan HTTP/SSR smoke test bukan pengganti login valid dan E2E.
- Browser E2E dua akun/perangkat, retry saat jaringan gagal, visual desktop/mobile, dan beban belum diklaim lulus.
- Detail: [Audit Rilis Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md), [Audit Terpadu](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md), dan [Kontrak Integrasi Game Universe](UNIVERSE_GAME_INTEGRATION_CONTRACT_2026-12-24.md).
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


## Inventaris game dan batas Supabase — 24 Desember 2026

- Inventaris jenis game sudah dibuat, tetapi selain tiga game yang tercatat ada saat ini, kandidat lain belum diimplementasikan. Lihat [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).
- Misi Pulau masih keputusan arsitektur, belum tersedia sebagai game runtime.
- Policy private Realtime untuk Broadcast send oleh client belum diverifikasi. Event chat saat ini dikirim melalui Edge Function service-role; jangan menyimpulkan client boleh mengirim event langsung.
- Broadcast tidak menulis row database, tetapi tetap memakai kuota Realtime. Payload/event harus diskret dan kecil; tidak boleh ada streaming posisi/frame, polling, heartbeat, atau penyimpanan per giliran.
- Game lokal yang tidak membutuhkan Hall of Fame sebaiknya tidak mengirim hasil ke Supabase. Game yang mencatat poin memakai satu RPC idempoten di akhir.


## Broadcast client untuk multiplayer tambahan — 24 Desember 2026

- Private room channel saat ini belum mengizinkan client mengirim Broadcast langsung: migration room hardening menghapus policy send lama; policy yang ada hanya untuk Presence.
- Solusi yang disepakati: migration policy INSERT sempit pada `realtime.messages`, hanya `extension='broadcast'`, topic harus cocok dengan room, dan `auth.uid()` harus menjadi anggota room. Tidak memberi akses `persistence`.
- Client Broadcast tidak disimpan secara default selama `persist` tidak diaktifkan; izin dihitung saat channel join, bukan query membership per event. Tetap perlu memperhitungkan kuota pesan/koneksi Realtime.
- Tidak perlu Edge Function relay atau query database per langkah jika policy ini sudah diuji. Jangan membuat policy global.


## ContentPack dan katalog Hub — 24 Desember 2026
- Validator ContentPack lokal sudah tersedia dan masuk CI. Saat ini belum ada file paket JSON aktual; folder kosong lolos dengan status informatif.
- Validator memeriksa kontrak metadata umum dan ID item, belum memvalidasi struktur item khusus, gambar/audio, atau sambungan Map Pack. Tambahkan pemeriksaan khusus bersama paket pertama agar tidak menebak skema.
- Hub aktif membaca `universe_games` dari Edge Function `universe-games`; `app/games/catalog.ts` tidak otomatis menjadi sumber data Hub. Metadata registry dan konten statis GitHub adalah dua domain berbeda yang perlu diselaraskan saat game ditambahkan.
- Loader konten dan Map Pack Misi Pulau belum dibuat.


## Chat Room dan Broadcast Universe — 24 Desember 2026
- Policy Production sudah mengizinkan anggota room mengirim Broadcast pada topic room miliknya dan semua pengguna terautentikasi menerima topic `universe:announcements`. Policy global tidak memberi hak INSERT kepada client; hanya Edge Function service-role setelah validasi admin yang mengirim.
- Dropdown Chat Room yang ada hanya tampil saat pemain berada di room Lounge. Pesan chat room tetap dikirim melalui Edge Function `racing-lobby` dan tidak disimpan sebagai riwayat.
- Komponen Broadcast global sudah dipasang pada root layout, tetapi memerlukan sesi login dan deployment frontend untuk aktif pada website produksi.
- Edge Function `universe-broadcast` tersedia di source, belum dideploy. E2E dua akun/perangkat belum dilakukan.
- Pesan global bersifat live-only: pemain yang offline ketika pengumuman dikirim tidak menerima replay atau riwayat.

## Chat/Broadcast — batasan dan verifikasi tersisa (24 Desember 2026)
- Chat room saat ini hanya tersedia pada Lounge ketika room berstatus waiting; pesan dikirim lewat Edge Function service-role ke private room channel, tidak disimpan sebagai riwayat permanen.
- Broadcast global hanya dapat dikirim admin; pemain menerima pengumuman ketika online dan terhubung. Tidak ada replay untuk pemain yang offline saat pesan dikirim.
- Rate limit di Edge Function bersifat best-effort per instance, bukan penghitung terdistribusi lintas instance. Ini cukup sebagai pagar ringan, bukan jaminan anti-spam global.
- Unit tests dan Deno type-check telah ditambahkan; verifikasi WebSocket dua akun/perangkat, isolasi room, role player/admin, dan pergantian sesi masih pending.
- Source belum dideploy setelah audit; jangan menganggap perubahan kode terakhir sudah aktif di website Production.

## Misi Pulau — batasan integrasi awal (24 Desember 2026)
- Koordinator state adalah host browser. Snapshot disimpan pada sessionStorage tab host, bukan database; host refresh pada tab yang sama dapat memulihkan state, tetapi kehilangan sesi/tab host dapat menghentikan pertandingan.
- Tidak ada host migration. Jika host offline, semua pemain pause sampai host tersambung kembali.
- Jika anggota biasa offline saat gilirannya, host dapat membantu menjalankan giliran. Presence mungkin memiliki jeda saat koneksi terputus.
- Snapshot dan hasil kemenangan tetap dikirim melalui Broadcast/RPC yang sudah ada; tidak ada event log atau state per langkah di database.
- Migration RLS, registrasi game, dan active_match_id belum diterapkan ke Production. Jangan deploy sebelum clean migration CI dan approval.
- E2E dua akun/perangkat untuk Broadcast RLS, reconnect, host assist, dan idempotensi hasil masih pending.

## Mode solo Misi Pulau — batasan checkpoint (24 Desember 2026)
- Checkpoint disimpan pada milestone atau setiap lima aksi valid. Jika browser ditutup sebelum checkpoint berikutnya, paling banyak empat aksi terakhir perlu diulang.
- Challenge matematika yang sedang terbuka tidak disimpan; setelah resume, pemain kembali ke checkpoint sebelumnya dan dapat membuka gerbang kembali.
- Hanya satu checkpoint terbaru per akun; memulai perjalanan baru menggantikan checkpoint perjalanan sebelumnya.
- Jika jaringan gagal saat checkpoint, progres tetap ada di memori halaman dan dapat dicoba simpan lagi; jangan menutup halaman sebelum retry berhasil.
- Migration checkpoint belum diterapkan ke Production. Solo route belum dapat digunakan di Production sampai migration dan frontend deploy disetujui.


## Pembaruan batasan Misi Pulau — 24 Desember 2026
- Room Misi Pulau mendukung 1–15 anggota; server dan tombol host sudah diselaraskan. Room satu pemain tidak membutuhkan akun dummy.
- Mode JELAJAH SENDIRI tidak membuka channel Realtime. Checkpoint hanya satu record terakhir per akun; posisi, status, artefak, dan gerbang dibutuhkan untuk memulihkan progres tanpa event log.
- Circuit solo memiliki dua AI lokal; mereka tidak masuk roster akun dan tidak memerlukan Supabase.
- CI #765 dan Code Archive #1027 lulus. Migration Production dan E2E nyata tetap pending.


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

### Catatan audit terbaru — 24 Desember 2026
- Diperbaiki celah kontrol room selesai: helper `canPlayMissionRoom` mensyaratkan room `starting`, channel tersambung, host online, dan giliran sah.
- Migration checkpoint sebelumnya memiliki fragmen SQL yatim setelah grant. Source sudah dibersihkan dan test mengunci jumlah definisi fungsi/assignment.
- Mini Universe CI run `51528990282` SUCCESS dan Code Archive run `51528990271` SUCCESS pada source `0e1fda3957bf6bc99b55e7cf1073981edc318673`.
- Database Migration CI run `51528990320` masih pada startup stack disposable. Ini status pending, bukan lulus.
- Tidak ada Production migration/deployment. Risiko tersisa: validasi migration terbaru setelah stack startup, private Realtime E2E, dan dua perangkat.

### Pembaruan status verifikasi — 24 Desember 2026
- Status clean migration reset kini **lulus**: Database Migration CI #56 (run `51528990320`) berhasil menjalankan seluruh migration pada database disposable kosong.
- Mini Universe CI #787 (run `51528990282`) lulus; Code Archive #1112 (run `51529314654`) cocok dengan source commit dokumentasi terbaru.
- Risiko tersisa bukan SQL clean reset, melainkan verifikasi runtime private Realtime, E2E dua perangkat, dan urutan deployment Production yang belum disetujui/dijalankan.

### Status audit Realtime — 24 Desember 2026
- Audit statis policy room Broadcast selesai: read hanya anggota, action hanya identitas pemilik giliran di room Misi Pulau aktif, sync request anggota, snapshot host terautentikasi. Presence dipisah.
- Risiko tersisa: verifikasi runtime private Realtime dua perangkat dan reconnect.
- Code Archive #1113 artifact `17745365974` tersimpan untuk source `ec8666b964bfb19e82a05d19891515569720ef44`.

### Catatan verifikasi terbaru — 24 Desember 2026
- Regression test baru untuk idempotensi hasil dan finish room lulus: 51/51 game/protocol/security/checkpoint tests pada Mini Universe CI #788.
- 4/4 Content Pack tests, TypeScript, validator, dan production build juga lulus.
- Code Archive artifact `17743913790` cocok dengan source commit `ec6ff5fa563227e91fed9a71df642c936ea2d971`.
- Tidak ada perubahan Production. E2E dua perangkat masih pending.

### Batch sinkronisasi snapshot otoritatif Misi Pulau — 24 Desember 2026
- Audit menemukan pemain non-host dapat mengaktifkan kontrol setelah channel tersambung tetapi sebelum menerima snapshot host; state lokal awal belum tentu sama dengan progres room yang sebenarnya.
- Ditambahkan `authoritativeStateReady` sebagai syarat `canPlayMissionRoom`. Host menandai state siap setelah memulihkan/membuat state lokal; pemain non-host baru siap setelah menerima snapshot valid dari host.
- Saat non-host reconnect atau channel error/timeout/closed, readiness direset dan kontrol tetap terkunci sampai snapshot valid diterima kembali. Channel readiness, host presence, room status, dan giliran tetap menjadi syarat yang sudah ada.
- Regression test helper memeriksa bahwa state belum otoritatif tidak dapat memainkan room; TypeScript memastikan properti baru terhubung ke client dan deklarasi tipe.
- Mini Universe CI #796 (run `51536237246`) SUCCESS pada commit `f5d82f8d23ea570df967e06367498667dfb32232`: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1136 (run `51536237271`) SUCCESS untuk source commit yang sama; artifact `17747249803`, ukuran 505.742 byte, SHA-256 `08d970f7f77b5bc11c219662c4962ea97ef7ea322aa7980788f79309ef17b911`.
- Tidak ada perubahan SQL, RPC, atau frekuensi penyimpanan; tidak ada deploy Production. Private Realtime E2E dua perangkat masih belum diverifikasi.


### Antrean checkpoint solo — 24 Desember 2026
- Risiko sebelumnya: checkpoint yang datang ketika RPC aktif hanya disimpan sebagai pending dan pemanggil tidak menunggu pending write selesai.
- Perbaikan source: antrean serial; semua pemanggil menunggu checkpoint miliknya dan antrean pulih setelah kegagalan.
- Regression tests menguji wait, ordering, dan retry. CI #797 berjalan pada commit 8bfdb6518423fd5a5c37ce3f28260ef610de521b; status akhir dibaca dari workflow.
- Tidak ada perubahan database/Production. Perilaku browser nyata dan dua perangkat tetap perlu verifikasi.


### Verifikasi final batch antrean checkpoint — 24 Desember 2026
- Mini Universe CI #798 (run 51537425147) SUCCESS pada source commit e5af921be6db8b6c5bdaa911031ce47b9e757b65.
- 54/54 game/protocol/security/checkpoint tests lulus; 4/4 Content Pack tests lulus; validator Content Pack, TypeScript, dan production build lulus.
- Code Archive #1142 (run 51537425267) SUCCESS, artifact 17746903986, ukuran 511.303 byte, SHA-256 e51f46151a1226e3303236fe3e04e6f57d67868f56224834949ea922ec81eb03. Arsip source commit e5af921be6db8b6c5bdaa911031ce47b9e757b65.
- CI #797 sebelumnya menangkap dua masalah integrasi TypeScript (deklarasi .d.mts dan ref nullable); keduanya diperbaiki sebelum CI #798, bukan diabaikan.
- Tidak ada perubahan SQL/RPC, deploy Production, atau klaim E2E. Uji private Realtime dua perangkat tetap pending.


### Verifikasi tambahan lifecycle hasil akhir — 24 Desember 2026
- Mini Universe CI #799 (run 51537764787) SUCCESS pada source commit 74244ea7e3746d383bac2b60568c637783c698a3.
- 56/56 game/protocol/security/checkpoint tests lulus, termasuk dua regression tests baru: retry hasil Misi Pulau tetap memakai match ID yang sama; dua game HTML hanya melaporkan completion sekali; wrapper mengulang hasil pending yang identik dan memeriksa origin serta sumber iframe.
- 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1145 (run 51537764805) SUCCESS, artifact 17746884984, 513.105 byte, SHA-256 ba96f29c773aa057b62115b9d5078c665f826c869a872241739c02a51904fd42. Source SHA sama dengan commit kode yang diuji.
- Belum ada deploy Production atau perubahan DB. E2E private Realtime dua perangkat tetap dicatat sebagai pending, bukan dianggap lulus.


## Pemeriksaan keterbacaan Lounge — 24 Desember 2026
- [x] Source diperbaiki untuk teks empty-state room dan link avatar/profil yang sebelumnya mewarisi warna pucat.
- [x] Starfield bergerak diganti dot texture statis yang halus; warna latar, header, kartu, dan teks disatukan.
- [ ] Verifikasi tampilan nyata desktop/HP setelah deployment masih menunggu pemeriksaan browser.


## Status setelah batch Lounge readability — 24 Desember 2026
- [x] Mini Universe CI #816 lulus: 68/68 game/protocol/regression tests dan 4/4 Content Pack tests; validator, TypeScript, build lulus.
- [x] Code Archive #1200 sukses untuk source runtime commit df7fe4042c6dedfacd63689ac50ddb124e28bbc2.
- [x] Production deployment dpl_GHX5GZzsVidpVc6LmdXCvh4veyRv READY.
- [ ] Pemeriksaan visual nyata pada desktop dan HP masih menunggu.
- [ ] E2E dua akun/perangkat dan reconnect room masih menunggu.

 
## Misi Pulau — status koreksi 3D dan koneksi — 24 Desember 2026
- [x] Implementasi scene pulau 3D untuk mode room dan solo; aturan/peta game tidak berubah.
- [x] Hilangkan keharusan menunggu presence echo host untuk memulai aksi setelah snapshot tersedia.
- [x] Retry permintaan snapshot dan aksi guest otomatis; tidak lagi menampilkan pesan “Host perlu menyambungkan ulang” pada kegagalan ACK snapshot.
- [x] Tambah regression test source untuk world 3D dan alur reconnect.
- [ ] Jalankan seluruh CI dan TypeScript/Production build pada commit batch final.
- [ ] Verifikasi visual WebGL pada desktop dan HP.
- [ ] E2E dua akun/perangkat: start, giliran bergantian, gerbang matematika, reconnect host/guest, dan finish.

- [x] Host membantu giliran pemain offline menggunakan identitas host sendiri; protocol membatasi delegasi hanya untuk host room.
- [ ] Uji E2E nyata host/guest offline dan reconnect masih menunggu.


## Status rilis Misi Pulau 3D
- [x] CI #838 lulus: 77/77 game/protocol/regression tests dan 4/4 Content Pack tests; TypeScript dan Production build lulus.
- [x] Production deployment `dpl_5dzV8o8V2DktBcYFPEPJBEoJz1xF` READY.
- [x] Code Archive runtime #1255 sukses untuk source yang dirilis.
- [ ] Visual WebGL desktop/HP masih menunggu pemeriksaan nyata.
- [ ] E2E dua akun/perangkat (giliran, soal gerbang, host/guest reconnect, finish) masih menunggu.

## Status rilis Production Misi Pulau — 24 Desember 2026
- Vercel Production READY: `dpl_B6mbEDpdZwaz92tnzR3JLCvi1gJH`, source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`.
- Alias Production sudah dipindahkan dan diverifikasi: https://mini-universe.vercel.app dan https://grisan-universe-heins14-6684.vercel.app.
- Build Vercel selesai: Next.js compile sukses, TypeScript berjalan, static page generation selesai, dan route `/games/misi-pulau` masuk hasil build.
- Supabase Production migration `20261224094247_misi_pulau_free_roam_records` applied; Edge Function `leaderboard` ACTIVE v11 dengan JWT verification.
- Code Archive #1280 SUCCESS untuk source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`: artifact `17756391807`, 551,261 byte, SHA-256 `61b1b252360feac34a9377414f123504b1cacff156a60f2d0a646a61e969195e`.
- Verifikasi visual WebGL desktop/HP dan E2E dua akun/perangkat tetap menunggu pengujian nyata; READY/build/CI bukan klaim bahwa E2E sudah lulus.


## Batch hemat kuota Realtime Misi Pulau — 24 Desember 2026
- Audit menemukan sinkronisasi posisi sebelumnya mengirim Broadcast sekitar 6–7 kali/detik per pemain. Karena setiap Broadcast dihitung satu pesan terkirim ditambah satu pesan untuk setiap subscriber, room 15 pemain dapat menghasilkan sekitar 1.500 delivery events/detik hanya dari gerakan.
- Perubahan batch: gerakan avatar tetap sepenuhnya lokal dan render tetap 3D mulus; sinkronisasi posisi antar-avatar melalui Supabase dihapus. Room tetap multiplayer sebagai sesi bersama: roster/online presence terlihat, setiap pemain punya progres dan timer sendiri, dan satu event `player_finished` dikirim saat selesai untuk status room. Tidak ada tabel/log gerakan atau write DB per frame.
- Snapshot posisi lokal diperlambat menjadi paling banyak sekali per detik untuk state browser; tidak memengaruhi animasi atau kontrol gerak.
- Checkpoint solo dihemat dari setiap 3 menjadi setiap 5 jawaban benar; checkpoint akhir tidak lagi ditulis terpisah karena RPC hasil akhir sudah mencatat penyelesaian.
- Tidak ada migration, tabel, Edge Function, atau service baru. Target: menurunkan Realtime messages/egress secara material dan menjaga jalur hasil akhir idempoten.
- Verifikasi otomatis dan Code Archive dijalankan pada commit batch; uji browser visual dan E2E dua akun tetap dicatat terpisah.


## Batch kamera nyaman Misi Pulau — 24 Desember 2026
- Mengacu pada prinsip third-person camera Cinemachine: dead zone, soft follow/damping, dan batas gerak kamera. Referensi: Unity Cinemachine Position Composer (https://docs.unity.cn/Packages/com.unity.cinemachine%406.6/manual/CinemachinePositionComposer.html) dan Unreal Engine camera lag (https://www.unrealengine.com/tech-blog/six-ingredients-for-a-dynamic-third-person-camera).
- Kamera tidak lagi menempel langsung pada koordinat avatar. Anchor kamera memiliki dead zone 2,2 unit; setelah avatar keluar dari area tersebut kamera mengejar bertahap dengan damping dan batas kecepatan 5,5 unit/detik.
- Rotasi kamera mengejar arah avatar secara bertahap, dengan batas 1,6 radian/detik dan interpolasi posisi kamera lebih lembut. Gerakan avatar, kecepatan, kontrol keyboard/sentuh, checkpoint, dan alur 20 soal tidak diubah.
- Implementasi memakai helper murni tanpa dependency/layanan baru. Tes mencakup dead zone, batas kecepatan, lintasan sudut terpendek, delta waktu ekstrem, dan integrasi kamera 3D.
- Pengujian visual WebGL desktop/HP dan E2E dua perangkat tetap perlu verifikasi nyata setelah rilis.


## Rilis kamera nyaman Misi Pulau — Production — 24 Desember 2026
- PR #7 merged ke main; merge commit `e4dd1a5a3139215ec02a59e2921a2ee090f5d415`.
- Mini Universe CI #873 pada PR dan CI #874 setelah merge: SUCCESS. Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build seluruhnya lulus.
- Vercel Production `dpl_8Xb5tE5x3gj7GAEzagBJKa4XYAW6` READY dari commit yang sama; alias utama `https://mini-universe.vercel.app` sudah terpasang.
- Code Archive #1285 SUCCESS, artifact ID `17756444764`, ukuran 556.419 byte, SHA-256 `0a5aeb2d8100c394b1366ed44705b61087ce230ad6ed3170632b34f78d2b39b2`, retensi sampai 24 Maret 2027. Arsip ini memuat kode hasil merge; pembaruan dokumentasi rilis ini akan memicu arsip dokumentasi terbaru berikutnya.
- Tidak ada perubahan Supabase, migration, tabel, RPC, Edge Function, atau dependency baru pada batch kamera ini.
- Uji visual WebGL desktop/HP dan E2E dua akun/perangkat tetap belum dilakukan; jangan disamakan dengan CI/build yang lulus.


## Misi Pulau — verification still pending
- Automated source tests cover camera-relative movement, locked camera heading, pause timing and local audio contract.
- Actual WebGL camera feel, mobile D-pad, browser audio support/autoplay behavior, and two-account/two-device room behavior still require real-device E2E. Do not mark those as passed based on CI.
- If a browser does not support Web Audio API, the game remains playable but synthesized audio is unavailable.


## Misi Pulau controls batch — release state
- The source formatting issue found by CI #877 was fixed in PR #9; CI #879 and main CI #880 pass.
- Production is READY on commit `1c83c04d371fd6f0d03e37dfc023b7ceced64987`.
- Still pending: verify actual camera feel and controls in WebGL on desktop/mobile, browser audio behavior (including mute/autoplay restrictions), and room behavior with two accounts/devices. CI does not replace these checks.


## Misi Pulau — camera and checkpoint fixes
- The previous test run #881 exposed two outdated assertions; updated assertions now check the real camera-view vector and floating-point zero tolerance. CI #882 and #883 pass.
- Runtime fix addresses checkpoint trigger not resetting after panel deactivation; tests cover correct/incorrect answers and completed checkpoints.
- Real WebGL camera feel, mobile controls, and a complete 20-station playthrough still require actual browser/device verification.

## Misi Pulau — kamera manual dan arah lateral (batch menunggu verifikasi)
- Input lateral dibalik berdasarkan laporan uji pengguna; pastikan lagi arah kiri/kanan pada desktop dan sentuh setelah deploy.
- Tombol kamera kiri/kanan 45° dan reset sudah ditambahkan pada branch batch; transisi kamera dikontrol batas kecepatan agar tidak berputar mendadak.
- CI dan uji source belum boleh disamakan dengan uji visual WebGL. Desktop, HP, dan E2E dua akun/perangkat tetap harus diperiksa nyata.
- Checkpoint sebelumnya dilaporkan kembali normal; regresi checkpoint tetap termasuk suite test.

## Rilis Production — koreksi kiri-kanan dan kamera manual Misi Pulau — 24 Desember 2026
- PR #11 merged ke `main`; source commit `7e9c13955acfb4683ef2d03f55b9347ea433f14a`.
- CI PR #885 dan Main CI #886 SUCCESS. Main: 95/95 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript check, dan Production build lulus.
- Vercel Production READY: `dpl_9Pi5qoxHcqGBg1HGAiQ1VjCSqacc`; alias utama `https://mini-universe.vercel.app` dan alias `https://grisan-universe-heins14-6684.vercel.app`.
- Code Archive #1304 SUCCESS: artifact `17760501633`, 566,193 bytes, SHA-256 `13f01f7be5cff4bf720af4efb646d3765b8513bd85b6bc38107ed29eb79bc1c4`, source commit sama dengan Production; retensi sampai 24 Maret 2027.
- Supabase tidak berubah: tanpa migration, schema, RPC, Edge Function, Realtime, dependency, atau write tambahan.
- E2E WebGL desktop/HP, rasa orbit kamera, kontrol sentuh, dan siklus misi penuh masih perlu pemeriksaan nyata; tidak diklaim lulus dari CI.

## Misi Pulau — poin sementara dan panduan gerbang (batch verifikasi)
- Preview poin dihitung lokal; validasi test memastikan formula sama dengan formula hasil akhir. Pastikan nilai HUD terasa jelas dan tidak menutupi kontrol pada layar kecil.
- Tombol panduan muncul setelah 20/20; kamera diarahkan ke gerbang dan minimap dibuka. Periksa arah visual aktual di WebGL desktop/HP setelah deploy.
- Tidak ada backend write/query tambahan dari fitur HUD/panduan. E2E nyata tetap perlu dilakukan setelah rilis.

## Rilis Production — HUD poin sementara dan panduan gerbang Misi Pulau — 24 Desember 2026
- PR #12 merged ke `main`; runtime source commit `02d607ff90df750861c8bbcd47bad4b7ad3ff7f2`.
- Main CI #888 (run `51570600442`) SUCCESS: 97/97 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_VkwWVHyYZXjHP8QoncAy8cSFL8U4`; alias `https://mini-universe.vercel.app`, `https://grisan-universe-heins14-6684.vercel.app`, dan git-main alias aktif.
- Code Archive #1310 SUCCESS: artifact `17760763150`, 569,534 bytes, SHA-256 `ab6383b8a23744a1f56273a4e41d047ee8721cbd18b95ea6e89427082d409c7d`; source SHA sama dengan commit Production; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase: fitur poin sementara dan panduan gerbang dihitung/dioperasikan di client; tanpa migration, schema, RPC, Edge Function, Realtime, query/write baru, atau dependency.
- Verifikasi browser WebGL nyata, layout desktop/HP, arah kamera ke gerbang pada posisi berbeda, dan siklus finish lengkap masih menunggu uji perangkat; tidak diklaim lulus dari CI.
