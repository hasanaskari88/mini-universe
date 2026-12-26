- Code Archive snapshot `51939221073` SUCCESS; artifact `17907754056`, size 808,146 bytes, SHA-256 `9baa2216930466ee2a483f7f4129a57e25fb38f7d6cfdd388da882711e1bb1b2`, expires 26 March 2027. [Run arsip](https://github.com/heins14/grisan-universe/actions/runs/51939221073).
## Hasil CI, rilis Production & Code Archive Batch #112

- PR [#112](https://github.com/heins14/grisan-universe/pull/112) merged; merge commit `2d1d007f591f3dfe0dcb46b7c93523d981aa155f`.
- PR CI [#51938938390](https://github.com/heins14/grisan-universe/actions/runs/51938938390) SUCCESS: 281/281 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Main CI [#51939056527](https://github.com/heins14/grisan-universe/actions/runs/51939056527) SUCCESS; semua gerbang sama lulus.
- Vercel deployment `dpl_4rddTGJz8NyxuKtX5z6FsAzDi8B3` READY, target Production, alias `https://mini-universe.vercel.app`; bukan Preview.
- Perubahan tidak menyentuh Supabase/backend/database/Auth/RLS/dependency dan tidak menghapus game lain.
- Browser visual/WebGL langsung di desktop dan HP belum diuji; status ini tetap dicatat sebagai pending meskipun CI dan deploy berhasil.

## Batch #112 — Serpentine Snow Course & Memory Render Fix (26 Desember 2026)
- Serpentine diubah dari taman hijau menjadi arena salju/pegunungan 3D dengan lintasan es, pinus bersalju dan grid biru tua. Ular jingga dan apel merah memberi kontras di atas salju.
- Tantangan Ingatan: perbaikan akar layar hitam karena deck kartu kosong saat `init()` membuat tile; deck kini siap sebelum inisialisasi renderer. Ditambah pesan kegagalan yang jelas jika Three.js/WebGL tidak tersedia.
- Aturan permainan, kontrol, timer, skor, dan sifat local-only tetap. Tidak ada perubahan backend/Supabase.
- Detail: [laporan Batch #112](docs/BATCH_112_SNOW_AND_MEMORY_FIX_2026-12-26.md).

## Hasil rilis Batch #111 — 26 Desember 2026

- PR [#111](https://github.com/heins14/grisan-universe/pull/111) merged ke main; merge commit `f44c35af4a03a46fddb946258534ffcdf41ffe33`.
- PR CI [#51936557707](https://github.com/heins14/grisan-universe/actions/runs/51936557707) SUCCESS dan Main CI [#51936665904](https://github.com/heins14/grisan-universe/actions/runs/51936665904) SUCCESS: 279/279 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Vercel Production deployment `dpl_8vQZnJuZtWzVTiVziU7sXG5cwQMY` READY; alias `https://mini-universe.vercel.app`. Target Production, bukan Preview.
- Code Archive merge commit [#51936747926](https://github.com/heins14/grisan-universe/actions/runs/51936747926) SUCCESS; artifact `17908091122`, ukuran 801.981 byte, SHA-256 `c5654001096fa1c0d5ab96ece99e90f4c58b1446735a83c8d339a40c2664e90f`, retensi sampai 26 Maret 2027. Snapshot arsip final sesudah pembaruan dokumen batch ini dibuat otomatis oleh workflow Code Archive.
- Tidak ada perubahan Supabase, database, migration, RPC, Auth/RLS, atau data.
- Browser visual/WebGL smoke test perangkat nyata masih pending; kelulusan CI dan Production build tidak diklaim sebagai pengganti pengujian visual langsung.

## Batch #111 — Penyegaran visual Serpentine 3D dan Tantangan Ingatan 3D (26 Desember 2026)
- Serpentine kini memakai karakter ular yang lebih terbaca (kepala, mata, lidah, badan bersegmen) dan target apel yang jelas dengan penanda; taman diberi detail 3D.
- Tantangan Ingatan diperbarui menjadi papan 3D Three.js dengan ubin bertekstur, raycasting sentuh/klik, animasi reveal, timer dan aturan pasangan yang tetap sama.
- Tidak menghapus game lain, tidak mengubah alur soal, tidak menambah backend/Supabase.
- Detail dan status verifikasi: [laporan Batch #111](docs/3D_VISUAL_REFRESH_2026-12-26.md).

## Batch #110 — Tarik Tambang 3D Rebutan Kuis (26 Desember 2026)
- Menambahkan arena 3D dua tim (Merah/Biru) untuk dimainkan pada satu layar/proyektor. Tim berebut tombol; tim tercepat menjawab soal matematika, jawaban benar menarik tali satu langkah.
- Jawaban salah memberi satu kesempatan mencuri kepada tim lawan. Tim menang saat penanda mencapai garis akhir.
- Kontrol sentuh dan keyboard (A/L). Mode local-only/cooperative satu perangkat; tidak mengirim skor ke Supabase atau ledger resmi.
- Detail desain, cakupan tes, dan batas verifikasi: [laporan Batch #110](docs/TARIK_TAMBANG_3D_2026-12-26.md).
- PR #110 merged ke main pada commit `a9438362252daef93de12b1d5d60d68b34e53c44`. PR CI #51933344568 dan Main CI #51933467824 SUCCESS; 277/277 tests, Content Pack validation, TypeScript, dan Production build lulus.
- Vercel Production deployment `dpl_ZXZQEvY5uV1NWeSRNY97d6H1dXzB` READY pada alias `https://mini-universe.vercel.app`; tidak membuat Preview dan tidak mengubah Supabase.
- Code Archive run #51933467818 SUCCESS; artifact `17906571272`, 797.704 byte, SHA-256 `ba7b3a9751c4b08161fa60c99aa8536be164f59acfaffd98a1703a2d9794175e`, retensi sampai 26 Maret 2027.


## Batch #109 — Serpentine 3D Edukasi (26 Desember 2026)
- Menambahkan game ular 3D Three.js: arena taman perspektif, ular bertumbuh, apel kuis matematika, efek partikel, skor/rekor lokal, pause/restart, keyboard dan joystick layar sentuh.
- Soal perkalian/pembagian dijawab melalui tiga pilihan. Jawaban benar memberi poin dan pertumbuhan ular. Skor bersifat local-only; tidak menambah beban Supabase atau nilai resmi.
- PR #109 merged ke main pada commit `a08dc1cc6df14930d5e2b5f2b71443bf231b7500`. PR CI #51932109520 SUCCESS; Main CI #51932232066 SUCCESS (269/269 game/regression tests, Content Pack tests/validation, TypeScript check, Production build).
- Vercel Production deployment final `dpl_E4wrtcqu4KxC4iYdDEqyPhZmSNez` READY pada commit `2299afec16f657d3e7ca1dfd562fb15df637dde3`; alias `https://mini-universe.vercel.app`. Tidak ada Preview atau perubahan Supabase.
- Detail implementasi dan batas verifikasi: [laporan Batch #109](docs/SERPENTINE_3D_2026-12-26.md). Browser smoke test visual pada desktop/HP tetap menunggu verifikasi nyata.

## Batch #104 — Guard aktivasi room Circuit (26 Desember 2026)
- Menangani race condition ketika status room berubah dari `starting` sebelum conditional activation update berhasil. Handler sebelumnya tetap menjawab sukses meski update mengubah nol baris.
- Handler sekarang mensyaratkan row hasil update ada; jika tidak, ia mengembalikan HTTP 409 agar browser tidak memulai balapan pada room yang sudah berubah/selesai.
- Regression test baru mengunci cabang no-row. Detail: [laporan Batch #104](docs/CIRCUIT_ROOM_ACTIVATION_RACE_GUARD_2026-12-26.md).
- PR #104 merged ke `main`: commit `ca10b3cab218089fe11c7f133dcd5c41cc3243b2`; PR Mini Universe CI #51918617054 SUCCESS dan Supabase Functions CI #51918617038 SUCCESS. Main Mini Universe CI #51918705949 SUCCESS dan Supabase Functions CI #51918705922 SUCCESS.
- Main CI meliputi 237 game/room regression tests (semua lulus), Content Pack tests/validation, TypeScript, Production build, serta Deno checks untuk Edge Functions.
- Supabase Production Edge Function `racing-game` ACTIVE v25. Source pascadeploy diverifikasi memuat pemeriksaan `!updated` dan mengembalikan 409. Bundle SHA-256 `3a0f710d9d0a9fc3d95faf4b1e1c10378dea70a54134e2f6e0210d74710bbbf1`.
- Code Archive awal untuk commit merge: run #51918705901 SUCCESS, artifact `17899464750`, 765.007 byte, SHA-256 `64eb54c301a1893f178c473fca7e3d581ec68d2ac50ddd22887dd41891d74025`, retensi sampai 26 Maret 2027. Arsip final dokumentasi setelah deployment akan dibuat pada commit berikutnya.
- Tidak ada perubahan schema/migration/RPC/Auth/RLS/data, frontend, atau gameplay. Tidak ada Vercel deploy. E2E dua akun/perangkat dan simulasi race condition secara live tetap pending; tidak diklaim lulus.

## Batch #103 — Pengaman rollback start Hub Game (26 Desember 2026)
- Audit menemukan rollback saat broadcast `game_start` Hub Game gagal belum mengunci `host_player_id`, tidak seperti rollback Misi Pulau yang diperbaiki pada Batch #102.
- Jika host berpindah ketika broadcast sedang diproses, respons gagal dari host lama masih dapat mengembalikan room ke waiting walau host sudah berubah.
- Perbaikan menambahkan `.eq("host_player_id", userId)` ke conditional rollback yang sudah memeriksa room, status starting, dan active_match_id.
- Regression test baru memastikan rollback mengikat room, status, match ID, dan host pemulai yang sama. Tidak ada perubahan UI/gameplay, schema/migration, RPC, Auth/RLS, atau data.
- Detail: [laporan Batch #103](docs/HUB_GAME_START_ROLLBACK_HOST_GUARD_2026-12-26.md).
- PR #103 merged ke `main`, commit `f1947270f91c0dcfe64a2ae5a16b1936556caa90`. PR Mini Universe CI #51917940805 dan Supabase Functions CI #51917940737 SUCCESS; Main Mini Universe CI #51918025293 dan Supabase Functions CI #51918025414 SUCCESS. Seluruh game/room regression tests, Content Pack tests/validation, TypeScript, Production build, dan Deno checks lulus.
- Supabase Edge Function `racing-lobby` Production ACTIVE v17; source pascadeploy diverifikasi memuat filter `active_match_id` dan `host_player_id` pada rollback Hub Game. SHA bundle `5617e4c571b1eab102553544e90ce1945b5de08f6e7c44ef7b62acfe4fe373a1`.
- Code Archive untuk commit merge: run #51918025340 SUCCESS, artifact `17900775711`, 762.521 byte, SHA-256 `c57a21cd8253cd349c3194a9fa9f4b2cca433009f2e019162849bd3fb4cb059f`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan schema/migration, RPC, Auth/RLS, data, UI, atau gameplay. Tidak perlu Vercel deploy. E2E dua akun/perangkat, kegagalan broadcast nyata, dan host handoff bersamaan tetap pending; tidak diklaim lulus.

## Batch #102 — Pengaman rollback start Misi Pulau (26 Desember 2026)
- Audit room lifecycle menemukan rollback ketika broadcast game_start Misi Pulau gagal hanya difilter oleh room_id dan status starting. Filter itu belum mengikat rollback ke active_match_id dan host yang memulai sesi.
- Perbaikan: rollback mensyaratkan room_id, status=starting, active_match_id=matchId, dan host_player_id=userId.
- Regression test baru memeriksa bahwa sesi yang gagal hanya dapat mengembalikan status untuk match ID dan host yang sama.
- PR #102 merged pada commit 09518d7d52aa1b9b4080285f9c01565d36324b9d. PR Mini Universe CI #51917283935, PR Supabase Functions CI #51917283886, Main Mini Universe CI #51917385254, dan Main Supabase Functions CI #51917385209 seluruhnya SUCCESS. Game/room regression suite, Content Pack tests/validation, TypeScript, Production build, dan Deno type-check Edge Functions lulus.
- Supabase Edge Function racing-lobby Production dideploy versi 16 ACTIVE. Source Production diverifikasi memuat filter active_match_id dan host pada rollback.
- Code Archive run #51917385252 SUCCESS: artifact 17898899997, 760.402 byte, SHA-256 4bbcb6754ad6f530fdc8d92e34212ed59ccae9e7f99937a5c19ce3c79dca8e04, retensi sampai 26 Maret 2027.
- Tidak ada schema/migration, Auth/RLS, UI/gameplay, atau Vercel deployment. E2E dua akun/perangkat, broadcast nyata, perpindahan host bersamaan, browser close, dan reconnect tetap pending.

## Audit akses reconnect dan hasil room Circuit — 26 Desember 2026
- Pemeriksaan read-only pada source dan Supabase Production memastikan aksi start_room memverifikasi membership pemanggil; hanya host dapat memulai room waiting; reconnect pada room aktif hanya mengembalikan attempt milik pemanggil.
- RPC start_racing_room memiliki cabang idempoten yang membaca seluruh attempt untuk kebutuhan server, tetapi EXECUTE Production hanya diberikan ke service_role dan owner database; PUBLIC, anon, dan authenticated tidak memiliki akses.
- Ranking hanya untuk attempt completed: benar terbanyak, skor, elapsed, lalu nama sebagai pemutus seri deterministik. Attempt failed tetap terlihat tanpa rank. Room finish menunggu seluruh attempt race berstatus completed/failed; leave menutup attempt sebelum membership dihapus.
- Unique indexes Production menjaga satu attempt aktif per pemain dan satu attempt per pemain/jenis di room yang sama.
- Tidak ditemukan bug runtime yang terbukti pada cakupan ini. Regression tests mengunci membership, respons attempt sendiri, privilege RPC, dan tie-break ranking. Audit lengkap: ROOM_RESULT_ACCESS_AUDIT_2026-12-26.md.
- PR #101 merged ke main pada commit d1cf468eb77213c6f344f77e99185645ae1a440c.
- PR CI #51915461766 SUCCESS dan Main CI #51915553338 SUCCESS: 247 game/regression tests, Content Pack tests/validation, TypeScript check, dan Production build lulus.
- Code Archive run #51915553311 untuk commit merge berhasil; artifact 17898749719 (757,711 bytes), SHA-256 5fb3e8c211a7ef72bdf320d3d507e933adee7d24a7afe86b3b584042d74950b7, retensi sampai 26 Maret 2027.
- Tidak ada runtime/frontend/DB change; tidak ada Supabase atau Vercel deployment. PostgreSQL concurrency dan E2E dua perangkat tetap pending.
- Tidak ada perubahan runtime, schema/migration, Auth/RLS, Supabase deployment, atau Vercel deployment. E2E dua perangkat dan PostgreSQL concurrency tetap pending.



## Misi Pulau finish host guard — 26 Desember 2026
- Audit lanjutan setelah PR #97 menemukan aksi `finish_misi_pulau` masih memeriksa host hanya pada snapshot awal; update `starting → finished` belum mengunci kepemilikan host terkini.
- PR #99 menambahkan filter `host_player_id = userId` pada conditional update final. Host lama tidak dapat menutup room jika host handoff sudah terjadi lebih dahulu.
- Regression test baru memastikan filter status dan host berada dalam update yang sama. Tes lama `misi-pulau-room-security` juga diperbarui agar mengunci kontrak baru.
- PR CI awal menemukan satu assertion lama yang belum diperbarui; setelah diperbaiki, seluruh game/room/regression tests lulus. Main CI #51912317143 SUCCESS (termasuk TypeScript dan Production build); Supabase Functions CI #51912317140 SUCCESS.
- PR #99 merged pada commit `50e2d122a67b43e259c83f29236d8d31b4dd4e7e`. Supabase Edge Function `racing-lobby` Production ACTIVE v15; source pascadeploy diverifikasi memuat dua start host guards dan satu finish host guard.
- Tidak ada perubahan schema/migration, Auth/RLS, attempt, ledger poin, atau frontend. Tidak perlu Vercel deployment. Uji langsung dua perangkat tetap ditunda dan tidak diklaim lulus.

## Room start vs host handoff — 26 Desember 2026
- Audit menemukan race condition pada aksi start Hub Game dan Misi Pulau: host lama dapat lolos dari pemeriksaan awal bila host meninggalkan room bersamaan dengan permintaan start.
- PR #97 menambahkan kondisi `host_player_id = userId` pada conditional update waiting → starting untuk kedua handler. Perubahan status hanya berhasil jika akun pemanggil masih host saat update database dieksekusi.
- Regression test memastikan kedua jalur memakai pemeriksaan status waiting dan host dalam update yang sama. Main CI dan Supabase Functions CI SUCCESS.
- PR #97 merged pada commit `01cec39b26e00fd8da86ebce7e204abc61cd4eba`. Supabase Edge Function `racing-lobby` Production ACTIVE v14; source pascadeploy diverifikasi memuat dua host guard.
- Tidak ada perubahan schema/migration, Auth, RLS, attempt, ledger poin, atau frontend. Tidak perlu Vercel deployment. E2E dua akun/perangkat tetap ditunda dan tidak diklaim lulus.
- Audit read-only Production pada batch ini mengonfirmasi keempat game `grisan-circuit`, `misi-pulau`, `dikejar-macan`, dan `charlie-sirkus-3d` berstatus aktif. Katalog room dan allowlist backend juga memuat keempatnya; catatan historis yang menyebut Circuit nonaktif adalah status pada audit sebelumnya.
- Audit jalur HTML Hub Game tidak menemukan perubahan yang diperlukan: sesi terikat pada pemain, jawaban diverifikasi dari snapshot server, submit ulang idempoten, dan skor browser tidak menjadi sumber reward. Lihat `docs/STANDALONE_HTML_GAME_INTEGRATION.md`.

> **Batch terbaru — 26 Desember 2026:** PR #95 memperkuat finalisasi hasil Grisan Circuit: error sinkronisasi room kini diperiksa, hasil pemain yang sudah committed tetap diakui, dan status room direkonsiliasi ulang ketika anggota membuka kembali room. Main CI + Supabase Functions CI SUCCESS; Supabase Edge Function `racing-game` Production ACTIVE v24. Code Archive artifact `17896419379` (747,798 bytes, SHA-256 `46293a7923b978509111d7fe37aa48aaaa8396425a234575f729761a9190318f`). Tidak ada perubahan Vercel/frontend, DB/schema, Auth/RLS. E2E dua perangkat dan browser-close tetap menunggu uji nyata. [PR #95](https://github.com/heins14/grisan-universe/pull/95) · [Arsip Induk](docs/PROJECT_MASTER.md) · [Audit Circuit](docs/CIRCUIT_AND_HTML_RESULT_PIPELINE_AUDIT_2026-12-26.md).

> **Jalur integrasi game HTML mandiri — 26 Desember 2026:** Game HTML yang sudah ada dapat dimasukkan tanpa rewrite melalui registry Hub Game, aset `public/games/`, allowlist wrapper, iframe session bridge, dan ledger Poin Universe. Game kuis memakai jawaban yang diverifikasi dari snapshot server; skor arcade bebas perlu adapter/reward terverifikasi dan tidak boleh dipercaya dari browser. [Panduan integrasi lengkap](docs/STANDALONE_HTML_GAME_INTEGRATION.md) · [Arsip Induk](docs/PROJECT_MASTER.md).

> **Status sinkronisasi Lounge — 23 Desember 2026:** temuan sinkronisasi waiting room kini direkap dalam Arsip Induk, Roadmap, ADR-031, Known Issues, Testing, dan Development Log. Trigger Production sudah mengirim private `room_changed`; dua penolakan Unauthorized masih ditelusuri dan refresh snapshot akan dikoaleskan setelah akar auth dipastikan. Supabase Realtime dipertahankan; tidak ada polling/provider/tabel baru dan frontend coalescing sudah diterapkan; Main CI #509 dan Code Archive #129 SUCCESS. Akar dua log Unauthorized serta uji dua akun masih terbuka; belum ada deploy Production. [Arsip Induk](docs/PROJECT_MASTER.md) · [Audit rinci](docs/LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md).

> **Pembaruan 23 Desember 2026:** Pengelola kini memiliki rekap peserta, klasemen kelas/sekolah, halaman Bank Soal, dan pengaturan paket per game. Lounge memakai klasemen Universe/sekolah/kelas; Hub Game memakai registry untuk penambahan HTML. Supabase migrations 26/26 diterapkan, Edge Functions admin v9 dan leaderboard v8 aktif, Main CI #506 sukses, dan Production deployment dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY. Sinkronisasi TKA belum aktif sampai endpoint read-only rekanan dan secret dikonfigurasi; game runtime belum menggunakan assignment soal. Rincian: [dokumen fondasi dan roadmap](docs/ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md).

> **Status terbaru — 23 Desember 2026:** Fondasi Pengelola kini memiliki rekap dinamis peserta, kelas/sekolah, poin, riwayat balapan, dan klasemen. Source main juga menambahkan panel klasemen Lounge (Universe/sekolah/kelas) dan registry game HTML. Dashboard admin sudah Production READY pada commit e41bfba; perubahan Lounge dan registry sesudahnya menunggu Main CI #491 sebelum deploy. Sinkronisasi bank soal CBT rekanan masih dirancang; belum ada akses tulis ke repo/database rekanan. Rincian: [Fondasi Pengelola dan Roadmap Universe](docs/ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md).

> **Status implementasi terbaru — 23 Desember 2026:** Branch audit kini memuat pilihan starting grid qualification/solo-best/random, start room atomik, countdown bersama, attempt race pada ledger yang sama, dan kart remote melalui private Realtime Broadcast. Detail: [Implementasi Multiplayer](docs/ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md) dan [Rekonsiliasi Arsitektur](docs/ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Ini belum dirilis: `main`, Supabase Production, dan Vercel Production tetap tidak berubah. CI #447 (TypeScript + production build) dan Supabase Functions CI #29 SUCCESS. Uji browser, dua akun, 15 peserta, SQL migration non-production, dan pemulihan penuh saat reconnect masih terbuka; standings room dasar sudah tersedia di source audit.

# Grisan Universe

**Grisan Universe** adalah dunia permainan edukatif untuk anak. Lounge menjadi ruang tunggu/dunia 3D; **Grisan Circuit** adalah balapan kart edukatif.

## Status terverifikasi — 22 Desember 2026
- Repository: `heins14/grisan-universe`, branch `main`.
- HEAD kode aplikasi pada main yang menjadi baseline audit: `a883cd6be100938ccd6450005dc7a308eb6add11`. Perubahan audit/Batch 0/Batch 1 disimpan terpisah pada branch `audit/comprehensive-2026-12-22`.
- Stack aktif: Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
- Login kode pemain, profil, panel admin/pengelolaan peserta, kelas, kartu login, leaderboard, dan Lounge tersedia di kode.
- Lounge room-first: daftar room, kode undangan, roster, ready/unready, host transfer, leave, dan chat sementara yang divalidasi server.
- Grisan Circuit tetap **solo dengan rival AI lokal**: tiga lajur, lima soal server, BOOST, pause, finish, dan reward ledger atomik.
- Avatar Studio tahap awal tersedia, tetapi audit menemukan model masih dominan bulat/kapsul, rambut runcing berbentuk kerucut, outfit belum utuh, dan editor belum memakai tab. Belum dinyatakan selesai.
- GitHub Actions #354 untuk commit `c27d037` SUCCESS (TypeScript check dan production build).
- Vercel Production `dpl_6WMt6pan4yKJYd2spT6MjndacZLF` READY untuk source SHA `c27d0374775fc30b9ad905d602521ab1e5dea04d`.

- Migration Avatar Studio dan perbaikan default/privilege Batch 0 sudah diterapkan di Supabase; 3 profil existing tetap lengkap. Uji provisioning akun baru dan browser masih pending.

## Batas produk yang wajib dijaga
- Alur: Login → Lounge/room → Grisan Circuit solo dengan AI rival → lima soal → BOOST → finish/hasil → leaderboard.
- Room/ready bukan multiplayer race. Countdown bersama, race session, dan sinkronisasi posisi kart lintas perangkat belum tersedia.
- Integrasi bank soal CBT sumber masih belum aktif; database Grisan tetap terpisah.
- Target 20–100 pemain adalah sasaran uji, bukan kapasitas terbukti.
- Jangan menyimpan posisi kart per frame ke PostgreSQL atau menambah layanan/dependensi tanpa kebutuhan terukur.

## Fokus berikutnya
1. Selesaikan audit terpadu seluruh route, komponen, Edge Functions, database/migration, dan alur UI.
2. Perbaiki Avatar Studio: bentuk voxel, outfit utuh, tab, aksesori, dan navigasi kembali.
3. Perbaiki spacing gerbang-rintangan, nyawa, definisi skor/poin, serta HUD setelah audit selesai.

## Dokumentasi
[Audit Terpadu](docs/PRODUCT_AUDIT_2026-12-22.md) · [Avatar Studio](docs/AVATAR_STUDIO_2026-12-22.md) · [Arsip Induk](docs/PROJECT_MASTER.md) · [Audit Kode](docs/CODE_AUDIT_2026-12-22.md) · [Rekonsiliasi Status](docs/STATE_RECONCILIATION_2026-12-22.md) · [Arsitektur](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API](docs/API.md) · [Keamanan](docs/SECURITY.md) · [Grisan Circuit](docs/GRISAN_CIRCUIT.md) · [Roadmap](docs/ROADMAP.md) · [Pengujian](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Log](docs/DEVELOPMENT_LOG.md) · [Keputusan](docs/DECISIONS.md)


## Audit menyeluruh 22 Desember 2026
Audit statis repository dan live Supabase menemukan risiko provisioning akun baru akibat default avatar_config lama, privilege tabel game_profiles yang berlebih, migration timestamp drift, attempt racing aktif yang menumpuk, serta masalah avatar, spacing obstacle, nyawa, HUD, BOOST, dan konsistensi skor. Tidak ada runtime code yang diubah pada tahap audit. Rincian dan urutan batch: [Audit Terpadu](docs/PRODUCT_AUDIT_2026-12-22.md) · [Rekonsiliasi Migration](docs/MIGRATION_RECONCILIATION_2026-12-22.md).

## Batch 1 Avatar Studio — status branch audit
Builder 3D bersama kini menggunakan bentuk voxel/kotak; editor memiliki tab Karakter/Pakaian/Aksesori; outfit mencakup badan dan lengan; profil memiliki tombol kembali Lounge; thumbnail SVG lokal menggantikan avatar DiceBear di header/kartu/roster. Nilai rambut legacy spiky tetap kompatibel tetapi dirender sebagai rambut pendek. Perubahan belum diuji build/browser dan belum dirilis. Lihat [Avatar Studio](docs/AVATAR_STUDIO_2026-12-22.md) dan [Testing](docs/TESTING.md).

## Verifikasi Batch 1
GitHub Actions #355 berhasil menjalankan TypeScript check dan production build pada branch audit. Belum ada deployment Vercel dari branch ini dan belum ada uji browser/visual; rilis masih ditahan.

## Batch 2 Grisan Circuit — status branch audit
Lintasan dan jarak gate diperpanjang dengan zona aman setelah soal; cooldown tabrakan menjadi 1,2 detik; HUD membedakan SKOR SESI dan POIN AKUN; Edge Function racing-game v10 menggunakan question_started_at dan menegakkan satu attempt aktif per pemain. Delapan attempt aktif lama ditutup sebagai failed tanpa menghapus histori. Belum ada deployment Vercel dan uji browser masih pending.

## Verifikasi Batch 2
GitHub Actions #362 SUCCESS untuk TypeScript check dan production build. Supabase Edge Function racing-game v10 aktif. Branch audit tetap tidak memiliki deployment Vercel; uji browser masih menunggu.

## Verifikasi akhir Batch 2
GitHub Actions #363 SUCCESS untuk TypeScript check dan production build. Tidak ada deployment Vercel dari branch audit; browser test masih pending.


## Pembaruan terbaru — 23 Desember 2026

Batch Lounge 15 pemain dan pengelolaan PIN massal/custom sedang disiapkan pada branch audit. Rincian perubahan, batasan multiplayer, dan status verifikasi ada di [docs/LOBBY_AND_PIN_BATCH_2026-12-23.md](docs/LOBBY_AND_PIN_BATCH_2026-12-23.md). Belum ada perubahan Production; migration kapasitas dan Edge Function admin menunggu rilis terkoordinasi.


Pembaruan verifikasi 23 Desember 2026: CI #374 berhasil (TypeScript + production build). Source PIN massal sudah diperkuat dan migration room 15 telah dicocokkan dengan constraint database live. Belum ada migration/Edge Function/Vercel production deploy. Audit kebutuhan race session dan kualifikasi dicatat pada [LOBBY_AND_PIN_BATCH_2026-12-23](docs/LOBBY_AND_PIN_BATCH_2026-12-23.md).


## Verifikasi final source — 23 Desember 2026
- GitHub Actions #379 **SUCCESS**: TypeScript check dan Next.js production build.
- Supabase Functions CI #5 **SUCCESS**: Deno type-check untuk `admin-player-management`, `racing-lobby`, `racing-game`, dan `leaderboard`.
- CI Deno sempat menemukan ketidakcocokan tipe join kelas pada Edge Function admin serta tipe client/query pada lobby. Keduanya diperbaiki; empat Edge Function kini lolos Deno check.
- Ini hanya validasi source. Belum ada uji autentikasi langsung, reset PIN akun nyata, atau room 15 pemain. Migration dan Edge Function admin tetap belum diterapkan/deploy.


Rancangan batch balapan bersama, kualifikasi gratis, dan starting grid tersedia di [docs/RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md](docs/RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md). Desain memakai Broadcast per checkpoint agar tetap hemat dan tidak menulis posisi kart per frame.


## Arsip desain lintasan
- [Riset lebar lintasan dan starting grid 15 peserta](docs/TRACK_WIDTH_AND_GRID_RESEARCH_2026-12-23.md)
- [Desain sesi balapan room dan kualifikasi](docs/RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md)

## Arsip integrasi gameplay
- [Audit integrasi dan sumber data tunggal](docs/INTEGRATION_AUDIT_2026-12-23.md)


## Implementasi kualifikasi room — 23 Desember 2026
- Portal Lounge kini membuka halaman Grisan Circuit yang sama dengan konteks room dan kelas.
- Kualifikasi satu kali per pemain per room memakai `racing_attempts` dan `racing-game` yang sudah ada; solo tetap default jika tidak ada `roomId`.
- Migration konteks attempt dan perubahan Edge Function masih di branch audit, belum diterapkan ke Supabase. Kapasitas DB aktif masih 8; migration kapasitas 15 belum diterapkan.
- Balapan bersama, grid 15 kart, countdown, remote kart, browser test, dan deploy belum selesai. Detail: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23](docs/ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md).


## Pembaruan room — roster kualifikasi
Roster Lounge sekarang membaca status kualifikasi dari `racing_attempts`, menampilkan skor/waktu, dan hanya mengizinkan pemain menyatakan siap setelah finish kualifikasi. Penyelesaian/gagal kualifikasi menyiarkan pembaruan roster melalui Realtime. Durasi kualifikasi dicatat di `elapsed_ms` untuk dasar grid. Source dan migration masih di branch audit; belum ada deploy. Lihat [arsip implementasi](docs/ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md).

Peringkat kualifikasi pada roster ditentukan oleh jawaban benar terbanyak, lalu waktu tercepat, dengan pemutus seri deterministik. Ini menjadi dasar urutan grid berikutnya; belum berarti kart sudah menempati grid multiplayer.


## Keputusan room terbaru — 23 Desember 2026
Mode starting grid dirancang fleksibel: kualifikasi khusus, hasil solo terbaik, atau undian server. Pembaruan roster memakai Realtime event-driven dan refresh manual sebagai cadangan; tidak ada polling agresif. Lihat [Keputusan Starting Grid dan Realtime Room](docs/ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md).


## Audit arsitektur room terpadu — 23 Desember 2026
Rancangan room, tiga mode starting grid, attempt tunggal, countdown, Realtime, sinkronisasi kart, dan rilis telah disatukan dalam satu audit arsitektur. Audit read-only Production menemukan schema masih pada 18 migration, kapasitas room 8, dan belum memiliki konteks attempt room. Jangan deploy source audit sebelum migration dan Edge Function dirilis terkoordinasi. Lihat [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](docs/ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md).

> **Status terkini 23 Desember 2026 (menggantikan snapshot lama di bawah):** Mode grid qualification/solo-best/random, atomic host start, countdown, remote kart, standings, refresh manual, roster locking, dan penanganan pemain keluar saat race sudah tersedia di source audit. CI #447 dan Supabase Functions CI #29 SUCCESS. Migration masih belum diuji/dijalankan. Satu-satunya Supabase project yang terhubung adalah Production; development branch dikutip US$0.01344/jam dan belum dibuat tanpa persetujuan biaya. Belum ada browser test dua akun/15 akun, reconnect visual penuh, atau deploy Production.


Pengembangan terbaru: [Batch #105 — validasi attempt aktivasi room Circuit](docs/CIRCUIT_ROOM_ACTIVATION_ATTEMPT_GUARD_2026-12-26.md).


Pengembangan terbaru: [Batch #106 — audit konsistensi finish/fail/leave room](docs/ROOM_FINISH_CONCURRENCY_AUDIT_2026-12-26.md).


## Batch #108 — Tantangan Ingatan (26 Desember 2026)
- Menambahkan mini-game lokal baru di portal Lounge: cocokkan delapan pasangan operasi perkalian/pembagian dasar dengan hasilnya.
- Game berjalan di browser tanpa Supabase/Realtime, tidak mengirim hasil ke Poin Universe, dan tidak menambah tabel/dependency.
- Detail fitur: [Tantangan Ingatan](docs/TANTANGAN_INGATAN_2026-12-26.md).

## Rilis Batch #108 — 26 Desember 2026
- PR [#108](https://github.com/heins14/grisan-universe/pull/108) merged ke `main`, commit `6a0d88f663106b91262f57c232a5852b879f5173`.
- PR CI [#51925378639](https://github.com/heins14/grisan-universe/actions/runs/51925378639) SUCCESS; Main CI [#51925513595](https://github.com/heins14/grisan-universe/actions/runs/51925513595) SUCCESS. Game/regression suite 262/262 lulus; Content Pack tests 4/4, validasi Content Pack, TypeScript, dan Production build lulus.
- Code Archive [#51925513613](https://github.com/heins14/grisan-universe/actions/runs/51925513613) SUCCESS; artifact `17903556113`, 780.484 byte, SHA-256 `b81d8de35d30ab88b247ffd003616b4b2f62ebf5c29a7d52ab10a6fea2425a60`, retensi sampai 26 Maret 2027.
- Vercel Production READY: deployment `dpl_B6ZwPaeHewNqK1FGbWNNwaqA6fxN`, commit sama, alias `https://mini-universe.vercel.app`. Tidak membuat Preview deployment.
- Tidak ada Supabase deployment, schema/migration/RPC/Auth/RLS, data, atau dependency baru. Game ini lokal-only dan tidak masuk Poin Universe/Hall of Fame.
- E2E visual/browser pada perangkat nyata belum dilakukan; CI dan build bukan pengganti uji manual. Tidak diklaim lulus.
- Detail: [laporan Batch #108](docs/TANTANGAN_INGATAN_2026-12-26.md).
