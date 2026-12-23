## Temuan audit akar masalah Room/Gameplay — 23 Desember 2026

- [x] Penyebab gejala `KUALIFIKASI GAGAL · MENUNGGU` teridentifikasi: room lama waiting sudah kedaluwarsa masih dipulihkan lewat aksi `current`; histori attempt qualification dipetakan menjadi status pemain oleh `racing-lobby` dan UI masih menampilkannya.
- [x] Pemeriksaan Production dilakukan SELECT-only: room yang diperiksa sudah kedaluwarsa sebelum migration penyederhanaan, sehingga tidak termasuk kondisi `expires_at > now()` pada migration.
- [ ] Hapus dependensi runtime qualification secara kolektif dari lobby response, UI, racing-game, dan RPC start. Pertahankan histori attempt lama.
- [ ] Bersihkan room waiting kedaluwarsa pada jalur `current`/pembacaan room menggunakan cleanup dan FK cascade yang sudah ada.
- [ ] Uji dua akun sampai finish, leave/host transfer, reconnect, dan room expired. Belum ada browser E2E.
- [ ] Audit full semua fitur Universe, visual/performa perangkat, kapasitas, admin, leaderboard, game HTML, dan CBT read-only belum selesai.

Detail bukti dan urutan kerja: [ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23](ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23.md).

# Masalah dan Pekerjaan Terbuka
Diperbarui: 23 Desember 2026.

## Diagnosis dan perbaikan alur kualifikasi — 23 Desember 2026
- Penyebab error: `racing-game` mengembalikan HTTP 409 karena pemain sudah memiliki attempt `qualification` berstatus `failed`; pengecekan lama tidak membedakan attempt gagal dan berhasil. Ini bukan error kapasitas atau kegagalan boot Edge Function.
- [x] Tahap kualifikasi room dihapus dari alur aktif. Semua pemain cukup menekan SIAP; host mulai; server mengacak posisi start dan memulai lima soal balapan.
- Riwayat attempt kualifikasi lama tetap disimpan; room waiting aktif dikonversi ke `random`; room baru default `random`.
- [x] Migration Production 24/24; racing-game v12 dan racing-lobby v6 ACTIVE; Main CI #471, Functions CI #33, dan Code Archive #35 SUCCESS.
- [x] Vercel Production READY; `/lounge` dan `/racing` HTTP 200.
- [ ] Verifikasi dua akun sampai finish. Room lama yang kedaluwarsa harus ditinggalkan; gunakan room baru.

## Pembaruan Lounge — 23 Desember 2026
- [x] Daftar pemain room dan chat kini berupa dropdown; chat tertutup secara default agar area 3D tidak tertutup panel.
- [x] D-pad mendukung sentuh tahan dan pointer release/cancel; kontrol keyboard tetap tersedia.
- [ ] Validasi browser nyata di HP, termasuk portrait/landscape, safe-area, chat dropdown, dan penghentian gerak setelah jari dilepas.

