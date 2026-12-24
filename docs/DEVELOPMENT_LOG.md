## 24 Desember 2026 — audit hasil game HTML dan keputusan integrasi
- Memeriksa seluruh alur hasil pada `public/games/dikejar-macan.html` dan `public/games/sirkus-3d.html`, serta keterangan Hub `/games`.
- Kedua game menghitung QUIZ_DATA, jawaban benar, skor/koin, dan status menang/kalah secara lokal; tidak ditemukan submit hasil ke server, Supabase client, atau sesi server.
- Angka dari browser tidak aman dijadikan poin resmi karena belum terikat identitas pemain, soal, dan validasi server. Tidak membuat insert client-only ke ledger.
- Keputusan: game tetap mandiri dan dapat dimainkan; bila integrasi hasil dibutuhkan, gunakan sesi/validator server dengan reuse infrastruktur yang ada dan kirim satu ringkasan akhir saja.
- Tidak ada perubahan runtime, migration/schema, Production DB, Edge Function, Vercel Production, atau Preview.
- Detail: [UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — audit ketergantungan bank soal CBT
- Menelusuri migration cache privat, assignment per game, aksi admin question-sync, dan pemanggilan runtime Grisan Circuit.
- Memeriksa recursive tree branch main hasanaskari88/tka-platform; endpoint GET /api/integrations/grisan/questions yang dirujuk Grisan belum ditemukan.
- Karena koneksi repo rekanan read-only, tidak mengubah repo tersebut. Tidak menebak format payload atau menggunakan service-role key lintas proyek.
- Keputusan: generator soal Grisan tetap fallback; assignment belum aktif sampai endpoint read-only resmi/kontrak snapshot tersedia.
- Tidak ada perubahan migration, Production DB, Edge Function deploy, Vercel Production, atau Preview.
- Detail: [Audit Terpadu Alur Pendukung](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — perbaikan paginasi profil dan kelas
- Audit terpadu menemukan query profil/kelas belum dipaginasi pada admin activity, daftar pemain, reset PIN massal, dan leaderboard.
- Menyamakan semua jalur tersebut memakai halaman 1.000 baris dengan urutan stabil dan ID sebagai tie-break; tanpa migration atau tabel baru.
- Commit final: admin-player-management `39a86c9a3116b560a1caf4af3e6f67f10ef2ac7c`; leaderboard `e2c3ed72749c28e3c83f507110afa8414de9fc79`.
- Mini Universe CI 51462469809 SUCCESS; Supabase Functions CI 51462469871 SUCCESS; Code Archive 51462469892 SUCCESS (artifact 17716734281).
- Assignment paket soal belum dibaca runtime; hasil game HTML belum memiliki kontrak sesi/validator server. Keduanya tetap terbuka dan tidak diberi poin dari payload browser.
- Tidak ada perubahan Production DB, Edge Function deploy, Vercel Production, atau Preview.
- Detail: [Audit Terpadu Alur Pendukung](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — audit terpadu alur pendukung
- Audit source mencakup admin/player management, rekap aktivitas, leaderboard Lounge, bank soal, katalog Hub Game, dan dua game HTML.
- Gerbang admin berlapis sudah ada; panel mendukung bulk-create, edit nama, penempatan kelas, reset PIN, dan cetak kartu login.
- Ditemukan query profil/kelas belum dipaginasi di admin activity, daftar pemain, reset PIN massal, dan leaderboard; ledger/attempt sudah dibaca bertahap.
- Assignment paket soal di panel belum digunakan oleh runtime; Grisan Circuit masih memakai generator server dan HTML memakai QUIZ_DATA statis.
- Hasil HTML belum memiliki sesi server/validator. Tidak boleh memberi poin resmi berdasarkan angka mentah browser.
- Tidak ada perubahan runtime, migration, Production DB, Edge Function deploy, atau Vercel deployment pada audit ini.
- Rincian dan urutan batch: [Audit Terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — validasi akhir audit ledger poin
- Mini Universe CI run 51461359260 SUCCESS (TypeScript check + production build).
- Supabase Functions CI run 51461353094 SUCCESS (Deno check racing-lobby, racing-game, leaderboard, admin-player-management).
- Code Archive run 51461499895 SUCCESS setelah dokumen audit dan arsip diperbarui.
- Tidak ada migration/schema atau deploy Production/Preview.

## 24 Desember 2026 — audit konsistensi ledger poin dan rekap aktivitas
- Audit lintas pengelola peserta, profil, rekap aktivitas, dan leaderboard menemukan pembacaan ledger satu halaman pada daftar peserta/profil serta batas 20.000 ledger dan 5.000 attempt pada rekap.
- Memperbaiki paginasi ledger daftar peserta dan profil; profil tidak lagi menampilkan total parsial ketika pembacaan gagal.
- Rekap aktivitas kini membaca ledger dan attempt secara bertahap tanpa batas buatan.
- Commit source: `a9c1e512`, `ec161080`, `b7b1d3c7`, `e6e0bb36`. CI menunggu hasil akhir pada commit dokumentasi berikutnya.
- Dua game HTML masih standalone; hasil belum masuk ledger/profil/leaderboard. Dicatat sebagai pekerjaan integrasi terpisah, bukan dianggap selesai.
- Tidak ada migration, perubahan Production, atau deployment.
- Detail: [Audit Ledger Poin](POINT_LEDGER_AUDIT_2026-12-24.md).

# Log Pengembangan — 23 Desember 2026

## 23 Desember 2026 — validasi migration di jalur main dan pemeriksaan Production
- Memperbaiki workflow Database Migration agar berjalan pada push main; run #4 SUCCESS untuk clean reset seluruh migration di Supabase lokal disposable.
- Main CI #457 SUCCESS dan Supabase Functions CI #32 SUCCESS.
- Memeriksa project Supabase live tanpa menulis data: migration history 18 versi sampai 20261222125801; empat migration terbaru belum diterapkan.
- Schema live masih membatasi room 2–8 dan belum memiliki room_id/attempt_type/grid_position/elapsed_ms/grid_mode. Edge Functions live admin v5, lobby v4, racing-game v10, leaderboard v6.
- Snapshot data: satu room waiting dengan satu anggota; 15 attempt (13 failed, 2 completed). Tidak ada data yang diubah.
- Menjeda auto-deploy Git main agar deployment Production dilakukan satu kali setelah migration dan fungsi backend selaras.
- Detail sinkronisasi: [PRODUCTION_SYNC_2026-12-23](PRODUCTION_SYNC_2026-12-23.md).

## 23 Desember 2026 — menutup jalur CI branch audit
- Menetapkan `main` sebagai satu-satunya branch aktif pada workflow typecheck/build, Supabase Functions, dan Database Migration.
- Menghapus trigger push branch `audit/comprehensive-2026-12-22`; branch tersebut hanya disimpan sebagai referensi riwayat dan tidak menerima pengembangan.
- CI main setelah merge: run #453 TypeScript/build SUCCESS; run #31 Deno check SUCCESS.
- Workflow Database Migration diperbaiki agar push migration ke main memicu clean reset pada Supabase lokal. Hasil run main ditunggu sebelum klaim migrasi lulus pada jalur utama.
- Production tidak diubah. Perlu rekonsiliasi schema/migration history live sebelum migrasi Production dan deploy Edge Functions.

## 23 Desember 2026 — integrasi penuh ke main
- Pull Request [#3](https://github.com/heins14/grisan-universe/pull/3) berhasil digabungkan ke `main`.
- Merge commit: `426e57d380097ebec8f82a88cb04b343ab9f74c1`; source yang digabung: `90f73a4a374da62db888a2ecd0eb334f5e377d3c`.
- Seluruh 375 commit tertahan dari `audit/comprehensive-2026-12-22` kini menjadi bagian dari riwayat `main`; setelah merge, branch audit tertinggal satu merge commit dan tidak memiliki perubahan unik yang belum masuk.
- Cakupan: UI/avatar/racing/lobby, room qualification dan starting grid, admin PIN massal, migrasi Supabase, Edge Functions, CI, serta dokumentasi.
- Pengembangan selanjutnya wajib berangkat dari `main`; branch audit tidak dipakai lagi untuk pekerjaan baru.
- Merge kode tidak sama dengan rilis Production. Skema Supabase dan Edge Functions Production masih perlu diselaraskan secara terkoordinasi sebelum aplikasi live dianggap selesai.
- Uji browser, dua akun/perangkat, dan 15 pemain belum dinyatakan lulus.


## Penyelesaian temuan audit kode
- Leaderboard racing disamakan menjadi lima soal.
- RPC complete_racing_attempt mengunci attempt, memvalidasi status/pemilik/ronde, memperbarui attempt dan menulis reward dalam satu transaksi.
- Constraint ronde dan jawaban benar disamakan dengan lima ronde.
- Racing-lobby v4 meneruskan error query room/member/profile agar kegagalan layanan tidak terlihat sebagai roster parsial.
- Migration hasil racing berhasil diterapkan. Edge Functions racing-game v9, leaderboard v6 dan racing-lobby v4 aktif dengan JWT verification.
- Belum ada uji browser lima soal, leaderboard, dua akun atau perangkat nyata.

## Batas yang dipertahankan
Room belum menjadi multiplayer race. Tidak ada penyimpanan chat. Pengujian dua akun, private Realtime, desktop dan ponsel masih harus dilakukan.

## 22 Desember 2026 — peningkatan visual 3D
- Mengganti avatar lounge generik dengan karakter 3D yang diturunkan dari `avatar_key` profil.
- Menerapkan model yang sama pada avatar lokal dan pemain lain; pilihan avatar sekarang memengaruhi warna, aksesori, dan tampilan karakter di dunia 3D.
- Menambahkan detail kart/pembalap untuk mengurangi siluet kotak yang kaku.
- Dokumentasi checklist visual diperbarui. Pengujian browser, dua akun, dan performa perangkat belum diklaim selesai.


## 22 Desember 2026 — koreksi orientasi dan gerak avatar
- Memperbaiki orientasi karakter lokal: sebelumnya rotasi terus mengarah ke portal sehingga dapat tampak berjalan mundur ketika bergerak ke arah lain.
- Arah hadap sekarang dihitung dari vektor gerak; perubahan arah dihaluskan dan gerak diagonal dinormalisasi.
- Menambahkan ayunan kaki yang berlawanan dengan lengan saat berjalan.
- Belum mengubah alur Lounge/Grisan Circuit dan tidak menambah dependency.
- Pengujian browser dan perangkat nyata belum dilakukan; avatar remote masih idle.


## 22 Desember 2026 — kustomisasi avatar native
- Menambahkan konfigurasi JSONB tervalidasi pada profil pemain dan memperbarui grant kolom edit terbatas.
- Menambahkan kontrol profil untuk warna kulit, rambut, mata, baju, celana, sepatu, model rambut, dan aksesori.
- Menghubungkan konfigurasi ke Edge Function roster dan model geometri Three.js lokal/remote.
- Mempertahankan `avatar_key` untuk kompatibilitas akun lama dan preset awal.
- Belum mengklaim uji browser, dua akun, atau performa perangkat.


## 22 Desember 2026 — menyamakan pengalaman editor avatar
- Menambahkan komponen client `avatar-customizer.tsx` dengan preview 3D Three.js, kontrol real-time, Acak, dan Atur ulang.
- Menghubungkan halaman Profil ke komponen baru; konfigurasi tetap dikirim melalui server action yang sudah divalidasi.
- Menambahkan fallback jika WebGL gagal dan membersihkan resource renderer saat konfigurasi berubah.
- Menyinkronkan dokumentasi dan checklist; belum mengklaim uji browser.


## 22 Desember 2026 — audit ulang dan rekonsiliasi rilis
- Memeriksa ulang tree `main` pada HEAD `ecde0f2347fe99da21ea7fcf2d68db0295f543d4`, modul UI utama, Edge Functions, migration, workflow CI, dan dokumen operasional.
- Memastikan GitHub Actions #348 SUCCESS pada `c469e3d`; HEAD setelahnya `ecde0f2` hanya dokumentasi.
- Memperbarui README, Arsip Induk, Deployment, Rekonsiliasi Status, dan Audit Kode dalam satu batch dokumentasi.
- Temuan terbuka: renderer preview avatar dan Lounge terpisah; preset avatar belum sepenuhnya satu state visual; tidak ada package-lock dan CI memakai npm install; uji browser/dua akun/Realtime/perangkat belum dilakukan.
- Vercel Production READY yang tercatat masih pada `9d500ec`; fallback WebGL belum terbukti live. Percobaan deployment lebih baru sebelumnya ditolak HTTP 402.


## 22 Desember 2026 — verifikasi Production setelah audit
- Setelah commit arsip `c96e168f2a7c400e44deb1b3d85db894d2872189`, Vercel membuat deployment Production `dpl_CwEzQg4MDnHjFABDmnTu5zQErNUn` dan statusnya **READY**.
- Source SHA deployment cocok dengan commit main yang diperiksa saat itu.
- Fallback WebGL sekarang termasuk dalam source Production. Status READY bukan bukti browser E2E; checklist manual tetap terbuka.


## 22 Desember 2026 — audit terpadu berdasarkan masukan pengguna
- Mengarsipkan keluhan tombol kembali Lounge, bentuk avatar, rambut runcing, outfit, tab editor, aksesori, jarak gerbang-rintangan, fungsi nyawa, skor/poin, dan HUD.
- Pemeriksaan statis mengonfirmasi opsi rambut spiky memakai ConeGeometry; avatar memakai banyak Sphere/Capsule; semua outfit berbagi torso dasar; editor belum memakai tab.
- Rintangan diinisialisasi tiap 25 unit dan ada yang berjarak sekitar 5 unit dari gerbang pertama; scene tidak menyediakan zona aman setelah kuis.
- Nyawa hanya mengurangi kesempatan dan game over pada nol; fail action tidak menulis reward. HUD skor sesi lokal berbeda dari poin server yang masuk ledger.
- Tidak ada patch runtime pada commit arsip ini. Audit semua route, server actions/migrations/RLS/CI dan browser E2E masih perlu dilanjutkan.
- Rincian: [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md).


## 22 Desember 2026 — audit menyeluruh repository dan Supabase
- Audit statis diperluas ke seluruh route, komponen utama, server actions, Edge Functions, CSS, migrations, dokumentasi, CI, serta schema/privilege/RLS live Supabase.
- Live DB: 3 profil lengkap avatar_config; 2 kelas; 2 point events; 15 attempts (8 active, 5 failed, 2 completed); 1 room waiting dan 2 membership.
- Menemukan default avatar_config lama tidak memenuhi constraint terbaru; admin bulk-create tidak mengirim avatar_config sehingga akun baru berisiko gagal dibuat.
- Menemukan privilege authenticated TRUNCATE/TRIGGER/REFERENCES pada game_profiles; perlu revoke dan regrant minimum.
- Enam timestamp migration repository berbeda dari migration history live; urutan migration avatar lokal terbalik. Jangan db push sebelum rekonsiliasi.
- Supabase Issues: Leaked Password Protection nonaktif; FK racing_rooms.host_player_id belum terindeks; RLS racing_attempts tanpa policy memang server-only.
- Menemukan 8 attempt aktif pada satu akun karena start tidak membatasi attempt aktif dan tidak ada expiry.
- Mengonfirmasi avatar, obstacle spacing, respawn/nyawa, HUD overlay, skor lokal vs poin server, BOOST timer, dan question timing perlu satu batch.
- Tidak ada perubahan runtime, schema, Edge Function, atau deployment pada tahap audit. Rincian: PRODUCT_AUDIT_2026-12-22.md dan MIGRATION_RECONCILIATION_2026-12-22.md.

## 22 Desember 2026 — inventaris awal masukan Lounge dan Admin

### Jalur kode yang sudah ditelusuri
- UI lounge/room: `app/lounge/page.tsx` dan `app/lounge/room.tsx`.
- Server room: `supabase/functions/racing-lobby/index.ts`; operasi saat ini meliputi list/current/create/join/get/ready/leave/chat.
- Status siap disimpan sebagai `is_ready`; tidak ada action start, countdown, race session, atau perhitungan starting grid pada kontrak lobby yang diperiksa.
- UI menampilkan jumlah anggota terhadap `room.maxPlayers`, roster status HOST/SIAP/MENUNGGU, dan tombol Siap. Tombol tersebut tidak memulai balapan.
- Admin server: `supabase/functions/admin-player-management/index.ts`; bulk-create sudah ada, tetapi reset-password hanya menangani satu peserta per request dan mengembalikan satu credential. PIN saat create dibuat otomatis 8 digit; reset-password juga membuat PIN otomatis, belum ada PIN custom pada action yang diperiksa.
- Racing tetap dikelola terpisah oleh `app/racing/page.tsx`, `app/components/three-racing-scene.tsx`, dan Edge Function `racing-game`.

### Masukan yang diarsipkan
- Target room 15 pemain, start bersama minimal dua pemain, kualifikasi gratis satu kali untuk starting grid, lintasan lebih panjang dan lebih menantang.
- Reset PIN dan cetak kartu untuk banyak peserta sekaligus, PIN dapat ditentukan admin, serta identitas akun tetap stabil agar riwayat tidak terpecah.
- Nickname random diperlakukan sebagai nama tampilan/alias; jangan membuat akun baru setiap login.

Tidak ada perubahan runtime, schema, Edge Function, atau deployment pada tahap inventaris ini. Detail desain dan urutan ada di ROADMAP.md, KNOWN_ISSUES.md, dan ARCHITECTURE.md.

## 22 Desember 2026 — Batch 0 rekonsiliasi database selesai
- Memulihkan lima nama file migration ke timestamp live Supabase dan memulihkan migration avatar awal ke SQL/versi live 20261222074925.
- Menghapus file migration avatar 20261222130000 yang bukan bagian dari riwayat live dan memiliki isi/urutan yang tidak cocok.
- Menerapkan migration forward-only live 20261222124702 untuk default avatar_config lengkap dan penguatan privilege game_profiles.
- Memverifikasi 17 versi migration live, default baru, constraint tervalidasi, 3/3 profil tetap lengkap, dan privilege authenticated sesuai least privilege.
- Tidak ada akun atau riwayat pemain yang dihapus; tidak ada Edge Function atau UI yang diubah; belum ada deployment Vercel.
- Penerimaan akhir Batch 0 masih memerlukan uji bulk-create peserta baru dan edit profil melalui browser, serta pemeriksaan CLI lokal bila environment tersedia.

## 22 Desember 2026 — Batch 1 Avatar Studio voxel (implementasi di branch audit)
- Mengganti builder bersama `app/components/avatar-model.ts` dari dominan Sphere/Capsule menjadi proporsi voxel berbasis BoxGeometry untuk kepala, torso, lengan, tangan, kaki, sepatu, rambut, dan aksesori.
- Rambut runcing/kerucut dihapus dari pilihan baru; data lama dengan nilai `spiky` tetap kompatibel dan dirender sebagai rambut pendek berbentuk kotak.
- Setiap model pakaian kini memiliki detail berbeda; lengan dan bawahan ikut dibentuk sebagai satu outfit, bukan hanya torso.
- Editor `avatar-customizer.tsx` dibagi menjadi tab Karakter, Pakaian, Aksesori. Preview 3D tetap di atas tab; Acak/Mulai ulang tidak menyimpan otomatis.
- Menambahkan tombol Kembali ke Lounge pada Profil.
- Menambahkan `avatar-thumbnail.tsx` berbasis SVG lokal agar header, kartu room, dan roster memakai identitas visual/warna avatar tanpa request DiceBear eksternal; scene Lounge tetap memakai builder 3D yang sama.
- Tidak mengubah schema, Edge Function, gameplay, room capacity, atau alur Login → Lounge → Circuit. Tidak menambah dependency.
- Perubahan hanya ada di branch audit; belum CI/build, browser, visual multi-angle, desktop/ponsel, dan belum Production deploy. Semua checklist penerimaan tetap harus lulus sebelum rilis.

## 22 Desember 2026 — inventaris lanjutan target room 15
- Saat meninjau `three-world-scene.tsx`, ditemukan batas `current.slice(0, 12)` untuk avatar remote.
- Ini belum membatasi room saat ini yang maksimal 8, tetapi perlu diselaraskan jika target room dinaikkan menjadi 15. Formasi, kamera, dan performa harus diubah sebagai satu desain.
- Belum ada perubahan pada scene atau kapasitas room.

## 22 Desember 2026 — CI Batch 1
- Menambahkan branch audit ke trigger push workflow CI agar perubahan dapat diperiksa tanpa merge ke main.
- GitHub Actions #355 pada commit `58605748426d9fc00e69e52496a0705f9fc94841` berhasil: npm install, TypeScript check, dan production build SUCCESS.
- Pemeriksaan Vercel untuk branch audit mengembalikan 0 deployment; tidak ada preview/production deployment yang dibuat dari batch ini.
- Browser E2E dan inspeksi visual tetap belum dilakukan.

## 22 Desember 2026 — Batch 2 Grisan Circuit stabilization
- Lintasan diperpanjang: jarak antar gate dari 216 menjadi 250 unit; period recycle obstacle juga 250 agar pola berulang sinkron dengan gate.
- Obstacle digeser ke posisi awal -35 dengan jarak 25; setelah gate, obstacle berikutnya memiliki zona aman sekitar 28 unit (sekitar 1,2 detik pada speed 23), menghindari tabrakan instan saat resume.
- Cooldown setelah tabrakan dinaikkan menjadi 1,2 detik.
- HUD membedakan KOIN SESI, SKOR SESI, dan POIN AKUN; overlay kartu kuis dikurangi gelapnya agar HUD lebih terbaca.
- Penjelasan game over menyebut tiga nyawa sebagai toleransi tabrakan; game over hanya setelah tiga nyawa habis.
- Migration 20261222125801 menambah question_started_at, menutup 8 attempt aktif lama menjadi failed tanpa menghapus baris, dan menegakkan satu attempt active per pemain.
- Edge Function racing-game v10 aktif: start menutup attempt aktif lama; BOOST dihitung dari waktu sejak soal dibuka, bukan sejak update perjalanan sebelumnya.
- Tidak mengubah alur lima soal, BOOST, finish, dan leaderboard. Vercel belum dideploy.

## 22 Desember 2026 — CI Batch 2
- GitHub Actions #362 lulus pada commit 143487d4964275ef7694fe5d2493fc22f1344ded: npm install, TypeScript check, dan production build SUCCESS.
- Pemeriksaan Vercel branch audit setelah perubahan Batch 2 tetap 0 deployment.
- Supabase Edge Function racing-game v10 aktif; browser test dan Deno check terpisah belum dilakukan.

## 22 Desember 2026 — kejelasan siklus BOOST
- HUD kini menampilkan BOOST sebagai charge sebelum dipakai, status AKTIF dan sisa detik selama burst, lalu TERPAKAI/0% setelah burst habis.
- Nilai BOOST server tidak direset; tetap menjadi bagian perhitungan reward akun. Ini memisahkan visual durasi boost dari nilai reward.

## 22 Desember 2026 — verifikasi akhir Batch 2
- GitHub Actions #363 SUCCESS pada commit 86c5b0947b80ab925fde64b6d53980c997a1f6b3: npm install, TypeScript check, production build.
- Vercel list deployments untuk branch audit kembali 0 record; tidak ada preview atau production deployment.
- Supabase racing-game v10 dan migration 20261222125801 aktif.
- Browser E2E, Deno lint/runtime, final answer retry, dan pengujian visual masih pending.


## 23 Desember 2026 — Batch Lounge 15 pemain dan PIN massal

Branch audit diperbarui dengan migration kapasitas 15 (belum diterapkan), scene Lounge untuk 14 avatar anggota selain pemain lokal, indikator kesiapan room, dan alur admin untuk reset PIN massal/custom. Edge Function admin-player-management source mendukung reset semua/pilihan, PIN khusus 6–8 digit, serta bulk-create dengan PIN pilihan. Semua kartu PIN hasil proses dapat dicetak bersama. Tidak ada perubahan Production; migration belum diterapkan dan Edge Function belum dideploy. Multiplayer race start/qualification/grid tetap ditahan karena backend saat ini hanya membuat attempt solo dan belum memiliki race-session bersama atau metrik finish untuk menentukan grid. Lihat [LOBBY_AND_PIN_BATCH_2026-12-23](LOBBY_AND_PIN_BATCH_2026-12-23.md).


### 23 Desember 2026 — hardening batch PIN dan verifikasi kapasitas
Audit langsung pada database memastikan batas room aktif masih 2–8/default 8 dan RPC join menggunakan nilai `max_players` dari setiap room. Migration 15 pemain disesuaikan dengan constraint yang benar. Source admin diperkuat: format dan kode target PIN divalidasi, duplikasi kode/PIN ditolak, PIN otomatis dibuat unik per batch; tombol Reset PIN pada daftar peserta langsung membuka tab kartu. CI #371 lulus untuk revisi sebelumnya; CI #373 berjalan untuk perbaikan terbaru. Belum deploy Edge Function, belum apply migration, dan belum deploy Vercel. Rincian ada di [LOBBY_AND_PIN_BATCH_2026-12-23](LOBBY_AND_PIN_BATCH_2026-12-23.md).


## Status verifikasi terakhir
- GitHub Actions #374 **SUCCESS** pada commit kode `e261febe388162360c72de1aee37b67e6a5b4824`: TypeScript check dan Next.js production build berhasil. UI commit `6cd7cda` dan perubahan Edge Function admin `f58b020` + `e261febe` termasuk dalam tree yang diuji; commit setelahnya hanya memperbarui arsip.
- Branch audit terakhir saat pembaruan catatan: `0951fbe0283ef35c191b78950263ca09a7f89158` (dokumen).
- CI tersebut tidak menjalankan Deno check untuk Supabase Edge Functions. Fungsi admin belum dideploy; validasi runtime autentikasi dan reset PIN tetap menunggu pengujian staging/terkontrol.
- Audit skema race: `racing_rooms.started_at` tersedia, tetapi `racing_attempts` belum memiliki `room_id`, jenis attempt, atau durasi finish. Artinya sesi room dan hasil kualifikasi belum dapat dihubungkan secara aman; desain sesi berikutnya perlu mengikat attempt pada room, menyimpan waktu hasil dari server, dan membatasi satu kualifikasi per pemain per room.


## Verifikasi final source — 23 Desember 2026
- GitHub Actions #379 **SUCCESS**: TypeScript check dan Next.js production build.
- Supabase Functions CI #5 **SUCCESS**: Deno type-check untuk `admin-player-management`, `racing-lobby`, `racing-game`, dan `leaderboard`.
- CI Deno sempat menemukan ketidakcocokan tipe join kelas pada Edge Function admin serta tipe client/query pada lobby. Keduanya diperbaiki; empat Edge Function kini lolos Deno check.
- Ini hanya validasi source. Belum ada uji autentikasi langsung, reset PIN akun nyata, atau room 15 pemain. Migration dan Edge Function admin tetap belum diterapkan/deploy.


### 23 Desember 2026 — desain race session
Audit skema menunjukkan `racing_rooms.started_at` sudah tersedia, tetapi attempt belum terikat room. Disusun rancangan satu room sebagai satu event, satu kualifikasi gratis per pemain/room, grid dari skor server, countdown bersama, lima checkpoint, dan Broadcast per jawaban tervalidasi tanpa penulisan koordinat per frame. Rancangan ini menjadi dasar implementasi batch berikutnya; belum ada migration atau kode multiplayer session yang diterapkan. Lihat [RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23](RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md).

## Batch 3C — lintasan untuk 15 peserta (23 Desember 2026)
- [x] Lebar jalan dinaikkan dari 15 menjadi 20 unit (sekitar 33% lebih lebar) agar tiga jalur utama memiliki ruang samping lebih lega.
- [x] Jarak pusat jalur diatur ulang dari 4,5 menjadi 5,5 unit; garis pembatas, rintangan, koin, gerbang soal, dan gerbang finish ikut diselaraskan dengan geometri baru.
- [x] Starting grid untuk 15 peserta dirancang sebagai 5 baris × 3 kolom, bukan 15 jalur berdampingan. Ini mempertahankan tiga jalur kendali yang sudah dipakai solo game sekaligus memberi ruang antrean start yang realistis.
- [ ] Validasi visual kamera, tikungan, tabrakan, dan formasi 15 kart dalam browser sebelum rilis.
- [ ] Geometry track saat ini masih lurus; penambahan tikungan/variasi rute dilakukan setelah sistem progres/gate diperbarui agar obstacle dan lima soal tetap sinkron.
- Referensi desain: SuperTuxKart menyarankan track tidak terlalu sempit dan menyebut track perlu tetap playable hingga 20 kart; Game Developer membahas lebar track dan peluang passing; Mario Kart 8 Director menjelaskan track perlu didesain ulang saat jumlah pemain, perilaku kart, dan kamera berubah. Lihat [TRACK_WIDTH_AND_GRID_RESEARCH_2026-12-23.md](TRACK_WIDTH_AND_GRID_RESEARCH_2026-12-23.md).


## Integrasi gameplay — koreksi audit 23 Desember 2026
- Lebar jalan dan tiga lane adalah perubahan geometri pada scene balap yang sudah ada; tidak dibuat engine atau sistem lane baru.
- Room 15 anggota belum berarti 15 kart tampil. Scene balap saat ini masih menampilkan kart lokal + dua rival AI; grid 5×3 masih rancangan.
- Attempt, kualifikasi, dan hasil race selanjutnya harus memakai `racing_attempts` yang sama. Tidak membuat tabel qualification/results paralel.
- Room tetap memakai `racing_rooms` dan `racing_room_players`; countdown memakai `started_at` yang sudah tersedia.
- Temuan integrasi dan batas implementasi: [INTEGRATION_AUDIT_2026-12-23.md](INTEGRATION_AUDIT_2026-12-23.md).
- Rancangan sesi telah direvisi agar memperluas `racing-game` dan `racing_attempts`, bukan membuat jalur attempt kedua.


## Status kualifikasi room — 23 Desember 2026
- [x] Hubungkan portal Lounge ke halaman Grisan Circuit yang sama dengan konteks `roomId` dan kelas room.
- [x] Tambahkan validasi server untuk anggota room, status waiting, kelas, dan satu kualifikasi per pemain-room melalui `racing_attempts` yang sama.
- [x] Pertahankan latihan solo sebagai default; attempt lama tetap `practice`.
- [ ] Tampilkan status kualifikasi pada daftar anggota dan jadikan syarat tombol siap.
- [ ] Implementasikan host start, countdown bersama, grid 5×3, 14 kart remote, serta hasil race pada attempt yang sama.
- [ ] Terapkan migration, deploy Edge Function/Vercel secara terkoordinasi, lalu uji dua akun dan 15 akun.
- Detail: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md). Belum ada perubahan Production.


## 23 Desember 2026 — kualifikasi room terhubung ke roster
Lounge menampilkan status, skor, dan durasi kualifikasi dari ledger `racing_attempts`. Tombol siap dikunci sampai pemain menyelesaikan kualifikasi; validasi dilakukan kembali oleh `racing-lobby`. `racing-game` mengirim broadcast perubahan room setelah attempt selesai/gagal. RPC penyelesaian attempt mencatat durasi ke `elapsed_ms` dalam transaksi yang sama dengan hasil/poin. Belum ada starting grid atau race bersama. Belum deploy. Detail di `ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md`.

Peringkat kualifikasi juga diturunkan dari hasil tersimpan dengan urutan benar terbanyak, waktu tercepat, lalu ID pemain untuk hasil seri. Roster menampilkan peringkat tersebut sebagai dasar penyusunan grid nanti; belum ada posisi kart atau balapan multiplayer yang aktif.


## 23 Desember 2026 — keputusan mode starting grid dan penghematan realtime
- Menambahkan keputusan desain tiga mode starting grid: kualifikasi room, hasil solo/practice terbaik, atau undian server.
- Mode hasil solo menggunakan riwayat `racing_attempts` yang sudah selesai; peserta tanpa hasil valid memakai fallback undian server, bukan dipaksa mengulang kualifikasi.
- Mengonfirmasi arsitektur room menggunakan private Realtime Broadcast untuk sinyal perubahan dan Edge Function untuk snapshot. Daftar room memiliki refresh manual; tidak ditambahkan polling berkala.
- Refresh manual room akan menjadi fallback ketika Realtime putus. Tidak menulis posisi kart per frame ke PostgreSQL.
- Belum mengimplementasikan mode grid, host start, countdown, atau kart remote; belum ada migration/deploy dan uji browser/multi-akun.
- Lihat `ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md`.


## 23 Desember 2026 — audit ulang menyeluruh room dan multiplayer
- Audit ulang source branch dan schema Supabase Production secara read-only agar mode grid opsional tidak menjadi tambalan di atas sistem kualifikasi wajib.
- Temuan: Production masih 18 migration, capacity 8, belum memiliki room_id/attempt_type/grid_position/elapsed_ms; fungsi live racing-lobby v4 dan racing-game v10. `started_at` dan trigger Broadcast sudah ada.
- Source room belum punya grid_mode/host start/countdown/official race/remote kart. Realtime roster sudah event-driven; tidak ada polling interval. Namun cleanupExpiredRooms masih dijalankan pada hampir semua aksi lobby dan perlu dipindah agar tidak menambah operasi tulis saat refresh.
- Menetapkan satu kontrak untuk qualification, solo-best, random, fallback undian, host start atomik, countdown lokal dari timestamp server, satu ledger attempt, dan gerak kart Broadcast terbatas.
- Tidak ada perubahan kode gameplay, migration, database, atau deployment dalam batch audit ini. Dokumen acuan: `ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md`.


## 23 Desember 2026 — implementasi terpadu room race
- Menambahkan migration source untuk `grid_mode`, RPC perubahan mode/ready atomik, reward gating qualification, RPC fail+elapsed atomik, dan RPC start room atomik.
- Menambahkan mode qualification, solo-best, random; solo-best memakai hasil practice terbaik sesuai kelas dan fallback undian server.
- Memperluas `racing-lobby` untuk mode, roster, refresh, dan cleanup expired room hanya saat create.
- Memperluas `racing-game` untuk start_room/activate_room, attempt race per anggota, countdown timestamp, status racing/finished, serta idempotensi reconnect.
- Lounge memiliki pemilih mode, status hasil solo/fallback, refresh manual, ready sesuai mode, dan tombol start host.
- Satu Three.js scene kini menerima kart remote melalui private Broadcast sekitar 4 Hz; tidak ada posisi per-frame di PostgreSQL.
- Countdown terlihat di UI dan timer soal dimulai pada timestamp server bersama; durasi race dihitung dari timestamp tersebut.
- Kart remote memakai geometri ringan agar satu scene dapat menampilkan hingga 14 kart lain; standings akhir room dibaca dari ledger attempt.
- Supabase Functions CI #28 SUCCESS (Deno type-check). Mini Universe CI #443 SUCCESS (TypeScript check dan production build).
- Tidak ada migration/deploy Production, deploy Vercel, perubahan main, atau klaim uji browser/multi-akun. Detail: [ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md).


### 23 Desember 2026 — hardening transaksi room
- Mengunci seluruh roster row pada atomic start untuk mencegah race condition antara perubahan ready/leave dan start.
- Mengubah RPC leave agar attempt pemain yang keluar saat race menjadi failed dengan durasi resmi, menjaga riwayat dan standings; profil pemain yang keluar tetap diambil untuk hasil room.
- Mengubah RPC pada migration terpadu ke `search_path = ''` dan schema-qualified relation.
- Supabase Functions CI #29 SUCCESS. Mini Universe CI #447 SUCCESS (TypeScript check dan production build).
- Tidak ada perubahan Production. Migration belum diuji karena belum tersedia development database; quotation Supabase branch US$0.01344/jam, belum dibuat menunggu persetujuan biaya.

- Status verifikasi akhir batch: Supabase Functions CI #29 SUCCESS dan Mini Universe CI #447 SUCCESS (TypeScript + production build).
- Catatan biaya pengujian: development branch Supabase dikutip US$0.01344/jam; belum dibuat dan tidak ada biaya yang berjalan.


## 23 Desember 2026 — Pengujian lokal gratis
- Menambahkan `.github/workflows/database-migrations.yml` dan `supabase/config.toml` untuk menjalankan Supabase lokal sementara pada GitHub Actions.
- Migration CI #2 sukses: semua migration dari database kosong diterapkan, kemudian stack dihentikan/dibuang. [Run](https://github.com/heins14/grisan-universe/actions/runs/51255474510).
- Mini Universe CI #451 sukses: TypeScript check dan production build. [Run](https://github.com/heins14/grisan-universe/actions/runs/51255474484).
- Memperbaiki delimiter SQL `leave_racing_room` yang sebelumnya membuat migration tidak valid.
- Tidak membuat Supabase Development Branch/project cloud kedua; tidak ada perubahan Production atau deployment.
- Deno type-check Edge Functions sudah lulus pada Supabase Functions CI #29; browser E2E, uji dua akun/perangkat, dan uji kapasitas tetap belum dilakukan.

## 23 Desember 2026 — sinkronisasi arsip dan review multiplayer
- Meninjau ulang dokumen implementasi multiplayer, rekonsiliasi arsitektur, strategi testing, dan known issues terhadap hasil CI terbaru.
- Memperbaiki catatan historis yang sebelumnya masih menyebut migration belum pernah diuji: seluruh migration sudah lulus instalasi bersih pada Supabase lokal ephemeral melalui GitHub Actions; Production tetap belum disentuh.
- Memperjelas bahwa uji instalasi bersih tidak sama dengan uji upgrade dari schema Production, dan tidak menggantikan browser/two-account/15-player E2E.
- Meninjau alur lounge → start room → route race: host memulai lewat Edge Function, perubahan status room memicu navigasi anggota, countdown memakai timestamp server, dan kart remote memakai Broadcast 4 Hz. Ini review source, bukan bukti uji runtime.
- Tidak membuat Supabase Development Branch, tidak menjalankan deployment, dan tidak mengubah `main` atau database Production.
- Langkah verifikasi berikutnya tetap uji browser dua akun pada backend Supabase lokal yang sama; jika autentikasi/realtime lokal belum dapat dijalankan stabil, dokumentasikan blocker sebelum mempertimbangkan layanan cloud.


## 23 Desember 2026 — fondasi Pengelola Universe
- Audit source dan Supabase Grisan: profil, kelas/sekolah, ledger poin, racing_attempts, dan Edge Function admin.
- Menambahkan action activity-summary ke admin-player-management; versi 7 aktif dengan verify_jwt tetap true.
- Membuat route /admin/activity dan rekap server-side untuk peserta, klasemen kelas/sekolah, serta riwayat balapan.
- Main CI #486 SUCCESS; Supabase Functions CI #34 SUCCESS; Vercel Production dpl_GCUyD9cvHThkien7sm1g9gZcnmPw READY.
- Source lanjutan: klasemen Lounge tiga lingkup dan registry katalog HTML; Main CI #491 berjalan.
- Audit TKA rekanan menemukan private answer-key RPC hanya untuk service_role dan endpoint latihan saat ini membutuhkan sesi pengguna. Supabase connector untuk project rekanan menolak akses read-only; tidak ada perubahan pada repo/database rekanan.
- Rincian arsitektur, batas keamanan, dan urutan kerja dicatat pada ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md.


## 23 Desember 2026 — pengaturan paket soal per game
- Menambahkan tabel universe_game_question_assignments dengan RLS dan akses service_role saja.
- Halaman /admin/questions sekarang menyediakan pengaturan paket untuk Grisan Circuit dan seluruh game yang terdaftar pada registry.
- Edge Function admin-player-management v9 menyediakan list paket, sinkronisasi, dan penyimpanan assignment per game.
- Edge Function leaderboard v8 mengecualikan akun admin dari peringkat peserta.
- Database Migration CI #13 SUCCESS; migration diterapkan ke Production. Main CI #506 SUCCESS; Supabase Functions CI #36/#37 SUCCESS.
- Vercel Production dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY pada commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33.
- Batas: paket yang dipilih belum dipakai runtime game; question-provider dan validator server masih harus dibuat. Sinkronisasi TKA belum aktif karena endpoint rekanan belum merge/deploy dan secret belum diatur.


## 23 Desember 2026 — integrasi audit sinkronisasi Lounge ke arsip utama
- Menggabungkan hasil audit waiting room ke Arsip Induk dan menyelaraskan README, arsitektur, roadmap, known issues, testing, serta keputusan ADR-031.
- Konfirmasi Production: trigger database sudah mengirim private `room_changed`; dugaan awal tentang tidak adanya broadcast lobby telah dinyatakan tidak berlaku. Tidak menambahkan event duplikat.
- Pengukuran read-only: 11 event tersimpan pada 3 topik room selama 24 jam; angka ini bukan total billing messages. Tidak ada indikasi volume berlebih dari pengukuran tersebut.
- Dua log `Unauthorized` pada private topic tetap menjadi temuan terbuka; penyebab spesifik belum dipastikan dan perlu ditelusuri dari lifecycle session/token, subscription, membership, serta cleanup channel.
- Keputusan sistemik: pertahankan Supabase Realtime, snapshot server, private policy, dan refresh manual room-list. Tidak menambah provider, polling, schema, migration, tabel, Edge Function, atau logging per frame.
- Pekerjaan berikutnya ditetapkan di Roadmap: telusuri auth, coalesce refresh snapshot, uji dua akun/reconnect, ukur request/latency, lalu perbarui seluruh arsip sebelum gerbang rilis.
- Tidak ada perubahan kode, database, atau deployment Production pada batch dokumentasi ini.


## 23 Desember 2026 — coalescing refresh Lounge
- Source `app/lounge/room.tsx` diperbarui agar invalidasi `room_changed` didebounce 120 ms sebelum mengambil snapshot.
- Hanya satu request snapshot aktif; invalidasi saat fetch ditandai dan menghasilkan satu refresh susulan setelah request selesai. Error mempertahankan snapshot terakhir.
- Respons dan error dari room lama diabaikan setelah room aktif berganti; timer tertunda dibersihkan saat room berubah/unmount.
- Perubahan kode berada pada commit `36c4458`, `e3233fe`, dan `106436a` di `main`. Tidak ada perubahan schema, RLS, trigger, Edge Function, atau provider.
- Main CI #507 (TypeScript + production build) berjalan pada commit awal coalescing; Code Archive #127 SUCCESS. Pemeriksaan CI untuk commit guard terakhir masih perlu dikonfirmasi.
- Dua log Unauthorized belum memiliki akar penyebab terbukti; tidak mengubah private policy atau menganggap isu auth selesai.
- Browser test dua akun, reconnect, dan pengukuran setelah patch belum dilakukan. Tidak ada deploy Production.


## Validasi akhir patch coalescing Lounge — 23 Desember 2026
- Main CI #509 SUCCESS pada commit `106436a569f479c77df7d6736a1d3cdc3035bb6e`: TypeScript check dan production build selesai.
- Code Archive #129 SUCCESS pada commit yang sama; arsip HTML kode terbaru berhasil dibuat.
- CI #507 pada commit awal dibatalkan oleh workflow commit berikutnya; #509 adalah hasil validasi final yang relevan.
- Tidak ada deploy Vercel Production. Uji browser dua akun, reconnect, dan diagnosis Unauthorized tetap menjadi gerbang berikutnya.


## 23 Desember 2026 — bootstrap token private Realtime

- Penelusuran source dependency tepat @supabase/supabase-js 2.120.1 menemukan bahwa RealtimeChannel.subscribe() membentuk join payload dari accessTokenValue setelah connect() dipanggil, sedangkan bootstrap token dapat berlangsung asynchronous.
- Dua log Production Unauthorized pada room yang sama mencatat issuer JWT API key, konsisten dengan join private channel yang belum membawa access token pemain.
- app/lounge/room.tsx diperbarui agar mengambil sesi, menunggu supabase.realtime.setAuth(session.access_token), lalu membuat dan subscribe private channel.
- Commit kode: 4d292e234c2446b6954720326896b7c29c675e4f.
- Tidak ada perubahan policy, database, trigger, Edge Function, schema, polling, provider, atau deploy Production.
- Main CI #510 dan Code Archive #143 berjalan setelah push; hasil akhir harus dicatat setelah selesai.
- Uji dua akun/perangkat, reconnect, dan verifikasi log pasca-rilis belum dilakukan.


## 23 Desember 2026 — pemulihan kontrol Lounge

- Audit regresi menemukan .lounge-bottom.lounge-game-controls { pointer-events:none } tanpa pengecualian untuk .lounge-room-bottom-actions. Ini membuat tombol SAYA SIAP dan KELUAR terlihat aktif namun tidak bisa menerima klik.
- CSS diperbaiki agar group action bawah dan tombol-tombolnya memiliki pointer-events:auto.
- Menambahkan tombol DAFTAR ROOM pada topbar yang menjalankan leave RPC yang sudah ada, sehingga alur kembali ke browser room jelas dan mudah dijangkau.
- Badge putih topbar diubah menjadi badge gelap transparan; titik hijau merupakan indikator status/jumlah pemain.
- Commit UI 87c5728 dan d631b72 pada main.
- CI #512 dan Code Archive #146 berjalan; hasil perlu dicatat setelah selesai.
- Fungsi RPC leave Production dibaca read-only; tidak ada perubahan database atau server logic. Belum ada deployment Production dan browser E2E masih diperlukan.

### Hasil validasi regresi kontrol Lounge — 23 Desember 2026
- Main CI #512 SUCCESS pada commit kode d631b723820b9e3a1836edf474f1e7c2fbc0eaa4: TypeScript check dan production build.
- Code Archive #146 SUCCESS pada commit kode yang sama.
- Code Archive #147 SUCCESS pada commit arsip cc23ca3c75c06591412cd66b4598269c4cdb9939.
- Browser E2E tetap belum dijalankan dari lingkungan ini; verifikasi interaktif SIAP/keluar/gabung ulang masih perlu dilakukan sebelum deployment Production.


## 23 Desember 2026 — Audit akar masalah status qualification pada room

- Pengguna melaporkan label `KUALIFIKASI GAGAL · MENUNGGU` masih muncul setelah alur disederhanakan.
- Audit source menemukan qualification masih dipakai pada kontrak `racing-lobby`, UI Lounge, halaman Racing, dan RPC `start_racing_room`.
- Pemeriksaan SELECT-only Production menemukan room waiting yang telah expired; migration penyederhanaan hanya mengubah waiting room yang belum expired. `action=current` tidak menjalankan cleanup, sehingga room dan membership lama masih dipulihkan.
- Diagnosis: status UI adalah refleksi data qualification lama yang tersisa, bukan sekadar masalah CSS/label.
- Tidak ada kode aplikasi, Edge Function, SQL, atau Production yang diubah pada tahap audit ini. Audit full belum selesai; browser E2E dan audit regresi fitur lain masih pending.
- Kontrak target: waiting → starting → racing → finished; kesiapan hanya `is_ready`; starting grid acak; satu attempt race; qualification hanya histori.
- Detail: [ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23](ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23.md).


## Penyatuan runtime room/gameplay — 23 Desember 2026

Perubahan kode terkoordinasi masuk ke `main` pada commit `0c285e061dca596532da0ffb6ee6a9feaf481831`:

- Lobby berhenti membaca attempt `qualification` dan `solo_best`; response pemain hanya membawa status identitas, host, dan `isReady`.
- Guard kualifikasi dari aksi SIAP dan API mode starting-grid dihapus dari runtime aktif.
- Lounge hanya menampilkan HOST/SIAP/MENUNGGU. Halaman Racing menganggap setiap URL dengan `roomId` sebagai balapan room bersama, bukan jalur kualifikasi.
- RPC `start_racing_room` selalu mengacak grid di server. Attempt qualification aktif lama ditutup sebagai failed pada transaksi start; histori tidak dihapus dan attempt latihan solo tidak disentuh.
- Room waiting kedaluwarsa dibersihkan pada pemulihan `current`; permintaan snapshot `get` juga mengembalikan `room:null` untuk room waiting kedaluwarsa. UI kembali memuat daftar room.
- Kolom `grid_mode` masih dipertahankan untuk kompatibilitas skema, tetapi tidak dibaca runtime aktif. Default dan room waiting yang masih ada diubah menjadi `random` oleh migration baru.

**Status validasi saat commit:** belum dinyatakan lulus. CI migration reset, Edge Function Deno check, TypeScript/build, dan Code Archive harus diperiksa. Browser E2E dua akun/perangkat masih wajib. Tidak ada perubahan langsung pada Production dan tidak ada deployment.

**Kontrak tunggal:** room waiting → semua siap → host mulai (minimal dua pemain) → countdown bersama → race lima soal/BOOST → finish dan hasil. Realtime hanya pemicu refresh snapshot; snapshot lobby tetap sumber kebenaran.


## Catatan validasi CI — 23 Desember 2026

- Mini Universe CI #513: **SUCCESS** (TypeScript check dan production build).
- Supabase Functions CI #38: **SUCCESS** (Deno check untuk Edge Functions, termasuk racing-lobby dan racing-game).
- Code Archive #150 (commit kode) dan #151 (commit dokumentasi): **SUCCESS**.
- Database Migration CI #14: percobaan pertama gagal pada langkah **Start disposable local Supabase stack**; langkah `supabase db reset` tidak berjalan. Ini kegagalan infrastruktur sebelum migrasi diuji, bukan laporan SQL migration gagal. Percobaan ulang job sedang berjalan saat catatan ini dibuat.
- Browser E2E dua akun/perangkat tetap belum dilakukan. Belum ada deployment Production.

Jadi validasi kode dan Edge Function sudah lulus, tetapi validasi migration reset dan gameplay end-to-end belum boleh dinyatakan selesai.


## Pembaruan Database Migration CI — 23 Desember 2026

Percobaan ulang Database Migration CI #14 juga gagal pada langkah `Start disposable local Supabase stack`; langkah penerapan migrasi tidak dijalankan. Jadi belum ada hasil yang menyatakan SQL migration lulus atau gagal. Jangan deploy migration ke Production sampai ada lingkungan disposable yang berhasil menjalankan seluruh `supabase db reset`. TypeScript/build, Deno check, dan Code Archive tetap sukses. Browser E2E belum dilakukan.


## Koreksi hasil Database Migration CI — 23 Desember 2026

- Log job #14 sudah diperiksa sampai baris error. `supabase start` berhasil; seluruh migration sampai `20261223140000_unify_room_gameplay_without_qualification.sql` berhasil diterapkan pada database lokal disposable.
- Penyebab gagal yang sebenarnya: dua file migration memakai versi `20261223140000`, sehingga insert kedua ke `supabase_migrations.schema_migrations` melanggar primary key. Bukan kegagalan Docker/runner.
- Perbaikan: pindahkan `universe_game_question_assignments` ke versi unik `20261223140100`. Jalankan ulang clean reset; jangan deploy ke Production sebelum reset lulus dan browser E2E dilakukan.


## Hasil final validasi migration dan arsip — 24 Desember 2026

Catatan ini **menggantikan status migration yang masih tertulis pending/gagal pada catatan sebelumnya**:

- Commit perbaikan versi migration: `f205de32c78c5c0dc66b8a6f14bf05d58a9a4952`.
- Database Migration CI #15: **SUCCESS**. `supabase start`, penerapan seluruh migration dari database disposable yang bersih (`supabase db reset`), dan penghentian stack semuanya sukses. Dengan demikian konflik versi `20261223140000` telah diperbaiki dengan memindahkan `universe_game_question_assignments` ke `20261223140100`.
- Code Archive #154: **SUCCESS**; standalone HTML code archive berhasil dibuat dan diunggah.
- Mini Universe CI #513 dan Supabase Functions CI #38 sebelumnya **SUCCESS** pada commit kode penyatuan room/gameplay. Commit `f205de3` hanya mengubah versi migration dan dokumentasi.
- Browser E2E dua akun/perangkat belum dijalankan. Tidak tersedia browser automation pada sesi ini; jangan menyatakan SIAP/UNREADY, start/countdown, lima soal/BOOST, finish, leave/host transfer, reconnect, atau tampilan HP telah lolos uji interaktif.
- Tidak ada perubahan database Production, Edge Function Production, atau deployment Production/Preview.

**Gerbang berikutnya:** lakukan browser E2E dua akun pada environment aman sebelum rilis. Jika browser automation tetap tidak tersedia, gunakan uji manual dua perangkat dan catat hasil nyata; jangan menggantinya dengan klaim berdasarkan CI/build.


## 24 Desember 2026 — audit statis lanjutan dan pembersihan scoring

- Menindaklanjuti arahan agar pekerjaan tidak berhenti saat pengujian dua perangkat belum tersedia.
- Code Archive #155 dikonfirmasi SUCCESS; arsip HTML berhasil dibuat dan diunggah.
- Review source menemukan sisa cabang scoring legacy: attempt bertipe qualification masih mendapat nol poin pada penyelesaian. Cabang itu dihapus pada commit `1dca88b642ac0b3aab416f3e5556f9563ea29469`; formula runtime menjadi satu.
- Histori qualification lama tidak dihapus. Migration tetap menutup attempt qualification yang masih aktif sebagai pembersihan kompatibilitas saat room dimulai.
- Menyegarkan prioritas Roadmap, Known Issues, Testing, dan Arsip Induk. Checklist qualification lama ditandai historis, bukan instruksi uji yang masih berlaku.
- Audit berikutnya: telusuri penyimpanan hasil/poin, leaderboard Lounge, riwayat pemain dan admin, serta leave/host transfer dari source + migration.
- CI dan Code Archive yang dipicu commit scoring/dokumentasi harus diperiksa setelah workflow selesai; tidak menganggap sukses sebelum ada hasil.
- Pengujian dua akun/perangkat, HP dan reconnect tetap menunggu ketersediaan perangkat, tetapi tidak menghentikan audit statis.
- Tidak ada perubahan Production database, Edge Function Production, Vercel Production, atau Preview deployment.


## 24 Desember 2026 — audit leaderboard dan baseline Production

- Audit source menemukan leaderboard mode racing sebelumnya membaca seluruh attempt completed, termasuk attempt qualification lama.
- Memperbaiki query `supabase/functions/leaderboard/index.ts` agar hanya memasukkan attempt `practice` dan `race`; histori qualification tetap tersedia di dashboard aktivitas admin.
- Pemeriksaan Supabase Production read-only: 26 migration; Edge Functions `racing-lobby v6`, `racing-game v12`, `leaderboard v8`, `admin-player-management v9` ACTIVE dengan `verify_jwt=true`.
- Definisi RPC `start_racing_room` di Production masih memakai `grid_mode`, qualification/solo-best. Migration penyatuan room pada source `main` belum diterapkan di Production.
- Artinya source terbaru belum menjadi versi live. Tidak melakukan perubahan Production DB, deploy Edge Function, Vercel Production, atau Preview.
- Rilis selanjutnya harus terkoordinasi setelah validasi source, bukan deploy parsial.
- Detail: [ROOM_FLOW_STATIC_AUDIT_2026-12-24](ROOM_FLOW_STATIC_AUDIT_2026-12-24.md).


## 24 Desember 2026 — penyelarasan hasil room dan leaderboard

- Review `racing-lobby` dan `leaderboard` menemukan urutan tie-break berbeda: hasil room mendahulukan waktu, leaderboard global mendahulukan skor/BOOST.
- Hasil room kini memakai urutan jumlah benar → skor/BOOST → elapsed server → posisi grid.
- Leaderboard global membaca `elapsed_ms` yang sudah dihitung server; countdown bersama tidak ikut dihitung sebagai waktu balapan.
- Query leaderboard tetap mengecualikan attempt qualification lama; practice dan race tetap masuk peringkat.
- Perubahan source: `f0e26191319e6ad47764fcf396fef77f0a33b703`, `e8b7b59e9afc27d75d07ae6a5b24bc382f4608d0`.
- CI/Code Archive untuk patch terbaru menunggu hasil workflow; Production tidak diubah.


## Koreksi catatan scoring legacy — 24 Desember 2026

- Catatan sebelumnya menyatakan cabang qualification khusus pada Edge Function telah dihapus. Review RPC Production menunjukkan database sengaja tetap memberi nol poin pada attempt qualification historis.
- Untuk menghindari respons UI yang berbeda dari ledger, guard tersebut dipulihkan pada commit `0b1959f6906ef4f89657b814f969040148284819`.
- Ini bukan pengaktifan kembali alur qualification. Room aktif tetap hanya practice/race; attempt lama tetap historis dan tidak memperoleh reward retroaktif.


## 24 Desember 2026 — perbaikan pemain yang finish lebih awal

- Audit route Lounge → Racing menemukan pemain yang sudah menyelesaikan lima soal masih dipaksa kembali ke halaman race selama room belum berstatus finished.
- Source Lounge kini membaca status attempt pemain sendiri. Pemain yang sudah completed/failed dapat menunggu di Lounge dan melihat hasil sementara; pemain yang masih active tetap diarahkan ke race.
- Tombol SIAP/MULAI dan portal dibatasi hanya untuk room waiting; tombol keluar tetap tersedia.
- Commit: `6c3c208efea98cd512b502639724a9572f112f93`.
- Menunggu CI dan Code Archive; belum ada browser E2E, Production DB/function change, atau deployment.


## 24 Desember 2026 — mengurangi broadcast room duplikat

- Pemeriksaan trigger Production menunjukkan UPDATE status room otomatis memicu private room_changed.
- Edge Function racing-game start_room sebelumnya mengirim event yang sama sekali lagi. Broadcast manual duplikat dihapus pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Tidak mengubah trigger, policy, private channel, atau database Production; hanya source Edge Function.
- Menunggu Supabase Functions CI dan Code Archive; tidak ada deploy.


## Validasi source dan arsip — 24 Desember 2026

- Mini Universe CI #521 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea: TypeScript check dan production build.
- Supabase Functions CI #44 SUCCESS pada commit yang sama: seluruh Edge Functions lolos Deno check.
- Code Archive #197 SUCCESS untuk source commit tersebut; Code Archive #204 SUCCESS setelah pembaruan dokumentasi.
- Database Migration CI #15 sebelumnya SUCCESS untuk clean reset seluruh migration pada source main.
- Browser E2E dua akun/perangkat belum dilakukan. Status ini tetap menunggu perangkat; tidak menghentikan audit source dan arsip.
- Tidak ada perubahan Production DB, deploy Edge Function Production, Vercel Production, maupun Preview deployment.


## 24 Desember 2026 — hardening attempt qualification yatim

- Pemeriksaan FK Production memastikan penghapusan room menghapus membership melalui ON DELETE CASCADE, tetapi mempertahankan attempt dengan room_id NULL melalui ON DELETE SET NULL.
- Untuk mencegah attempt qualification lama yang terlepas dari room menghalangi start berikutnya, migration source kini menutup semua qualification attempt active milik anggota room yang akan dimulai.
- Attempt practice aktif tetap tidak disentuh; histori tidak dihapus.
- Production saat diperiksa tidak memiliki attempt active; patch ini perlindungan kompatibilitas untuk data lama.
- Commit: edba3762498b950d7726d8191eab876034512d49. Menunggu Database Migration CI; tidak ada penerapan Production.


## 24 Desember 2026 — bootstrap JWT pada private channel kart

- Audit menemukan halaman Racing membuat private channel kart langsung tanpa menunggu sesi pemain, berbeda dari Lounge yang sudah menjalankan getSession + realtime.setAuth sebelum subscribe.
- Halaman Racing kini mengambil sesi, mengatur JWT Realtime, baru subscribe ke kart_position; broadcast 4 Hz hanya berjalan setelah SUBSCRIBED.
- Cleanup channel/timer dan guard effect tetap dipertahankan. Tidak ada write posisi ke PostgreSQL atau perubahan policy.
- Commit: 22fb2fa0266c7024b067c150afe6bb336afcdd11. Menunggu Main CI dan arsip; E2E dua akun belum tersedia.


## Validasi terbaru — 24 Desember 2026

- Mini Universe CI #523 SUCCESS pada commit 22fb2fa0266c7024b067c150afe6bb336afcdd11: TypeScript check dan production build.
- Database Migration CI #16 SUCCESS pada commit edba3762498b950d7726d8191eab876034512d49: Supabase lokal disposable berhasil start, seluruh migration berhasil diterapkan dari database kosong, dan stack dihentikan.
- Supabase Functions CI #44 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Code Archive #220 SUCCESS untuk source kart Realtime; Code Archive #227 SUCCESS setelah pembaruan arsip/dokumentasi.
- Browser E2E dua akun/perangkat masih belum dilakukan; tetap menunggu perangkat dan tidak diklaim lulus.
- Production DB/Edge Functions/Vercel tidak diubah; tidak ada Preview deployment.


## 24 Desember 2026 — konsolidasi batch Room/Race

- Pengguna mengingatkan bahwa temuan harus dikumpulkan dan diselesaikan sebagai satu batch, serta status dokumen harus konsisten agar pekerjaan selesai tidak dibuka kembali.
- Dibuat satu sumber status: `docs/BATCH_REPAIR_STATUS_2026-12-24.md`, berisi akar masalah, perubahan, status validasi, batas rilis, dan gerbang penutupan batch.
- Batch kode tambahan: attempt yang sudah selesai saat reload diarahkan kembali ke Lounge; ranking room menggunakan tie-break nama pemain yang sama dengan leaderboard global.
- Commit source: `f6d0dd2c6084ff159d1076e859005c5315bb78a7`, `631ef21b817b442c295a610262f80b21e81c1a21`, `94f3b5f54992615de88e13b74cc548a42259f6b2`.
- Mini Universe CI dan Supabase Functions CI untuk batch terbaru sedang berjalan saat pencatatan; belum dinyatakan lulus.
- Tidak ada perubahan Production atau deployment. E2E tetap menunggu perangkat dan bukan blocker audit source.


## Validasi batch kode Room/Race — 24 Desember 2026

- Mini Universe CI run `51455286889` SUCCESS: TypeScript check dan production build.
- Supabase Functions CI run `51455286799` SUCCESS: racing-lobby, racing-game, leaderboard, dan admin-player-management lolos Deno check.
- Migration CI #16 sebelumnya SUCCESS untuk clean reset seluruh migration source.
- Code Archive untuk pembaruan dokumentasi final sedang berjalan; tidak ada deployment Production/Preview.

- Code Archive run `51455524347` dan `51455538275` SUCCESS; keduanya menyelesaikan generate dan upload arsip HTML mandiri.



## 24 Desember 2026 — audit pemulihan room dan kendali admin

- Mengikuti laporan “Koneksi room terputus. Coba muat ulang room” dan pemain gagal keluar/ganti akun dengan akun admin.
- Source: Realtime channel error hanya mengubah indikator/pesan dan mempertahankan snapshot. Tombol leave tersedia, tetapi UI dibersihkan hanya setelah API sukses. Edge Function memeriksa membership sebelum RPC leave; membership yang sudah hilang/stale dapat ditolak sebelum RPC. Kegagalan RPC/network juga membiarkan UI room lama.
- Tidak dapat memastikan penyebab kasus akun secara spesifik tanpa status membership dan hasil request leave saat kejadian.
- /lounge tidak menyediakan logout langsung. /profile dan /admin menyediakan logout, tetapi logout tidak menghapus membership akun lama.
- Admin activity menampilkan riwayat 40 terbaru tanpa sort/filter/select/delete. Belum ada room console/force close; list lobby hanya 12 room waiting aktif.
- Membuat audit dan rancangan batch lanjutan: `docs/ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md`. Tidak ada perubahan runtime/schema/Production/deployment.

## 2026-12-24 — Room exit recovery and shortcut order
- Source audit confirmed the SQL RPC `leave_racing_room` already handles live-attempt closure, host transfer, and room deletion, but the Edge Function previously fetched and validated the room snapshot before invoking the RPC. A stale/missing membership or unavailable room snapshot could therefore block the exit path before its idempotent SQL handling ran.
- Updated `racing-lobby` so `leave` calls the server RPC directly after validating the room UUID. `left`, `room_deleted`, `not_member`, and `not_found` are now treated as confirmed exit outcomes; transient RPC failures remain errors and do not falsely clear the UI. No score/ledger deletion is performed.
- Reordered Panel Pengelola shortcuts to follow admin workflow: Rekap & Klasemen → Bank Soal → Hub Game. The room-management console remains planned, not represented by a dead shortcut.
- Verification still required: Deno check + CI, then manual two-account/two-device E2E for waiting/starting/racing/finished rooms, stale membership, network failure, and account switching. No database migration or deployment was performed in this batch.

## Verifikasi CI — 2026-12-24
- `Mini Universe CI` untuk perubahan shortcut (`b3aa5c9`) **SUCCESS**: TypeScript check dan production build lulus.
- `Supabase Functions CI` untuk perubahan Edge Function (`614dc80`) **SUCCESS**: pemeriksaan fungsi Supabase lulus.
- `Code Archive` untuk commit dokumentasi terakhir (`089e647`) **SUCCESS**.
- E2E dua akun/perangkat dan uji langsung room tetap **MENUNGGU VERIFIKASI**. Tidak ada deploy Preview/Production atau perubahan database Production.

## 2026-12-24 — Admin Room Management (implementasi awal)
- Ditambahkan halaman `/admin/rooms` dan shortcut Panel Pengelola pada urutan: Rekap & Klasemen → Pengelolaan Room → Bank Soal → Hub Game.
- Daftar room membaca semua status (waiting, starting, racing, finished, cancelled), 50 data per halaman, filter status, pencarian kode/host/pemain pada halaman aktif, ringkasan anggota dan attempt.
- Force close hanya tersedia untuk room waiting/starting/racing. Edge Function memverifikasi sesi dan role admin; RPC `force_close_racing_room` memverifikasi admin lagi di database, mengunci room, menandai attempt aktif sebagai failed, mengubah status room menjadi cancelled, menghapus membership aktif, dan menyimpan event admin beserta alasan.
- Riwayat attempt dan ledger poin tidak dihapus. Room cancelled tetap tersimpan untuk pemeriksaan. Room finished tidak dapat dipaksa tutup.
- Migration baru: `20261224100000_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. CI dan pemeriksaan SQL masih perlu dikonfirmasi.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## 2026-12-24 — Admin activity history controls
- Added server-backed history search, status/type filters, sort by time or correct answers, and 20-row pagination.
- Preserved the independent recent-activity snapshot and all attempt/points-ledger records.
- Deletion was intentionally omitted pending an explicit retention policy.
- CI, Code Archive, and browser E2E for this batch remain pending at the time of this entry.


## 2026-12-24 — Fix admin activity initial load
- Fixed a literal escaped newline that prevented the initial useEffect data load from executing. The page now invokes load(0) on mount. Commit 6ee3331; CI and browser verification pending.

- Follow-up validation: Mini Universe CI run 51471428749 passed TypeScript and production build; Code Archive run 51471428678 passed and produced artifact 17721830406. Browser E2E remains pending.