## Status terbaru — 23 Desember 2026 (gameplay fairness + room exit dirilis)
- Main `6dd70d4`; Supabase Production 24/24 migration, terakhir `20261223080807`.
- Edge Functions aktif: admin-player-management v6, leaderboard v7, racing-game v12, racing-lobby v6; JWT verification aktif.
- Main CI #472, Functions CI #33, Database Migration CI #8, Code Archive #35 SUCCESS; Vercel Production deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh` READY.
- Vercel Production deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh` READY pada commit `9ed7f2e`.
- [x] Senggolan rival AI tidak lagi mengurangi pelindung pemain.
- [x] Rintangan mengurangi pelindung dengan cooldown, tetapi pelindung nol tidak mengakhiri race atau menandai attempt failed.
- [x] BOOST lima detik kini mengubah speed lebih nyata dan menampilkan api knalpot, underglow, speed streaks, serta FOV kamera.
- [x] Tombol keluar room tersedia pada layar race aktif; leave RPC menutup attempt qualification/race yang masih aktif, menghapus membership, memindahkan host, dan menghapus room kosong.
- [x] Lounge menampilkan aksi **KELUAR & GANTI ROOM** agar pemain dapat keluar lalu join room teman.
- [ ] Browser E2E dua akun/perangkat untuk memastikan perilaku collision, BOOST, leave, host transfer, join room teman, dan standings.
- [ ] Regresi visual/performa desktop dan ponsel, termasuk dropdown Lounge dan kontrol gerak sentuh; uji kapasitas 5/10/15 setelah dua pemain stabil.
- [ ] CBT read-only belum aktif dan tetap backlog.

Catatan: status di atas membedakan implementasi/CI/deployment dari uji browser. Jangan mengklaim gameplay lulus sebelum E2E nyata.

## Selesai di sisi kode/server

Catatan: daftar ini berisi implementasi yang telah dibuat. Untuk status deployment terbaru, ikuti bagian **Status terbaru** di atas; bagian bertanggal di bawah adalah snapshot historis dan tidak boleh dibaca sebagai kondisi Production saat ini.
- [x] Room persisten, create/join/list/current/get/ready/leave.
- [x] Host transfer atomik dan room kosong dihapus.
- [x] Satu membership per pemain.
- [x] Event roster berasal dari trigger DB; chat diverifikasi server-side dan tidak disimpan.
- [x] Leaderboard total soal disamakan menjadi lima.
- [x] Attempt completed dan reward ledger atomik lewat RPC.
- [x] Constraint attempt disamakan dengan lima ronde.
- [x] Query inti room/member/profile mengembalikan error eksplisit jika gagal.
- [x] Kualifikasi room tidak lagi menjadi prasyarat; room waiting aktif dan room baru memakai posisi start acak.
- [x] Edge Functions Production aktif: admin-player-management v6, leaderboard v7, racing-game v12, racing-lobby v6 (JWT verification aktif).

## Menunggu uji manual
- [ ] Dua akun: create/join/roster/ready/leave/host transfer.
- [ ] Private Realtime isolation dan Allow public access nonaktif.
- [ ] Chat dua arah, ticker, ephemeral dan batas input.
- [ ] Gameplay lima soal, BOOST, finish, poin, leaderboard.
- [ ] Visual/performa desktop dan ponsel.
- [ ] Browser test: rival bump tidak mengurangi pelindung; obstacle cooldown dan pelindung nol tidak menghentikan race; BOOST visual; leave/host transfer.

## Pekerjaan lanjutan
- [ ] Tambahkan unit/integration/browser test setelah pengujian manual awal.
- [ ] Tinjau lockfile untuk reproducibility CI.
- [ ] Leaked Password Protection Supabase Auth masih tercatat nonaktif pada advisor sebelumnya.
- [ ] Chat belum memiliki moderasi/pelaporan; rate limit best-effort per instance.
- [x] Source audit kini memuat countdown, race session, dan kart sync melalui private Broadcast; belum dirilis dan belum diuji browser.
- [ ] Target 20–100 pemain belum diuji.
- [ ] Integrasi bank soal CBT read-only belum aktif.

## Visual 3D — pembaruan kode 22 Desember 2026
- [x] `avatar_key` profil dihubungkan ke model karakter 3D lounge lokal.
- [x] Empat pilihan avatar kini memiliki warna dan aksesori 3D berbeda.
- [x] Model karakter mendapat wajah, pakaian, tangan, kaki, serta gerak idle/ayunan sederhana.
- [x] Kart balap mendapat detail bodywork membulat, visor, lampu, dan pembalap lebih ekspresif.
- [ ] Validasi visual lintas perangkat dan frame rate masih menunggu uji browser manual.


## Gerak avatar Lounge — 22 Desember 2026
- [x] Arah hadap avatar lokal diturunkan dari vektor gerak, bukan diarahkan terus-menerus ke portal.
- [x] Input diagonal dinormalisasi agar tidak lebih cepat.
- [x] Siklus jalan mengayunkan lengan dan kaki; idle saat tidak bergerak.
- [ ] Uji gerak dan animasi di browser desktop/ponsel belum dilakukan.
- [ ] Posisi/arah gerak avatar pemain lain belum disinkronkan; roster remote tetap idle.


## Kustomisasi avatar — 22 Desember 2026
- [x] Kolom `avatar_config` dan validasi allowlist database/server sudah diterapkan.
- [x] Profil menyimpan warna, rambut, mata, pakaian, sepatu, dan aksesori.
- [x] Konfigurasi avatar diteruskan oleh Edge Function roster dan dipakai oleh renderer Lounge.
- [ ] Uji simpan/muat ulang, dua akun, dan visual desktop/ponsel masih pending.
- [x] Pratinjau profil emoji diganti dengan pratinjau 3D langsung berbasis Three.js.
- [ ] Kecocokan visual pratinjau Profil dan Lounge, simpan/muat ulang, dua akun, serta perangkat desktop/ponsel masih menunggu uji browser.


## Pratinjau editor 3D Profil — 22 Desember 2026
- [x] Halaman Profil memakai pratinjau Three.js dan pilihan kustom yang memperbarui preview secara langsung.
- [x] Tombol Acak dan Atur ulang hanya mengubah state lokal; penyimpanan tetap melalui tombol Simpan profil.
- [x] Fallback pesan tersedia bila WebGL tidak dapat dibuat.
- [ ] Verifikasi browser, aksesibilitas, dan performa ponsel belum dilakukan.


## Audit terpadu 22 Desember 2026 — temuan baru
- [ ] Profil: tombol Kembali ke Lounge yang eksplisit.
- [ ] Avatar: hapus rambut kerucut/runcing; ubah bentuk dominan bulat/kapsul ke gaya voxel/kotak.
- [ ] Avatar: outfit utuh termasuk lengan dan bawahan, bukan hanya variasi atasan.
- [ ] Avatar Studio: tab kategori dan preview tetap; pilihan visual konsisten.
- [ ] Aksesori mengikuti anchor kepala/wajah dan lolos inspeksi semua sudut.
- [ ] Racing: zona aman antara gerbang kuis dan rintangan.
- [ ] Racing: desain ulang respawn/checkpoint, cooldown perlindungan, dan fungsi tiga nyawa.
- [ ] Racing: pisahkan Skor sesi lokal dari Poin akun server; putuskan status koin.
- [ ] HUD: audit DOM/state/CSS stacking, kontras, layout desktop/mobile, semua kontrol.
- [ ] Audit semua route, server actions, Edge Functions, migration, RLS/grants, dan CI sebelum patch.

Detail: [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md).


## Audit kode dan Supabase menyeluruh — 22 Desember 2026
- [P0] Default `game_profiles.avatar_config` di live DB tidak memuat genderStyle/outfitStyle/accessoryColor yang diwajibkan constraint; provisioning akun baru tidak mengirim avatar_config dan berisiko gagal.
- [P0] Migration timestamp repository berbeda dengan versi live untuk enam migration; urutan lokal add_custom_player_avatar_config berada setelah expand_avatar_studio_options. Jangan db push sebelum rekonsiliasi.
- [P0] Role authenticated masih memiliki privilege tabel TRUNCATE, TRIGGER, REFERENCES pada game_profiles. Cabut privilege berlebih dan regrant minimum.
- [P1] 8 attempt aktif ditemukan pada satu akun; start membuat attempt baru tanpa menutup attempt lama dan tidak ada expiry.
- [P1] Avatar masih dominan bulat/kapsul; opsi spiky memakai ConeGeometry; outfit belum mengubah seluruh tubuh; editor belum bertab; tombol kembali Lounge tidak eksplisit.
- [P1] Thumbnail DiceBear di room/header/roster tidak menggunakan avatar_config, sehingga berbeda dari model 3D kustom.
- [P1] Jarak obstacle terdekat setelah gate 2 sekitar 4 unit dan gate 5 sekitar 6 unit; pada speed 18 itu 0,22 dan 0,33 detik. Perlu segmen lintasan aman.
- [P1] Nyawa hanya mengurangi angka; tidak ada respawn/checkpoint/protection yang memadai. Obstacle dan rival sama-sama mengurangi nyawa.
- [P1] HUD ditutupi/digelapkan overlay shadow kartu kuis; label SKOR lokal berbeda dari poin akun server. BOOST meter tetap penuh setelah burst selesai.
- [P1] Gain BOOST dihitung dari attempt.updated_at yang juga mencakup waktu perjalanan ke gerbang, bukan hanya waktu menjawab.
- [P2] Refresh snapshot room yang gagal dianggap room hilang; pertahankan snapshot dan beri retry.
- [P2] Admin belum memiliki tindakan nonaktifkan akun; bulk-create 100 akun dilakukan berurutan dan perlu diuji batas waktunya.
- [P2] Demo /play masih memakai tiga soal hard-coded tanpa autentikasi/persistensi; putuskan redirect atau tandai sebagai demo.
- [P2] Chat ephemeral tanpa moderasi/pelaporan; rate limit best-effort per instance.
- [P2] Profile/leaderboard/admin memiliki query data yang belum seluruhnya dipaginasi; cukup untuk skala kecil, perlu ditinjau saat bertambah.
- [P3] Tidak ada package-lock, automated tests, Deno check, migration test, atau browser E2E di CI; workflow hanya typecheck/build.
- [P3] Supabase Issues: Leaked Password Protection nonaktif (warning), FK racing_rooms.host_player_id belum terindeks. Dua index unused saat ini tidak perlu dihapus sebelum ada bukti.
- [ ] Setting Realtime Allow public access belum diverifikasi melalui dashboard dan uji dua akun.

Detail bukti dan urutan batch: [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md) dan [MIGRATION_RECONCILIATION_2026-12-22](MIGRATION_RECONCILIATION_2026-12-22.md).


### Koreksi migration setelah pemeriksaan statement live
- [P0] File `20261222130000_add_custom_player_avatar_config.sql` bukan SQL migration live 20261222074925; isinya berbeda secara material, dan timestamp lokal berada setelah migration expand 11:40. Jangan jalankan file tersebut. Pulihkan SQL live dan urutan versi, lalu buat migration forward-only untuk default kolom.

## Masukan tambahan pengguna — Lounge/room dan admin PIN (22 Desember 2026)
- [ ] Kapasitas room saat ini ditampilkan/diatur maksimal 8; target kebutuhan menjadi 15. Audit seluruh jalur: schema/constraint, RPC, Edge Function `racing-lobby`, tipe data, UI, dan Realtime sebelum perubahan.
- [x] Host start bersama dan countdown timestamp sudah ada pada source audit; [ ] uji dua akun/perangkat dan validasi pemain yang belum siap.
- [ ] Starting grid: rancang satu free qualification run sebagai penentu urutan start; performa terbaik di posisi pertama dan berikutnya berurutan. Tetapkan skor kualifikasi, tie-break, dan alternatif random hanya bila hasil tidak tersedia/seri.
- [ ] Lintasan perlu diperpanjang sekaligus diseimbangkan ulang dengan gate, obstacle, zona aman, dan durasi; jangan hanya memperpanjang mesh/angka jarak.
- [ ] Admin: reset PIN satu per satu dan cetak kartu satu per satu terlalu berat untuk kelas besar. Butuh seleksi massal, reset banyak PIN sekaligus, cetak banyak kartu dalam satu batch/lembar, dan PIN custom yang ditetapkan admin.
- [ ] PIN custom tetap harus disimpan sebagai kredensial aman (hash melalui mekanisme Auth), bukan plaintext. Reset harus mempertahankan user ID/akun yang sama agar skor dan riwayat tidak terpecah.
- [ ] Nickname random dapat dipakai sebagai nama tampilan/alias; identitas akun stabil harus tetap dipertahankan untuk satu track record.
- [ ] Semua kebutuhan ini belum diimplementasikan atau diuji. Jangan menyatakan fitur siap; masuk roadmap Batch 3A/3B setelah fondasi audit dan stabilisasi Batch 0–2.

## Batch 0 — perbaikan database selesai (22 Desember 2026)
- [x] Default avatar_config diperbaiki dengan migration forward-only; field genderStyle/outfitStyle/accessoryColor kini ikut terisi pada profil baru.
- [x] Privilege tabel game_profiles untuk anon/authenticated diperketat; SELECT tetap tersedia dan UPDATE hanya pada kolom profil yang disetujui.
- [x] Nama dan urutan 17 migration repository diselaraskan dengan history live Supabase.
- [ ] Uji nyata pembuatan peserta baru melalui admin bulk-create dan edit profil browser masih pending.
- [ ] Verifikasi migration dari database kosong/CLI lokal masih pending.

## Batch 1 — Avatar Studio voxel (kode sudah disiapkan, belum dirilis)
- [x] Builder bersama diganti menjadi model voxel/kotak; tidak ada ConeGeometry untuk rambut.
- [x] Pilihan rambut runcing dihilangkan dari editor baru; nilai lama `spiky` dirender sebagai potongan pendek agar data lama tidak rusak.
- [x] Variasi pakaian mencakup badan, lengan, dan bawahan; pilihan hoodie/jaket/overall memiliki detail berbeda.
- [x] Editor dibagi ke tab Karakter, Pakaian, Aksesori; preview tetap di atas.
- [x] Tombol eksplisit Kembali ke Lounge ditambahkan.
- [x] Thumbnail lokal berbasis SVG memakai warna/jenis avatar yang sama; scene 3D tetap menggunakan builder bersama.
- [ ] Build/typecheck dan inspeksi browser belum dilakukan; belum Production.
- [ ] Periksa clipping rambut/aksesori dari depan, samping, belakang serta kecocokan preview, Lounge, roster, desktop, dan ponsel.

## Temuan tambahan untuk target room 15 — 22 Desember 2026
- [ ] `app/components/three-world-scene.tsx` saat ini hanya merender `current.slice(0, 12)` avatar remote. Jika kapasitas room menjadi 15, sebagian roster tidak akan tampak di scene 3D (di luar avatar lokal). Batch 3A harus menyesuaikan batas render, formasi melingkar, jarak kamera, dan performa sekaligus; jangan hanya menaikkan kapasitas server.

## Verifikasi Batch 1 — 22 Desember 2026
- [x] GitHub Actions #355: TypeScript check dan production build SUCCESS pada branch audit.
- [x] Tidak ada deployment Vercel dari branch audit; pemeriksaan deployment branch menghasilkan 0 record.
- [ ] Inspeksi visual dan alur browser masih harus dilakukan sebelum rilis.

## Batch 2 — perbaikan Grisan Circuit (kode dan database sudah disiapkan)
- [x] Jarak gate diselaraskan menjadi 250 unit; obstacle recycle 250 dan pola awal memberi zona aman sekitar 28 unit setelah gate.
- [x] Cooldown tabrakan menjadi 1,2 detik.
- [x] HUD memisahkan KOIN SESI, SKOR SESI, POIN AKUN; overlay kuis lebih transparan agar HUD tetap terbaca.
- [x] Aturan tiga nyawa dijelaskan pada layar game over.
- [x] Waktu BOOST menggunakan question_started_at dari server.
- [x] Satu attempt aktif per pemain; start menutup attempt aktif sebelumnya.
- [x] Delapan attempt aktif lama ditandai failed, tidak dihapus. Total attempt tetap 15 (13 failed, 2 completed, 0 active).
- [x] Edge Function racing-game v10 aktif dengan verify_jwt=true.
- [ ] Uji balapan browser dari gate 1–5, resume soal, tabrakan, BOOST, finish, dan leaderboard.
- [ ] Periksa HUD desktop/ponsel dan kontras pada berbagai ukuran layar.
- [ ] Idempotensi retry jawaban final dan status BOOST satu kali tetap perlu uji khusus.

## Verifikasi Batch 2 — 22 Desember 2026
- [x] GitHub Actions #362: TypeScript check dan production build SUCCESS.
- [x] Vercel branch audit: 0 deployment (tidak membuat preview/production build).
- [ ] Browser E2E, jarak obstacle real-time, resume, BOOST, HUD, dan leaderboard masih pending.
- [ ] Edge Function racing-game v10 telah aktif, tetapi uji Deno lint/runtime dan retry final answer belum dilakukan.

- [x] HUD BOOST kini membedakan charge, durasi AKTIF, dan status TERPAKAI tanpa mengubah nilai reward server.
- [ ] Uji burst 5 detik sampai habis dan pastikan meter turun ke 0% sementara poin reward tetap sesuai ledger.

## Verifikasi akhir Batch 2
- [x] GitHub Actions #363: TypeScript check dan production build SUCCESS.
- [x] Vercel branch audit: 0 deployment setelah Batch 2.
- [ ] Browser E2E dan uji final answer retry masih pending.


## Tambahan 23 Desember 2026 — verifikasi Batch 3

- Migration kapasitas 15 belum diterapkan; source-only sampai release window.
- Edge Function admin-player-management dengan reset massal/custom belum dideploy.
- Belum CI/build/Deno/browser test untuk batch ini.
- Belum uji 15 pemain, dua akun/perangkat, reset massal 30 peserta, PIN custom, dan cetak kartu.
- Room ready tetap bukan start. Multiplayer session/countdown/qualification/grid belum ada; game saat ini masih solo.


### Status pemeriksaan 23 Desember 2026
- Migration kapasitas 15 cocok dengan constraint live `racing_rooms_max_players_check` (2–8) dan default live 8; perubahan masih source-only.
- RPC join sudah membandingkan jumlah anggota dengan `target_room.max_players`, jadi tidak ada angka kapasitas kedua yang perlu diubah.
- Perbaikan validasi PIN batch menunggu CI #373; fungsi admin live tetap versi 5 sampai release.


## Status verifikasi terakhir
- GitHub Actions #374 **SUCCESS** pada commit kode `e261febe388162360c72de1aee37b67e6a5b4824`: TypeScript check dan Next.js production build berhasil. UI commit `6cd7cda` dan perubahan Edge Function admin `f58b020` + `e261febe` termasuk dalam tree yang diuji; commit setelahnya hanya memperbarui arsip.
- Branch audit terakhir saat pembaruan catatan: `0951fbe0283ef35c191b78950263ca09a7f89158` (dokumen).
- CI tersebut tidak menjalankan Deno check untuk Supabase Edge Functions. Fungsi admin belum dideploy; validasi runtime autentikasi dan reset PIN tetap menunggu pengujian staging/terkontrol.
- Audit skema race: `racing_rooms.started_at` tersedia, tetapi `racing_attempts` belum memiliki `room_id`, jenis attempt, atau durasi finish. Artinya sesi room dan hasil kualifikasi belum dapat dihubungkan secara aman; desain sesi berikutnya perlu mengikat attempt pada room, menyimpan waktu hasil dari server, dan membatasi satu kualifikasi per pemain per room.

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
- [x] Host start, countdown, grid server-side, kart remote, dan standings room dasar sudah ada pada source audit.
- [ ] Terapkan migration, deploy Edge Function/Vercel secara terkoordinasi, lalu uji dua akun dan 15 akun.
- Detail: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md). Belum ada perubahan Production.


## Status 23 Desember 2026 — room
- Hasil kualifikasi kini terlihat pada roster dan status siap dibatasi setelah finish.
- Source audit sudah memiliki starting grid, host start, countdown, dan kart remote; SQL migration dan uji multi-akun masih pending.
- Migration konteks attempt/durasi/kapasitas dan Edge Function versi terbaru belum diterapkan ke Supabase Production. Jangan menganggap kapasitas 15 aktif di DB.
- Browser dan uji multi-akun belum dilakukan.


## Keputusan desain baru — belum diimplementasikan
- Room belum mendukung pilihan mode starting grid: kualifikasi khusus, hasil solo terbaik, atau acak.
- Hasil solo terbaik harus dipilih dari attempt practice selesai yang sah; peserta tanpa hasil akan mendapat fallback undian server pada mode solo-best.
- UI room belum menyediakan refresh manual khusus saat kanal realtime terputus (daftar room sudah punya tombol segarkan).
- Jangan menambah polling timer ke roster. Gunakan event Realtime + snapshot Edge Function; refresh manual hanya fallback.
- Layanan realtime terpisah belum diperlukan; ukur Supabase Realtime lebih dahulu.
- Rincian keputusan: `ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md`.


## Audit arsitektur terpadu — status 23 Desember 2026
- Production schema belum cocok dengan source branch audit: 18 migration, kapasitas room 8, dan belum ada `room_id`, `attempt_type`, `grid_position`, `elapsed_ms` pada `racing_attempts`.
- Fungsi `create_racing_room` live masih menetapkan kapasitas 8; RPC `complete_racing_attempt` live belum menyimpan durasi.
- Mode grid belum tersimpan di `racing_rooms`; UI/server masih mewajibkan qualification.
- Host start, countdown, official race attempt, dan remote kart sudah dibuat pada source audit; pemulihan posisi penuh saat reconnect masih pending.
- Room roster sudah event-driven melalui Broadcast, tetapi belum ada tombol refresh manual di room aktif.
- `cleanupExpiredRooms` dipanggil hampir di semua aksi lobby; pindahkan dari read/refresh/ready ke create atau maintenance terjadwal.
- RPC completion saat ini memberi poin pada setiap attempt yang selesai; setelah attempt_type tersedia, reward qualification harus dibedakan agar tidak memberi poin ganda.
- Jangan deploy branch audit sebelum migration dan Edge Function terkoordinasi. Tidak ada production change pada audit ini.
- Acuan menyeluruh: `ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md`.


## Multiplayer room — status source 23 Desember 2026
- [x] Pilihan grid qualification/solo-best/random di branch audit.
- [x] Start atomik dan attempt race per pemain pada ledger `racing_attempts` yang sama.
- [x] Countdown bersama dan status room starting/racing/finished di server.
- [x] Kart remote lewat private Realtime Broadcast; gerak tidak menulis ke PostgreSQL.
- [x] Refresh manual room; cleanup expired tidak lagi berjalan pada setiap pembacaan/ready.
- [x] Migration source diuji dari database kosong pada Supabase lokal ephemeral di GitHub Actions. [ ] Belum diterapkan ke Supabase Production atau diuji sebagai upgrade terhadap snapshot Production.
- [x] Mini Universe CI #447 SUCCESS (TypeScript check dan production build).
- [x] Supabase Functions CI #29 SUCCESS (Deno type-check).
- [ ] Reconnect memulihkan attempt dan soal, tetapi posisi lintasan/state visual perlu uji dan penyempurnaan.
- [x] Standings room dasar sudah ditampilkan dari ledger; [ ] uji browser dan sambungan ke leaderboard global masih terbuka.
- [ ] Uji dua akun/perangkat, host disconnect/leave, mode fallback, dan klik start ganda belum dilakukan.
- [ ] Uji 15 peserta dan pengukuran Realtime belum dilakukan.
- [ ] Tidak ada deploy Production; branch audit saja.

## Rekonsiliasi status 23 Desember 2026
Beberapa checklist lama di atas adalah snapshot sebelum batch multiplayer dan tidak lagi menggambarkan source terbaru. Source audit sekarang sudah memuat tiga grid mode, atomic start/countdown, remote kart, standings, refresh manual, roster lock, dan penanganan leave saat race. CI #447 dan Supabase Functions CI #29 SUCCESS.

Isu yang benar-benar masih terbuka:
- [x] Migration room capacity/context/grid/atomic start lulus instalasi bersih pada Supabase lokal ephemeral. [ ] Belum diterapkan ke Production dan jalur upgrade Production masih perlu review.
- [ ] Browser test dua akun/perangkat untuk tiga mode, start bersamaan, answer/fail, leave, dan reconnect belum dilakukan.
- [ ] Uji kapasitas 15 peserta dan pengukuran Realtime belum dilakukan.
- [ ] Reconnect mengembalikan attempt/soal, tetapi posisi lintasan visual tidak disimpan sebagai state authoritative dan perlu evaluasi saat uji.
- [ ] Host disconnect tanpa menekan tombol keluar belum otomatis terdeteksi; jangan mengklaim auto-host-transfer pada disconnect jaringan.
- [ ] Development branch Supabase berbiaya US$0.01344/jam menurut quotation; belum dibuat tanpa persetujuan eksplisit.


## Pembaruan 23 Desember 2026
- [x] Validasi instalasi database bersih secara gratis: seluruh migration berhasil diterapkan pada Supabase lokal ephemeral melalui GitHub Actions.
- [x] TypeScript check dan production build lulus pada branch audit.
- [ ] Belum ada browser E2E atau uji dua akun/perangkat; multiplayer belum boleh dinyatakan tervalidasi end-to-end.
- [ ] Belum mengukur kapasitas Realtime 15 pemain.
- [ ] Migration belum diterapkan ke Supabase Production; uji upgrade terhadap snapshot/schema Production masih terbuka.


## HUD, touch steering, dan obstacle — 23 Desember 2026
- [x] Ditemukan penyebab HUD sulit dibaca: kartu `.race-stat` putih dengan teks putih pada mode game.
- [x] Panel HUD diperbarui dengan kontras tinggi dan gaya menyatu dengan lintasan.
- [x] Tap sisi kiri/kanan lintasan dan swipe horizontal sama-sama mendukung steering.
- [x] Tombol arah di layar dihilangkan; tombol jeda dipertahankan.
- [x] Posisi obstacle diubah agar tidak berdekatan dengan gate.
- [ ] Uji visual browser/HP belum dilakukan.
- [ ] E2E multiplayer dua akun sampai finish tetap terbuka.


## Penyederhanaan dan integrasi yang belum selesai — 23 Desember 2026
- [ ] Game HTML saat ini berjalan mandiri dan belum mengirim skor ke riwayat pemain.
- [ ] Belum dipilih game HTML yang paling ringan untuk adaptasi multiplayer melalui room/lounge yang sudah ada.
- [ ] Login CBT dan Grisan masih memakai dua sistem Auth berbeda; SSO belum tersedia/teruji. Jangan menyebut login satu kali sudah aktif.
- [ ] Endpoint sinkronisasi bank soal rekanan belum aktif. Pekerjaan ini ditunda sampai alur utama game dan hasil akhir sederhana stabil.
- [ ] Uji visual/play-through game HTML desktop dan HP masih diperlukan.


## Audit sinkronisasi Lounge/Waiting Room — 23 Desember 2026
- [x] Source frontend sudah subscribe private Broadcast `room_changed` pada channel `racing-room:<id>` dan mengambil snapshot ulang melalui `racing-lobby?action=get`.
- [x] Koreksi audit Production: trigger database pada `racing_room_players` dan `racing_rooms` sudah mengirim `room_changed` melalui `realtime.send`; jangan menambah event duplikat di `racing-lobby`.
- [x] Pemeriksaan log Production menemukan dua penolakan `Unauthorized` pada private topic room; penyebab token/session/policy timing belum dipastikan.
- [x] Daftar room belum berlangganan invalidasi room-list; pembaruan saat ini mengandalkan tombol segarkan manual.
- [ ] Uji dua akun/perangkat untuk join, ready, mode, leave, dan reconnect masih pending. Temuan di atas berasal dari inspeksi source, bukan klaim uji runtime.
- [ ] Perbaikan yang disarankan: telusuri otorisasi subscriber dan coalesce refresh snapshot (maksimal satu request aktif + satu susulan); jangan polling atau menambah provider.
- Detail temuan, peta arsitektur, dan rencana verifikasi: [LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md).


## Koreksi audit sinkronisasi room dan beban Realtime — 23 Desember 2026
- [x] Pemeriksaan read-only Supabase Production menemukan trigger `racing_room_players_broadcast_changes` (INSERT/UPDATE/DELETE) dan `racing_rooms_broadcast_changes` (UPDATE host/status). Keduanya menjalankan `broadcast_racing_room_changes()` yang memanggil `realtime.send` untuk private topic room.
- [x] Dengan bukti trigger Production tersebut, dugaan sebelumnya bahwa aksi join/ready/grid_mode/leave tidak mengirim event dinyatakan **tidak tepat**. Jangan menambah broadcast duplikat pada `racing-lobby`.
- [x] Policy private topic membatasi subscriber ke anggota room berdasarkan `auth.uid()`; policy membership juga membatasi SELECT ke membership sendiri.
- [x] Log Realtime 24 jam yang diperiksa mencatat dua penolakan `Unauthorized` pada topik room yang sama. Room tersebut berstatus waiting dan berisi dua membership saat pemeriksaan database, tetapi kondisi saat log belum dapat direkonstruksi persis. Penyebab token/session/policy timing masih perlu ditelusuri.
- [x] Event `room_changed` memicu `refreshRoom`; `getRoom` melakukan beberapa query database. Event beruntun dapat menyebabkan request snapshot berulang dan perlu dikoaleskan.
- [x] Pengiriman server memakai `.send()` sebelum subscribe; dokumentasi Supabase menyebut mode ini menggunakan HTTP. Dependency web dikunci pada `@supabase/supabase-js 2.120.1`. Jangan menganggap server membuat WebSocket baru untuk setiap sinyal.
- [ ] Telusuri dua log Unauthorized dan pastikan subscriber memakai sesi pemain yang benar sebelum subscribe.
- [x] Frontend room snapshot refresh sudah dikoaleskan: debounce 120 ms, maksimal satu request aktif dan satu refresh susulan untuk invalidasi yang masuk saat fetch; snapshot terakhir dipertahankan saat error. Commit `36c4458`.
- [x] Respons dan error dari room lama diabaikan setelah pemain berpindah room. Commit `e3233fe` dan `106436a`.
- [x] Main CI #509 dan Code Archive #129 SUCCESS pada commit kode terakhir.
- [ ] Uji browser dua akun/reconnect dan pengukuran runtime masih belum dilakukan; Unauthorized tetap belum diketahui penyebabnya.
- [ ] Uji dua akun/perangkat dan ukur event, jumlah request `get`, latency, serta reconnect sebelum menyebut perbaikan selesai.
- [x] Keputusan sementara: pertahankan Supabase Realtime yang sudah terintegrasi; jangan menambah provider, polling berkala, tabel, Edge Function, atau biaya baru.
- Detail bukti dan evaluasi provider: [LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md).

- [x] Query agregat read-only `realtime.messages` Production (24 jam saat audit): 11 `room_changed` untuk 3 topik room. Ini jumlah event tersimpan, bukan jumlah penerima/billing messages; volume saat ini sangat kecil dibanding kuota Free 2 juta/bulan.


## Update diagnosis private Realtime auth — 23 Desember 2026

- Log Production untuk dua penolakan Unauthorized pada topik room mencatat issuer JWT API key (api-keys-jwt-issuer), bukan issuer sesi pemain.
- Source dependency @supabase/supabase-js 2.120.1 menunjukkan join payload private channel dibentuk dari accessTokenValue setelah connect() dimulai; proses pemuatan token dapat berlangsung asynchronous. Jika belum siap, join payload tidak membawa access token pemain dan server menggunakan API key.
- Patch 4d292e2 di app/lounge/room.tsx kini menunggu auth.getSession() dan realtime.setAuth(session.access_token) sebelum channel dibuat dan disubscribe.
- Ini mempersempit akar masalah dan menutup celah urutan token yang terlihat pada source; keberhasilan runtime belum boleh diklaim sebelum uji dua akun.
- Main CI #510 dan Code Archive #143 masih berjalan saat catatan ini dibuat. Browser E2E dua akun/reconnect dan pemeriksaan log pasca-rilis tetap menjadi gerbang terbuka.
- Policy private tetap berbasis membership; tidak ada perubahan database, RLS, trigger, Edge Function, polling, provider, atau deployment.
- Rincian teknis: [LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md).


## Regresi Lounge controls — 23 Desember 2026

- [x] Ditemukan penyebab tombol SAYA SIAP dan KELUAR tidak dapat diklik: parent .lounge-bottom.lounge-game-controls menggunakan pointer-events:none, sementara .lounge-room-bottom-actions belum dikecualikan.
- [x] Memulihkan klik untuk seluruh tombol action bawah melalui pointer-events:auto.
- [x] Menambahkan tombol eksplisit DAFTAR ROOM di topbar; tombol menjalankan leave server sebelum kembali ke browser room.
- [x] Mengubah badge putih dan titik hijau topbar menjadi badge gelap transparan yang sesuai dengan scene. Titik tetap indikator status/jumlah pemain, bukan fitur permainan.
- [x] Source RPC leave_racing_room Production diperiksa read-only; mekanisme leave dan transfer host masih tersedia.
- [ ] Main CI #512 dan Code Archive #146 harus dikonfirmasi sukses.
- [ ] Uji browser: SIAP, batal siap, keluar, kembali ke daftar, gabung room lain, dan pergantian host.
- Tidak ada perubahan database/RPC/RLS/Edge Function dan tidak ada deploy Production.

### Hasil validasi regresi kontrol Lounge — 23 Desember 2026
- Main CI #512 SUCCESS pada commit kode d631b723820b9e3a1836edf474f1e7c2fbc0eaa4: TypeScript check dan production build.
- Code Archive #146 SUCCESS pada commit kode yang sama.
- Code Archive #147 SUCCESS pada commit arsip cc23ca3c75c06591412cd66b4598269c4cdb9939.
- Browser E2E tetap belum dijalankan dari lingkungan ini; verifikasi interaktif SIAP/keluar/gabung ulang masih perlu dilakukan sebelum deployment Production.


## Perbaikan terpadu room/gameplay — 23 Desember 2026

- [x] Kode runtime disatukan: lobby dan UI tidak lagi memakai status qualification/solo-best.
- [x] Room waiting kedaluwarsa dibersihkan pada pemulihan current; get mengembalikan room kosong jika kedaluwarsa.
- [x] RPC start selalu membuat random grid di server; active qualification lama ditutup tanpa menghapus histori.
- [ ] Migration reset, Deno check, TypeScript/build, Code Archive harus lulus.
- [ ] Browser E2E dua akun: create/join/ready/start/countdown/5 soal/BOOST/finish/leave/host transfer/reconnect/expired room.
- [ ] Audit full fitur Universe selain room/gameplay masih belum selesai.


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
