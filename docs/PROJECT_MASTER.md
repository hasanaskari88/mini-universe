- Code Archive snapshot `51939221073` SUCCESS; artifact `17907754056`, size 808,146 bytes, SHA-256 `9baa2216930466ee2a483f7f4129a57e25fb38f7d6cfdd388da882711e1bb1b2`, expires 26 March 2027. [Run arsip](https://github.com/heins14/grisan-universe/actions/runs/51939221073).
## Hasil CI, rilis Production & Code Archive Batch #112

- PR [#112](https://github.com/heins14/grisan-universe/pull/112) merged; merge commit `2d1d007f591f3dfe0dcb46b7c93523d981aa155f`.
- PR CI [#51938938390](https://github.com/heins14/grisan-universe/actions/runs/51938938390) SUCCESS: 281/281 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Main CI [#51939056527](https://github.com/heins14/grisan-universe/actions/runs/51939056527) SUCCESS; semua gerbang sama lulus.
- Vercel deployment `dpl_4rddTGJz8NyxuKtX5z6FsAzDi8B3` READY, target Production, alias `https://mini-universe.vercel.app`; bukan Preview.
- Perubahan tidak menyentuh Supabase/backend/database/Auth/RLS/dependency dan tidak menghapus game lain.
- Browser visual/WebGL langsung di desktop dan HP belum diuji; status ini tetap dicatat sebagai pending meskipun CI dan deploy berhasil.

## Batch #112 — Serpentine Snow Course & Memory Render Fix (26 Desember 2026)
- Serpentine memakai arena pegunungan bersalju dan lintasan es, dengan ular jingga/merah kontras, apel merah, pinus bersalju, bukit dan grid gelap. Dekorasi dipastikan di luar grid permainan.
- Tantangan Ingatan: deck dibuat sebelum Three.js `init()`; akar layar hitam akibat `deck=[]` saat pembuatan ubin dihilangkan. Tambah error overlay untuk kegagalan CDN/WebGL.
- Gameplay/soal/kontrol/timer/local-only tetap. Tidak ada perubahan database, Supabase, Auth/RLS, dependency, atau game lain.
- Regression tests visual dan urutan inisialisasi ditambahkan.
- Detail: [laporan Batch #112](BATCH_112_SNOW_AND_MEMORY_FIX_2026-12-26.md).

## Hasil rilis Batch #111 — 26 Desember 2026

- PR [#111](https://github.com/heins14/grisan-universe/pull/111) merged ke main; merge commit `f44c35af4a03a46fddb946258534ffcdf41ffe33`.
- PR CI [#51936557707](https://github.com/heins14/grisan-universe/actions/runs/51936557707) SUCCESS dan Main CI [#51936665904](https://github.com/heins14/grisan-universe/actions/runs/51936665904) SUCCESS: 279/279 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Vercel Production deployment `dpl_8vQZnJuZtWzVTiVziU7sXG5cwQMY` READY; alias `https://mini-universe.vercel.app`. Target Production, bukan Preview.
- Code Archive merge commit [#51936747926](https://github.com/heins14/grisan-universe/actions/runs/51936747926) SUCCESS; artifact `17908091122`, ukuran 801.981 byte, SHA-256 `c5654001096fa1c0d5ab96ece99e90f4c58b1446735a83c8d339a40c2664e90f`, retensi sampai 26 Maret 2027. Snapshot arsip final sesudah pembaruan dokumen batch ini dibuat otomatis oleh workflow Code Archive.
- Tidak ada perubahan Supabase, database, migration, RPC, Auth/RLS, atau data.
- Browser visual/WebGL smoke test perangkat nyata masih pending; kelulusan CI dan Production build tidak diklaim sebagai pengganti pengujian visual langsung.

## Batch #111 — Penyegaran visual Serpentine 3D dan Tantangan Ingatan 3D (26 Desember 2026)
- Memperjelas karakter ular dan target apel dalam scene Three.js Serpentine; logika gerak, kuis, pertumbuhan, skor, dan kontrol tetap.
- Mengubah Tantangan Ingatan menjadi papan ubin 3D berbasis Three.js/WebGL; pasangan, timer, langkah, dan aturan lokal tetap.
- Regression tests visual-source ditambahkan pada test Serpentine dan Tantangan Ingatan. Kedua test tetap termasuk `test:games`.
- Tidak ada penghapusan katalog, perubahan game lain, backend/Supabase, schema, migration, RPC, Auth/RLS, atau data.
- Detail: [laporan Batch #111](3D_VISUAL_REFRESH_2026-12-26.md). Status CI/arsip/deploy dilengkapi setelah gerbang batch selesai.

## Batch #110 — Tarik Tambang 3D Rebutan Kuis (26 Desember 2026)
- Game kelas 3D Three.js dua tim pada satu layar: tombol rebutan, kuis matematika, jawaban benar menarik tali; salah memberi kesempatan mencuri kepada lawan.
- Mode `cooperative` lokal satu perangkat dan hasil `local-only`; tidak mengubah backend, database, Auth, RLS, atau ledger.
- Source: `public/games/tarik-tambang-3d.html`, `public/games/tarik-tambang-3d-core.mjs`; tes `scripts/tarik-tambang-3d.test.mjs`.
- Detail: [laporan Batch #110](TARIK_TAMBANG_3D_2026-12-26.md).
- PR #110 merged pada commit `a9438362252daef93de12b1d5d60d68b34e53c44`; PR CI #51933344568 dan Main CI #51933467824 SUCCESS: 277/277 tests, Content Pack validation, TypeScript, Production build.
- Vercel Production `dpl_ZXZQEvY5uV1NWeSRNY97d6H1dXzB` READY pada alias `https://mini-universe.vercel.app`; tanpa Preview dan tanpa perubahan Supabase.
- Code Archive run #51933467818 SUCCESS, artifact `17906571272`, 797.704 byte, SHA-256 `ba7b3a9751c4b08161fa60c99aa8536be164f59acfaffd98a1703a2d9794175e`, retensi sampai 26 Maret 2027.


## Batch #109 — Serpentine 3D Edukasi (26 Desember 2026)
- Game baru 3D Three.js tersedia dari katalog Hub Game. Kontrol keyboard dan joystick sentuh; kuis matematika muncul saat apel dimakan; jawaban benar memberi skor dan menumbuhkan ular.
- Skor/rekor hanya tersimpan lokal, tidak dicatat ke Supabase/leaderboard. Tidak ada perubahan backend atau skema.
- PR #109 merged ke main pada commit `a08dc1cc6df14930d5e2b5f2b71443bf231b7500`; Main CI #51932232066 SUCCESS (269/269 game/regression tests, Content Pack tests/validation, TypeScript, Production build).
- Vercel Production final `dpl_E4wrtcqu4KxC4iYdDEqyPhZmSNez` READY pada commit `2299afec16f657d3e7ca1dfd562fb15df637dde3`; alias `https://mini-universe.vercel.app`.
- Source: `public/games/serpentine-3d.html`, `public/games/serpentine-3d-core.mjs`; regression test `scripts/serpentine-3d.test.mjs`.
- Detail: [laporan Batch #109](SERPENTINE_3D_2026-12-26.md). Browser smoke test desktop/HP masih pending.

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

## Rekonsiliasi hasil room Circuit — 26 Desember 2026
- Audit menemukan `syncRoomRaceStatus` sebelumnya mengabaikan error baca attempt dan update status room. Dalam gangguan sementara, jawaban kelima bisa sudah commit sementara room tertinggal pada status `racing`.
- PR #95 memeriksa seluruh error query/update pada sinkronisasi; hasil yang sudah commit tetap dikembalikan sebagai sukses dengan penanda `roomSyncPending` jika status room belum tersinkron.
- Pemanggilan `start_room` saat anggota kembali ke room sekarang selalu merekonsiliasi status room target, walau tidak ada attempt stale. Jalur `fail` juga tidak membatalkan hasil gagal yang sudah tersimpan hanya karena sinkronisasi room gagal.
- PR #95 merged pada commit `fd5f63986cbe4f30de040bd8557636bf53676d46`. PR CI #51910472883 dan Supabase Functions CI #51910472881 SUCCESS; Main CI #51910590602 dan Supabase Functions CI #51910590641 SUCCESS.
- Supabase Edge Function `racing-game` Production ACTIVE v24; verifikasi source setelah deploy memastikan pemeriksaan error, rekonsiliasi saat reconnect, dan penanda `roomSyncPending` sudah aktif.
- Code Archive run #51910590636, artifact `17896419379`, 747,798 bytes, SHA-256 `46293a7923b978509111d7fe37aa48aaaa8396425a234575f729761a9190318f`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan Vercel/frontend, schema/migration, Auth/RLS, atau data pemain. E2E browser-close/reconnect dan dua perangkat tetap pending; ini bukan klaim pengujian lapangan.

## Audit attempt Circuit yang tertinggal saat disconnect — 26 Desember 2026
- Audit lifecycle menemukan attempt solo/room dapat tetap `active` tanpa batas jika browser ditutup atau koneksi hilang sebelum aksi leave/finish. Ini berpotensi memblokir latihan berikutnya atau menahan status room/hasil.
- PR #93 menambahkan inactivity timeout 2 jam (selaras masa sesi game Universe) melalui RPC `fail_racing_attempt` yang sudah ada. Riwayat dipertahankan dan tidak ada reward completion untuk attempt yang ditutup.
- PR #94 memperketat owner scoping pada kedua jalur `resume` dan `answer`; cleanup berbasis attempt ID hanya dapat menutup attempt milik user yang terautentikasi. Room cleanup tetap mensyaratkan keanggotaan room.
- Cleanup dipicu saat ada request relevan (start solo, start/reconnect room, resume, answer); ini bukan cron/background job. Tidak ada polling, tabel, migration, schema, Auth/RLS, atau data pemain yang diubah.
- PR #93/#94 merged; final main commit `48c658b0b03ded34bc554640492657f5ad434379`. PR CI, Main CI, dan Supabase Functions CI sukses. Supabase Edge Function `racing-game` aktif versi 23, `verify_jwt=false` (autentikasi internal tetap memvalidasi token dan profil).
- Code Archive final: run #51909764006, artifact `17896902937`, 745,316 bytes, SHA-256 `7e4617126627bb962368a4774aa130aea4899ff038c6bd63baa9942bf9136b9b`, retensi sampai 26 Maret 2027.
- Tidak ada Vercel deployment karena tidak ada perubahan frontend. Browser-close/two-device E2E tetap menunggu uji nyata; timeout 2 jam adalah recovery server saat request berikutnya datang, bukan pengganti pengujian lapangan.

## Jalur onboarding game HTML mandiri — 26 Desember 2026
- Game HTML tunggal dapat diintegrasikan tanpa ditulis ulang menjadi Next.js. Gunakan katalog `universe_games`, aset di `public/games/`, allowlist slug/path di `app/games/play/[slug]/page.tsx`, wrapper iframe, sesi `universe-games`, dan RPC ledger yang sudah dipakai game HTML saat ini.
- Game kuis dengan jawaban pilihan cocok dengan kontrak yang tersedia: server menyimpan snapshot soal/kunci, browser mengirim indeks jawaban, dan parent menyelesaikan sesi satu kali. Hasil parsial/0 jawaban dan replay memakai session ID baru.
- Game arcade yang hanya mengirim skor bebas belum boleh menambah leaderboard dari angka browser; perlu aturan reward yang dapat diverifikasi server atau adapter khusus. Jangan menaruh secret di HTML atau menyimpan skor per frame.
- Batch onboarding: audit HTML/aset → wrapper/registry/allowlist → kontrak submit/replay + regression tests → CI/merge/Code Archive/Production smoke → uji akun/perangkat nyata. Multiplayer yang ada adalah shared-room/simultaneous-start, bukan sinkronisasi gerakan realtime.
- Panduan lengkap: [Integrasi Game HTML Mandiri](STANDALONE_HTML_GAME_INTEGRATION.md). Ini mendokumentasikan fondasi yang sudah dipakai Dikejar Macan dan Charlie Sirkus 3D, bukan klaim semua game arbitrary langsung kompatibel.


## Audit multiplayer Circuit — 26 Desember 2026
- Koreksi audit sebelumnya: komentar di scene yang menyebut grid 15 pemain belum dirender ternyata stale. Implementasi sudah membuat kart remote secara dinamis untuk setiap playerId segar, memetakan lajur, gridPosition, dan progress; kart yang sudah stale disembunyikan setelah data roster kedaluwarsa. AI lokal disembunyikan pada room race.
- Kapasitas database room memang 15 pemain (migration 20261223010000_expand_racing_room_capacity_to_15.sql); setiap pemain memiliki kamera/scene lokal dan menerima broadcast posisi teman. Ini bukan kamera spectator atau satu simulasi server authoritative.
- Ditambahkan regression contract untuk rendering peer, mapping posisi, cleanup peer stale, serta kapasitas 15. Ini mengunci perilaku kode, bukan pengganti uji WebGL dua perangkat.
- Temuan aktivasi yang masih nyata: server allowlist SELECTABLE_ROOM_GAME_SLUGS belum memuat grisan-circuit; katalog room dan universe_games.is_active juga tetap nonaktif. Migration seed memiliki ON CONFLICT yang mengaktifkan game, jadi migration lama tidak boleh dijalankan ulang sebagai cara aktivasi. Aktivasi kelak harus memakai perubahan eksplisit kecil setelah gerbang akhir selesai.
- Production read-only: grisan-circuit.is_active=false, bank lokal 20 soal tersedia. TKA belum di-assign; fallback lokal sesuai tujuan saat ini.
- CI main untuk commit 9a5b66e telah selesai SUCCESS: seluruh job, termasuk test suite, TypeScript, dan Production build. UI toolbar PR #79 belum dideploy; tunggu gerbang deployment batch runtime berikutnya.
- Pengujian lintas perangkat dan visual QA WebGL tetap pending.



## Batch #78 — panel room lebih ringkas dan audit kesiapan Grisan Circuit — 26 Desember 2026
- Tiga panel pemain/chat/klasemen disatukan dalam satu toolbar ringkas; label dipadatkan menjadi ikon + jumlah pemain/pesan dan POIN. Isi panel tetap tersedia saat dibuka, termasuk daftar pemain, kode room, chat, dan leaderboard.
- Panel overlay desktop/mobile diposisikan relatif ke toolbar agar tidak menutupi kontrol gerak atau tombol mulai.
- Audit Circuit: backend sudah memiliki pipeline lima soal, loader bank soal (TKA arithmetic dengan fallback curated bank), BOOST, attempt completion/failure, room start, pemeriksaan host/anggota, ranking, dan kart Broadcast. Namun Circuit masih nonaktif di universe_games, katalog room enabled=false, dan allowlist server belum memasukkan grisan-circuit.
- Scene 3D masih menandai bahwa grid room 15 pemain belum dirender. Sebelum Circuit dibuka, batch berikutnya harus menyelesaikan tampilan peserta/kart dan menguji transisi finish/fail/reconnect. Tidak mengaktifkan hanya dengan mengubah flag.
- Pengujian dua akun/perangkat nyata tetap pending. Tidak ada perubahan DB/flag Production pada audit ini.
## Batch #77 — sesi poin baru untuk setiap pengulangan HTML Hub Game — 26 Desember 2026
- PR #77 merged ke `main`, commit `d184c075412bb8477ecfe85df4115d01e7414e29`.
- Audit menemukan tombol `Main Lagi` pada Dikejar Macan dan Charlie Sirkus 3D hanya mereset gameplay di iframe; parent masih memakai `sessionId` yang sama. Karena sesi pertama sudah completed dan idempotent, ronde kedua dan berikutnya tidak dapat menambah rekap poin.
- Perbaikan: bridge iframe meminta `game-next-round`; parent menunggu hasil ronde sebelumnya tersimpan (termasuk retry), membuat sesi baru lewat aksi `start` Edge Function yang sama, lalu mengirim session ID baru kembali ke iframe. Game hanya reset setelah menerima sesi baru. Replay request dideduplikasi.
- Setiap ronde tetap mengirim prefix jawaban/array kosong ke `complete_universe_game_session`; ledger tetap idempotent per session. Tidak ada tabel, migration, perubahan Auth/RLS, polling per soal, atau mekanisme anti-cheat baru.
- Regression tests mencakup handshake bridge di VM, pergantian session ID, penolakan origin/window yang salah, parent menunggu save sebelumnya, kedua HTML menunggu sesi baru, dan test retry yang sudah ada.
- PR CI lulus: 225 tes (225 lulus, 0 gagal), Content Pack validation, TypeScript, Production build. Main CI juga lulus pada commit rilis.
- Vercel Production READY: `dpl_65uAuwn6iwVjzqh1XJkUE7m5jEMZ`, commit `d184c075`, alias `https://mini-universe.vercel.app`. Smoke 9 URL (home, lounge, games, dua player route, dua HTML, bridge JS, login) HTTP 200; bridge dan kedua HTML mengandung fungsi replay baru; runtime error scan satu jam bersih.
- Code Archive run #51904098774, artifact `17894961848`, 722,815 bytes, SHA-256 `64b081bd094e0c77f290984c0b358649186f9b2e31ba819f2881f544643faf76`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan Supabase Production pada batch ini karena jalur RPC/session yang ada sudah mendukung sesi baru. Model multiplayer tetap shared room + shared start; tiap pemain memainkan ronde masing-masing.
- Uji dua akun/perangkat nyata dan konfirmasi rekap pada akun siswa masih menunggu uji lapangan; tidak diklaim lulus oleh CI.

## Batch #75 — rekap hasil parsial HTML Hub Game — 26 Desember 2026
- PR #75 merged, commit `7d6d317983bb1785718b61c5f26cd9af1b746253`.
- Root cause: kedua game HTML hanya mengirim hasil jika semua lima soal dijawab. Sekarang Game Over/Victory selalu mengirim prefix jawaban yang sudah dikerjakan, termasuk array kosong; jawaban benar yang sudah dijawab tetap mendapat poin, soal yang belum dijawab tidak mendapat poin.
- `complete_universe_game_session` tetap memeriksa kepemilikan sesi, mengunci row, menghitung poin dari snapshot server, dan menghindari duplikasi. Response sekarang memberi penanda `duplicate` true/false agar UI tidak memberi kesan poin baru saat retry.
- Migration `20261226052000_allow_partial_html_game_results.sql` diterapkan di Supabase Production. Query verifikasi: fungsi menerima array parsial, mengembalikan duplicate marker, `service_role` dapat execute, `authenticated` tidak dapat execute.
- Edge Function `universe-games` aktif versi 7, `verify_jwt=true`; perubahan mempertahankan konfigurasi sebelumnya.
- CI PR dan main lulus: 214 game/regression tests, TypeScript, Production build, Supabase Functions CI, dan clean migration reset.
- Vercel Production READY: `dpl_FyMjcCqDZWSGxoSoQjcMuRP18KLs`, commit `7d6d317`; alias `https://mini-universe.vercel.app`. Smoke `/`, `/games`, `/lounge`, dua player route, dua file HTML, `/login`: HTTP 200. Runtime error scan satu jam bersih.
- Code Archive run #51902296512, artifact `17893288935`, 719,811 bytes, SHA-256 `47913f6b4e5f4112ca14873fc1f5031daaeeeab6de65a7594bd6a9794aba7d71`, retensi sampai 26 Maret 2027.
- Pengujian dua akun/perangkat nyata masih belum dilakukan; batch ini tidak mengklaim E2E multiplayer lulus. Tidak ada perubahan tabel, RLS, Auth, atau data pemain.
## Batch berikutnya — rekap ronde HTML yang berakhir lebih awal — 26 Desember 2026
- Audit menemukan kedua HTML game hanya mengirim hasil jika kelima soal terjawab. Ronde yang berakhir Game Over lebih awal tidak tercatat sama sekali.
- Perbaikan mempertahankan satu sesi per ronde dan satu pemanggilan `complete_universe_game_session`. Jawaban yang sudah dikerjakan tetap dihitung; soal yang belum dijawab tidak menambah poin. Ronde tanpa jawaban tetap ditutup sebagai sesi 0 poin.
- Tidak ada tabel baru, polling, atau anti-cheat tambahan. RPC tetap mengunci sesi milik pemain, mengembalikan hasil jika dipanggil ulang, dan hanya memberi poin dari jawaban benar.
- Migration `20261226052000_allow_partial_html_game_results.sql` mengubah batas array jawaban menjadi maksimal jumlah soal dan melewati indeks yang belum dijawab. Edge Function, iframe bridge, dan kedua HTML game menerima hasil parsial.
- Regression tests menutup early Game Over, array kosong/parsial, batas lima soal, idempotensi sesi, dan denominator total lima soal. CI/clean migration reset menunggu hasil PR.
- Production belum diubah; deployment hanya setelah seluruh CI PR dan main lulus.
## Batch #72 — perbaikan return route dan rilis final room bridge — 26 Desember 2026
- PR #72 merged, commit `10ceecadffa5406270364f88510f89883f9d4c0f`; satu regresi smoke yang ditemukan setelah PR #71 diperbaiki: route kembali sekarang `/lounge` (route aktual), bukan `/lounge/room`.
- CI lulus: seluruh game/regression tests, Content Pack tests/validation, TypeScript, dan Production build. Suite game: 218 lulus, 0 gagal.
- Vercel Production READY: `dpl_31hfcbjJ4UuRcV4DhJa72LFk9i99`, commit `10ceeca`; alias `https://mini-universe.vercel.app`. Smoke `/`, `/games`, `/lounge`, kedua route game player, kedua file HTML, `/login`: HTTP 200. Runtime error scan satu jam bersih.
- Code Archive untuk commit 10ceecadffa5406270364f88510f89883f9d4c0f: artifact 17893965244, 715,178 bytes, SHA-256 3621e8180b4e8d64addc9ac55c1955f2144eed543ff6ed99bb7bfa77754e01ee, retensi sampai 26 Maret 2027.
- PR #73 merged untuk menyamakan nama file migration dengan riwayat Production aktual `20261226045746_enable_html_hub_games_in_rooms`; isi SQL tidak berubah. Clean migration reset lulus.
- Code Archive terbaru untuk commit docs 85d932d3974dcb61c61d7ab23e6c159edd1d4010: artifact 17893332925, 716,261 bytes, SHA-256 1c30c027176937fed74c8aadfa2036d87408338f7aa62f8fd2ff29728e1bd0f5, retensi sampai 26 Maret 2027.
- Tidak ada perubahan runtime/DB pada PR #72/73 selain yang sudah dirilis pada batch #71. Tidak perlu migration tambahan atau Edge Function redeploy untuk hotfix return route.
## Rilis batch #71 — 26 Desember 2026
- PR #71 merged, commit `cd782acb291c27d4d48e8f062f6f6f37a0687491`.
- CI PR dan main lulus: 218 game/regression tests, TypeScript, Production build, Supabase Functions CI, dan clean migration reset.
- Migration Production tercatat sebagai `20261226045746_enable_html_hub_games_in_rooms`; nama file repo diselaraskan ke versi aktual.
- Supabase `racing-lobby` aktif versi 12. Constraint room Production memuat dua HTML games; keduanya `is_active=true`.
- Vercel Production READY `dpl_2YrH96Zd6CkFteqyrZT313XKSjaV`, commit `cd782ac`; smoke utama, Hub Game, dua game HTML, route player, Login HTTP 200. Runtime error scan satu jam bersih.
- Catatan smoke menemukan return link salah ke `/lounge/room`; PR #72 memperbaikinya ke route nyata `/lounge`. Sampai PR #72 dirilis, gunakan tombol kembali setelah update.
- Code Archive run #51899852458, artifact `17893645467` (715,184 bytes), SHA-256 `50435b4adce6d67c159c7359111e5588cfe5518d28d517deaeb3f7daa709a06a`, retained until 26 March 2027.
- Multiplayer yang dirilis adalah shared room/simultaneous start; setiap pemain memainkan ronde masing-masing dan mendapat poin di ledger normal. Bukan sinkronisasi gerakan realtime. E2E dua perangkat tetap pending.

## Batch #71 — HTML Hub Game room bridge — 26 Desember 2026
- Menambahkan Dikejar Macan dan Charlie Sirkus 3D ke room Lounge yang sama dengan Misi Pulau/Grisan Circuit; host memulai satu match dan semua pemain diarahkan ke game yang sama.
- Setiap pemain tetap bermain ronde masing-masing; penyelesaian memakai sesi dan ledger Poin Universe yang sudah ada. Ronde dapat diulang dan setiap ronde dicatat satu kali. Tidak ada tabel baru, polling per soal, atau anti-cheat tambahan.
- Multiplayer batch ini adalah shared-room/simultaneous-start, bukan sinkronisasi gerakan realtime dalam dunia HTML. E2E dua akun/perangkat tetap pending. Grisan Circuit tetap nonaktif.
- Detail: `docs/HTML_HUB_GAME_ROOM_MULTIPLAYER_2026-12-26.md`.

# Batch #69 — integrasi hasil Hub Game dan jalur multiplayer — 26 Desember 2026

- PR #69 merged ke `main`, merge commit `faa270630d8c8a0409014a5c4c7e0fcecfbfd9e4`.
- Hasil `Dikejar Macan` dan `Charlie Sirkus 3D` kini memakai sesi `universe_game_sessions` melalui Edge Function `universe-games/start|complete`. Browser mengirim indeks pilihan, bukan angka poin; server menghitung jumlah benar dan reward dari snapshot soal. Reference key tetap idempotent.
- `Misi Pulau` tetap memakai jalur room/hasilnya yang sudah ada. Parser riwayat admin sekarang mengenali format hasil Misi Pulau, game session baru, dan format legacy; leaderboard overall memakai ledger `player_point_events` yang sama.
- RPC legacy `record_universe_game_result` dicabut EXECUTE untuk public, anon, authenticated, dan service_role. Verifikasi Production: seluruh role tersebut tidak dapat mengeksekusi RPC; policy broadcast Misi Pulau tetap membatasi `game_slug='misi-pulau'`.
- Production migrations tercatat: `20261226043754_misi_pulau_room_broadcast_game_scope` dan `20261226043801_revoke_untrusted_universe_game_result`. Nama file repo diselaraskan ke versi ini agar tidak dianggap pending oleh `supabase db push`.
- Vercel Production READY: `dpl_M8Vqdy5LQsVPZFiDygQpsagcDGcD`, commit `faa270630d8c8a0409014a5c4c7e0fcecfbfd9e4`; alias utama `https://mini-universe.vercel.app`. Smoke `/`, `/games`, dua route game, `/lounge`, `/racing`, `/login`: HTTP 200. Runtime error scan satu jam: bersih.
- CI PR dan Main lulus: seluruh game/regression tests, Content Pack tests/validation, TypeScript, Production build, Supabase Functions CI, dan clean Supabase migration reset.
- Code Archive run #51897557453; artifact `17892715658` (710,160 bytes), SHA-256 `60983504a0f038a32f7910f62bd6c4e80d9333723040fb4864ace847c4081785`, retained until 26 March 2027.
- Tidak ada tabel baru, tidak ada polling per soal, dan tidak ada perubahan akun/Auth/RLS/data pemain atau database TKA. Hasil game masuk ke Poin Universe/riwayat Grisan; bukan nilai ujian resmi TKA.
- Batas integritas: server menghitung reward dari answer key tersimpan, tetapi indeks pilihan tetap dikirim browser; ini mencegah reward bebas, bukan anti-cheat penuh. Poin Universe tetap untuk motivasi/ranking game.
- Multiplayer: Misi Pulau sudah multiplayer via room Lounge/Realtime. Dua game HTML masih solo. Jembatan untuk keduanya feasible dengan memperluas allowlist/constraint `racing_rooms` dan memakai `active_match_id`/channel yang ada; belum diaktifkan sampai start, finish, exit/disconnect, dan pengumpulan hasil diuji satu alur.
- Grisan Circuit tetap nonaktif. Real E2E dua akun/perangkat dan uji browser hasil akun pemain tetap pending; tidak diklaim lulus oleh CI.
## Koreksi berdasarkan pemeriksaan database TKA Production — 25 Desember 2026

**Koreksi penting:** TKA tidak memiliki kolom/identitas khusus bernama kode peserta untuk login. Form login TKA memakai **Username / NISN + Password**. Karena itu, istilah “kode peserta TKA” pada catatan sebelumnya harus dibaca sebagai kekeliruan dan diganti dengan **username TKA**.

### Snapshot database yang diperiksa
- Project Supabase Production: `TKA` (ref `twjdguiihtettgfwpivg`), status aktif sehat.
- `public.profiles`: 40 profil; 39 memiliki username; 31 role student dan 9 role admin; 1 profil tanpa username; 1 profil tanpa class_code; terdapat 3 nilai class_code berbeda.
- Semua 40 profil Auth memiliki akun terkait; seluruhnya memakai identity provider `email`; 40 akun terkonfirmasi.
- Dari 39 username, 38 hanya huruf dan 1 hanya angka. Panjang 4–9 karakter. Semua 39 cocok dengan pola login Grisan `[a-z0-9_]{3,20}`; tidak ada username berisi spasi atau `@`.
- 1.094 exam_sessions memiliki user_id; terhubung ke 30 akun unik.
- Kolom `profiles.plain_password` ada pada skema TKA dan 37 dari 40 profil memiliki nilai nonkosong. Pemeriksaan hanya menghitung keberadaan dan panjang (6–9 karakter); **nilai password tidak dibaca, disalin, atau ditampilkan**. Kolom plaintext ini merupakan risiko keamanan tersendiri dan bukan alasan untuk menduplikasi password ke Grisan.

### Alur sinkronisasi roster yang benar
1. Gunakan **username TKA** sebagai login identifier/kode akun Grisan, bukan membuat kode peserta baru.
2. Ambil username, nama siswa, dan class_code dari sumber administrasi TKA. Untuk roster awal, ekspor/siapkan satu kali dan tempel ke bulk-create Grisan dalam format `username | nama`; kelas ditetapkan lewat pengelolaan kelas Grisan.
3. Biarkan password Grisan dibuat terpisah dan acak. Jangan menyalin `plain_password` TKA atau memakai password yang sama.
4. Satu profil TKA tanpa username perlu diselesaikan manual sebelum dibuatkan akun Grisan; jangan mengarang username.
5. Role admin TKA tidak otomatis menjadi admin Grisan. Akun yang dibuat melalui bulk-create Grisan adalah role player; hak admin Grisan harus diberikan lewat alur admin terpisah yang terotorisasi.
6. Ini masih dua login (bukan SSO). Yang dapat dipakai sama adalah username, bukan sesi/password.

### Batas pemeriksaan
Snapshot di atas adalah agregat database Production pada saat audit; tidak ada nama siswa, username individual, hash, atau nilai password yang ditampilkan. Tidak ada query tulis, perubahan database, Auth, RLS, migration, secrets, atau deployment. Username cocok secara sintaksis, tetapi belum membuktikan setiap pemilik akun TKA sudah dipetakan secara identik ke akun Grisan yang mungkin telah ada. Hindari auto-link berdasarkan nama saja.

## Klarifikasi alur akun TKA ↔ Grisan — 25 Desember 2026
- Tidak perlu membuat/menyalin password TKA ke Grisan. Tanpa SSO, login tetap terpisah; password yang sama justru harus dikelola dua kali dan memperluas paparan kredensial.
- Bulk-create Grisan sudah menerima daftar dua kolom `kode | nama` (maksimal 100 baris/proses); password Grisan dibuat acak bila kolom ketiga dikosongkan. Kartu login bisa dicetak sekaligus.
- Kode peserta boleh disamakan untuk pencocokan administratif, jika sesuai pola Grisan. Password tetap independen; perubahan password TKA tidak memengaruhi Grisan.
- Login Grisan secara teknis menerima password string biasa melalui Supabase Auth; istilah PIN pada kartu/UI hanya label credential Grisan, bukan integrasi dengan PIN TKA.
- Audit statis login action, login page, PlayerManager, bulk-create dan reset password; detail: `docs/TKA_LOGIN_ALTERNATIVE_DECISION_2026-12-25.md`. E2E dua perangkat masih pending. Tidak ada runtime/DB/Auth/deployment berubah.
## Keputusan login TKA ↔ Grisan — alternatif sederhana, 25 Desember 2026
- OAuth/OIDC ditangguhkan sebagai prasyarat rilis; jangan aktifkan flag atau membuat custom token exchange.
- Jalur operasional aktif: akun native Grisan (kode pemain + PIN), dikelola lewat Panel Pengelola. PlayerManager mendukung bulk-create 100 akun, PIN otomatis/kustom, kartu cetak, edit nama, penempatan kelas, dan reset PIN.
- Jika sesuai pola, kode peserta/username TKA dapat dipakai sebagai kode pemain Grisan untuk pencocokan administratif; PIN/password tetap terpisah. Ini bukan SSO dan tidak berbagi sesi/password.
- Riwayat dan poin tetap terkait UUID Auth/`game_profiles.id` Grisan. Akun lama tidak digabung otomatis.
- Callback dan provisioning `custom:tka` dipertahankan dormant; tombol tetap tersembunyi karena flag Production tidak aktif. Dokumen OIDC lama diberi banner status historis.
- Detail: `docs/TKA_LOGIN_ALTERNATIVE_DECISION_2026-12-25.md`. E2E dua akun/perangkat belum diklaim; uji operasional akun dummy tetap diperlukan.

## Audit kesiapan SSO TKA ↔ Grisan — 25 Desember 2026
- Audit ulang kedua repo memastikan TKA consent UI dan Grisan login/callback/provisioning code tersedia, tetapi TKA OAuth Server dan OAuth client Grisan belum aktif/terdaftar menurut catatan TKA.
- Pemeriksaan metadata environment Vercel Production tanpa dekripsi secret: hanya URL Supabase dan publishable key terlihat; NEXT_PUBLIC_TKA_SSO_ENABLED belum ada.
- Status Custom OIDC Provider Grisan, asymmetric signing key, discovery/JWKS, dan OAuth E2E belum dapat diverifikasi. Tidak ada perubahan runtime/config/secrets/DB atau Production deploy.
- Rincian urutan aktivasi dan daftar uji: docs/TKA_SSO_READINESS_AUDIT_2026-12-25.md. Flag tetap dimatikan sampai seluruh E2E dua akun/perangkat dan fallback lulus.

## Batch #44 — ketahanan penyimpanan hasil per petualangan Misi Pulau — 25 Desember 2026
- Menutup race ketika run A masih menunggu RPC dan run B sudah selesai: setelah A selesai, run B yang menang dan belum tersimpan otomatis diproses. Error dari run lama tidak ditampilkan pada UI run baru.
- Helper `shouldQueueMissionResultSave` dan regresi untuk latest pending run, same run, already-saved run, playing run, dan null.
- PR #44 merged ke `main` commit `b38f9d9545f14cf40faca63c4d3aba10bbad5e34`. PR CI #966 SUCCESS: 176/176 game/regression tests, Content Pack tests/validation, TypeScript, Production build. Main CI #969 / run `51778916942` SUCCESS.
- Vercel Production READY: `dpl_E5WUzMSJDtStmdWB8bM1aiQKBnVt`; alias utama `https://mini-universe.vercel.app`. Smoke check homepage, login, dan Misi Pulau HTTP 200; runtime error scan 1 jam bersih.
- Code Archive run `51778916940`, artifact `17845749109`, 659.993 bytes, SHA-256 `089e7a16710a215544ccc322f59dd8c903087c08e82ea5f7aa70f4d5d5a007a3`.
- Tidak mengubah skor, mode room, checkpoint/RPC, database/schema/migration/RLS/Auth, Edge Function, Realtime, dependency, atau integrasi SSO. Browser E2E race dan verifikasi database tetap pending.

# Batch #44 — ketahanan penyimpanan hasil per petualangan Misi Pulau

Tanggal: 25 Desember 2026

## Tujuan
Memastikan setiap hasil solo Misi Pulau tersimpan untuk run yang benar, termasuk ketika permintaan simpan run sebelumnya masih berlangsung saat run baru sudah selesai.

## Temuan
Callback `saveResult` memakai satu lock in-flight. Jika run A sedang menunggu RPC, lalu run B selesai, pemanggilan B akan berhenti karena lock aktif. Sebelumnya tidak ada antrean untuk mencoba kembali B setelah A selesai. Respons gagal A juga dapat menampilkan pesan error pada layar B.

## Perbaikan
- Menambah helper murni `shouldQueueMissionResultSave` untuk mendeteksi run terbaru yang sudah menang, berbeda dari run yang sedang disimpan dan belum tersimpan.
- Setelah RPC run lama selesai, callback memeriksa apakah ada run baru yang sudah menang dan menjadwalkan satu penyimpanan berikutnya.
- Error hanya ditampilkan jika run yang gagal masih merupakan run aktif; respons lama tidak mengotori UI run baru.
- Respons sukses tetap hanya mengubah indikator UI jika matchId masih sama.
- RPC tetap idempotent dengan `p_run_id` yang sama. Tidak ada retry loop tanpa batas: kegagalan run aktif tetap menampilkan kontrol COBA SIMPAN LAGI.

## Pengujian regresi
- Helper diuji untuk run baru yang menunggu, run sama, run yang sudah tersimpan, status belum menang, dan input null.
- Test source memastikan error stale ditahan dan pending run dikuras setelah lock dibuka.
- Seluruh `npm run test:games`, Content Pack tests/validation, TypeScript, Production build, serta Supabase Functions CI wajib lulus.

## Batas perubahan
- Hanya jalur penyimpanan hasil solo di browser dan helper/test terkait.
- Tidak mengubah mode room, rumus poin, aturan finish, checkpoint, jumlah RPC normal, payload RPC, database, migration, RLS, Auth, Edge Function, Realtime, atau dependency.
- Tidak ada perubahan bank soal TKA/SSO.

## Rilis
Menunggu PR CI dan Main CI. Production deployment hanya dilakukan setelah seluruh gerbang CI lulus. Browser E2E dan dua akun/perangkat tetap dicatat terpisah; tidak diklaim lulus oleh unit/regression tests.

## Batch konsistensi identitas SSO TKA — 25 Desember 2026
- Callback website dan provisioning server kini memakai satu helper `hasTkaIdentity`; hanya metadata provider Auth `custom:tka` yang diverifikasi, bukan `user_metadata` yang dapat diedit.
- Tes regresi mencakup provider metadata, identities array, provider lain, input tidak valid, redirect same-origin, serta profil player-only.
- Tidak mengubah alur login aktif, role/kelas, schema, migration, RLS, RPC, secrets, dependency, atau konfigurasi provider.
- SSO belum aktif: flag `NEXT_PUBLIC_TKA_SSO_ENABLED` belum tersedia di Vercel Production; TKA consent UI ada tetapi OAuth Server/client belum diaktifkan menurut arsip TKA. Supabase provider settings belum dapat diverifikasi.
- Detail: `docs/GRISAN_TKA_SSO_IDENTITY_GUARD_2026-12-25.md`.
- PR #43 merged ke `main` pada commit `c5be3705fa118ab25c7fc6194abcddfcdd027212`. PR CI #966 dan Supabase Functions CI #158 SUCCESS; 174/174 game/regression tests, Content Pack tests, validation, TypeScript, Production build, provisioning tests, dan Deno checks lulus. Main CI #967 dan Supabase Functions CI #159 SUCCESS.
- Production deployment `dpl_6m92MDHRXi4XTYpuBc2T6VffZGFU` READY, alias `https://mini-universe.vercel.app`; homepage/login/callback smoke check HTTP 200. Runtime error scan 1 jam bersih; bukan E2E OAuth.
- Code Archive #51757593115 artifact `17837516628`, 656.477 byte, SHA-256 `51ac46fd1caa833fc410efac6a077697d245aaeedcdc63adaccbe7b0d102a3d8`.
- E2E dua akun/perangkat, consent allow/deny, konfigurasi provider, dan linking akun lama masih pending; SSO Production tidak diklaim aktif.

## Batch penguncian aktivitas sebelum portal akhir Misi Pulau — 25 Desember 2026
- Helper domain kini menolak jawaban saat aktivitas selingan masih aktif, termasuk state tidak konsisten yang membawa activeQuestionId.
- Portal akhir kini secara eksplisit mewajibkan 20/20 jawaban, tanpa soal aktif, dan tiga stage aktivitas selesai.
- Regression tests mencakup bypass aktivitas, tiap stage yang hilang pada state 20/20, state finish malformed, dan jalur finish normal.
- Tidak ada perubahan gameplay normal, skor, RPC, Supabase, Realtime, Edge Function, schema, migration, RLS, Auth, atau dependency.
- Detail: `docs/MISI_PULAU_FINISH_ACTIVITY_GUARD_2026-12-25.md`.
- PR #42 merged ke `main` pada commit `0f63f02551249f04bbd104077409f0f6e9f2a0f0`. PR CI #964 dan Main CI #965 SUCCESS: 172/172 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript, dan Production build lulus. Percobaan PR CI #963 sempat menemukan celah pada guard state aktivitas; helper diperbaiki dan pengujian ulang #964 lulus seluruhnya.
- Production deployment `dpl_9jHQk9MRUPXep17dtjcbpaZVo8v6` READY, source commit sama, alias utama `https://mini-universe.vercel.app` aktif (`aliasError=null`). Smoke check halaman Misi Pulau dan homepage HTTP 200; ini bukan E2E gameplay.
- Code Archive #1484 SUCCESS: run `51756105043`, artifact `17837325151`, 654.314 byte, SHA-256 `2198a6a70f35e3ded2a665a370a7e5f6dbda558e07ab41391274f2738ccf1bf8`, retensi sampai 25 Maret 2027.
- E2E browser dua akun/perangkat dan verifikasi visual WebGL tetap pending; tidak diklaim lulus. Tidak ada perubahan Supabase atau backend.

## Batch konsistensi pemulihan aktivitas room Misi Pulau — 25 Desember 2026
- Pemulihan run room sekarang memakai validator snapshot aktivitas yang sama dengan mode solo.
- Validasi mencakup tahap berurutan, jumlah pickup, ID item, progres gate, duplikasi checkpoint soal, batas jawaban salah, dan hasil akhir.
- Snapshot yang rusak/tidak cocok tidak dipakai; state aktivitas kembali ke fallback yang diturunkan dari checkpoint soal yang sah.
- Tidak ada perubahan protokol Realtime, RPC, Edge Function, schema, migration, RLS, Auth, atau jumlah panggilan Supabase.
- Tes integrasi memastikan room menggunakan helper validasi bersama dan regresi mencakup snapshot valid serta snapshot mustahil. PR CI #961 dan Main CI #962 lulus: 169/169 game/regression, 4/4 Content Pack, validasi, TypeScript, dan Production build.
- Production deployment `dpl_3GaVfTeyjZDA6XapZ3VbF6PfuXk8` READY, alias `https://mini-universe.vercel.app`; smoke check halaman Misi Pulau HTTP 200. E2E browser dua akun/perangkat tetap pending.
- Code Archive #1479 artifact `17835972247`, 652.561 byte, SHA-256 `d63c8485c3fc5bbb1bdbe3c2c8b12c566e3b9a5020da0ba489a38472c81adbd9`.

## Batch pemulihan aktivitas solo Misi Pulau — 25 Desember 2026
- Menyimpan snapshot kecil progres aktivitas (pecahan terkumpul, gerbang berurutan, tahap selesai) di `sessionStorage`, dengan kunci per akun dan `matchId`.
- Saat halaman dimuat ulang, snapshot hanya dipulihkan jika versi, akun, run, waktu mulai, tahap, ID item, dan urutan progres lolos validasi. Snapshot tidak menggantikan checkpoint soal server.
- Tetap memakai RPC checkpoint yang sudah ada dan enam field yang sama. Tidak ada Edge Function, query Supabase, Realtime, migration, schema, RLS, Auth, dependency, atau perubahan gameplay baru.
- Snapshot hanya ditulis ketika pemain mengaktifkan item/gate, bukan setiap frame atau gerakan. Data sesi lama tidak dapat masuk ke perjalanan baru karena kunci menyertakan `matchId`.
- Tes regresi baru mencakup pemulihan pickup sebagian, tahap selesai, progres gerbang, serta penolakan snapshot lintas-run dan data yang tidak valid. PR CI #959 dan Main CI #960 lulus: 168/168 game/regression, 4/4 Content Pack, validasi, TypeScript, dan Production build.
- Production deployment `dpl_8hisb8phCo7TJ212cg1HrSn5YPuT` READY, alias `https://mini-universe.vercel.app`; smoke check halaman Misi Pulau HTTP 200. E2E browser dua akun/perangkat tetap pending.
- Code Archive #1474 artifact `17836047109`, 651.130 byte, SHA-256 `b9c803ffa0fded9cd4c4b8f26c44e56c84ee3f13e69434c5ac5898784697b8b9`.

## Batch aktif — variasi aktivitas Misi Pulau — 25 Desember 2026
- Setelah setiap lima soal, Misi Pulau menjalankan aktivitas lokal: berburu tiga pecahan bintang, lintasan tiga gerbang berurutan, lalu berburu tiga permata terakhir. Portal akhir dan 20 soal tetap dipertahankan.
- Objek aktivitas tampil di dunia 3D dan terdeteksi dari kedekatan pemain; tidak ada tombol/physics baru, Edge Function per interaksi, atau Realtime message tambahan.
- Room mempertahankan progres lokal per pemain melalui sessionStorage. RPC checkpoint solo tetap memakai enam field lama; reload di tengah aktivitas dapat mengulang aktivitas yang belum tuntas, tanpa menghilangkan progres soal yang sudah tercatat.
- Tidak ada migration/schema/RLS/Auth/dependency/poin baru. Detail: `docs/MISI_PULAU_ACTIVITY_VARIETY_2026-12-25.md`.
- PR #39 Mini Universe CI #954 dan Main CI #957 lulus: 4/4 Content Pack tests, 163/163 game/regression tests, Content Pack validation, TypeScript, dan Production build. Production deployment `dpl_54GQ16rNZFooZs4cAgbvJs9g9GrC` READY dengan alias `https://mini-universe.vercel.app`. Code Archive #1469 artifact `17833904978`, 648.333 byte, SHA-256 `93b02f644fc443b219b22342a936ee1f97cbd15815c3b4d307bf5cb8e661ebad`. Smoke check HTTP 200; E2E browser dua akun/perangkat tetap pending.

## Batch optimasi Misi Pulau: kunci jawaban lokal — 25 Desember 2026
- Misi Pulau sekarang mengambil paket soal pilihan ganda sekali saat run dimulai; respons mencakup indeks kunci dan pembahasan untuk tujuan latihan.
- Jawaban solo dan room dinilai langsung di client; tidak ada Edge Function/query Supabase per jawaban. Jawaban salah menampilkan kunci dan pembahasan serta tetap dapat dicoba lagi.
- Action misi-pulau-answer dihapus. Cache/tabel privat tetap hanya dibaca server; hanya paket terpilih yang dikirim ke pemain yang login.
- Checkpoint dan pencatatan hasil akhir tetap memakai alur yang sudah ada. Tidak ada perubahan schema, migration, RLS, Auth, atau RPC.
- Detail, batas keamanan, dan skenario tes: docs/MISI_PULAU_CLIENT_SIDE_ANSWERS_2026-12-25.md. CI dan rilis menunggu gerbang batch; belum ada klaim E2E perangkat nyata.
## Hasil rilis — 25 Desember 2026
- PR #37 merged ke `main` pada commit kode `93115ecb5a691d16c589dbe32d179af631f7e9b4`.
- PR Mini Universe CI #944 dan Supabase Functions CI #152 lulus; Main CI #945 dan Supabase Functions CI #153 lulus. `test:games`, Content Pack validation, TypeScript, Production build, adapter/security tests, dan Deno typecheck `universe-games` berhasil.
- Supabase Edge Function `universe-games` aktif versi 5, `verify_jwt=true` dipertahankan.
- Vercel Production READY: deployment `dpl_D2Z3RNV8phkVBzANBz3xEL4xc2ND`, source commit `8a2e94d7cdab0feadd104e30c405b42fcf7113ed`, alias `https://mini-universe.vercel.app` aktif (`aliasError=null`).
- Code Archive #1461 SUCCESS: run `51744536592`, artifact `17832915031`, 642,229 bytes, SHA-256 `6fd3e634fcf7aeded3738fa4b7d0d62fc4a4a94c1e872935a370df752c8cb65e`, retensi sampai 25 Maret 2027.
- Smoke test HTTP dari alat browser tidak berhasil menjangkau domain; karena itu halaman admin, pengambilan paket nyata, dan jawaban dua perangkat belum diklaim lulus. Tes kode dan build lulus.

## Status rilis — 25 Desember 2026
- PR #37 merged ke `main` pada commit `93115ecb5a691d16c589dbe32d179af631f7e9b4`.
- PR Mini Universe CI #944 lulus: Content Pack tests, seluruh `test:games`, Content Pack validation, TypeScript, dan Production build.
- PR Supabase Functions CI #152 lulus: adapter/security tests dan Deno typecheck termasuk `universe-games/index.ts`.
- Main CI dan Code Archive untuk commit merge sedang berjalan; Production belum di-deploy sampai gerbang main CI selesai.
- Browser visual dan E2E dua perangkat belum diverifikasi.

## Integrasi paket TKA ke Misi Pulau — 25 Desember 2026
- Branch `feat/misi-pulau-tka-question-pack`; detail `docs/MISI_PULAU_TKA_QUESTION_PACK_2026-12-25.md`.
- Admin dapat memilih paket untuk Misi Pulau. Tanpa assignment, 20 soal matematika lokal tetap menjadi bawaan.
- Runtime hanya memakai multiple choice valid (2–6 opsi); maksimal 20 dipilih deterministik dari run ID sehingga semua anggota room menerima urutan sama. Jika kurang dari 20, pos sisanya tetap soal bawaan.
- Browser menerima teks/opsi saja; Edge Function memeriksa kunci dari cache privat dan mengembalikan boolean benar/salah. Tidak ada schema/RLS/secret baru.
- CI/merge/deploy menunggu gerbang rilis; browser E2E nyata belum diuji.

## Batch paket bawaan, balapan solo, dan bank soal ringkas — 25 Desember 2026
- Branch feat/default-pack-solo-and-mobile-bank; detail docs/QUESTION_PACKAGE_DEFAULT_SOLO_AND_MOBILE_2026-12-25.md.
- Admin dapat menghapus override assignment per game untuk kembali ke paket bawaan; paket/soal cache tidak dihapus.
- Editor Bank Soal Circuit dan pengaturan paket TKA dibungkus accordion responsif. Lounge mendapat pintasan Balapan Solo ke /racing, tanpa membuat room; room multiplayer tetap minimal dua peserta.
- Assignment paket belum dikonsumsi engine gameplay. Misi Pulau tetap memakai 20 soal lokal; integrasi TKA perlu adapter aman dengan validasi jawaban server-side dan dicatat sebagai batch lanjutan.
- Regression tests ditambah. ## Hasil rilis — 25 Desember 2026
- PR #36 merged ke main pada commit bcbc9ceee275ffbb6155232272588b6e1ebbffe4.
- PR CI #940 dan Supabase Functions CI #149 lulus; Main CI #941 dan Supabase Functions CI #149 lulus. Regression tests, Content Pack validation, TypeScript, Production build, dan Deno type checks berhasil.
- Supabase Edge Function admin-player-management aktif versi 27, verify_jwt=false tetap seperti konfigurasi sebelumnya.
- Vercel Production READY: dpl_2hsiwLH4TfP8CiJYYLtsEYYV9CdD, source commit bcbc9ceee275ffbb6155232272588b6e1ebbffe4, alias mini-universe.vercel.app aktif dan aliasError null.
- Code Archive #1448 SUCCESS: run 51742672495, artifact 17830759640, 634,816 bytes, SHA-256 1e0d14f035af115cb00292ceb10b05fb6c372acf5717e1686d03603bc14218c2, retensi sampai 25 Maret 2027.
- HTTP smoke check admin dengan sesi admin dan pengujian perangkat nyata belum dilakukan; browser E2E tetap menunggu verifikasi. Browser E2E belum diklaim.

## Batch pengelolaan paket soal kosong — 25 Desember 2026
- Branch feat/admin-question-package-filter; detail: docs/ADMIN_QUESTION_PACKAGE_FILTER_2026-12-25.md.
- Daftar bank soal admin menyembunyikan paket 0 soal secara default; tersedia pencarian, urutan jumlah soal terbanyak/nama A–Z, dan toggle untuk menampilkan paket kosong.
- Paket kosong tidak dihapus dan tidak diubah di database. Dropdown game hanya menawarkan paket aktif yang memiliki soal; assignment lama ke paket kosong tetap terlihat tetapi tidak dapat disimpan ulang.
- Edge Function menolak assignment baru ke paket tanpa soal dengan pemeriksaan count server-side.
- Regression tests masuk ke npm run test:games. PR #35 merged ke main pada commit 9e3d3f0a5dbb1377b0719efbb7014a816d690389. PR CI #938 dan Supabase Functions CI #146 SUCCESS; Main CI #939 dan Supabase Functions CI #147 SUCCESS. Test suite, TypeScript, Production build, serta seluruh Deno checks lulus. Vercel Production READY: dpl_CHzgKQC12mSahNRK36NwvkMZz3Vi, alias mini-universe.vercel.app aktif dan aliasError null. Code Archive #1442 SUCCESS: run 51740786823, artifact 17830518199, 631486 bytes, SHA-256 277c9119fbeae30c3ef268ac3d790552c00fc7e12c31178efc42a4514b4e10be. HTTP/browser smoke check admin dengan sesi nyata belum dapat diverifikasi; E2E visual/admin tetap pending.
- Tidak ada perubahan schema/migration/RLS/RPC/Auth/dependency, data paket, soal, atau gameplay. Uji browser admin nyata tetap pending.

## Integrasi TKA Production — database dan API hosting — 25 Desember 2026
- Project Supabase TKA Production `TKA` (`twjdguiihtettgfwpivg`) ACTIVE_HEALTHY; project test terpisah `tka-platform-test` (`wpwlnfnpxybspkobconj`).
- Migration `20261225043318_grisan_question_sync_api` berhasil; RPC read-only memvalidasi 46 paket/1.783 soal, seluruh kunci privat tersedia; ACL hanya memberi EXECUTE ke service_role.
- TKA PR #20 merged (`10c069c7e437795be1d2c4e49d3dc6f32e7566d2`); 26 contract assertions, TypeScript, ESLint integrasi, dan source archive CI lulus.
- TKA Vercel Production READY: `dpl_ASstzdGwQZ5cvRdJ2kLqDqowwBR3`, alias `https://grisan.vercel.app`; API route tercantum pada build output.
- Arsip TKA artifact `17828751580`, SHA-256 `ec18aec5ac0fd67b84d0efe54f8be781a4d7075261a2e440f5d7ac3851adb395`.
- HTTP auth/sync E2E belum diuji karena token belum dikonfigurasi dan HTTP endpoint tidak dapat dijangkau dari runtime pemeriksaan. Grisan Edge Function secrets belum dapat diubah melalui konektor Supabase yang tersedia. OIDC belum dikonfigurasi; tombol SSO tetap tersembunyi. Rincian: `docs/TKA_PRODUCTION_SYNC_VALIDATION_2026-12-25.md`.

Rancangan SSO terperinci TKA ↔ Grisan ditambahkan: `docs/PARTNER_LOGIN_SSO_ARCHITECTURE_2026-12-25.md`. Targetnya OIDC Authorization Code + PKCE; password tidak dibagikan, Grisan memetakan identitas melalui (issuer, subject), dan login lokal tetap menjadi fallback sampai uji migrasi lulus. Ini dokumen rancangan saja, belum ada perubahan runtime atau autentikasi.

## Status rilis terbaru — cache daftar kelas Pengelola Peserta dan kesiapan SSO rekanan — 25 Desember 2026
- PR #31 merged ke `main`; runtime commit `29c6e9c9d06fdde1c2087d406d0810f31cab2180`.
- Pengelola Peserta memuat daftar kelas sekali per mount; pencarian, pagination, edit nama, dan assign kelas tidak meminta ulang data kelas. Cache hanya ditandai siap setelah fetch berhasil.
- Audit dua repo: Grisan sudah memiliki server-side bearer-token sync ke endpoint `/api/integrations/grisan/questions`, hash snapshot dan cache privat. TKA Platform `main` saat ini belum memiliki endpoint tersebut atau konfigurasi OIDC. Detail rekomendasi OIDC Authorization Code + PKCE dan kontrak API soal: `docs/PARTNER_SSO_AND_QUESTION_SYNC_READINESS_2026-12-25.md`.
- PR CI #930 dan Main CI #931 SUCCESS: Content Pack, game/protocol/regression (termasuk player-manager class cache), validator, TypeScript, Production build.
- Vercel Production READY: `dpl_7ynrmh7iYYJ1sPNfwigparwvgNKH`; source SHA cocok; alias `https://mini-universe.vercel.app` aktif, `aliasError:null`. Smoke check login/root/admin HTTP 200; admin tanpa sesi tetap meminta login.
- Code Archive #1410: artifact `17820132738`, 609,758 bytes, SHA-256 `4987dbc82cf5ab3759a3f66ea85d9bd4bdb846968435f58fc71f97d07a658f8e`, source runtime commit cocok; retensi sampai 25 Maret 2027.
- Tidak ada perubahan Auth/login, endpoint rekanan, Supabase schema/migration/RPC/RLS, secrets, atau dependency. Misi Pulau tidak disentuh. Browser visual/admin E2E masih pending. SSO dan sinkronisasi soal belum diaktifkan.

## Status rilis terbaru — penyegaran dashboard admin sesuai tab aktif — 25 Desember 2026
- PR #30 merged ke `main`; runtime commit `4a3f01b84772f125ac1ab5088ad5eb68545c38f7`.
- Dashboard awal hanya meminta `activity-summary`; tombol Segarkan sekarang hanya meminta data tab aktif (ringkasan, peserta/klasemen, riwayat, atau season).
- PR CI #928 dan Main CI #929 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_HjtZNKz35F73VbXDkMPXrD5txrNK`; source SHA cocok; alias `https://mini-universe.vercel.app` aktif, `aliasError:null`. Smoke check login/root/admin activity HTTP 200; admin tanpa sesi tetap meminta login.
- Code Archive #1405: artifact `17810391297`, 605,369 bytes, SHA-256 `d55f59c45fd30f8b7e30c50256c8e3ad68eaa80d4ed585d1f36117c8fa80f11e`, source runtime commit cocok.
- Tidak ada perubahan Supabase/DB/schema/migration/RPC/RLS/Auth/dependency atau write baru. Misi Pulau tidak disentuh. Uji visual browser dan admin E2E dengan sesi nyata tetap pending.
- Rincian batch: `docs/ADMIN_DASHBOARD_ACTIVE_TAB_REFRESH_2026-12-25.md`.

## Status rilis terbaru — optimasi permintaan season admin — 25 Desember 2026
- PR #29 merged ke `main`; runtime commit `05220b2a207f4a84586aeab0389f9f923bb06cb9`.
- Daftar season dimuat sekali per mount dashboard; pindah tab tidak mengulang query. Tombol Segarkan tetap memuat ulang secara eksplisit.
- Pembuatan season hanya memuat ulang daftar season, tidak lagi meminta `activity-summary` dan `activity-history` yang tidak diperlukan.
- PR CI #926 dan Main CI #927 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_CaPNeakxfwJ4t4aGoW7kaSXmB52z`; source SHA cocok; alias `https://mini-universe.vercel.app` aktif, `aliasError:null`. Smoke check login/root/admin activity HTTP 200; admin tanpa sesi tetap meminta login.
- Code Archive #1400: artifact `17810177441`, 604,011 bytes, SHA-256 `d7aed362fa0f0987869bb70996e5ebd89dbbd7ff7040b2ded0dbb05c8bda183b`, source runtime commit cocok.
- Tidak ada perubahan Supabase/DB/schema/migration/RPC/RLS/Auth/dependency atau write baru. Misi Pulau tidak disentuh. Uji visual browser dan admin E2E dengan sesi nyata tetap pending.
- Rincian batch: `docs/ADMIN_SEASON_REQUEST_DEDUP_2026-12-25.md`.

## Status rilis terbaru — optimasi pembacaan reset PIN terpilih — 25 Desember 2026
- PR #27 merged; runtime commit `e30bf5aabdba11c3eba705d7a2ea43cf1e73beaf`.
- Reset PIN peserta terpilih (maksimal 100) kini query profil hanya untuk username yang dipilih; reset semua peserta tetap memakai pembacaan paginasi penuh.
- Regression test baru mencakup filter username, deduplikasi, dan jalur reset penuh. PR CI #923, PR Supabase Functions CI #137, Main CI #925, dan Main Supabase Functions CI #139 SUCCESS.
- Supabase Production `admin-player-management` ACTIVE v22; `verify_jwt:false` dipertahankan karena token dan role admin divalidasi oleh handler. Tidak ada perubahan schema/migration/RPC/RLS/Auth/dependency.
- Vercel Production READY: `dpl_7A1PsouotHeq2eKy18mBADEK32k3`, source SHA cocok, alias `mini-universe.vercel.app` aktif, `aliasError:null`. Smoke check login/root/admin HTTP 200; admin tanpa sesi tetap diarahkan ke login.
- Code Archive #1393 artifact `17808587296`, 601,839 bytes, SHA-256 `3acc555d172ea051cf4b3af38d3f6196ec7948eaf92c2060c93321bd27e5f6ad`, source runtime commit cocok.
- Uji reset PIN dengan sesi admin nyata, visual browser desktop/HP, dan E2E akun nyata masih pending; tidak diklaim lulus. Misi Pulau tetap beku.
- Rincian teknis batch ini: `docs/ADMIN_TARGETED_PIN_RESET_2026-12-25.md`; laporan detail ini menjadi bagian arsip pengembangan proyek.
## Status rilis terbaru — optimasi Hall of Fame kelas/sekolah — 25 Desember 2026
- PR #25 merged; runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10.
- Scope kelas/sekolah memfilter profil serta point events, racing attempts, dan Misi Pulau records ke peserta yang relevan. Scope global tetap penuh agar ranking dan myRank akurat. Query peserta dibagi per 100 ID.
- PR CI #920 dan Supabase Functions CI #134 SUCCESS; Main CI #921 dan Main Supabase Functions CI #135 SUCCESS. 117 tes game/protokol/regresi, Content Pack, validator, TypeScript, Production build, dan Deno checks lulus.
- Supabase Production Edge Function leaderboard ACTIVE v12, verify_jwt=true. Vercel Production READY dpl_J5bHgxfCW5zcVABpz6XMy1uP8UYr; source SHA cocok; alias mini-universe.vercel.app aktif, aliasError null.
- Code Archive #1387 artifact 17806722296, 599,710 bytes, SHA-256 6e433c0aa3a675f734825e95e4f058d4840dbe6b55b1eb2149d0a3db72c8f57a, source runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10.
- Tidak ada perubahan schema/migration/RPC/RLS/Auth/dependency/point rules/gameplay. Misi Pulau tetap beku.
- Smoke check login HTTP 200 dan root memuat Lounge; pengujian ranking dengan akun nyata dan E2E browser tetap pending.
## Status rilis terbaru — penyegaran tampilan Lounge, Admin, dan Profil — 25 Desember 2026
- PR #24 merged; runtime commit `a725fa0dfa0a2f6b3422fd82e1488ed24b87b61c`.
- PR CI #917 (run `51678516611`) dan Main CI #918 (run `51678618107`) SUCCESS; seluruh test suite termasuk UI layout, validator, TypeScript, dan Production build lulus.
- Lounge lebih lebar; portal/Hall of Fame berdampingan di desktop. Panel Pengelola/Rekap memakai workspace lebar. Profil memakai layout dua kolom editor 3D dan riwayat pada desktop, responsif di HP.
- Vercel Production READY: `dpl_8vdnXtZQDajpr452UsvN7hTLcTQy`; source SHA cocok dengan runtime main; alias `mini-universe.vercel.app` aktif, `aliasError: null`. Smoke check login HTTP 200 dan root menampilkan Lounge.
- Code Archive #1382 artifact `17806495870`, 596,988 bytes, SHA-256 `051125eba310947edc828174ab460e9edcc128f6c9aeffa50abab6a5ec5124d2`, source runtime commit `a725fa0dfa0a2f6b3422fd82e1488ed24b87b61c`.
- Tidak ada perubahan database, Supabase, Auth, schema, migration, RPC, RLS, dependency, poin, atau gameplay. Misi Pulau tetap beku.
- Uji visual browser desktop/HP dan E2E dengan akun admin/pemain terautentikasi belum dilakukan; HTTP smoke check/CI bukan klaim E2E.

## Status rilis terbaru — dashboard aktivitas admin — 24 Desember 2026
- PR #23 merged; runtime commit `a0e49691fbe42db7534190e18261eed07b2a2803`.
- PR CI #914, Main CI #915, Supabase Functions CI #131, dan Main Supabase Functions CI #132 SUCCESS.
- Vercel Production `dpl_X4BH38fGmEPmJBnrZo4tABjqztWs` READY; alias `mini-universe.vercel.app` aktif. Smoke check login HTTP 200.
- Supabase Edge Function `admin-player-management` ACTIVE versi 21.
- Code Archive #1376 artifact `17774804161`, 594,354 bytes, SHA-256 `bf4b80168e2c2df92e59bcd5882090130bbff423146d469cf66bcf64448c7fd0`.
- Tidak ada perubahan schema/migration/RPC/RLS/Auth/dependency/write baru. Misi Pulau tetap beku. Uji browser visual dan E2E admin terautentikasi tetap pending.

## Batch berjalan — dashboard aktivitas admin — 24 Desember 2026
- Branch: `perf/admin-activity-lazy-summary`.
- Dashboard ringkasan awal memakai exact counts, recent activity terbatas, dan aktivitas 7 hari terakhir; tidak memindai seluruh ledger.
- Rekap peserta/klasemen dipisahkan dan dimuat hanya saat tab terkait dibuka.
- Riwayat/filter tetap di aksi terpisah. Regression tests untuk kesetaraan angka dan distinct active users ditambahkan.
- Menunggu PR CI, Main CI, Supabase Functions CI, Production, dan Code Archive. Misi Pulau tetap beku.

## Batch berjalan — optimasi daftar pemain dan ringkasan season — 24 Desember 2026
- Branch: perf/admin-player-season-ledger.
- Daftar pemain memakai pagination server-side 50 akun, pencarian nama/kode server-side, dan agregasi poin hanya untuk peserta pada halaman aktif.
- Ringkasan season hanya membaca point events dan racing attempts untuk 30 season terbaru yang ditampilkan.
- Ringkasan total peserta dan peserta tanpa kelas tetap akurat melalui exact count; reset PIN massal tetap menjangkau seluruh peserta.
- PR #21 dan koreksi PR #22 merged; source commit final `b30a6803d02d43a177d57810568901161c16dd15`.
- PR CI #906/#908, Main CI #907/#909, dan Supabase Functions CI #124/#126 SUCCESS.
- Supabase `admin-player-management` ACTIVE v20; Vercel Production `dpl_2w6WZwcG6jJHVrEhqaRnUig3DtUu` READY pada commit final; alias `mini-universe.vercel.app` aktif.
- Code Archive #1370: artifact `17773467750`, 591,290 byte, SHA-256 `14db6eaa629e53aab104dbbda81d250eaa3a1c9ead02857958ba6fae866bbda2`.
- Tidak ada perubahan database/schema/migration/RPC/RLS/Auth/dependency atau write baru. Misi Pulau tetap beku. Uji admin terautentikasi/E2E nyata tetap pending.

## Batch terbaru — optimasi riwayat aktivitas admin — 24 Desember 2026
- PR #20 merged ke `main`; commit `6bf6ac4beb49394c6b2be322e20ca74d3eca0b5e`.
- Pemuatan ringkasan dan riwayat halaman/filter dipisah; bug parsing jawaban benar game santai diperbaiki.
- Regression tests lokal 5/5 lulus. PR CI, Main CI #905 (run `51597174632`), dan Supabase Functions CI #122 (run `51597174569`) sukses.
- Supabase Edge Function `admin-player-management` aktif versi 19.
- Vercel Production READY: `dpl_GgYXSWLqUb97hCdEvPkep2ZYePQv`; alias `mini-universe.vercel.app` cocok dengan commit main. Smoke check login HTTP 200.
- Code Archive #1361 SUCCESS: artifact `17772207372`, 588,081 bytes, SHA-256 `f72c1e98aeb71f8164ea52f8e49417741a8c64e9c94bac119d3af4973a44a4a9`, retensi sampai 24 Maret 2027.
- Tidak ada perubahan database/schema/RLS/Auth/RPC; Misi Pulau tetap beku. Browser/E2E dengan sesi admin tetap pending.

- PR #16 merged ke `main`; merge commit `cc12e8cf47d637dc25aaccc0577ce0fdbdf4ded8`. Audit dokumentasi profil/avatar menyelaraskan status implementasi yang sudah aktif dan checklist verifikasi nyata.
- Code Archive #1347 SUCCESS: run `51589989982`, artifact `17769068589`, 577,510 bytes, SHA-256 `c31f1a7da63c0d8b3093687fe5d6fc5cb685b6bf09d118e3b28598426d0dbf98`; source commit `cc12e8cf47d637dc25aaccc0577ce0fdbdf4ded8`; retensi sampai 24 Maret 2027.
- Tidak ada perubahan runtime, dependency, Supabase, Auth, schema, migration, atau deployment. Tidak ada CI runtime baru karena PR hanya dokumentasi.


## Audit lanjutan — Profil Pemain dan Avatar — 24 Desember 2026
- Audit source `main` pada halaman profil, server action, Avatar Studio, builder model 3D, thumbnail SVG, dan helper login selesai.
- Alur yang ada konsisten: profil akun sendiri, ubah nama/avatar, preview lokal, simpan sekali melalui server action ter-allowlist, lalu revalidasi profil dan Lounge.
- Model 3D editor dan Lounge menggunakan builder bersama; thumbnail lokal menghindari request gambar eksternal. Tidak ada perubahan schema, RLS, Auth, Supabase, atau dependency.
- Nilai rambut `spiky` tetap kompatibilitas akun lama, bukan opsi baru; renderer dan thumbnail menangani nilai legacy.
- Tidak ada perubahan runtime karena audit source tidak menunjukkan bug yang cukup kuat tanpa verifikasi browser. Pengujian simpan/muat ulang, kesamaan preview-thumbnail-Lounge, fallback WebGL, desktop/HP, dan dua akun/room tetap pending.

## Status kerja terbaru — Lounge Hall of Fame — 24 Desember 2026
- PR #15 merged ke `main`; merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`.
- Perbaikan hanya membersihkan literal `\\n` yang salah di antara tombol tab leaderboard agar UI tidak menampilkan karakter escape.
- Code Archive #1344 SUCCESS: run `51581864004`, artifact `17766288166`, 576,393 bytes, SHA-256 `0bd04122002b7cfbc2f7288c4b236d9b87e3a73394bb1a94b9c81cfcfe77decf`; source docs commit `4facd9584b88056a30ec316e2700ec355e7b170e`; retensi sampai 24 Maret 2027. Arsip ini menangkap dokumentasi status Production READY.
- Vercel Production READY: deployment `dpl_7Ugo6aF5W88LVfS76p3Rn7iHqQ1d`, URL `https://mini-universe.vercel.app`, source runtime merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`; alias utama terpasang, `aliasError: null`.
- CI PR run `51581409723` SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- Tidak ada perubahan Misi Pulau, gameplay, room, Supabase, migration, Edge Function, Realtime, atau dependency.
- E2E browser/visual dan dua akun/perangkat tetap menunggu verifikasi nyata.

## Status Production terbaru — Misi Pulau kamera — 24 Desember 2026
- PR #14 merged ke `main`; runtime source commit `ab584c5b48db8ce9aa857c97e57c63544db355c2`.
- Kamera 3D kini memakai interpolasi posisi `2.8` (sebelumnya `3.8`), dengan dead zone 3,5 unit dan batas follow 4,5 unit/detik.
- Main CI #892 (run `51574093775`) SUCCESS: 98/98 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_ESkE1mZVZYy4dhUgLxUNGJvxVyF8`; source SHA cocok dengan runtime; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` aktif.
- Code Archive #1326 SUCCESS: run `51574093720`, artifact `17762798834`, 573,652 bytes, SHA-256 `7a6d8e1288fcf2b0bbd70ec9a4a0d8c36ccae224793309879da81b7a3079723b`; source SHA cocok dengan runtime; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, migration, schema, RPC, Edge Function, Realtime, atau dependency.
- E2E WebGL desktop/HP, kamera setelah tuning, kontrol sentuh, dan dua akun/perangkat tetap pending; CI/build bukan klaim E2E.

## Status kerja terbaru — Misi Pulau kamera — 24 Desember 2026
- Production terakhir sebelum batch ini: runtime commit `2c325b737e5d45838f9cb0cd6494442bf6b482ea`; deployment `dpl_2k2iNjYo4SYbLFV24T8Gaf9pq23S` READY.
- Arsip dokumentasi paling baru sebelum batch ini: Code Archive #1325, artifact `17762691854`, source docs commit `faeab321cd7d978ab972d2b6ea8ea60f5105098b`, SHA-256 `68cc3c34feb1e1669e4d74e2b86ead2c9609ca239cc51db71a6963daa566661b`.
- Audit lanjutan menemukan interpolasi kamera 3D masih `3.8`; batch baru menurunkannya ke `2.8` dan menyinkronkan regression test pada branch `fix/misi-pulau-camera-interpolation-sync`.
- Batch baru belum di-merge atau dirilis; CI, archive, dan Production harus dicatat setelah gerbang berhasil. E2E WebGL desktop/HP tetap pending.

## Status Production terbaru — kamera Misi Pulau — 24 Desember 2026
- Runtime `main`: `2c325b737e5d45838f9cb0cd6494442bf6b482ea`; PR #13 merged.
- Kamera kini memiliki dead zone 3,5 unit, damping lebih lembut, batas follow 4,5 unit/detik, dan interpolasi posisi yang lebih pelan.
- Main CI #890 SUCCESS (98/98 game tests, 4/4 Content Pack, validator, TypeScript, Production build); Code Archive #1316 artifact `17761614235` cocok dengan source runtime.
- Vercel Production `dpl_2k2iNjYo4SYbLFV24T8Gaf9pq23S` READY. Supabase tidak berubah.
- Verifikasi WebGL desktop/HP dan E2E dua akun/perangkat tetap pending; tidak diklaim lulus.

## Status batch kamera Misi Pulau — 24 Desember 2026
- Penyetelan kamera lebih tenang sedang dikerjakan pada branch `fix/misi-pulau-camera-comfort`: dead zone 3,5 unit, follow maksimum 4,5 unit/detik, damping lebih lembut, dan interpolasi kamera lebih pelan.
- Tujuan: mengurangi kamera terasa menempel pada avatar tanpa mengubah kecepatan/kontrol avatar, checkpoint, soal, multiplayer, skor, atau gerbang finish.
- CI, arsip, dan Production belum dinyatakan selesai sampai gerbang batch berhasil. E2E WebGL desktop/HP tetap menunggu verifikasi nyata.

## Status rilis Production Misi Pulau — 24 Desember 2026
- Vercel Production READY: `dpl_B6mbEDpdZwaz92tnzR3JLCvi1gJH`, source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`.
- Alias Production sudah dipindahkan dan diverifikasi: https://mini-universe.vercel.app dan https://grisan-universe-heins14-6684.vercel.app.
- Build Vercel selesai: Next.js compile sukses, TypeScript berjalan, static page generation selesai, dan route `/games/misi-pulau` masuk hasil build.
- Supabase Production migration `20261224094247_misi_pulau_free_roam_records` applied; Edge Function `leaderboard` ACTIVE v11 dengan JWT verification.
- Code Archive #1280 SUCCESS untuk source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`: artifact `17756391807`, 551,261 byte, SHA-256 `61b1b252360feac34a9377414f123504b1cacff156a60f2d0a646a61e969195e`.
- Verifikasi visual WebGL desktop/HP dan E2E dua akun/perangkat tetap menunggu pengujian nyata; READY/build/CI bukan klaim bahwa E2E sudah lulus.

## Batch Misi Pulau Free-Roam & Speed Run — 24 Desember 2026
- PR #5 merged to `main`; runtime merge commit `f86b756d65c96973446e5aeb47b070e02cac8244`.
- Replaced turn-by-turn movement with continuous Lounge-style avatar controls: held WASD/arrow keys, touch D-pad press-and-hold, animated arms/legs, character-facing rotation, and third-person follow camera.
- Island expanded to 60×60 units with 20 unique multiplication/division checkpoints (factors 1–10, answers ≤100) and an exit portal. Shared HUD includes timer, 12×12 minimap popup, progress, errors, and instructions.
- Multiplayer is no longer serialized by one shared turn/position. Each player has independent movement, question progress, timer, and completion; other avatars are synchronized with ephemeral Realtime Broadcast (~6–7 updates/second). Local movement remains available during reconnect; latest position is resent when the channel subscribes.
- Broadcast RLS allows only a room member to publish their own `player_move` and `player_finished` events for an active Misi Pulau room. No DB write occurs per frame or per movement.
- Solo checkpoint v2 stores resume-critical data at run start and every 3 correct questions; not per movement.
- Scoring: 200 base points + speed bonus `max(0, 200 - floor(elapsed_ms / 5000))` − 5 points per wrong answer. Server computes the award.
- Every completed 20/20 run is stored in `misi_pulau_records` (idempotent per player/run) and contributes to `player_point_events`; Hall of Fame's Misi Pulau tab ranks each player's fastest time. The visible list shows top 7, but completed records and personal rank are retained even outside the top 7.
- Production migration `20261224094247_misi_pulau_free_roam_records` applied successfully. Production `leaderboard` Edge Function deployed ACTIVE v11 with JWT verification.
- CI: Mini Universe CI #865 SUCCESS (79/79 game/protocol/regression tests, content checks, TypeScript, Production build); Supabase Functions CI #118 SUCCESS; Database Migration CI #82 SUCCESS on the same SQL migration before the final migration-file version alignment. The migration filename now matches the applied Production version; the SQL content passed Database Migration CI #82 and the migration is applied in Production.
- Vercel Production READY; lihat detail deployment dan alias di atas. Browser/WebGL visual verification on desktop/HP and two-account/two-device E2E remain pending; CI/build success is not presented as real-device E2E.

## Status Production Misi Pulau full-screen — 24 Desember 2026
- Vercel Production READY: `dpl_DG1LigUW5okcEDtAQM461MCbwNfo`, source commit `f80ed4ba9936550e29b82656943c75a5708e28ec`.
- Alias Production aktif: https://mini-universe.vercel.app dan https://grisan-universe-heins14-6684.vercel.app.
- Vercel build berhasil: compile Next.js, TypeScript, dan generate static pages selesai; route `/games/misi-pulau` masuk hasil build.
- Code Archive #1267 SUCCESS untuk commit yang sama: artifact `17753108250`, 541,194 byte, SHA-256 `14db812ed3e193d998b89b696d7744faaa7eba98f503af4970c3bfc00bac7a6b`.
- E2E browser/WebGL dan dua akun/perangkat tetap menunggu pemeriksaan nyata; status READY/build lulus bukan bukti E2E.

## Batch Misi Pulau — dunia 3D layar penuh dan HUD popup — 24 Desember 2026
- Source digabung ke `main` melalui PR #4; merge commit `05a802261aceb311c3205158e24789190e96571d`.
- Misi Pulau solo dan room kini memakai stage 3D full-viewport, bukan layout dua kolom dengan panel samping. Kamera third-person mengikuti avatar; permukaan pulau tidak lagi menggambar grid 6×6 sebagai papan utama.
- HUD mengambang menampilkan pemain/giliran, progres artefak, kontrol sentuh, dan tantangan gerbang. Ikon membuka popup peta mini, daftar tim, dan petunjuk; popup dapat ditutup tanpa meninggalkan permainan.
- Aturan inti tetap langkah bergiliran pada grid logis 6×6, tiga artefak, gerbang matematika, pintu keluar, sinkronisasi host, checkpoint solo, dan hasil akhir. Ini presentasi 3D bergaya petualangan Roblox sederhana, bukan free-roam fisika penuh.
- Tidak ada migration, tabel, Edge Function, atau penulisan database per langkah/frame baru.
- Mini Universe CI #841 SUCCESS pada source PR commit `9d228410ab22bbe2c8b9d1876e95ad6689fabbc5`: 79/79 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. CI main untuk merge commit berjalan terpisah.
- Verifikasi browser/WebGL visual desktop dan HP serta E2E dua akun/perangkat masih menunggu uji nyata; tidak diklaim lulus.

## Rilis Lounge UX v2 dan Bank Soal Grisan Circuit — 24 Desember 2026
- Production frontend: `dpl_4q8cFMaj3PM3ek9QiVubQdJca9e4` READY pada commit `af58265baa0cfedc77582d9ece7be334b1a0b07a`; alias utama `https://grisan-universe-heins14-6684.vercel.app`.
- Lounge: starfield kontras tinggi, latar pastel berlapis, kontrol game/pilih room dengan grid responsif, warna teks dan tombol diselaraskan; role admin mendapat shortcut Pengelola di topbar.
- Bank Grisan Circuit: migration `20261224200000_seed_grisan_circuit_question_bank.sql` diterapkan dan diverifikasi; 20 soal numerik tersimpan privat di `universe_games.question_pack` (baris registry tidak aktif di katalog publik). Admin dapat mengelola 5–20 soal di Pengelola → Bank Soal.
- Setiap attempt memilih lima soal acak berbeda dari bank, mengacak pilihan, dan menyimpan snapshot privat; soal tidak berulang dalam satu attempt. Edit bank berlaku untuk attempt baru, tidak mengubah balapan yang sedang berjalan.
- Supabase Production mencatat 43 migration; Edge Functions `racing-game v15` dan `admin-player-management v18` ACTIVE.
- Mini Universe CI #812 SUCCESS: 65/65 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. Supabase Functions CI #95 SUCCESS. Database Migration CI #60 SUCCESS.
- Code Archive #1186 SUCCESS untuk source commit `af58265baa0cfedc77582d9ece7be334b1a0b07a`: artifact `17750829282`, 524,789 byte, SHA-256 `d42a57888ff400fc2867ee0630fd4fa0e200095349dda805d0cd10fdc5a1e7dd`.
- Verifikasi browser terautentikasi, tampilan aktual desktop/HP, dan E2E dua akun/perangkat tetap perlu dilakukan secara nyata; tidak diklaim lulus.

## Pembaruan Lounge dan bank soal Grisan Circuit — 24 Desember 2026
- Lounge diperbarui dengan starfield kontras tinggi, palet warna konsisten, kontrol room/grid yang lebih rapi, dan layout tombol/game picker responsif untuk layar kecil. Link Pengelola tampil langsung di topbar hanya untuk role admin.
- Grisan Circuit memakai bank soal privat di `universe_games.question_pack`. Setiap percobaan mengambil lima soal acak tanpa pengulangan dalam percobaan, menyimpan snapshot privat pada attempt, dan tetap memakai snapshot lama jika admin mengedit bank saat permainan berlangsung.
- Halaman Pengelola > Bank Soal menyediakan editor 5–20 soal numerik dengan empat pilihan, kunci, dan penjelasan. Perubahan dibatasi melalui Edge Function yang memverifikasi role admin.
- Batch mencakup migration seed bank, Edge Function, frontend, helper murni, regression tests, dan arsip source. E2E lintas perangkat tetap perlu pemeriksaan nyata.

## Lounge visual refresh — 24 Desember 2026
- Lounge mendapat overlay pola CSS ringan berupa titik bintang, kilau, dan glow warna hangat. Overlay berada di belakang seluruh konten, tidak menangkap pointer, tidak menambah request aset, dan animasinya nonaktif saat `prefers-reduced-motion`.
- Perubahan hanya menyentuh lapisan visual Lounge; room, login, game, chat, leaderboard, dan alur multiplayer tidak berubah.
- Batch kode: regression test `scripts/lounge-background.test.mjs` ditambahkan ke `npm run test:games`; CI dan arsip source akan diverifikasi pada commit yang sama.
- Rilis Production dilakukan satu kali setelah CI lulus; verifikasi visual langsung di perangkat tetap dicatat terpisah.

# STATUS TERKINI — 24 Desember 2026 (Production aktif)

## Pembaruan Misi Pulau — mode solo dan room 1–15 pemain
- Misi Pulau dapat dimainkan sendiri melalui Hub atau dari room Lounge berisi 1–15 anggota. Mode room menggunakan satu pawn tim dan giliran; room satu pemain tetap dapat dimulai.
- Mode solo tidak membuat room/channel Realtime. Satu checkpoint per akun menyimpan matchId, posisi, status, artefak terkumpul, dan gerbang terbuka; hanya ditulis saat milestone atau setiap lima aksi valid, tanpa polling atau write per langkah.
- Grisan Circuit solo menampilkan dua rival AI lokal. Mereka bukan akun dummy dan tidak menambah beban Supabase; race room tetap memakai peserta room sungguhan.
- RPC Supabase di halaman Misi Pulau kini dipanggil dengan konteks client terikat; regression test ditambahkan setelah audit menemukan potensi kegagalan runtime.
- Mini Universe CI #765 SUCCESS pada source commit 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd: 45 game/protocol/regression tests, 4 Content Pack tests, TypeScript, dan production build lulus. Code Archive #1027 cocok dengan source commit tersebut.
- Batch backend Production telah diterapkan: keenam migration multi-game/Misi Pulau aktif dan tervalidasi lewat query skema; Edge Functions `racing-lobby v8`, `racing-game v14`, `admin-player-management v17`, `universe-games v2`, dan `universe-broadcast v1` ACTIVE. Frontend Production `dpl_6okXHhcR2zcNCvtF6ae8jYPMYhk6` READY pada commit `f93d8c5793c4d4ee80cb16ab14e6e7b1ce38cc9b`; E2E dua perangkat tetap pending.


## Arsitektur data terbagi
- Tanggung jawab data dipisah: Supabase hanya menjadi sumber otoritatif akun, profil, room, season, dan ledger; katalog, aset, soal kasual, dan peta menjadi paket statis berversi di GitHub; state sesi berada di browser.
- Pengolahan konten dapat dilakukan melalui tool lokal/offline ringan yang impor/validasi/ekspor JSON, tanpa mengakses database Production. Tidak membuat database kedua atau microservice tanpa kebutuhan yang terbukti.
- Detail: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

## Baseline platform game
- Fondasi website ditetapkan untuk banyak game HTML ringan: katalog tunggal, runtime browser, helper hasil opsional, dan adapter room multiplayer tanpa database write per aksi.
- Peta dirancang sebagai Map Pack/area modular yang dapat disambungkan dan diperluas dari file JSON lokal; bukan peta yang disimpan sebagai log/database state.
- Inventaris game dan kontrak teknis: [Inventaris Game Fun First](GAME_INVENTORY_FUN_FIRST_2026-12-24.md) · [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md).
- Metadata katalog sudah diperluas dengan mode bermain, mode peluncuran, dan kebijakan hasil. Game baru belum otomatis aktif sebelum implementasi dan pengujian.


## Arah game multiplayer tambahan
- Grisan Circuit adalah salah satu pilihan, bukan seluruh pengalaman bermain. Variasi game harus memakai mekanik berbeda agar anak tidak cepat bosan.
- Game tambahan pertama yang diprioritaskan: Misi Pulau, petualangan labirin/puzzle co-op dengan giliran dan tujuan tim.
- Reuse room Lounge dan private Realtime Broadcast yang sudah ada; tanpa tabel state/log atau Edge Function per aksi. Policy Broadcast send anggota room mungkin memerlukan migration otorisasi sempit. Tidak ada stream posisi/frame atau request per soal.
- Detail keputusan, referensi desain, dan kontrak teknis: [Arah Multiplayer Game Tambahan](MULTIPLAYER_GAME_DIRECTION_2026-12-24.md). Implementasi mode solo dan room Misi Pulau sudah tersedia pada source; E2E dan rilis Production masih menunggu gerbang terpisah.

## Prinsip pengembangan\n- **Fun First:** sederhana, cepat selesai, stabil, dan konsisten dengan tujuan bermain-belajar anak. Hindari scope creep dan fitur yang tidak menambah pengalaman inti.\n- Utamakan permainan bersama/multiplayer bila bisa dilakukan ringan dan stabil; gameplay tidak boleh bergantung pada request Supabase per soal/gerakan.\n- Game santai berjalan di browser dan hanya mengirim satu ringkasan hasil saat selesai. Skor bersifat gamifikasi/trust-based.\n- Setiap perubahan harus menjaga alur inti, memperbarui arsip/dokumentasi, dan menyebutkan status verifikasi secara jujur.\n\n## Alur produk
Grisan Universe tetap berfokus pada dunia bermain dan belajar: **Login → Lounge/Room → SIAP opsional → host mulai → countdown → lima soal server/BOOST → finish → hasil, riwayat, dan leaderboard**. Hub Game berisi permainan tambahan dan tidak menggantikan Grisan Circuit.

## Status integrasi game ringan — 24 Desember 2026\n- Game tambahan berjalan di browser; Dikejar Macan dan Charlie Sirkus 3D mengirim satu ringkasan akhir melalui RPC idempoten.\n- Hall of Fame Poin Universe menjumlahkan ledger season aktif, termasuk `universe_game`; mode Hasil Balapan tetap terpisah.\n- Rekap admin kini menggabungkan game santai dan attempt Grisan Circuit dalam total sesi, aktivitas terbaru, dan riwayat permainan. Edge Function `admin-player-management` v16 aktif.\n- Skor game santai adalah gamifikasi trust-based, bukan nilai akademik resmi. Browser E2E dan verifikasi tampilan hasil tetap belum dilakukan.\n\n## Status Production — batch backend Misi Pulau 24 Desember 2026
- Website: https://grisan-universe-heins14-6684.vercel.app. Deployment Production `dpl_6okXHhcR2zcNCvtF6ae8jYPMYhk6` READY, alias aktif `https://grisan-universe-heins14-6684.vercel.app`, source commit `f93d8c5793c4d4ee80cb16ab14e6e7b1ce38cc9b`.
- Supabase Production `zkafqrtlobkelyaprncx`: 41 migration tercatat; keenam migration room game, policy Broadcast, registrasi Misi Pulau, active match, checkpoint solo, dan hardening checkpoint telah diterapkan.
- Verifikasi SQL pasca-migration: kolom `game_slug` dan `active_match_id` tersedia; tabel `misi_pulau_progress` tersedia; Misi Pulau terdaftar aktif; empat policy Broadcast spesifik yang diharapkan tersedia.
- Edge Functions ACTIVE: `racing-lobby v8`, `racing-game v14`, `admin-player-management v17`, `universe-games v2`, `universe-broadcast v1`, `leaderboard v10`.
- Regression audit menemukan bahwa policy Broadcast lama yang luas juga dibutuhkan Grisan Circuit untuk `kart_position`. Migration diperbaiki sebelum diterapkan: policy khusus Circuit hanya menerima posisi akun sendiri dari anggota room Circuit aktif; test regresi dan allowlist katalog ditambahkan.
- Supabase security advisor menampilkan beberapa temuan INFO/WARN yang sudah ada atau disengaja (tabel service-role-only tanpa policy langsung, RPC SECURITY DEFINER dengan pemeriksaan auth, leaked-password protection belum aktif). Tidak ada temuan yang mengharuskan menghentikan rilis batch ini; tindak lanjut dicatat tanpa mengubah izin secara sembarang.
- E2E browser dua akun/perangkat, reconnect, dan visual HP/desktop belum diverifikasi. Status ini tetap terbuka dan tidak dianggap lulus.

## Validasi yang sudah lulus
- Mini Universe CI #799 SUCCESS pada source commit `74244ea7e3746d383bac2b60568c637783c698a3`: 56/56 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Database Migration CI #56 SUCCESS pada database disposable kosong untuk migration checkpoint sebelumnya. Enam migration Production di atas juga berhasil diterapkan berurutan; query pasca-migration mengonfirmasi objek dan policy inti.
- Deployment Edge Functions berhasil membundel dan mengaktifkan kelima fungsi yang berubah/ditambahkan.
- Mini Universe CI #807 SUCCESS pada commit `4ccd005e636d05e37184c658a6452a5da6a60859`: 58/58 game/protocol/security/checkpoint/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. Code Archive #1172 SUCCESS untuk commit yang sama; artifact `17750062345`, 516,572 byte, SHA-256 `93a71dab886454693bde15cb354eddf8874feaf0353cd744304d09765e207fb1`.
- Detail rencana rilis: [Batch Deployment Plan](BATCH_DEPLOYMENT_PLAN_2026-12-24.md).

## Pekerjaan lanjutan tanpa menunggu E2E
1. UX Lounge batch 24 Desember sudah dirilis ke Production: identitas akun aktif, portal katalog game, scroll natural, dan dua mode Hall of Fame. Detail: [Audit UX Lounge Universe](LOUNGE_UNIVERSE_UX_AUDIT_2026-12-24.md). E2E dua akun/perangkat dan visual fisik tetap menunggu uji lapangan.
2. Pertahankan generator soal server Grisan Circuit sebagai fallback. Assignment paket CBT belum aktif karena endpoint resmi `GET /api/integrations/grisan/questions` belum ditemukan pada branch main repo rekanan.
3. Dikejar Macan dan Charlie Sirkus 3D memakai jalur game santai: gameplay di browser, satu RPC idempoten pada akhir permainan, dan satu event ledger. Skor bersifat trust-based/gamifikasi. Multiplayer tambahan masih menjadi audit lanjutan; jangan mengubah Grisan Circuit atau menambah request per soal/gerakan.
4. Lanjutkan audit statis, perbaikan yang terbukti, CI, dokumentasi, dan Code Archive. E2E dua akun/perangkat, reconnect, visual HP/desktop, dan beban 20–100 pemain tetap menunggu hasil uji lapangan, tetapi bukan alasan menghentikan pekerjaan lain.

## Dokumen status utama
- [Batch Room/Race](BATCH_REPAIR_STATUS_2026-12-24.md)
- [Audit terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md)
- [Audit ledger poin](POINT_LEDGER_AUDIT_2026-12-24.md)
- [Roadmap](ROADMAP.md)
- [Known Issues](KNOWN_ISSUES.md)
- [Testing](TESTING.md)
- [Audit UX Lounge Universe](LOUNGE_UNIVERSE_UX_AUDIT_2026-12-24.md)

Catatan di bawah bagian ini merupakan riwayat batch/audit terdahulu. Jika isinya menyebut Production belum dirilis, ikuti status Production di bagian atas dan dokumen audit rilis terbaru.

---
### Perlindungan histori attempt lama — 24 Desember 2026
- Migration source menutup qualification attempt aktif milik anggota room baru walaupun room_id historisnya sudah NULL setelah cleanup expired room.
- Practice aktif tidak diubah; histori attempt tetap disimpan. Commit edba3762498b950d7726d8191eab876034512d49; Migration CI #16 SUCCESS.

### Sinkronisasi kart private Realtime — 24 Desember 2026
- Halaman Racing kini menunggu sesi pemain dan setAuth sebelum subscribe ke private kart channel, menyamakan urutan bootstrap dengan Lounge.
- Broadcast posisi tetap 4 Hz dan hanya dikirim setelah channel SUBSCRIBED; tidak ada write posisi ke PostgreSQL.
- Commit 22fb2fa0266c7024b067c150afe6bb336afcdd11; Mini Universe CI 51455286889 dan Supabase Functions CI 51455286799 SUCCESS.

### Pengurangan broadcast ganda — 24 Desember 2026
- Start room kini mengandalkan trigger database yang sudah ada untuk room_changed; broadcast manual duplikat di Edge Function dihapus.
- Commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea; CI menunggu.

### Penanganan pemain yang finish lebih awal — 24 Desember 2026
- Lounge tidak lagi memaksa pemain yang attempt-nya sudah selesai masuk kembali ke balapan saat anggota lain masih racing.
- Pemain yang selesai dapat melihat hasil sementara, menunggu hasil room lengkap, atau keluar room. Tombol SIAP/MULAI hanya aktif pada status waiting.
- Commit `6c3c208efea98cd512b502639724a9572f112f93`; CI 51455286889 dan 51455286799 SUCCESS.

### Penyelarasan klasemen source — 24 Desember 2026
- Leaderboard racing mengecualikan attempt qualification lama dan hanya memakai practice/race.
- Hasil room dan leaderboard global memakai urutan tie-break sama: benar → skor/BOOST → waktu server. Countdown tidak dihitung ke waktu race room karena memakai `elapsed_ms`.
- SQL reward legacy qualification tetap tidak memberi poin retroaktif; histori tetap tersedia.

### Baseline Production — pemeriksaan baca-saja 24 Desember 2026
- Supabase Production `zkafqrtlobkelyaprncx`: 26 migration tercatat.
- Edge Functions ACTIVE, `verify_jwt=true`: `racing-lobby v6`, `racing-game v12`, `leaderboard v8`, `admin-player-management v9`.
- RPC `start_racing_room` Production masih memuat `grid_mode` dan qualification/solo-best; migration penyatuan flow pada `main` belum diterapkan di Production.
- Source perubahan scoring dan filter leaderboard juga belum dideploy ke Edge Functions Production.
- Ini adalah perbedaan source dan live yang disengaja selama verifikasi; jangan menganggap source `main` sudah aktif di website. Rilis harus terkoordinasi, bukan deploy parsial.

Detail: [Audit Statis Room → Race 24 Desember 2026](ROOM_FLOW_STATIC_AUDIT_2026-12-24.md) · [Roadmap](ROADMAP.md) · [Known Issues](KNOWN_ISSUES.md) · [Testing](TESTING.md).

---

## Status audit alur Room/Gameplay — 23 Desember 2026

**Audit full belum selesai.** Audit terarah menemukan sumber status `KUALIFIKASI GAGAL · MENUNGGU`: room waiting lama yang sudah kedaluwarsa masih dikembalikan oleh aksi `current`, sementara status kualifikasi historis masih dibaca Edge Function dan ditampilkan UI. Detail bukti Production (SELECT-only), dependensi source, model alur tunggal, dan gerbang verifikasi tercatat di [Audit Akar Masalah Room/Gameplay](ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23.md). Jangan menyebut gameplay stabil sebelum kontrak room disederhanakan secara kolektif dan browser E2E dua akun lulus.

## Status sinkronisasi Lounge/Waiting Room — 23 Desember 2026

Audit ini menjadi bagian dari status utama Grisan Universe dan harus dibaca bersama [Roadmap](ROADMAP.md), [Keputusan Arsitektur ADR-031](DECISIONS.md), [Known Issues](KNOWN_ISSUES.md), [Testing](TESTING.md), [Development Log](DEVELOPMENT_LOG.md), dan [audit rinci](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md).

- **Yang sudah terbukti:** trigger Production pada `racing_room_players` dan `racing_rooms` mengirim private `room_changed`; snapshot resmi tetap berasal dari `racing-lobby?action=get`. Tidak boleh menambahkan broadcast duplikat.
- **Temuan yang masih diselidiki:** dua penolakan `Unauthorized` pada private room topic; penyebabnya belum dibuktikan. Event beruntun berpotensi memicu beberapa request snapshot `getRoom`.
- **Pengukuran awal:** 11 event `room_changed` tersimpan pada 3 topik selama jendela 24 jam yang diperiksa. Angka ini bukan jumlah pesan billing karena jumlah penerima ikut dihitung; tidak ada bukti overload.
- **Keputusan:** pertahankan Supabase Realtime, private policy dan snapshot server. Tidak menambah vendor, polling berkala, tabel, migration, Edge Function, atau log per frame.
- **Pekerjaan berikutnya:** telusuri lifecycle session/token dan cleanup channel; setelah penyebab otorisasi jelas, coalesce refresh menjadi maksimal satu request aktif + satu susulan; pertahankan snapshot terakhir saat error; uji dua akun/perangkat dan ukur event/request/latency.
- **Gerbang rilis:** belum ada perubahan kode atau deploy Production untuk pekerjaan ini. Jangan menyatakan selesai sebelum uji dua akun, reconnect, dan regresi alur room → race → hasil lulus.

# STATUS TERKINI — 23 Desember 2026 (fondasi pengelola, klasemen Lounge, katalog game)

## Pengelola dan data Universe
- Panel peserta/kartu PIN tetap tersedia; route baru /admin/activity menampilkan rekap peserta, kelas/sekolah, poin, aktivitas, dan riwayat Grisan Circuit.
- Edge Function admin-player-management v7 ACTIVE, JWT tetap wajib; action activity-summary dibatasi role admin.
- Dashboard admin source: commit e41bfba56d69fc5a79dd970e4959b17eaacc7bc6; Main CI #486 SUCCESS; Vercel Production dpl_GCUyD9cvHThkien7sm1g9gZcnmPw READY.
- Source lanjutan pada main menambah klasemen Universe/sekolah/kelas di Lounge serta registry game HTML. Main CI #491 sedang berjalan saat status ini dicatat; source setelah commit e41bfba belum masuk Production.
- Audit tujuan, keputusan integrasi soal CBT, dan roadmap: [ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23](ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md).

# STATUS TERKINI — 23 Desember 2026 (HUD dan kontrol sentuh Grisan Circuit diperbaiki)

## Hub Game HTML mandiri — 23 Desember 2026
- Route baru `/games` berisi Dikejar Macan dan Charlie Sirkus 3D.
- HTML asli ditempatkan di `public/games/`; tombol kembali ke Hub Game ditambahkan.
- Navigasi Hub Game tersedia dari header Lounge, baik saat memilih room maupun berada di dalam room.
- Game tambahan berjalan mandiri dan belum menyimpan skor ke profil/leaderboard/riwayat.
- Audit dan batas integrasi: `docs/GAME_HUB_HTML_2026-12-23.md`.
- Main CI #481 SUCCESS; Code Archive #60 SUCCESS.
- Vercel Production `dpl_3B4fQH5Edr2VJN7BYBPvJdf5YeWx` READY.
- HTTP 200 terverifikasi untuk `/games`, kedua HTML game, dan `/lounge`; uji visual/play-through desktop dan HP masih pending.


Repository: `heins14/grisan-universe`. **Branch aktif satu-satunya: `main`**. PR #3 sudah menggabungkan pekerjaan branch audit; branch audit dibekukan.

### Pembaruan gameplay terbaru — 23 Desember 2026
- Audit membandingkan `game dikejar macan.html` dan `game sirkus .html` dengan scene aktif.
- HUD diperbaiki agar teks tidak putih di atas kartu putih; tap sisi kiri/kanan lintasan dan swipe mendukung steering; tombol arah layar dihapus, tombol jeda dipertahankan; obstacle dijauhkan dari gate.
- Source terbaru `5a5041c0481c50fb89548db1b3c72335c287299c`; Main CI #476 SUCCESS; Code Archive #46 SUCCESS.
- Vercel Production `dpl_CPJZb8jbUWtRABa4GxeuK7zVheSh` READY; `/racing` HTTP 200 dan petunjuk kontrol baru ter-render.
- Uji visual langsung HP/desktop dan E2E dua akun masih harus dilakukan.

### Tujuan produk
Grisan Universe adalah dunia permainan edukatif 3D yang game-first, bukan dashboard sekolah. Alur aktif: **Login → Lounge/Room → semua pemain SIAP → host mulai → posisi start acak otomatis → Grisan Circuit lima soal dari server → BOOST/kecepatan berdasarkan jawaban → finish/hasil → leaderboard dan riwayat**. Kualifikasi room terpisah dihapus. CBT sumber tetap terpisah dan read-only.

### Status source, backend, dan rilis
- Commit rilis aplikasi: `9ed7f2e79ec41fa9626fe186b4f3756a19764a06` (Lounge touchscreen + alur room tanpa kualifikasi). Commit terbaru `4ef0b64` hanya menyamakan nama file migration dengan versi Production.
- Supabase Production project `zkafqrtlobkelyaprncx`: **24/24 migration**; terbaru `20261223080807_simplify_room_start_without_qualification`.
- Edge Functions aktif dengan JWT verification: admin-player-management v6, leaderboard v7, **racing-game v12, racing-lobby v6**; semua ACTIVE dengan `verify_jwt=true`.
- Migration terbaru memperbaiki `leave_racing_room`: attempt qualification/race aktif ditutup sebagai failed saat pemain keluar; membership dihapus; host dipindahkan ke anggota tertua; room dihapus saat kosong.
- Main CI #472 SUCCESS (TypeScript + production build): [run](https://github.com/heins14/grisan-universe/actions/runs/51283405811).
- Database Migration CI #8 SUCCESS (seluruh migration dari database kosong): [run](https://github.com/heins14/grisan-universe/actions/runs/51282755331). CI #8 SUCCESS; nama migration sudah sama dengan versi Production.
- Code Archive #35 SUCCESS, artefak mencakup source room sederhana: [run dan artefak](https://github.com/heins14/grisan-universe/actions/runs/51283666820).
- Vercel Production READY: deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh`, commit `9ed7f2e`; alias [grisan-universe](https://grisan-universe-heins14-6684.vercel.app). Tidak ada preview deployment.
- Git-triggered Vercel deploy tetap dinonaktifkan di `vercel.json`; perubahan docs/archive tidak membuat deployment.

### Perubahan gameplay yang dirilis
- Senggolan kart dengan rival AI bersifat visual saja; tidak mengurangi nyawa/pelindung pemain.
- Rintangan lintasan mengurangi pelindung dengan cooldown. Pelindung habis **tidak** mengakhiri balapan atau menandai attempt gagal; lima soal tetap menjadi jalur penyelesaian.
- BOOST penuh aktif lima detik dengan kenaikan kecepatan yang lebih terasa, api knalpot, underglow, garis kecepatan, dan perubahan FOV kamera.
- Tombol **KELUAR ROOM** tersedia di layar balapan room aktif, bukan hanya Lounge. Keluar saat balapan menutup attempt sebagai belum selesai; riwayat tetap ada dan pemain dapat langsung mencari room teman.
- Tombol di Lounge diperjelas menjadi **KELUAR & GANTI ROOM**. Host yang keluar memindahkan kepemilikan ke anggota tertua; room kosong dihapus.
- Lounge diperbarui: roster dan chat menjadi dropdown (chat tertutup secara default); tombol gerak avatar mendukung sentuh tahan dengan pelepasan aman di HP, sementara keyboard desktop tetap tersedia.
- Kualifikasi room terpisah dihapus. Room baru dan room waiting aktif memakai posisi start acak; pemain cukup siap, host mulai, lalu seluruh anggota menerima event `room_changed` dan masuk ke balapan.
- Detail keputusan dan inspirasi desain: [GRISAN_CIRCUIT](GRISAN_CIRCUIT.md), [ADR](DECISIONS.md).

### Validasi yang masih terbuka
- Main CI #471, Supabase Functions CI #33, migration CI #7, migration Production 24/24, deployment Production, serta pemeriksaan HTTP 200 pada `/lounge` dan `/racing` berhasil.
- **Belum ada klaim lulus untuk uji browser dua pemain/perangkat maupun uji langsung dropdown dan kontrol sentuh pada HP.** Perlu verifikasi langsung: dua pemain siap dan host mulai, countdown bersama, lima soal/BOOST/finish, leave/host transfer/join room teman, dan riwayat attempt. Room lama yang sudah kedaluwarsa perlu ditinggalkan; buat room baru untuk mencoba alur terbaru.
- Uji desktop/ponsel dan kapasitas 5/10/15 pemain dilakukan setelah uji dua pemain stabil.
- CBT read-only tetap backlog; jangan mengalihkan fokus atau mengubah database CBT.

### Aturan kerja
1. Semua kode, migration, fungsi, dokumentasi dan arsip dikelola dari `main`.
2. Pertahankan alur produk dan satu ledger `racing_attempts`; jangan menambah sistem poin/attempt paralel.
3. Uji berurutan: solo → dua pemain → 5/10/15 pemain.
4. CI/build bukan pengganti browser E2E.
5. Production deploy hanya untuk perubahan aplikasi yang sudah selaras dengan backend; docs-only tidak memicu Vercel.
6. Perbarui arsip induk, roadmap, known issues, testing, changelog, dan Code Archive setelah perubahan bermakna.

Detail: [Roadmap](ROADMAP.md) · [Known Issues](KNOWN_ISSUES.md) · [Strategi Testing](TESTING.md) · [Implementasi Multiplayer](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md) · [Keputusan](DECISIONS.md) · [Sinkronisasi Production](PRODUCTION_SYNC_2026-12-23.md).

---

> Bagian setelah ringkasan ini adalah arsip historis. Pernyataan lama harus dibaca sesuai tanggalnya dan tidak menggantikan status terkini di atas.

# ARSIP INDUK PROYEK GRISAN UNIVERSE
## Educational Multiplayer World

- Versi: 3.6
- Diperbarui: 21 Desember 2026
- Status: Grisan Racing telah dipindahkan ke validasi server dan reward ledger. Perbaikan sintaks Racing sudah masuk; TypeScript check dan production build lulus pada GitHub Actions run `50736469305`. Workflow CI memakai placeholder khusus build; Vercel Production belum diperbarui dan SSO tetap aktif.
- Repository: https://github.com/heins14/grisan-universe

> Dokumen ini adalah sumber rujukan utama proyek. Semua dokumen turunan wajib ditautkan di bagian indeks.

## 1. Identitas dan tujuan
Nama produk yang digunakan pada antarmuka adalah **Grisan Universe**. Repository resmi kini bernama `grisan-universe` pada akun `heins14`; riwayat Git dipertahankan melalui pemindahan repository.

Grisan Universe adalah website permainan edukatif berbasis dunia virtual 3D. Pembelajaran, latihan soal, eksplorasi, misi, dan interaksi pemain menjadi bagian dari pengalaman bermain. Mini Universe berdiri sendiri, bukan pengganti atau modifikasi website CBT sumber.

### Game edukatif pertama — Dikejar Macan
Game runner hutan 3D dengan tiga lajur, petualang, Macan sebagai pengejar, rintangan prosedural, koin, dan lima pos kuis perkalian dan pembagian. Pemain memilih kelas 3–6; server membuat serta memeriksa soal sesuai kelas, menyimpan attempt privat, dan mencatat poin ke ledger Grisan.

## 2. Visi fitur
Akun dan profil pemain; avatar; lobby dan dunia virtual 3D; Battle Arena 1 lawan 1 atau tim dengan tantangan soal; Adventure World; XP, level, koin, lencana, inventory, item, leaderboard; emote dan chat dengan moderasi; panel admin.

Target awal pengujian adalah 20–100 pemain bersamaan. Ini target uji beban, bukan jaminan kapasitas sebelum pengujian.

## 3. Batas integrasi CBT
Repository CBT sumber: https://github.com/hasanaskari88/tka-platform

- CBT hanya menjadi sumber bank soal melalui API baca khusus.
- Repository, aplikasi, autentikasi, dan database Mini Universe terpisah.
- Tidak menulis aktivitas permainan ke database CBT.
- Password CBT tidak disalin ke Mini Universe.
- Soal disinkronkan secara terkontrol ke cache Mini Universe.
- Kunci jawaban tidak dikirim ke browser.
- Validasi jawaban, skor, XP, dan reward dilakukan di server Mini Universe.
- Beban akses CBT dibatasi; hindari polling terus-menerus dan retry tanpa batas.

Alur: CBT → API baca khusus → sinkronisasi terkontrol → cache soal Mini Universe → server permainan.

## 4. Temuan audit awal CBT
Data audit yang telah dilaporkan: 13 paket, 472 soal; 10 paket terbit dan 3 belum terbit. Jenis: multiple choice 351, complex multiple choice 63, true/false matrix 51, maze game 5, essay 2.

Catatan terbuka: struktur `correct_answers` perlu diperiksa; sebagian soal matriks belum memiliki properti `correct_val`; makna `correct_option` pada essay dan maze perlu ditelusuri; validator tiap jenis soal harus dipahami sebelum implementasi. Temuan ini berasal dari audit terdahulu yang dilaporkan, bukan pemeriksaan ulang pada sesi ini.

## 5. Arsitektur dan teknologi
Pendekatan awal: **Modular Monolith**. Fondasi kode saat ini memakai Next.js App Router, React, TypeScript, dan Tailwind CSS. Teknologi rencana berikutnya: Three.js / React Three Fiber, Supabase PostgreSQL dan Auth (proyek khusus Grisan sudah aktif), Vercel, API baca CBT, Cloudflare Workers dan Durable Objects untuk realtime pada fase lanjutan, serta Cloudflare R2 bila aset memerlukannya. Layanan tambahan hanya dipasang bila ada kebutuhan terukur; kuota dan biaya diverifikasi sebelum dipakai.

## 6. Modul utama
Account; Player Profile; Avatar; Learning; Game Engine; Battle Arena; Adventure World; Rewards; Inventory; Leaderboard; Social Interaction; Moderation; Admin.

## 7. Database dan rancangan data
**Status implementasi:** proyek Supabase `grisan-universe` aktif di region Singapore, project ref `zkafqrtlobkelyaprncx`, PostgreSQL 17.12. Migration `create_game_profiles`, penguncian hak tulis, dan `add_player_roles` telah diterapkan. Tabel `public.game_profiles` memakai RLS: pemain terautentikasi hanya dapat membaca profil miliknya; INSERT/DELETE tetap dicabut; UPDATE hanya diizinkan pada `display_name`, `avatar_key`, dan `updated_at` untuk baris miliknya. Username dan role tidak dapat diubah pemain. Satu pengguna Auth pengelola yang sudah ada kini memiliki profil role `admin`; akun pemain belum dibuat. Login dan profil dapat digunakan setelah sesi Auth berhasil.

`game_profiles`, `player_settings`, `avatars`, `player_progress`, `player_wallets`, `wallet_transactions`, `game_items`, `player_inventory`, `player_rewards`, `question_packages`, `question_cache`, `question_sync_logs`, `game_rooms`, `matches`, `match_players`, `game_answers`, `quests`, `quest_progress`, `admin_settings`, `moderation_logs`.

Tabel awal `public.game_profiles` sudah dibuat melalui migration dan dilindungi RLS. Tabel lain pada daftar di atas masih berupa rancangan; setiap tabel berikutnya harus melalui desain, review keamanan, dan migration.

## 8. Struktur repository saat ini
```text
mini-universe/
├── .github/workflows/ci.yml
├── app/
│   ├── components/
│   │   └── theme-picker.tsx
│   ├── login/
│   │   ├── actions.ts
│   │   └── page.tsx
│   ├── profile/
│   │   ├── actions.ts
│   │   └── page.tsx
│   ├── lounge/page.tsx
│   ├── register/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── src/
│   ├── lib/auth/player-login.ts
│   ├── lib/supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── proxy.ts
│   └── types/database.ts
├── supabase/migrations/
│   ├── 20261220132757_create_game_profiles.sql
│   ├── 20261220140500_lock_profile_writes_to_admin.sql
│   ├── 20261220140600_revoke_anonymous_profile_access.sql
│   └── 20261220140753_add_player_roles.sql
├── docs/
├── proxy.ts
├── .env.example
├── .gitignore
├── next.config.ts
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```
Helper Supabase SSR, halaman login kode pemain, halaman profil, dan migration awal sudah dibuat. Provisioning massal akun pemain tersedia melalui panel admin. Integrasi CBT dan fitur permainan akan berkembang secara bertahap.

## 9. Alur sistem rencana
**Pemain:** membuat akun Mini Universe → profil/avatar → lobby → memilih mode → bergabung room → menerima soal → server memvalidasi → server menghitung skor/reward → progres disimpan di database Mini Universe.

**Sinkronisasi soal:** admin/proses terjadwal memulai sinkronisasi → server mengakses API CBT dengan hak baca terbatas → data divalidasi dan dinormalisasi → cache diperbarui → log dicatat. Kunci jawaban hanya tersedia di server.

**Multiplayer:** pemain masuk room → layanan realtime mengelola room dan giliran → event permainan divalidasi → hasil dikirim ke backend → progres/reward disimpan secara konsisten.

## 10. Panel pengelola — prinsip UX
Panel admin memakai empat menu terpisah: Ringkasan (jumlah peserta/kelas dan akses cepat), Peserta (input massal, pencarian, penempatan kelas), Kelas (pembuatan dan daftar kelas), serta Kartu PIN (reset dan cetak ulang). Pengelola tidak perlu melihat semua formulir sekaligus. Fitur lanjutan seperti edit/arsip akun, laporan, pengaturan permainan, dan leaderboard belum dianggap tersedia sebelum implementasi dan pengujian.

## 11. Roadmap
- Fase 0: perencanaan, audit CBT, arsitektur, keamanan, dokumentasi.
- Fase 1: repository, Next.js, Supabase terpisah, login kode pemain, akun Auth admin pertama, panel admin dasar, dan profil dengan pengaturan nama/avatar tersedia; uji login browser dan provisioning akun pemain masih berjalan.
- Fase 2: profil, avatar, XP, level, koin, inventory.
- Fase 3: API baca CBT, sinkronisasi, cache, validator server.
- Fase 4: satu game edukatif dan reward.
- Fase 5: room realtime, Battle Arena, load test 20–100 pemain.
- Fase 6: Adventure World, event, leaderboard, sosial, moderasi, mode tambahan.

## 12. Indeks dokumentasi
| Dokumen | Tautan | Fungsi |
|---|---|---|
| README | [README](../README.md) | Pintu masuk repository |
| Deployment | [DEPLOYMENT](DEPLOYMENT.md) | Aturan deployment Production-first dan perlindungan akses |
| Arsip Induk | [PROJECT_MASTER](PROJECT_MASTER.md) | Rujukan utama |
| Panduan pengembangan | [DEVELOPMENT_SETUP](DEVELOPMENT_SETUP.md) | Cara kerja tanpa Codespaces dan CI |
| Keputusan | [DECISIONS](DECISIONS.md) | Keputusan dan alasan |
| Log Pengembangan | [DEVELOPMENT_LOG](DEVELOPMENT_LOG.md) | Riwayat sesi |
| Catatan Perubahan | [CHANGELOG](CHANGELOG.md) | Ringkasan perubahan |
| Arsitektur | [ARCHITECTURE](ARCHITECTURE.md) | Komponen dan alur |
| Database | [DATABASE](DATABASE.md) | Rancangan data |
| API | [API](API.md) | Kontrak integrasi |
| Keamanan | [SECURITY](SECURITY.md) | Perlindungan data |
| Pengujian | [TESTING](TESTING.md) | Strategi uji |
| Roadmap | [ROADMAP](ROADMAP.md) | Tahapan kerja |
| Masalah | [KNOWN_ISSUES](KNOWN_ISSUES.md) | Isu terbuka |
| Bootstrap Admin | [ADMIN_BOOTSTRAP](ADMIN_BOOTSTRAP.md) | Prosedur akun pengelola pertama dan batas keamanan |

## 12. Keputusan utama
ADR-001: Mini Universe terpisah dari CBT. ADR-002: database terpisah. ADR-003: CBT hanya sumber soal via akses baca. ADR-004: validasi jawaban dan reward di server. ADR-005: Modular Monolith. ADR-006: Next.js dan TypeScript. ADR-007: Supabase database utama dan proyek khusus Grisan sudah aktif. ADR-008: realtime ditambahkan pada fase khusus. ADR-009: bertahap dan memperhatikan biaya. ADR-010: dokumentasi bersama kode di GitHub. ADR-011: lingkup dijaga dan perubahan dicatat. ADR-012: repository tetap Public untuk saat ini; dapat ditinjau ulang. ADR-013: pengembangan aplikasi dilakukan langsung melalui GitHub, tanpa ketergantungan Codespaces; pemeriksaan otomatis dijalankan melalui GitHub Actions. ADR-014: pendekatan animasi awal adalah CSS Animation + Lottie; Rive ditunda dan bukan dependensi proyek saat ini. ADR-015: branch main menjadi satu-satunya jalur deployment Production; Preview deployment dinonaktifkan untuk menghindari deployment ganda; SSO tetap aktif.

## 13. Arah visual dan pengalaman pengguna

Nama produk pada UI diperbarui menjadi Grisan Universe. Sistem tema awal menyediakan empat pilihan palet yang dapat diganti pemain: Candy, Space, Jungle, dan Ocean. Pemisahan palet melalui token CSS dan komponen pemilih tema menjadi fondasi untuk penambahan tema serta aset animasi di masa mendatang. Pilihan tema saat ini bersifat sementara per sesi dan belum disimpan ke profil.

Homepage diarahkan ke gaya ceria, ramah anak, penuh warna, dan terasa seperti dunia petualangan: latar terang hangat, aksen pastel biru/merah muda/kuning/hijau, sudut membulat, tipografi tegas yang bersahabat, ilustrasi dunia/planet, serta kartu fitur yang ekspresif. Antarmuka harus tetap mudah dibaca, responsif, ringan, dan tidak terlalu ramai. Ini merupakan arah visual awal yang akan dievaluasi melalui Preview dan masukan pengguna. Arah animasi awal yang disetujui adalah **CSS Animation + Lottie**. CSS digunakan untuk gerakan dekorasi dunia, tombol, transisi, dan feedback visual sederhana. Lottie digunakan secara selektif untuk animasi siap pakai seperti ikon, hadiah, loading, dan karakter sederhana; runtime/komponen Lottie baru ditambahkan saat aset dan kebutuhan pertamanya tersedia. Aset harus diperiksa lisensi, ukuran, performa, aksesibilitas, dan dukungan reduced-motion. Rive pernah dipertimbangkan, tetapi berdasarkan keputusan 20 Desember 2026 tidak menjadi kebutuhan atau dependensi proyek saat ini. Three.js tetap direncanakan untuk dunia 3D pada fase berikutnya.

## 14. Catatan implementasi terbaru
Kode terbaru dari branch pengembangan disatukan ke main: homepage Grisan Universe, pemilih tema Candy/Space/Jungle/Ocean, serta animasi CSS ringan untuk bintang, awan, dan planet. Animasi menghormati prefers-reduced-motion; tidak ada runtime/dependensi animasi baru. Pemeriksaan CI run #40 pada kode pengembangan sebelumnya sukses untuk TypeScript dan production build. Perubahan strategi deployment dicatat pada ADR-015 dan DEPLOYMENT.md. Verifikasi akhir: GitHub Actions run #54 sukses untuk TypeScript dan production build. Deployment Production `dpl_CxAixLE1jPBRB2sWL9oy2xnVdcpC` berstatus READY. Vercel SSO Protection tetap aktif untuk semua target. Ignored Build Step sudah dihapus; perubahan dokumentasi saja dapat memicu Production deployment.

## 15. Model deployment
Branch main adalah jalur rilis tunggal ke Vercel Production. Preview deployment otomatis dinonaktifkan untuk menghindari biaya/deploy ganda. GitHub Actions tetap menjalankan typecheck dan production build. SSO Protection dipertahankan untuk semua target sampai pengguna secara terpisah menyetujui peluncuran publik. Setiap commit main, termasuk docs-only, dapat memicu Production deployment. Detail ada di DEPLOYMENT.md.

## 16. Aturan pengembangan
Setiap sesi: baca arsip dan status; pilih satu pekerjaan; implementasikan; uji; catat file, alasan, hasil, dan kendala; perbarui dokumen; tautkan dokumen baru di indeks; tentukan satu langkah berikutnya. Keputusan lama tidak dihapus, tetapi ditandai direvisi/digantikan beserta alasan. Ide baru masuk daftar rencana dan tidak otomatis mengubah pekerjaan aktif.

---
Dokumen ini merupakan sumber rujukan utama seluruh pengembangan Mini Universe.


## 17. Database dan koneksi Supabase — 20 Desember 2026
Proyek `grisan-universe` dibuat khusus untuk aplikasi Grisan Universe pada organisasi Heins14, region Singapore, project ref `zkafqrtlobkelyaprncx`. Proyek berstatus ACTIVE_HEALTHY dan memakai PostgreSQL 17.12. Migration `20261220132757_create_game_profiles` membuat tabel `public.game_profiles`; RLS aktif dan policy membatasi akses hanya ke profil pengguna yang terautentikasi. Pemeriksaan Security, Performance, dan Health tidak melaporkan temuan warning/critical. URL dan publishable key ditambahkan ke environment Vercel untuk Production dan Development; tidak ada secret key di repository. UI login kode pemain dan profil dasar telah dibuat. Kode pemain dipetakan server-side ke identifier email internal domain `.invalid` agar siswa tidak perlu email pribadi; akun hanya dibuat oleh admin dan tidak ada pendaftaran mandiri. Provisioning akun dan uji login nyata belum selesai. Rincian ada di [DATABASE](DATABASE.md), [SECURITY](SECURITY.md), [DEVELOPMENT_LOG](DEVELOPMENT_LOG.md), dan [CHANGELOG](CHANGELOG.md).


## 18. Login kode pemain dan penguncian profil — 20 Desember 2026
Halaman `/login` menerima kode pemain + password. Server mengubah kode menjadi identifier Auth internal `<kode>@players.grisan.invalid`; email pribadi siswa tidak diminta dan password tetap dikelola Supabase Auth. Halaman `/profile` memverifikasi JWT melalui `getClaims()`, lalu membaca profil berdasarkan subject pengguna yang terverifikasi. Halaman profil bersifat dinamis agar tidak mencoba mengakses Supabase saat static prerender.

Migration pengamanan tambahan:
- `20261220140500_lock_profile_writes_to_admin.sql`: mencabut INSERT, UPDATE, DELETE dari anon/authenticated; grant SELECT saja untuk authenticated; menghapus policy insert/update pemain.
- `20261220140600_revoke_anonymous_profile_access.sql`: mencabut seluruh privilege anon pada tabel profil.

Verifikasi SQL: authenticated SELECT=true, INSERT=false, UPDATE=false; anon SELECT=false; satu policy SELECT kepemilikan tetap aktif; RLS aktif. Security checks tidak melaporkan warning. CI run #61 sukses untuk TypeScript dan production build; Vercel deployment `dpl_9nLrX3KcLDg498b3JA2TLSaB6xgR` READY. SSO tetap aktif, sehingga ini belum merupakan peluncuran publik. Akun uji belum dibuat; login nyata dan provisioning admin masih harus diuji.


## 19. Role dan panel pengelola — 20 Desember 2026
Migration `20261220140753_add_player_roles` menambahkan `game_profiles.role` dengan nilai terbatas `player` atau `admin`, default `player`. Hak tulis tabel tetap dicabut dari role anon dan authenticated; pemain tidak dapat menaikkan perannya sendiri. Route `/admin` memverifikasi session claims dan membaca role profil milik pengguna dari server. Profil admin menampilkan tautan ke panel. Panel saat ini adalah fondasi terproteksi, belum menyediakan CRUD akun.

Panduan pembuatan pengelola pertama ada di [ADMIN_BOOTSTRAP.md](ADMIN_BOOTSTRAP.md). Akun Auth internal `admin@players.grisan.invalid` sudah dibuat dengan email terkonfirmasi dan profil `username=admin`, `role=admin`, `avatar_key=explorer-01` berhasil dipasangkan. Password dan UUID tidak dicatat di arsip. Login/logout dan akses panel tetap harus diuji melalui browser.


## Pembaruan 20 Desember 2026 — Mode tamu untuk prototipe

- Pengguna menyetujui penyederhanaan tahap awal: pengunjung dapat mencoba permainan tanpa membuat akun atau memasukkan password.
- Homepage kini mengarahkan tombol utama ke `/play`; halaman login tetap tersedia sebagai jalur akun pemain, tetapi bukan syarat mencoba demo.
- `/play` berisi demo kuis singkat tiga pertanyaan dengan umpan balik dan skor langsung. Skor belum disimpan dan soal merupakan konten demo, bukan bank soal CBT.
- `/admin` tetap mewajibkan autentikasi dan pemeriksaan role admin di server. Tidak ada akses admin tanpa password.
- Vercel SSO Protection tetap aktif; mode tamu pada aplikasi tidak dengan sendirinya membuat deployment dapat diakses publik.
- Tidak ada perubahan database Supabase maupun repository/database CBT.


## 20 Desember 2026 — Universe Lounge sebagai pusat dunia

**Koreksi arah produk:** demo `/play` sebelumnya masih berupa kuis mandiri dan belum mewakili pengalaman Universe. Homepage kini mengarahkan pemain ke `/lounge`, bukan langsung ke kuis.

**Fondasi Lounge:** area sambutan World 001 dengan avatar Explorer; status level/XP/koin contoh; pilihan Battle Arena, Adventure World, dan Koleksi & Hadiah; panel misi awal dan area komunitas; tampilan responsif dengan empat tema. Battle Arena membuka demo `/play` dan kembali ke Lounge.

**Batas prototipe:** Lounge saat ini merupakan hub antarmuka 2D, belum dunia 3D, belum ada pemain online sungguhan, chat, room multiplayer, avatar tersimpan, XP/koin persisten, atau progres tersimpan. Angka status adalah placeholder. SSO Vercel tetap aktif; login pemain tidak diwajibkan untuk demo, tetapi panel admin tetap terlindungi.

**Langkah berikutnya:** verifikasi CI dan deployment, lalu tinjau Lounge di desktop/ponsel. Berikutnya fokus pada identitas avatar dan progres demo sebelum integrasi soal CBT baca-saja.

## 20 Desember 2026 — Penyederhanaan Lounge dan alur akun (versi 2.9)

Lounge disederhanakan menjadi ruang berkumpul yang lebih lapang: sapaan, ilustrasi lounge, satu tombol masuk, dan satu tujuan permainan aktif (Battle Arena demo). Kartu-kartu status/fitur yang sebelumnya membuat halaman terasa seperti dashboard dihapus. Tautan info pendaftaran tersedia, tetapi menjelaskan bahwa pendaftaran mandiri ditutup.

**Koreksi status akun setelah pemeriksaan database:** Auth sudah memiliki satu pengguna internal pengelola yang terkonfirmasi, tetapi tabel `game_profiles` ternyata kosong. Profil admin kemudian dipasangkan pada pengguna Auth tersebut; tidak dibuat akun Auth admin kedua. Karena akun admin sudah ada, halaman `/register` hanya menyampaikan bahwa pendaftaran mandiri ditutup dan mengarahkan ke login. Akun pemain nantinya dibuat oleh admin melalui jalur provisioning terproteksi.

Halaman `/profile` kini memungkinkan pengguna mengubah nama tampilan dan memilih avatar. Migration `20261220143759_allow_safe_profile_edits.sql` membatasi hak UPDATE ke kolom `display_name`, `avatar_key`, dan `updated_at` dengan policy kepemilikan. Username dan role tetap tidak dapat diubah pemain. Password admin tidak diubah.

Dokumen turunan yang diperbarui: README, DEVELOPMENT_LOG, CHANGELOG, ROADMAP, DATABASE, SECURITY, ADMIN_BOOTSTRAP, dan KNOWN_ISSUES. Database CBT tidak disentuh. Vercel SSO tetap aktif.

## Pembaruan 21 Desember 2026 — Pengelolaan akun pemain

Panel `/admin` kini menyediakan pembuatan akun pemain, daftar pemain, dan pengaturan ulang password. Proses sensitif dijalankan melalui Supabase Edge Function `admin-player-management` yang memverifikasi JWT dan role admin pada setiap request. Service-role key tetap berada di runtime Edge Function. Pendaftaran publik, pembuatan admin, perubahan role, dan penghapusan akun tidak disediakan.

Berkas implementasi: `app/admin/player-manager.tsx`, `app/admin/page.tsx`, `supabase/functions/admin-player-management/index.ts`, serta styling di `app/globals.css`.

Dokumentasi terkait: [Kontrak API](API.md), [Keamanan](SECURITY.md), [Roadmap](ROADMAP.md), [Masalah Diketahui](KNOWN_ISSUES.md), [Log Pengembangan](DEVELOPMENT_LOG.md), dan [Catatan Perubahan](CHANGELOG.md).

Status verifikasi 21 Desember 2026: CI run `50696165769` sukses pada TypeScript check dan production build; deployment Production commit `b366e7e487e16640ac51d94023abbe0f74261d6e` berstatus READY. Edge Function aktif dengan verifikasi JWT. Uji browser oleh pengelola, pembuatan akun uji, cetak kartu, dan uji akses role player masih pending.


## 20. Kartu login pemain dan pemulihan akses
Panel admin membuat password sementara otomatis saat akun dibuat. Kredensial ditampilkan satu kali dalam kartu login yang dapat dicetak (A6). Jika pemain lupa password atau kartu hilang, admin melakukan reset untuk membuat password baru dan mencetak kartu pengganti. Password lama tidak dapat dipulihkan karena tidak disimpan sebagai teks biasa. Password sementara tidak disimpan di database, daftar pemain, log, atau arsip. Edge Function versi 2 telah aktif dengan verifikasi JWT; pengujian browser/printer dan login hasil kartu masih pending.


## Pembaruan 21 Desember 2026 — Perbaikan tampilan panel pengelola

Panel Kelola Pemain telah dibuat pada route `/admin`, termasuk formulir tambah pemain, daftar pemain, reset password, dan kartu login cetak. Alasan halaman belum terlihat adalah build Vercel sebelumnya gagal karena TypeScript Next.js ikut memeriksa file Supabase Edge Function yang menggunakan runtime Deno. `tsconfig.json` kini mengecualikan `supabase/functions` dari pemeriksaan TypeScript aplikasi; Edge Function tetap berada di Supabase.

Kartu login menampilkan kode pemain dan password sementara satu kali saat akun dibuat atau password direset. Password tidak disimpan dalam bentuk plaintext. Jika kartu hilang, admin melakukan reset untuk mencetak kartu baru; kartu lama tidak berlaku.

**Status saat pembaruan:** perbaikan sudah dikirim ke branch `main`; CI dan deployment terbaru masih harus diverifikasi. Belum boleh menganggap halaman sudah bisa dibuka sampai deployment berstatus READY. Setelah itu, admin menguji `/admin`, membuat satu akun uji, dan memverifikasi login serta akses role player.


## Pembaruan panel pengelola — 21 Desember 2026
Penyebab daftar pemain gagal dimuat telah ditemukan pada ekstraksi header Bearer di Edge Function dan diperbaiki. Panel kini menerima daftar pemain massal (maksimal 100 baris, format `kode | nama`), menampilkan baris gagal secara terpisah, menyediakan pencarian, reset password, dan cetak kartu login massal pada A4. Password tidak disimpan; hasil hanya tampil sekali. Edge Function versi 3 ACTIVE. CI, deployment, serta uji browser masih menunggu.


## Pembaruan kelas dan rekam jejak — 21 Desember 2026
- Database sekarang memiliki `game_classes` (nama sekolah + kelas), relasi `game_profiles.class_id`, dan `player_point_events` sebagai ledger poin append-only.
- Panel admin versi terbaru membuat kelas, menempatkan akun lama, dan membuat batch pemain pada kelas pilihan. PIN akun siswa 8 digit numerik; kredensial admin tidak diubah.
- Profil pemain menampilkan kelas, total poin dari seluruh event, dan riwayat poin pribadi.
- Peringkat kelas/global/sekolah direncanakan dari ledger yang sama setelah game pertama mulai mencatat poin. Belum ada event poin, jadi leaderboard belum diaktifkan.


Verifikasi rilis kelas/poin: Supabase migrations `20261221003807` dan `20261221004045` diterapkan; Edge Function admin v4 ACTIVE; tipe database TypeScript disinkronkan; Vercel Production deployment `dpl_24HaJ2g6ck2D5tApoGeQLrhGvvxw` READY. Build melewati TypeScript dan kompilasi Next.js. GitHub Actions untuk commit terkait dibatalkan karena commit berikutnya masuk saat workflow berjalan.

Arsip desain poin dan peringkat: [SCORING_AND_LEADERBOARD.md](SCORING_AND_LEADERBOARD.md).


## Status verifikasi terbaru — 21 Desember 2026
Commit penyederhanaan panel admin `d557190` gagal pada pemeriksaan TypeScript karena pemisah baris JSX tersimpan sebagai teks literal. Perbaikan dilakukan pada commit `845260d80fd989646006f946768f5120eca33004`. CI untuk commit perbaikan belum tersedia saat arsip ini diperbarui; jangan menganggap build atau deployment telah lulus. Tidak ada perubahan database atau deployment pada perbaikan tersebut.


Status panel admin: setelah pemeriksaan CI menemukan dua kesalahan JSX lanjutan, pemisah kondisi tab dan penutup kondisi tab Kartu PIN diperbaiki pada commit `9e86ae9f3b3679c7900842d88dd3ffe70d6bf03e`. Verifikasi TypeScript dan production build untuk commit ini masih menunggu.


## Penyempurnaan pengelolaan peserta — 21 Desember 2026
CI untuk perbaikan tab admin lulus (TypeScript dan production build), dan Vercel Production berstatus READY. Edge Function admin versi 5 ACTIVE menambahkan aksi aman `update-player-name`; panel Peserta menyediakan tombol Edit nama. Perubahan hanya menyentuh nama tampilan, tidak mengubah identitas login atau riwayat poin. Commit UI terbaru perlu diverifikasi CI dan deployment.


## 21 Desember 2026 — Lounge 3D-style dan game pertama Grisan Racing

- Lounge diperbarui menjadi hub sosial bergaya dunia kartun 3D: pulau, avatar ilustratif, portal, dan pilihan tujuan. Visual ini dibuat dengan CSS 3D ringan; belum merupakan scene WebGL/Three.js dan belum menampilkan pemain online sungguhan.
- Menambahkan `/racing` sebagai game pertama: balapan solo dengan 8 soal acak perkalian/pembagian dasar faktor 1–10, hasil maksimal 100. Jawaban benar menambah BOOST; bonus lebih besar untuk jawaban lebih cepat. Jawaban salah tidak memberi BOOST.
- Bank soal matematika ini merupakan bank lokal yang dibangkitkan dari aturan aritmetika sederhana, bukan bank soal CBT. Game belum menyimpan skor/poin dan belum memengaruhi leaderboard.
- Alur aman yang dipertahankan: CBT tetap tidak diubah; integrasi CBT kelak harus melalui endpoint baca khusus dan evaluator server-side agar kunci jawaban tidak dikirim ke browser.
- Verifikasi awal UI: GitHub Actions run `50732254962` untuk perubahan admin sebelumnya sukses; rangkaian perubahan game ini perlu CI tersendiri. Tidak ditemukan deployment Vercel untuk commit UI admin sebelumnya; deployment game juga belum diklaim tayang.


## 21 Desember 2026 — Server-side Racing dan poin akun

- CI untuk Lounge/Racing UI awal lulus pada run `50733254370` (TypeScript dan production build).
- Dibuat tabel privat `public.racing_attempts` untuk menyimpan ronde, pertanyaan aktif, jumlah benar, boost, dan status. RLS aktif; akses `anon` dan `authenticated` dicabut; hanya `service_role` yang dapat mengakses.
- Edge Function `racing-game` aktif versi 1 dengan `verify_jwt=true`. Fungsi memverifikasi sesi dan role pemain, membuat soal di server, memeriksa jawaban di server, mencegah pengiriman ulang ronde melalui conditional update, dan menulis reward ke `player_point_events` dengan `reference_key` unik.
- Halaman `/racing` sekarang membutuhkan login; kunci jawaban tidak dikirim ke browser. Delapan soal perkalian/pembagian dasar operand 1–10, hasil maksimal 100. Poin akhir: 10 per jawaban benar ditambah bonus kecepatan dari boost (maksimal 10 tambahan).
- Hasil hanya ditambahkan untuk attempt selesai. Reward memakai idempotency key `racing:<attempt-id>`. Tidak ada data pemain uji yang dibuat.
- Integrasi bank soal CBT belum dilakukan; soal matematika dibuat oleh Edge Function Grisan sendiri. Repo/database CBT tetap tidak disentuh.
- Perubahan UI dan server ini masih menunggu CI terbaru; tidak ada klaim deployment Vercel. SSO tetap aktif.


### Pemeriksaan keamanan Racing (21 Desember 2026)
- Edge Function `racing-game` diperbarui ke versi 2; validasi sekarang memastikan pilihan jawaban yang dikirim termasuk opsi yang diterbitkan server.
- Verifikasi SQL: RLS pada `racing_attempts` aktif; hak SELECT anon dan authenticated = false; hak SELECT service_role = true.
- Supabase Security Advisor memberi INFO `rls_enabled_no_policy` untuk `racing_attempts`. Ini disengaja: tidak ada akses langsung klien; hanya service role di Edge Function. Advisor juga mengingatkan Leaked Password Protection masih nonaktif (pengaturan Auth yang sudah ada, belum diubah).


## Catatan verifikasi terbaru — 21 Desember 2026
- Kesalahan pemisah baris literal pada `app/racing/page.tsx` diperbaiki pada commit `c3290abebb955d839f19b4de23b043a2e72d321d`.
- TypeScript check untuk commit tersebut lulus. Production build berhenti saat prerender `/racing` karena environment Supabase tidak tersedia di runner CI, bukan karena error kompilasi.
- Workflow CI diperbarui pada commit `08e70929e7440549abf58a5a5661d3a6a9675728`: build memakai URL/key placeholder khusus CI dan perubahan dokumentasi tidak memicu workflow.
- Hasil workflow run `50736469305` masih perlu diperiksa sebelum menyatakan build lulus. Tidak ada deployment Vercel baru; SSO tetap aktif.


**Verifikasi akhir CI — 21 Desember 2026:** GitHub Actions run `50736469305` selesai sukses. Setup Node, instalasi dependensi, TypeScript check, dan production build seluruhnya berhasil pada commit workflow `08e70929e7440549abf58a5a5661d3a6a9675728`. Tidak ada deployment Vercel baru.


## Papan peringkat — implementasi awal 21 Desember 2026
- Route `/leaderboard` menampilkan peringkat Global, Kelas saya, dan Sekolah saya.
- Lounge memiliki portal ke papan peringkat.
- Edge Function `leaderboard` membaca ledger melalui service role setelah memverifikasi JWT dan role pemain.
- Browser hanya menerima nama tampilan, kelas/sekolah, poin, dan nomor peringkat; tidak menerima UUID, PIN, email, atau data kunci jawaban.
- Fungsi aktif versi 2 dengan `verify_jwt=true`; uji fungsional masih menunggu akun pemain nyata.

**Verifikasi papan peringkat:** GitHub Actions run `50736870155` sukses (TypeScript dan production build). Supabase Edge Function `leaderboard` versi 2 ACTIVE dengan JWT verification. Belum ada deployment Vercel baru; SSO tetap aktif.


## Admin bermain langsung — 21 Desember 2026
- Akun admin sekarang dapat mencoba Grisan Racing tanpa berganti role atau akun.
- Hasil attempt dan poin dicatat pada profil admin sendiri.
- Leaderboard global mencakup profil admin dan pemain. Scope kelas/sekolah tetap mengikuti kelas/sekolah yang terpasang pada akun.
- Edge Function `racing-game` versi 3 ACTIVE dan `leaderboard` versi 3 ACTIVE, keduanya `verify_jwt=true`.
- CI halaman admin-play masih perlu diverifikasi; Vercel Production belum diubah.

**Verifikasi akhir admin-play — 21 Desember 2026:** CI run `50738464484` sukses (TypeScript check dan production build). Fungsi Supabase `racing-game` v3 dan `leaderboard` v3 ACTIVE, keduanya JWT verification aktif. Profil admin terverifikasi tersedia; saat ini belum memiliki kelas. Belum ada deployment Vercel, jadi perubahan UI belum tampak di Production.


## Pembaruan leaderboard multi-mode — 21 Desember 2026
Papan peringkat tidak lagi menganggap semua permainan memiliki ukuran keberhasilan yang sama. Total poin menjadi ringkasan lintas permainan, sedangkan tiap game memiliki papan khusus sesuai metriknya. Grisan Racing saat ini menilai akurasi terlebih dahulu, kemudian BOOST dari kecepatan menjawab, lalu durasi total. Time Attack dan Point Battle baru diaktifkan setelah game masing-masing tersedia dan metriknya tervalidasi.


## Peralihan visual ke Three.js — 21 Desember 2026
CSS 3D-style pada Lounge dan Racing diganti dengan scene **Three.js/WebGL**. Lounge memakai pulau low-poly, pepohonan, portal, avatar sederhana, awan, dan gerakan idle. Racing memakai lintasan melingkar 3D, kart low-poly, roda berputar, dan kecepatan putaran yang mengikuti BOOST. Geometri dibuat langsung di kode untuk menjaga beban aset rendah. Login, soal, validasi server, ledger poin, dan leaderboard tidak diubah. Build CI dan uji perangkat masih harus diverifikasi; deployment Production tidak diklaim.


### Verifikasi migrasi Three.js — 21 Desember 2026
- CI run `50755270741` lulus penuh setelah perbaikan tipe `@types/three` dan urutan inisialisasi kart.
- Deployment otomatis pertama gagal TypeScript, kemudian diperbaiki. Percobaan rilis ulang Production ditolak Vercel karena kuota API harian (`api-deployments-free-per-day`, retry 86400 detik).
- Kode Three.js sudah berada di `main`; belum ada deployment READY yang memuatnya dan belum ada uji browser/perangkat.


## 16. Status Dikejar Macan — 21 Desember 2026
- Source game runner, pemilihan kelas 3–6, lima soal perkalian server-side, UI leaderboard lima soal, dan dokumentasi sudah berada di `main`.
- Edge Function `racing-game` v6 dan `leaderboard` v5 ACTIVE; keduanya tetap `verify_jwt=true`.
- GitHub Actions run `50761542504` dan `50761632666` lulus untuk TypeScript check dan production build.
- Vercel belum membuat deployment untuk commit `68a29d363298ed3434a1040ca346b1b18225e7dc`; Production yang terverifikasi masih commit `1cdc89c37efb0a50e0ed1553bb3e3d9722ab33c0`. Jangan menyebut fitur baru sudah live sebelum deployment READY.
- Sudah dibuat: collision dan 3 nyawa, swipe gesture, jump/slide, gerbang finish 3D dasar. Belum selesai: Web Audio, animasi kemenangan penuh, dan uji visual perangkat nyata.

 
 ## Status mekanik Dikejar Macan — 21 Desember 2026
 Game runner sekarang memiliki tiga nyawa, collision rintangan, lompat dan merunduk, koin, kontrol swipe/keyboard/tombol, jeda saat kuis, serta gerbang finish 3D. Lima soal perkalian dan validasi jawaban tetap di server. Koin adalah skor visual sesi dan belum ditambahkan ke ledger akun; poin akun tetap dihitung oleh Edge Function dari jawaban benar dan BOOST. Attempt yang game over diberi status failed dan tidak masuk leaderboard.
 

## Status perbaikan mekanik — commit f4c2c4a
Source runner dan dokumentasi perbaikan sudah berada di `main` pada commit `700e8c495b25f98f5554e1a8719cbbdfde2a2a73`. GitHub Actions run `50763015311` SUCCESS untuk TypeScript check dan production build. Deployment sebelumnya untuk commit b49eabd gagal karena ekspresi kontrol lajur yang sudah diperbaiki. Vercel belum membuat deployment untuk commit terbaru; Production masih pada deployment lama. Jangan anggap Production sudah diperbarui sebelum deployment terbaru READY.

## Sinkronisasi repository dan rilis — 21 Desember 2026
- Repository resmi dan branch utama: `heins14/grisan-universe` / `main`.
- Aplikasi GitHub ChatGPT telah terpasang pada akun pemilik repository `heins14`; commit dokumentasi pertama berhasil dibuat setelah pemasangan.
- Vercel project tunggal `grisan-universe`, ID `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`, telah terhubung ke `heins14/grisan-universe` pada branch `main`.
- Commit README `6606d20` berhasil dideploy READY sebagai `dpl_F4JTtLvJGPWcrjnR8AMZ8MjbGBrH`.
- Pembaruan arsip pada commit `229e1527dd2363905a3b8bfb1c60775c656848f8` juga berhasil dideploy READY sebagai `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB`.
- CI run `50763015311` untuk kode game pada commit `700e8c4` lulus TypeScript dan production build.
- SSO Protection tetap aktif; Preview otomatis tetap nonaktif. Tidak membuat project Vercel baru atau deployment manual.


## Verifikasi akhir sinkronisasi — 21 Desember 2026
- Deployment Production `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` berstatus READY dan memakai commit `229e1527dd2363905a3b8bfb1c60775c656848f8` dari `heins14/grisan-universe` / `main`.
- Build Vercel berhasil melewati kompilasi Next.js, TypeScript, pembuatan halaman statis, dan deployment output.
- Alias Production yang masih terpasang: `mini-universe.vercel.app` (alias lama), `grisan-universe-heins14-6684.vercel.app`, dan `grisan-universe-git-main-heins14-6684.vercel.app`.
- SSO Protection aktif. Domain publik atau penghapusan alias lama tidak dilakukan.


## 21. Status kerja terbaru — 21 Desember 2026
Perbaikan terbaru pada `/leaderboard` membuat tombol “Coba lagi” benar-benar memicu ulang pemuatan sesi dan data. Perubahan hanya pada UI client; tidak mengubah database, Edge Function, ledger poin, maupun aturan ranking. Commit kode: `ed56de29d617a5511e1f7c1a7622d8e5a013f476`. Hasil GitHub Actions dan pengujian browser masih harus diverifikasi. Deployment Production terakhir yang telah diverifikasi tetap bersumber dari commit `229e1527dd2363905a3b8bfb1c60775c656848f8`; jangan menyatakan perbaikan terbaru sudah tayang sebelum deployment READY baru terkonfirmasi.

**Fokus berikutnya:** selesaikan verifikasi CI, lalu uji alur login, game Dikejar Macan, pencatatan poin, dan leaderboard menggunakan akun nyata yang telah tersedia. Setelah itu prioritaskan integrasi soal CBT melalui API baca khusus. Tidak membuat akun uji, tidak menulis ke database CBT, dan tidak mengaktifkan multiplayer sebelum fondasi solo stabil.


### Verifikasi perbaikan leaderboard — 21 Desember 2026
GitHub Actions run `50769624582` SUCCESS pada commit `ed56de29d617a5511e1f7c1a7622d8e5a013f476` untuk TypeScript check dan production build. Vercel belum menemukan deployment Production untuk SHA tersebut. Deployment READY terakhir tetap `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` dari source SHA `229e1527dd2363905a3b8bfb1c60775c656848f8`. SSO aktif; tidak ada deployment manual.


## Sinkronisasi kode Racing — 21 Desember 2026
Audit menemukan sumber `racing-game` pada repository sempat tertinggal dari Edge Function aktif. File GitHub kini disamakan dengan source Edge Function Supabase versi 6 pada commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1`. Perilaku server aktif yang dikonfirmasi: lima ronde per sesi; tingkat perkalian berdasarkan kelas (kelas 3: 1–5, kelas 4: 1–10, kelas 5: 1–12, kelas 6: 2–15); attempt diberi status `failed` saat pemain kehabisan nyawa. Fungsi tidak perlu dideploy ulang karena perilaku tersebut sudah aktif di Supabase. CI dan uji browser tetap harus diverifikasi. Jangan menyamakan status CI dengan uji end-to-end.


### Status verifikasi dan rilis Racing — 21 Desember 2026
Vercel Production deployment `dpl_9BDVjpA6KvAC1bGZjbcEdeiLMvK3` READY untuk source commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1`. GitHub Actions run `50771100110`: TypeScript check dan production build sukses; keseluruhan run masih tertahan pada cleanup runner dan belum berstatus completed. Supabase Edge Function `racing-game` ACTIVE versi 6; repository sudah disamakan dengan source aktif. SSO tetap aktif.


### Koreksi pengalaman kuis fullscreen — 21 Desember 2026
Soal kuis yang sebelumnya berada di bawah scene dinilai tidak wajar untuk runner dan memaksa pemain menggulir halaman. Perbaikan UI sekarang membuat mode bermain fullscreen: scene Three.js menjadi latar utama selebar/ setinggi viewport, HUD berada di atas, dan soal tampil sebagai popup di tengah scene. Layout responsif untuk desktop dan HP. Ini perubahan presentasi saja, tanpa mengubah alur server, autentikasi, attempt, atau ledger poin.

Commit: 8c3c698450ef4a8f3f157b09ddc522ba51552cd7 dan 45c9df20b5ca7330066617efa7c1287413cc53ed. CI run 50772719346 masih QUEUED dan deployment Production belum ditemukan pada saat catatan dibuat. Uji browser masih wajib dilakukan setelah deployment READY; jangan menyatakan perbaikan sudah tayang sebelum verifikasi tersebut selesai.


## Koreksi arah Lounge — 21 Desember 2026
Keputusan produk diperbarui berdasarkan masukan pengguna: Lounge sebelumnya terlalu menyerupai landing page/dashboard dengan kartu-kartu tujuan yang tidak diperlukan dan avatar 3D contoh yang memberi kesan palsu seolah pemain lain sedang hadir. Arah tersebut dibatalkan. Lounge dibangun ulang sebagai satu layar waiting room fullscreen: satu scene 3D sebagai ruang, indikator jumlah pemain online, daftar pemain yang benar-benar terhubung, identitas/avatar pemain, dan satu tombol untuk mulai bermain. Tidak ada katalog kartu, statistik dekoratif, promosi, atau teks penjelasan panjang.

Implementasi awal: route /lounge kini memakai Supabase Realtime Presence pada channel grisan-lounge-main untuk menampilkan pemain yang sedang online; hanya nama tampilan dan avatar yang dibagikan dalam payload presence. Scene 3D dekoratif avatar palsu dihapus. Tombol mulai mengarah ke /racing yang masih menjadi mode permainan pertama. Ini adalah waiting room online bersama, belum room privat dengan kode, belum start serentak/host countdown, dan belum sinkronisasi gerakan avatar 3D. Jangan mengklaim fitur tersebut tersedia sampai dibangun dan diuji. Perubahan ini tidak mengubah sistem login, attempt, soal, atau ledger poin.

Commit implementasi: room c65c9af732ed791c3ff6cc7c186e032abf79891c; page f9ecc3f6c36ca83ee5a0cb6cc4669875f4aa0944; scene af78c35b3b99d6d56af3bfeab78adc35c4e3b428; CSS f91e7b8b6f425ee8ee037475878aec0105d8bd94. CI dan deployment belum terverifikasi saat catatan dibuat. Wajib cek build, koneksi Presence, cleanup channel saat keluar, dan tampilan fullscreen di browser sebelum menyatakan siap. Vercel SSO tetap aktif.


## Koreksi status Lounge — 21 Desember 2026
Arah final Lounge adalah waiting room online fullscreen yang sederhana. Scene 3D menerima Presence pemain aktual dan menampilkan avatar 3D sederhana; panel nama tetap ringkas dan satu CTA mengarah ke Racing. Judul dekoratif dan sapaan tambahan dihapus.

Batas implementasi: ini ruang tunggu online bersama, belum room privat, host/ready/countdown, start serentak, atau sinkronisasi gerakan selama balapan. Tombol mulai masih membuka Racing pada tiap klien. Multiplayer balapan penuh belum tersedia. Tidak ada tabel baru, akun uji, atau perubahan ke CBT/ledger.

Kode: scene 617e6f3, route 45a1b5b, lifecycle fix 2f5a7e4. CI pembersihan placeholder sukses pada run 50774626213; CI avatar terbaru dan deployment Production belum terverifikasi. SSO tetap aktif.


## Koreksi verifikasi Lounge — 21 Desember 2026
CI GitHub Actions run `50775351350` untuk commit avatar 3D `2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0` selesai **SUCCESS**; langkah TypeScript check dan production build keduanya lulus. Deployment Production yang saat ini tercatat READY adalah `dpl_72fo1UBzeVbkJfrBAM7th4yQ7eTM`, tetapi source SHA-nya `c65c9af732ed791c3ff6cc7c186e032abf79891c` (versi waiting room Presence sebelum avatar 3D). Belum ada deployment untuk SHA avatar terbaru `2f5a7e4`; karena itu avatar 3D belum boleh dinyatakan tayang. Tidak membuat deployment manual. SSO tetap aktif.

## Pembaruan implementasi — Lounge game-first (21 Desember 2026)

Arah UI diperjelas menjadi **game-first**. Lounge bukan dashboard dan tidak menampilkan panel daftar pemain yang menutupi dunia. Scene Three.js kini memiliki avatar lokal yang dapat digerakkan memakai WASD/tombol panah, kontrol arah sentuh ringkas, dan portal balapan yang dapat diaktifkan saat pemain mendekat lalu menekan E atau mengetuk portal. Indikator jumlah pemain online tetap tersedia melalui Supabase Presence; avatar pemain lain masih berupa avatar idle karena sinkronisasi posisi belum dibuat.

Perubahan kode ada pada `app/components/three-world-scene.tsx`, `app/lounge/room.tsx`, dan `app/globals.css`. Commit kode: `a7685476011b60e313ad42639a8bbf8ae4655fcc`, `8ce18debc474002032a3528a74623bc3ec67f731`, `31ec4f36494ab427ddaf18232f4b218aa2ecc9ab`. Status validasi belum lulus/terkonfirmasi: workflow CI untuk commit terakhir belum ditemukan dan Vercel check melaporkan `build-rate-limit`. Belum ada deployment baru yang dinyatakan READY. Lihat DEVELOPMENT_LOG dan KNOWN_ISSUES untuk batasan serta langkah berikutnya.

## Keputusan produk dan implementasi — game-first (21 Desember 2026)

Grisan Universe diperlakukan sebagai **dunia permainan edukasi**, bukan website sekolah atau dashboard administrasi. Halaman Lounge dan Racing diarahkan menjadi layar dunia game fullscreen. Informasi sekolah, kartu dashboard, penjelasan panjang, dan navigasi website yang tidak diperlukan tidak boleh menjadi fokus tampilan pemain. Login, profil, pengelolaan akun, bank soal, validasi, rekam poin, dan leaderboard tetap menjadi layanan pendukung di belakang pengalaman game.

**Racing:** layar mulai, arena, pertanyaan, transisi, dan hasil memakai scene 3D fullscreen dengan overlay. Lima ronde soal dibuat di server; soal sekarang campuran perkalian dan pembagian, tingkat angka mengikuti kelas 3–6. Kunci jawaban dan validasi tetap di Edge Function. Reward tetap dicatat ke player_point_events dengan idempotency reference yang sama. Edge Function racing-game versi 7 ACTIVE dan verify_jwt=true.

**Verifikasi kode:** GitHub Actions run 50777211870 SUCCESS; TypeScript check dan production build lulus. Vercel Production deployment dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR READY untuk commit dbe84a81ca74c60df561e1fe477306686a8136d4 yang sudah memuat fullscreen dari layar awal. CSS lanjutan commit dd4f11be88154aba46b2fc0b1b0cb54b21223d0b dan server source commit 51fb60ab8dde272b657728ba674078bb54097980 belum live; Vercel mengembalikan build-rate-limit. Versi Edge Function 7 sudah aktif terpisah di Supabase.

**Batasan terbuka:** belum ada uji browser desktop/ponsel atau end-to-end dengan akun nyata. Sinkronisasi gerak avatar Lounge antarpemain belum ada. SSO tetap aktif; tidak membuat akun uji atau mengubah database CBT sumber.

## Pintu masuk dunia game — 21 Desember 2026
Route root / kini langsung mengarahkan pemain ke /lounge. Landing page lama berisi hero, katalog fitur, dan kartu promosi dihapus dari jalur masuk utama. Metadata aplikasi juga diganti menjadi identitas Game World. Ini menjaga pengalaman awal tetap berada di dalam dunia permainan; halaman login tetap menjadi gerbang akun saat belum masuk.


## Koreksi status terbaru — 21 Desember 2026 (otoritatif)
Catatan ini menggantikan status Racing yang lebih lama di bagian sebelumnya bila terdapat perbedaan.

- Repository resmi: `heins14/grisan-universe`, branch `main`, HEAD saat pembaruan: `703dd2b4041de05b11c7f9fc8ec02f6e5e79b2f3`.
- Racing: scene Three.js dan mekanik runner sudah ada; lima soal campuran perkalian/pembagian dibuat dan divalidasi server melalui Edge Function `racing-game` v7 ACTIVE dengan JWT verification. Reward memakai ledger poin idempotent.
- Koreksi overlay terbaru: panel kuis tampil sebagai modal di tengah dengan backdrop; seluruh dunia dan gerbang berhenti selama soal dijawab, lalu melanjutkan gerak setelah pemain menekan lanjut. Layout desktop memakai dua kolom jawaban, ponsel satu kolom dengan target sentuh besar.
- GitHub Actions run `50779342847` pada commit kode `1a651bb71d0a33a9d55511559a97bf1a65b165bc` selesai SUCCESS (TypeScript check dan production build). Commit HEAD sekarang adalah pembaruan dokumentasi di atas kode tersebut.
- Vercel Production terakhir yang tercatat READY masih deployment `dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR` dari source SHA `dbe84a81ca74c60df561e1fe477306686a8136d4`. Perbaikan overlay dan gerak runner belum terkonfirmasi live.
- Belum ada verifikasi visual browser desktop/ponsel atau end-to-end dengan akun pemain nyata. Kesesuaian 100% terhadap contoh HTML pengguna belum dapat dinyatakan karena sumber HTML itu belum tersedia pada pemeriksaan repository ini.
- Lounge sudah menjadi waiting room 3D sederhana dengan Presence, avatar lokal bergerak, dan portal Racing. Posisi avatar pemain lain belum disinkronkan.
- Fokus tetap: selesaikan rilis Production dari main melalui integrasi otomatis saat tersedia, kemudian uji visual dan satu alur permainan nyata. Jangan membuat akun uji, jangan mengubah CBT sumber, jangan membuat multiplayer racing atau fitur baru sebelum game solo stabil.


## Koreksi status akses dan rilis — 21 Desember 2026 (terbaru)

Pemeriksaan langsung pengaturan project Vercel membuktikan SSO Protection sebelumnya aktif untuk semua target deployment, sehingga URL Production ikut meminta autentikasi Vercel. Ini adalah penghalang akses website, bukan penyebab build gagal. Build deployment Production terbaru berhasil; beberapa deployment sebelumnya berstatus CANCELED karena commit baru menggantikannya saat antrean build.

Perbaikan: cakupan SSO diubah menjadi Preview saja. Artinya deployment Preview tetap dilindungi, sedangkan domain Production dapat diakses pemain tanpa keanggotaan tim Vercel. Login akun pemain di aplikasi tetap berlaku.

- Deployment Production READY: dpl_4azj9dYWME398FcT5sbf3gjmA8bp
- Source SHA deployment: 8c5dcaaef95ef48b9f70478fc432dd338b4277e9
- Project setting setelah perbaikan: ssoProtection.deploymentType = preview.
- Pengaturan diverifikasi ulang melalui Vercel setelah perubahan.
- Belum ada uji visual browser atau pengujian login pemain setelah perubahan SSO. Status READY membuktikan build dan deployment berhasil, bukan membuktikan seluruh gameplay sudah benar.


## Koreksi tampilan Racing — 21 Desember 2026
Panel kuis hanya ditampilkan saat layar awal, pemuatan, hasil, atau ketika gerbang kuis benar-benar terpicu. Selama pemain berlari di antara gerbang, seluruh panel beserta backdrop-nya disembunyikan agar lintasan dan rintangan terlihat penuh. Kuis ronde kelima tetap menggunakan panel yang sama untuk feedback sebelum pemain melanjutkan ke garis finish. Deskripsi game menyebut perkalian dan pembagian sesuai sumber soal.


## Racing — tekanan pengejar Macan dan skor lintasan
Skor lari bertambah 12 poin per detik saat scene bergerak, 10 poin per koin, dan 200 poin per jawaban benar. Jawaban benar mengurangi tingkat ancaman Macan dan jawaban salah meningkatkannya; tabrakan juga mendekatkan pengejar sekaligus mengurangi nyawa. Gerak macan pengejar mengikuti tingkat ancaman secara halus. Semua perubahan ancaman dan skor lari hanya memengaruhi tampilan/gameplay lokal; validasi jawaban dan poin akun tetap ditangani Edge Function.


## Racing — penyelarasan dengan referensi HTML Dikejar Macan (21 Desember 2026)
Referensi sumber disimpan di root repository sebagai game dikejar macan.html. Implementasi tetap memakai Next.js/React dan Edge Function agar akun, generator soal, validasi jawaban, serta catatan skor server tetap aman; yang diselaraskan adalah visual dan ritme gameplay.

- Kecepatan dasar runner 18 unit/detik; BOOST aktif menambah 9 unit/detik, mengikuti nilai pada HTML.
- Lima gerbang kuis dimulai pada jarak 82 unit dan berjarak 216 unit (sekitar 12 detik pada kecepatan normal).
- Dunia, termasuk gerbang, berhenti saat modal kuis terbuka. Gerbang tetap terlihat di depan pemain dan baru bergerak lagi setelah pemain menekan lanjut; gerbang tidak berjalan sendiri saat sesi soal dijeda.
- Rintangan memiliki jarak dasar 24,3 unit (mendekati interval spawn HTML 1,35 detik), satu lajur terhalang per baris, dan zona aman di sekitar gerbang.
- Koin tersusun dalam kelompok tiga pada satu lajur dan didaur ulang ke jalur lajurnya sendiri; respawn menghindari portal kuis.
- Jalan utama diperlebar menjadi 9,6 unit. Gerbang kuis memakai pilar/beam/portal lebar seperti referensi.
- Pengejar dikembalikan menjadi macan kartun. Gerbang finish memiliki spanduk FINISH, garis kotak-kotak, dan palang yang hanya tampil pada akhir permainan.
- Kamera menyesuaikan rasio layar portrait, normal, dan ultrawide. Panel kuis dipusatkan sebagai modal dengan backdrop; pilihan jawaban dua kolom pada desktop dan satu kolom dengan target sentuh besar pada ponsel. Kontrol gerak berada di kanan bawah. Aturan CSS Racing lama yang saling menimpa sudah diganti satu blok responsif.
- Validasi soal, BOOST/reward, poin akun, dan riwayat attempt tetap ditangani server; tidak diubah oleh penyesuaian visual ini.
- Uji visual browser/perangkat nyata masih wajib; CI lulus tidak berarti gameplay visual sudah diuji.


## Status deployment Racing — 21 Desember 2026
- Deployment Production manual untuk commit referensi HTML 318e9ea02b0fc1556080b39ed8feb6cc46b8277b berhasil: dpl_HauCd2k2SoBajk17bqKoE7ihYpHX READY. Ini memastikan deployment manual dapat berjalan pada saat percobaan tersebut.
- Source kode terbaru 9bb6e437f1dd19308e4d314916b7a252241ac0df lulus GitHub Actions run #318 (50853823614): TypeScript check dan production build SUCCESS. Model macan dipindahkan lebih dekat ke implementasi createTiger pada HTML referensi.
- Percobaan Production untuk source terbaru ditolak Vercel dengan HTTP 402 api-deployments-free-per-day: batas jumlah deployment harian (>100) dan retry 24 jam. Ini berbeda dari kuota build/usage dan bukan SSO.
- Production saat ini masih menggunakan commit 318e9ea; source terbaru tetap tersimpan di main dan belum tayang. Tidak ada klaim uji visual browser.


## Addendum — Grisan Circuit batch (22 Desember 2026)

Fokus game pertama ditetapkan menjadi **Grisan Circuit**, balapan kart edukatif. Runner dan macan bukan lagi tema aktif. Implementasi scene memakai satu kart pemain, dua rival AI lokal, tiga lajur, rintangan, koin, lima gerbang kuis, BOOST, pause/resume, dan finish.

Kontrak server `racing-game` tetap dipakai tanpa perubahan: `start`, `answer`, dan `fail`. Kunci jawaban tetap di server; reward tetap dicatat oleh Edge Function ke ledger dengan idempotency. Charge BOOST server tetap berupa persentase; efek dorongan lima detik adalah state visual lokal. Tidak ada perubahan skema database, Edge Function, atau rumus reward dalam batch ini.

Dua rival AI bukan multiplayer lintas perangkat. Lounge Presence hanya menunjukkan status online, bukan sinkronisasi gerakan atau balapan. Bank soal CBT sumber belum terintegrasi; soal masih dibuat oleh server Grisan Universe.

Rujukan detail: [Grisan Circuit](GRISAN_CIRCUIT.md). CI/build harus lulus dan Production harus diverifikasi terhadap SHA commit sebelum fitur dinyatakan live. Uji visual dan gameplay browser tetap terpisah dari bukti CI/build.


## Pembaruan 22 Desember 2026 — Audio Grisan Circuit
Efek suara dan musik latar sintetis ditambahkan melalui Web Audio API. Kontrol efek dan musik terpisah serta preferensinya tersimpan di browser. Lihat [Grisan Circuit](GRISAN_CIRCUIT.md) dan [Development Log](DEVELOPMENT_LOG.md). CI dan uji browser tetap menjadi gerbang verifikasi.


## Koreksi status room — 22 Desember 2026

Membership room kini memiliki perlindungan satu pemain–satu room pada level database. Unique index `racing_room_players_one_room_per_player_idx` dan advisory transaction lock pada RPC `join_racing_room` mencegah join serentak membuat satu pemain tercatat di beberapa room. Tidak ada pemain duplikat yang ditemukan sebelum penerapan.

Patch ini hanya memperkuat waiting room. Belum ada countdown bersama, race session, sinkronisasi kart, atau finish multiplayer. Status CI/Production dan uji browser dicatat terpisah; jangan menyamakan build sukses dengan uji permainan.


## Penguatan fondasi room dan realtime — 22 Desember 2026
Arsitektur room diperketat sebelum melanjutkan ke fitur multiplayer:
- Create room + membership host dan leave + host transfer kini atomik melalui RPC dengan lock pemain/room.
- Trigger database mengirim event room_changed ke private topic. Snapshot roster tetap dimuat ulang dari Edge Function.
- Global Presence dihapus dari Lounge; avatar 3D hanya menampilkan anggota room aktif selain pemain lokal.
- Policy INSERT Broadcast dari browser dihapus. Chat melewati Edge Function, identitas pengirim diambil dari profil server, teks dibatasi, dan Broadcast tidak disimpan.
- Isi chat tidak diarsipkan dan tidak ada tabel pesan. Rate limit sementara bersifat best-effort per instance, belum global.
- Cleanup room waiting kedaluwarsa terjadi saat action lobby.
- Migration diterapkan dan katalog database diverifikasi. GitHub Actions #331 SUCCESS, Vercel Production READY, dan racing-lobby v2 ACTIVE. Uji dua akun/perangkat serta setting Realtime Allow public access masih pending.


## Pembaruan arsip — editor avatar 3D Profil (22 Desember 2026)
- Profil kini memakai `app/components/avatar-customizer.tsx` untuk pratinjau Three.js langsung dan pilihan karakter real-time.
- Kontrol Acak/Atur ulang hanya mengubah state lokal; simpan tetap melalui server action tervalidasi.
- Fallback WebGL tersedia. Uji browser, simpan/muat ulang, dua akun, dan visual lintas perangkat tetap pending.
- Alur produk tidak berubah: Login → Lounge/room → Grisan Circuit solo → lima soal → BOOST → finish → hasil/leaderboard.


## Pembaruan audit terpadu dan masukan pengguna — 22 Desember 2026

Audit statis tahap awal menemukan ketidaksesuaian avatar, tab editor, jarak gerbang/rintangan, fungsi nyawa, dan label skor HUD dibanding reward ledger. Pengguna meminta tombol kembali ke Lounge, karakter kotak ala Roblox, outfit utuh, tab kategori, aksesori menyatu, ruang aman setelah kuis, nyawa yang memberi kesempatan pemulihan, serta HUD dengan kontras dan fungsi jelas. Temuan dan rancangan koreksi lengkap dicatat di [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md). Audit seluruh server actions, migration/RLS, route, CI, dan pengujian browser masih terbuka; belum ada klaim E2E.


## Audit menyeluruh kode dan database — 22 Desember 2026
Audit statis repository dan live Supabase tahap menyeluruh selesai. Prioritas pertama adalah rekonsiliasi timestamp migration, perbaikan default avatar_config untuk provisioning akun baru, dan pencabutan privilege tabel game_profiles yang berlebih. Temuan berikutnya meliputi avatar voxel/outfit/tab/navigation, obstacle spacing per gerbang, respawn/nyawa, HUD dan skor/BOOST, attempt aktif yang menumpuk, serta room refresh. Tidak ada perubahan runtime pada tahap audit. Urutan batch resmi ada di [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md); pemetaan migration ada di [MIGRATION_RECONCILIATION_2026-12-22](MIGRATION_RECONCILIATION_2026-12-22.md). Alur produk utama tetap Login → Lounge/room → Grisan Circuit solo → lima soal → BOOST → finish/hasil → leaderboard.


### Koreksi hasil perbandingan migration
Isi SQL keenam migration yang timestamp-nya berbeda telah dibandingkan dengan statements di Supabase. Lima cocok secara substansi; file add_custom_player_avatar_config berbeda secara material dari migration live 20261222074925 dan posisinya berada setelah expand_avatar_studio_options. File tersebut tidak boleh sekadar di-rename. Rincian tindakan ada di [MIGRATION_RECONCILIATION_2026-12-22](MIGRATION_RECONCILIATION_2026-12-22.md).

### Masukan produk baru — Lounge dan Admin (22 Desember 2026)
- Room saat ini masih waiting lounge; tombol Siap hanya memperbarui `racing_room_players.is_ready`, belum memulai race. Balapan dari lounge masih menuju Grisan Circuit solo.
- Kapasitas 8 perlu dievaluasi menjadi 15 melalui seluruh kontrak database/RPC/Edge Function/UI/Realtime, bukan angka tampilan saja.
- Target berikutnya: host memulai sesi minimal dua pemain dengan aturan kesiapan yang jelas, countdown server, race session, dan starting grid dari satu free qualification run (hasil terbaik start pertama; urutan berikutnya menyusul).
- Lintasan diperpanjang melalui desain segmen gate–zona aman–obstacle–checkpoint–finish, bukan sekadar memperpanjang geometri.
- Admin memerlukan reset PIN dan cetak kartu massal (misalnya 30 peserta), PIN custom saat penerbitan/reset, serta ringkasan hasil batch.
- Nickname boleh random/diubah, tetapi akun Auth dan identitas profil harus stabil supaya seluruh riwayat tetap menyatu.
- Semua ini masuk roadmap Batch 3A/3B setelah Batch 0–2; belum diimplementasikan dan belum dideploy.

## Status pengembangan setelah Batch 0 dan Batch 1 — 22 Desember 2026
- Batch 0 database: 18/18 migration repository cocok dengan remote Supabase; default avatar_config diperbaiki; privilege game_profiles minimum dan diverifikasi. Uji provisioning akun baru melalui admin dan browser masih pending.
- Batch 1 Avatar Studio: kode voxel, tab kategori, outfit utuh, tombol kembali Lounge, dan thumbnail SVG lokal sudah disiapkan pada branch audit. Belum CI/build/browser test dan belum deploy.
- Source aplikasi main belum berubah; semua perubahan disimpan di branch `audit/comprehensive-2026-12-22` untuk rilis terkoordinasi.
- Batch 2 Grisan Circuit dan Batch 3 stabilisasi/multiplayer/PIN tetap menunggu audit serta implementasi terpadu.

### Verifikasi Batch 1
- GitHub Actions #355 SUCCESS untuk TypeScript check dan production build pada branch audit.
- Tidak ada deployment Vercel untuk branch audit; hasil list deployment adalah 0.
- Uji browser/visual, save/reload, dua akun, aksesori multi-sudut, desktop/ponsel tetap pending.

## Status Batch 2 — Grisan Circuit
- Migration 20261222125801 menambah question_started_at dan partial unique index satu attempt aktif per pemain.
- Delapan attempt aktif lama ditandai failed tanpa menghapus baris; total 15 histori tetap ada (13 failed, 2 completed, 0 active).
- Edge Function racing-game v10 aktif; timer BOOST hanya menghitung sejak soal dibuka dan start menutup attempt aktif sebelumnya.
- Scene lintasan diperpanjang dan obstacle diselaraskan dengan interval gate 250; HUD memisahkan skor sesi dan poin akun.
- GitHub Actions terbaru sedang berjalan untuk perubahan UI/scene; browser test belum dilakukan. Belum ada Vercel deployment.

### Verifikasi Batch 2
- GitHub Actions #362 SUCCESS (TypeScript check + production build) pada commit 143487d4964275ef7694fe5d2493fc22f1344ded.
- Edge Function racing-game v10 aktif dan migration 20261222125801 sudah diterapkan.
- Vercel branch audit tetap 0 deployment. Browser E2E dan Deno check belum dilakukan.

### Verifikasi akhir Batch 2
- GitHub Actions #363 SUCCESS pada commit 86c5b0947b80ab925fde64b6d53980c997a1f6b3.
- Vercel branch audit tetap 0 deployment; tidak ada preview atau production release.
- Browser test dan Deno check belum dilakukan.


## Status pengembangan 23 Desember 2026 — Lounge dan Admin

Branch audit menambahkan persiapan kapasitas room 15 pemain, tampilan roster untuk 15 anggota, informasi kesiapan, serta pengelolaan PIN massal/custom dan cetak kartu. Migration kapasitas dan Edge Function admin belum diterapkan/deploy; Production tetap tidak berubah. Balapan dari Lounge masih Grisan Circuit solo. Starting grid berdasarkan satu free qualification run dan race session bersama ditunda sampai tersedia race-session ID, countdown server, dan metrik hasil kualifikasi yang valid. Rincian: [LOBBY_AND_PIN_BATCH_2026-12-23](LOBBY_AND_PIN_BATCH_2026-12-23.md).


Pembaruan verifikasi 23 Desember 2026: CI #374 berhasil (TypeScript + production build). Source PIN massal sudah diperkuat dan migration room 15 telah dicocokkan dengan constraint database live. Belum ada migration/Edge Function/Vercel production deploy. Audit kebutuhan race session dan kualifikasi dicatat pada [LOBBY_AND_PIN_BATCH_2026-12-23](docs/LOBBY_AND_PIN_BATCH_2026-12-23.md).


## Verifikasi final source — 23 Desember 2026
- GitHub Actions #379 **SUCCESS**: TypeScript check dan Next.js production build.
- Supabase Functions CI #5 **SUCCESS**: Deno type-check untuk `admin-player-management`, `racing-lobby`, `racing-game`, dan `leaderboard`.
- CI Deno sempat menemukan ketidakcocokan tipe join kelas pada Edge Function admin serta tipe client/query pada lobby. Keduanya diperbaiki; empat Edge Function kini lolos Deno check.
- Ini hanya validasi source. Belum ada uji autentikasi langsung, reset PIN akun nyata, atau room 15 pemain. Migration dan Edge Function admin tetap belum diterapkan/deploy.


## Arah batch balapan room berikutnya
Desain sesi balapan bersama dan kualifikasi gratis telah diarsipkan. Satu room akan menjadi satu event race; setiap anggota mendapat satu kualifikasi, starting grid diurutkan dari hasil server, countdown menggunakan timestamp bersama, dan progress lawan dibroadcast per checkpoint tervalidasi (bukan per frame). Implementasi belum dimulai; detail ada di [RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23](RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md).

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
- [x] Source audit: host start, countdown bersama, grid server-side, kart remote, dan standings dari attempt yang sama.
- [ ] Terapkan migration, deploy Edge Function/Vercel secara terkoordinasi, lalu uji dua akun dan 15 akun.
- Detail: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md). Belum ada perubahan Production.


## Room qualification update
Kualifikasi kini terhubung dengan roster Lounge: status, skor, dan waktu disimpan/dibaca dari `racing_attempts`; pemain hanya dapat menyatakan siap setelah kualifikasi selesai. Durasi dicatat melalui RPC penyelesaian yang sama. Fitur sesi balapan bersama dan grid 15 kart masih pekerjaan berikutnya. Source belum di-deploy. Arsip teknis: `ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md`.


## Keputusan tambahan room dan starting grid — 23 Desember 2026
- Tiga mode grid yang direncanakan: kualifikasi khusus, hasil solo/practice terbaik, atau acak server-side.
- Mode hasil solo tidak memaksa pemain mengulang kualifikasi; bila hasil valid tidak tersedia, fallback adalah undian server yang ditampilkan di roster.
- Private Supabase Realtime Broadcast tetap menjadi sinyal perubahan roster; snapshot Edge Function adalah sumber kebenaran. Tambahkan tombol refresh manual sebagai cadangan, bukan polling berkala.
- Tidak menggunakan PostgreSQL untuk posisi kart per frame. Layanan realtime eksternal belum diperlukan sampai pengukuran menunjukkan Realtime tidak cukup.
- Tetap satu `racing_attempts`, satu `racing_rooms`, satu `racing_room_players`, dan `started_at` untuk countdown.
- Keputusan dan urutan implementasi: [ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md](ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md). Ini masih desain; belum diimplementasikan/deploy.


## Audit terpadu room dan balapan multiplayer — 23 Desember 2026
Rancangan mode qualification/solo-best/random, validasi ready, host start atomik, countdown, official race attempt, remote kart, realtime hemat, dan release disatukan dalam [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Dokumen tersebut menjadi acuan utama dan mengungguli catatan rancangan sebelumnya jika ada perbedaan.

Temuan penting Production: DB aktif masih 18 migration, room capacity 8, belum memiliki `room_id`, `attempt_type`, `grid_position`, `elapsed_ms`; Edge Functions aktif lobby v4/game v10. Source branch audit belum siap di-deploy. `started_at` dan trigger Realtime room sudah tersedia. Tidak ada migration/deploy dilakukan pada audit ini.

## Status terkini room multiplayer — 23 Desember 2026
Catatan historis yang menyebut host start/countdown/remote kart belum dibuat sudah superseded oleh source audit terbaru. Implementasi source kini mencakup tiga grid mode, RPC start atomik, roster row locking, countdown timestamp bersama, race attempt pada ledger yang sama, kart remote melalui Broadcast, standings, dan leave/fail untuk pemain yang keluar saat race. CI #447 dan Supabase Functions CI #29 SUCCESS.

Yang masih menjadi gate rilis: migration 20261223010000–20261223040000 belum diuji pada database non-production; browser test dua akun dan 15 peserta belum dilakukan; reconnect visual penuh dan host disconnect tanpa aksi leave belum dibuktikan. Production dan main tetap tidak berubah. Supabase branch development dikutip US$0.01344/jam dan belum dibuat menunggu persetujuan biaya.


## Status bank soal rekanan — 23 Desember 2026
- Source Grisan memiliki migration cache privat, RPC atomik, Edge Function actions question-list/question-sync, dan halaman /admin/questions.
- Source endpoint read-only TKA berada di branch rekanan feat/grisan-readonly-question-sync; belum merge/deploy.
- Migration CI #11 sedang berjalan; Main CI #499 antre; Functions CI #35 SUCCESS.
- Sinkronisasi Production belum aktif: perlu migration lulus + apply, deploy Edge Function v8, endpoint TKA deploy, serta dua secret server.
- Detail: [ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23](ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md).


## Status akhir batch Pengelola dan Bank Soal — 23 Desember 2026
- /admin/activity, /admin/questions, klasemen Lounge tiga lingkup, dan registry game sudah masuk Production.
- Pengaturan paket per game tersedia di halaman Bank Soal; pemetaan tersimpan di tabel privat universe_game_question_assignments.
- Migration CI #11 dan #13 SUCCESS; kedua migration diterapkan; total 26 migration.
- Edge Function admin-player-management v9 ACTIVE dan leaderboard v8 ACTIVE; Functions CI #35/#36/#37 SUCCESS.
- Main CI #506 SUCCESS; Code Archive #98 SUCCESS; Vercel Production dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY.
- Sync CBT belum aktif: endpoint TKA masih branch feat/grisan-readonly-question-sync dan secret belum dikonfigurasi.
- Game runtime belum memakai assignment paket; adapter server dan validator jawaban adalah tahap lanjutan.
- Detail: ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md.


# STATUS TERKINI — 23 Desember 2026 (arah penyederhanaan)
- Pengguna menegaskan game HTML untuk hobi/pembelajaran; tidak perlu anti-cheat kompleks. Game berjalan lokal dan mengirim ringkasan hasil akhir, bukan aktivitas per frame.
- Multiplayer game HTML diutamakan bila dapat memakai room/lounge dan realtime yang sudah tersedia tanpa menambah tabel, layanan, atau Edge Function. Versi solo tetap tersedia bila multiplayer memerlukan kompleksitas berlebihan.
- `main` adalah satu-satunya jalur kerja. Branch fitur/audit baru tidak dibuat untuk pekerjaan rutin. Assistant mengakui branch `feat/grisan-readonly-question-sync` pada repository rekanan dibuat oleh automation pada pekerjaan sebelumnya, bukan oleh pengguna; branch itu bukan jalur kerja aktif.
- Login satu kali CBT → Grisan menjadi arah. Jangan menyalin password. Periksa opsi tiket/sesi sementara yang diterbitkan CBT; sampai integrasi didukung dan diuji, login Grisan tetap fallback sementara. SSO belum aktif.
- Fokus terdekat: alur game HTML, satu game multiplayer ringan, rekap hasil akhir, lalu SSO sederhana. Bank soal sinkron dan panel lanjutan tidak boleh menggeser fokus utama.
- Lihat ADR-028–030 pada [Keputusan](DECISIONS.md), [Roadmap](ROADMAP.md), dan [Changelog](CHANGELOG.md).


## Pembaruan implementasi sinkronisasi Lounge — 23 Desember 2026
- Frontend `app/lounge/room.tsx` sudah menerapkan debounce 120 ms, satu request snapshot aktif, dan satu refresh susulan untuk event yang tiba selama fetch. Snapshot terakhir tetap tampil saat error.
- Respons/error dari room yang sudah tidak aktif diabaikan; timer dibersihkan saat room berubah/unmount.
- Commit kode: `36c44589750afc7d0e1b34f5a453bb7a0999275f`, `e3233fe6416d6206698e9d4ceae1d386a91a77d7`, `106436a569f479c77df7d6736a1d3cdc3035bb6e` pada `main`.
- Code Archive #127 SUCCESS; Main CI #507 berjalan pada commit coalescing awal. CI untuk commit terakhir perlu dipastikan.
- Dua log Unauthorized masih belum diketahui penyebabnya. Uji browser dua akun, reconnect, dan pengukuran belum dilakukan. Tidak ada deploy Production atau perubahan Supabase.


### Hasil validasi kode sinkronisasi — 23 Desember 2026
- [x] Main CI #509 SUCCESS pada commit kode terakhir `106436a569f479c77df7d6736a1d3cdc3035bb6e`: TypeScript check dan production build.
- [x] Code Archive #129 SUCCESS pada commit kode terakhir; arsip kode berhasil diperbarui.
- [ ] Akar Unauthorized dan browser E2E dua akun/reconnect masih terbuka.
- Tidak ada deploy Production; perubahan tetap menunggu validasi runtime nyata.


### Update private Realtime token bootstrap — 23 Desember 2026

- Diagnosis dua log Unauthorized dipersempit: issuer yang tercatat adalah JWT API key, bukan JWT sesi pemain.
- Source @supabase/supabase-js 2.120.1 menunjukkan channel join dapat dibentuk sebelum bootstrap token asynchronous selesai.
- Patch 4d292e2 memastikan sesi pemain dan realtime.setAuth(access_token) selesai sebelum private channel dibuat/disubscribe.
- Policy private dan seluruh arsitektur room tetap dipertahankan; tidak ada perubahan database, trigger, Edge Function, atau provider.
- Main CI #510 dan Code Archive #143 masih perlu dikonfirmasi. E2E dua akun/reconnect belum dilakukan. Tidak ada deploy Production.


### Regresi kontrol Lounge dipulihkan — 23 Desember 2026

- Tombol SAYA SIAP dan KELUAR sebelumnya tidak menerima klik karena pointer-events:none pada parent overlay tanpa pengecualian pada action group.
- Perbaikan mengaktifkan pointer events pada action group, dan menambah tombol DAFTAR ROOM di topbar yang memakai leave RPC yang sama.
- Badge putih dan titik hijau kini tampil sebagai indikator room gelap transparan; titik hijau bukan fitur gameplay.
- Commit 87c5728 dan d631b72. CI #512 dan Code Archive #146 sedang berjalan saat catatan ditulis.
- Tidak ada perubahan server/database/RLS atau deploy Production. Uji browser untuk SIAP, keluar, dan bergabung ke room lain tetap menjadi gerbang rilis.

### Hasil validasi regresi kontrol Lounge — 23 Desember 2026
- Main CI #512 SUCCESS pada commit kode d631b723820b9e3a1836edf474f1e7c2fbc0eaa4: TypeScript check dan production build.
- Code Archive #146 SUCCESS pada commit kode yang sama.
- Code Archive #147 SUCCESS pada commit arsip cc23ca3c75c06591412cd66b4598269c4cdb9939.
- Browser E2E tetap belum dijalankan dari lingkungan ini; verifikasi interaktif SIAP/keluar/gabung ulang masih perlu dilakukan sebelum deployment Production.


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

- Log job #14 sudah diperiksa sampai baris error. `supabase start` berhasil; seluruh migration sampai `20261224011034_unify_room_gameplay_without_qualification.sql` berhasil diterapkan pada database lokal disposable.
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


## Validasi source dan arsip — 24 Desember 2026

- Mini Universe CI #521 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea: TypeScript check dan production build.
- Supabase Functions CI #44 SUCCESS pada commit yang sama: seluruh Edge Functions lolos Deno check.
- Code Archive #197 SUCCESS untuk source commit tersebut; Code Archive #204 SUCCESS setelah pembaruan dokumentasi.
- Database Migration CI #15 sebelumnya SUCCESS untuk clean reset seluruh migration pada source main.
- Browser E2E dua akun/perangkat belum dilakukan. Status ini tetap menunggu perangkat; tidak menghentikan audit source dan arsip.
- Tidak ada perubahan Production DB, deploy Edge Function Production, Vercel Production, maupun Preview deployment.


## Validasi terbaru — 24 Desember 2026

- Mini Universe CI #523 SUCCESS pada commit 22fb2fa0266c7024b067c150afe6bb336afcdd11: TypeScript check dan production build.
- Database Migration CI #16 SUCCESS pada commit edba3762498b950d7726d8191eab876034512d49: Supabase lokal disposable berhasil start, seluruh migration berhasil diterapkan dari database kosong, dan stack dihentikan.
- Supabase Functions CI #44 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Code Archive #220 SUCCESS untuk source kart Realtime; Code Archive #227 SUCCESS setelah pembaruan arsip/dokumentasi.
- Browser E2E dua akun/perangkat masih belum dilakukan; tetap menunggu perangkat dan tidak diklaim lulus.
- Production DB/Edge Functions/Vercel tidak diubah; tidak ada Preview deployment.



## Prioritas produk berikutnya — pemulihan room dan kendali admin (24 Desember 2026)

Laporan koneksi room terputus dan kesulitan keluar/ganti akun telah diaudit pada source. Realtime error tidak otomatis menghapus membership; leave server mensyaratkan membership masih ada sebelum RPC, sedangkan UI hanya melepas snapshot setelah respons sukses. Ini membuka kemungkinan tampilan room stale saat membership sudah berubah atau request leave gagal. Penyebab kasus aktual belum pasti.

Halaman admin activity saat ini belum memiliki sort/filter/select/delete history; riwayat yang ditampilkan dibatasi 40 terbaru. Belum ada room console seluruh status maupun force close. Batch berikutnya memprioritaskan leave idempotent/recovery UI + ganti akun, lalu room console/force close atomik, lalu pengelolaan riwayat yang menjaga ledger. Detail: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).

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


## Status operasional 24 Desember 2026 — Panel Pengelola
- Shortcut admin mengikuti alur: Rekap & Klasemen → Pengelolaan Room → Bank Soal → Hub Game.
- Riwayat game mendukung pencarian peserta, filter status/jenis, sort, dan pagination 20 baris pada source.
- Force close room disiapkan server-side melalui migration + Edge Function; belum diterapkan/deploy ke Production.
- Attempt dan ledger poin tidak dihapus. E2E dua akun/perangkat belum dilakukan; tidak ada klaim lulus.


## Koreksi panel admin — 24 Desember 2026
- Pemuatan awal data /admin/activity telah diperbaiki agar otomatis menjalankan permintaan ringkasan/riwayat saat halaman dibuka. Commit 6ee3331. Validasi CI dan browser masih pending.

- Validasi source koreksi: Mini Universe CI dan Code Archive sukses (run 51471428749 dan 51471428678; artifact 17721830406). Uji browser belum dilakukan.


## Status akses Lounge — 24 Desember 2026
- Header daftar room dan room aktif menyediakan tombol GANTI AKUN.
- Leave room dicoba lebih dahulu; jika lobby offline, sign-out tetap bisa dilakukan agar pemain tidak terkunci. Membership yang belum terhapus mengikuti expiry room atau tindakan admin.
- Commit: 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3. Mini Universe CI run 51471999159 dan Code Archive run 51471999039 sudah SUCCESS; artifact 17721975337 mencakup source commit 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3. E2E belum dilakukan.
- Tidak ada perubahan database atau deployment. Room force-close migration/Edge Function masih belum diterapkan ke Production.


## Status stabilitas room — 24 Desember 2026
- Realtime sekarang diperlakukan sebagai notifikasi, bukan prasyarat tombol SIAP/KELUAR/MULAI. Saat koneksi kembali `SUBSCRIBED`, satu snapshot server diambil ulang; tidak ada polling periodik.
- Source tidak lagi memasang token sesi Realtime satu kali secara manual. Request lobby diberi batas waktu 12 detik, sign-out 10 detik, supaya UI tidak terkunci tanpa batas.
- SIAP kini opsional; host dapat mulai dengan minimal dua pemain. Validasi host, kapasitas, attempt aktif, dan soal/grid server-side tetap berlaku.
- Supabase Production berstatus ACTIVE_HEALTHY. Ada log penolakan private Realtime channel, tetapi policy simulasi authenticated untuk anggota room lulus; identitas JWT aktual pada log historis belum dapat dipastikan. Jangan klaim koneksi final stabil sebelum E2E dua akun/perangkat.
- Migration `20261224011037_make_room_ready_optional.sql` clean migration CI SUCCESS; belum diterapkan ke Production. Supabase Functions CI SUCCESS; Mini Universe CI TypeScript SUCCESS dan production build masih berjalan pada pembaruan ini. Code Archive artifact 17722171230 tersedia untuk source commit e0ac730.


### Validasi batch koneksi room — 24 Desember 2026
- Mini Universe CI 51473683161 SUCCESS (TypeScript + production build); Database Migration CI 51473441190 SUCCESS; Supabase Functions CI 51473501497 SUCCESS.
- Code Archive 51473683224 SUCCESS, artifact 17722171230 untuk source commit e0ac730.
- E2E browser masih menunggu; tidak ada migration apply, Edge Function deploy, Preview, atau Production deploy.


### Catatan autentikasi Realtime — 24 Desember 2026
- Source commit 606825a melakukan bootstrap sesi pemain dengan getSession() + pemeriksaan user id + realtime.setAuth() sebelum private channel subscribe. Supabase JS tetap memperbarui token Realtime pada event Auth berikutnya.
- Log Unauthorized terakhir yang ditemukan bertanggal 23 Desember 2026 23:35 UTC. WebSocket HTTP 101 pada 24 Desember 2026 00:16 UTC hanya membuktikan handshake transport, bukan otorisasi channel.
- Production migration ledger masih sampai 20261223125137; tidak ada migration/deploy Production. Verifikasi private channel tetap memerlukan E2E browser.


### Audit indikator online dan layout Lounge — 24 Desember 2026
- Akar masalah Production UI lama: deployment aktif masih commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33, sementara source main sudah lebih baru.
- Angka sebelumnya adalah jumlah membership, bukan pemain online; titik hijau statis. RLS Presence INSERT belum ada.
- Batch main menambahkan Presence private-channel, policy INSERT khusus extension presence, dan header normal-flow agar badge tidak menutupi scene/teks.
- Audit detail: docs/LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.
- Source dan migration ada di main; migration belum diterapkan dan Production belum dideploy. E2E dua akun/perangkat masih pending.


### Koreksi akhir media query Lounge — 24 Desember 2026
- Override mobile lama yang masih memaksa padding browser 100px dan judul scene top 74px telah dibersihkan pada CSS commit 361b09b.
- Database Migration CI 51475186457 SUCCESS dari database kosong; Mini Universe CI dan Code Archive untuk CSS final sedang berjalan.
- Audit lengkap tetap di docs/LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.


### Hasil final batch Lounge online/layout — 24 Desember 2026
- Mini Universe CI 51475534686 SUCCESS pada CSS final 361b09b (TypeScript + production build).
- Database Migration CI 51475186457 SUCCESS dari database kosong; seluruh migration lulus dan stack lokal dihentikan.
- Code Archive 51475613557 SUCCESS, artifact 17722652443 untuk main commit 7cfa5fd, 365,221 byte, expires 24 Maret 2027.
- Production masih deployment f11ee66; belum ada apply migration atau deploy. E2E dua akun dan uji visual perangkat tetap pending.
- Audit detail: docs/LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.


## Audit rekonsiliasi Supabase Production — 24 Desember 2026
Source `main` dan Production belum sinkron. Production masih memakai fungsi start room lama; migration admin-room dan policy Presence belum ada. Objek question cache/assignment sudah ada, tetapi versi migration ledger berbeda dari nama versi source, sehingga migration runner tidak boleh dijalankan tanpa rekonsiliasi. Ikuti [Audit Rekonsiliasi Supabase Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md). Tidak ada perubahan Production pada audit ini.


## Koreksi migration ledger Production — 24 Desember 2026
Dua migration question-cache/assignment telah dicocokkan byte-for-byte dengan SQL pada ledger Production dan nama file source diselaraskan ke versi Production tanpa mengubah SQL. Empat migration room/admin/Presence masih menjadi gap rilis. Lihat [audit rilis](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md). Tidak ada perubahan database Production.


## Status rilis Production — 24 Desember 2026
Grisan Universe sudah dirilis ke Production. Empat migration room/gameplay/admin/Presence diterapkan dan diverifikasi; ledger 30/30 cocok dengan nama file migration source. Edge Functions aktif pada versi racing-lobby v7, racing-game v13, leaderboard v9, dan admin-player-management v10; isi terpasang cocok persis dengan source. Vercel deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY. HTTP 200 diperoleh pada homepage, login, games, leaderboard, admin rooms, dan lounge. E2E dua akun/perangkat serta visual desktop/mobile masih menjadi verifikasi lanjutan, bukan alasan menunda rilis. Rincian: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.


## Lounge visual dan integrasi Hub Game — 24 Desember 2026
Lounge browser memakai warna ceria, header identitas ringkas, dropdown Jelajahi Universe, kartu portal dengan pagination UI, serta Hall of Fame sebagai panel sorotan di kanan layar lebar. Katalog game masih bersumber dari konstanta lokal, sehingga pagination membatasi rendering, bukan query Supabase. Hall of Fame Poin Universe membaca ledger resmi dan Hasil Balapan membaca attempt Grisan Circuit selesai. Hub HTML belum menulis hasil karena belum memiliki sesi/validasi server. Pemeriksaan Production read-only menemukan 0 paket aktif, 0 soal aktif, dan 0 assignment paket untuk game; jangan klaim integrasi Hub selesai sampai sumber CBT disinkronkan dan hasil diverifikasi server-side. Detail: Audit UX Lounge (docs/LOUNGE_UNIVERSE_UX_AUDIT_2026-12-24.md).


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


## Verifikasi rilis mini-game — 24 Desember 2026
- Vercel Production deployment `dpl_42PopDHvaVKSBivgXWESyvRnJL53` READY, alias utama `https://grisan-universe-heins14-6684.vercel.app`, source commit `b66cb58f1051226e2cfa941573b5fa7fc501f43a`. Build Next.js selesai dalam 23 detik; kompilasi dan TypeScript berhasil.
- Mini Universe CI run `51488755243` SUCCESS (TypeScript check + production build) pada source runtime `4d5052ed71ebe763a9f03e2b12077331c0a10f08`.
- Code Archive run `51488810458` SUCCESS untuk commit `b66cb58f1051226e2cfa941573b5fa7fc501f43a`; artifact `17727982960` (391,067 bytes).
- Pemeriksaan statis kedua bank soal: masing-masing 5 soal, 4 pilihan per soal, 5 indeks jawaban dalam rentang 0–3, 5 penjelasan; campuran perkalian/pembagian dasar dan seluruh hasil benar tidak melebihi 100.
- Pengujian gameplay browser, kontrol, animasi, dan alur submit poin belum dilakukan. Skor HTML tetap bukan poin resmi Hall of Fame.


## 24 Desember 2026 — Fondasi integrasi game Universe dinamis
- Menambahkan registry data-driven `universe_games` dan sesi privat `universe_game_sessions`; dua game awal didaftarkan melalui bank soal server.
- Menambahkan Edge Function generik `universe-games` v1 (JWT wajib): `catalog`, `start`, `check`, `complete`. Jawaban diperiksa dari snapshot server; satu submit akhir menghitung ulang skor dan memberi poin ke ledger season aktif. Aksi `check` tidak menulis row jawaban berulang.
- RPC `complete_universe_game_session` hanya dapat dieksekusi service_role, mengunci sesi, dan membuat ledger reference unik agar submit ulang tidak menggandakan poin.
- Edge Function `admin-player-management` v14 mendapat aksi admin `game-list` dan `game-save`; statistik Season juga menghitung sesi game Universe.
- Database Production sudah memiliki 2 game terdaftar; belum ada sesi atau poin game karena halaman HTML belum dihubungkan ke API. Hub/Lounge masih memakai katalog frontend statis; UI pengelolaan game belum dibuat.
- Grisan Circuit, tabel attempt balapan, dan rumus poin balapan tidak diubah. Integrasi penuh menunggu bridge HTML, katalog dinamis pada UI, dan E2E.


## Pembaruan integrasi Hub Game — 24 Desember 2026
- Katalog `/games` sekarang mengambil daftar aktif dari Edge Function `universe-games?action=catalog` (POST JSON), bukan lagi konstanta `app/games/catalog.ts`. Metadata judul, deskripsi, ikon, path, dan urutan berasal dari `universe_games`.
- UI memiliki state memuat/kosong/error dan hanya menerima path relatif lokal untuk tautan game. Katalog memerlukan sesi login yang valid.
- Sesi gameplay dan pengiriman poin dua game HTML masih menunggu bridge; halaman Hub tidak menyatakan poin resmi sudah aktif.
- CI TypeScript/build untuk commit `4c01d286591c389168d8edc67292da7391f29404` sedang berjalan saat catatan ini dibuat. Code Archive run `51495176548` SUCCESS untuk commit sebelumnya `f16dc4f`; Code Archive run `51495317764` menunggu untuk commit Hub dinamis.
- Database Migration CI #29 (`51495176534`) sedang berjalan setelah file migrasi duplikat `20261224040100_restrict_season_rotation_to_service_role.sql` dihapus. Mini Universe CI run `51495317886` sedang berjalan. Jangan menyebut kedua validasi lulus sebelum hasil final.
- Tidak ada deploy Vercel Production pada batch ini. E2E akun nyata dan alur game → ledger → Hall of Fame belum diverifikasi.


## Verifikasi final katalog Hub dan clean migration — 24 Desember 2026
- Mini Universe CI run `51495317886` (run #591) SUCCESS: TypeScript check dan production build.
- Database Migration CI run `51495176534` (run #29) SUCCESS: seluruh migrasi diterapkan pada Supabase lokal kosong. Duplikat migration season sudah dihapus; tidak perlu perubahan pada Production.
- Code Archive run `51495317764` (run #573) SUCCESS untuk commit `4c01d286591c389168d8edc67292da7391f29404`; artifact `17730658372` (400,449 byte), kedaluwarsa 24 Maret 2027.
- Hub Game kini membaca katalog dari registry server. Sesi dan scoring game HTML tetap belum diintegrasikan; belum ada E2E terautentikasi atau deploy Vercel untuk batch ini.


## Perubahan prinsip integrasi game — Fun First (24 Desember 2026)
- Jalur standar game tambahan diubah menjadi client-side: gameplay, soal, feedback, skor, dan animasi berjalan di browser; tidak ada request Supabase selama permainan.
- Saat selesai, wrapper `/games/play/[slug]` menerima pesan same-origin dari HTML dan memanggil satu RPC `record_universe_game_result` untuk menyimpan ringkasan ke `player_point_events`.
- RPC memakai `auth.uid()` untuk identitas pemain, membatasi nilai ekstrem, memakai runId unik untuk retry idempoten, tetapi tidak memvalidasi ulang kunci jawaban. Skor bersifat gamifikasi/trust-based, bukan nilai ujian resmi.
- Dikejar Macan dan Charlie Sirkus 3D kini mengirim hasil lokal saat game over/finish. Hall of Fame memakai ledger yang sama.
- Statistik Season v15 menghitung event `universe_game` sebagai satu permainan selesai; tidak bergantung pada row sesi.
- Tabel `universe_game_sessions` dan RPC validasi lama tetap ada sebagai opsi khusus/legacy, tidak dipakai jalur default. Grisan Circuit tidak berubah.
- Beban target: 0 request selama bermain; 1 RPC saat hasil selesai; 1 request katalog ketika Hub dibuka.
- Uji SQL RPC berhasil dalam transaksi rollback; pengujian browser dua akun dan deploy frontend belum dilakukan.


## Verifikasi jalur ringan — 24 Desember 2026
- Mini Universe CI run #605 (`51497325383`) SUCCESS pada source commit `91437c417143d206f21a1522eb47bbb774e31708` (TypeScript + production build).
- Database Migration CI run #31 (`51496749050`) SUCCESS; kedua migration RPC ringan diterapkan dari database kosong.
- Supabase Functions CI run #63 (`51496910497`) SUCCESS; `admin-player-management` v15 sudah aktif.
- Code Archive run #600 (`51497325336`) SUCCESS, artifact `17732271195` (408,995 byte) untuk source commit `91437c4`; Code Archive run #601 (`51497403486`) SUCCESS, artifact `17731058214` (409,033 byte) untuk dokumen kontrak helper.
- Browser E2E belum tersedia, sehingga belum ada klaim hasil game muncul di Hall of Fame dan belum ada deploy Vercel dari batch ini.


## Inventaris Game Universe — 24 Desember 2026

- Inventaris genre, kandidat game, urutan prioritas, dan anggaran interaksi Supabase: [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).
- Grisan Circuit tetap satu game di antara beragam pengalaman. Prioritas multiplayer pertama adalah Misi Pulau (co-op bergiliran); game lokal HTML seperti Tantangan Ingatan/Puzzle Kata dapat ditambahkan dengan backend nol.
- Prinsip biaya: nol query/insert database selama gameplay; Broadcast Realtime hanya untuk aksi diskret dan tetap diperhitungkan terhadap kuota Realtime; maksimal satu RPC hasil per pemain di akhir jika hasil perlu masuk Hall of Fame.
- Tidak membuat tabel/log per aksi, polling, heartbeat, atau streaming posisi. Jangan menganggap private channel mengizinkan client Broadcast send sebelum policy diverifikasi.


## ContentPack offline — 24 Desember 2026
- Validator ContentPack dan tes Node bawaan tersedia di `scripts/validate-content-packs.mjs` dan `scripts/validate-content-packs.test.mjs`.
- CI menjalankan tes dan pemindaian seluruh JSON di `content-packs/`; tidak ada dependency tambahan, koneksi database, atau perubahan Supabase.
- Hub aktif memakai registry `universe_games` melalui Edge Function; GitHub menyimpan konten statis dan Map Pack. `app/games/catalog.ts` tidak otomatis menjadi sumber aktif Hub.
- Belum ada paket JSON aktual, loader runtime, atau Map Pack Misi Pulau. E2E dan deployment tidak berubah status.


## Chat Room dan Broadcast Universe — 24 Desember 2026
- Chat dropdown room yang sudah ada tetap menjadi kanal strategi privat anggota room.
- Policy Production Realtime ditambahkan: anggota room dapat mengirim Broadcast hanya pada topic room sendiri; authenticated users dapat menerima pengumuman pada topic global khusus.
- Listener global dipasang di root layout untuk semua route dan menampilkan panel ketika pengumuman baru diterima.
- Admin dapat memicu pengumuman dari Panel Pengelola; Edge Function memverifikasi role admin, membatasi pesan 160 karakter/tanpa tautan, dan tidak menyimpan pesan ke tabel.
- Migration Production: `20261224041659_authorize_room_broadcast_and_universe_announcements`, sudah diterapkan dan diverifikasi melalui `pg_policies`.
- Source Edge Function dan migration tersimpan di repo; deployment Edge Function/frontend belum dilakukan. E2E dua akun/perangkat masih pending.

## Status komunikasi Universe — 24 Desember 2026
- Chat room tetap berada di dropdown Lounge dan dibatasi ke anggota room; saat ini beroperasi pada fase waiting.
- Ikon Broadcast global dipasang pada root layout sehingga listener lintas route; composer pengiriman hanya tersedia untuk admin.
- Pesan bersifat ephemeral, tidak ditulis ke tabel. Validasi pesan menggunakan helper bersama dan diuji otomatis.
- Jalur komunikasi tidak mengubah alur Grisan Circuit, tabel hasil, atau model biaya gameplay. Multiplayer Misi Pulau tetap menggunakan Broadcast diskret pada private room channel.
- CI kode sedang diverifikasi; E2E dua akun/perangkat dan deployment fitur komunikasi belum dilakukan.

## Core Misi Pulau — progres implementasi 24 Desember 2026
- Fondasi aturan turn-based sudah ditulis sebagai modul murni `lib/games/misi-pulau-core.mjs`; belum ada komponen UI atau subscription Realtime.
- Mekanik minimum: satu pion tim, peta 6×6 deterministik, tiga artefak, tiga gerbang perkalian/pembagian, dan titik pulang. Dua layout diperiksa agar seluruh target tetap terjangkau.
- Event reducer memakai sequence number dan validasi aktor/giliran untuk menolak duplikasi, event out-of-order, dan aksi yang tidak sah. Ini merupakan validasi logika client, bukan otorisasi server.
- Lihat [Arah Multiplayer Game Tambahan](MULTIPLAYER_GAME_DIRECTION_2026-12-24.md). Implementasi berikutnya adalah adapter room Broadcast dan UI; jangan aktifkan katalog sampai alur peluncuran, sinkronisasi, hasil, dan CI lengkap.


## Kontrak pesan Misi Pulau — 24 Desember 2026
- Menambahkan validator protokol pesan room untuk event `turn_action` dan `state_sync`, tanpa dependency atau backend baru.
- Pesan dibatasi ukuran dan divalidasi terhadap room/match/host/roster/sequence serta struktur state dasar sebelum diterapkan oleh adapter.
- Tes protokol ditambahkan ke `npm run test:games` agar selalu berjalan di Mini Universe CI.
- Belum mengubah katalog aktif, Grisan Circuit, Supabase schema/Production, Edge Function, dan deployment.

## Verifikasi protokol room Misi Pulau — 24 Desember 2026
- Mini Universe CI #663 SUCCESS pada commit `c9df036ba764753fe3d591d0d3135e959320df62`: 23 tes, ContentPack tests/validation, TypeScript, production build.
- Code Archive #777 menghasilkan artifact `17738141191` (455.385 byte) untuk commit yang sama.
- Ini hanya fondasi validasi pesan; belum ada adapter WebSocket/UI/launch/result RPC dan belum ada deploy atau E2E.

## Room berbasis pilihan game — 24 Desember 2026
- Lounge mulai memakai satu sistem room dengan metadata `game_slug`, sehingga daftar room dapat menampilkan game, kode room, host, jumlah pemain, dan status menunggu.
- Host memilih game sebelum membuat room. Saat ini hanya Grisan Circuit yang aktif untuk room; Misi Pulau terlihat sebagai opsi mendatang tetapi tetap nonaktif sampai adapter Realtime, UI, dan alur start/finish-nya siap.
- Migration `20261224120000_add_selected_game_to_racing_rooms.sql` menambahkan `game_slug` dengan default aman `grisan-circuit` untuk semua room lama dan RPC game-aware yang baru.
- Edge Function lobby memvalidasi game aktif di server; Edge Function racing menolak room yang bukan Grisan Circuit agar tidak salah meluncurkan balapan.
- Belum diterapkan ke Supabase Production atau dideploy. Migration dan Edge Function perlu lulus CI terlebih dahulu; setelah itu gerbang deployment tetap terpisah.

## Verifikasi Lounge room multi-game — 24 Desember 2026
- Lounge memakai satu backend room. Host memilih game sebelum membuat room; daftar room menampilkan game, kode, host, jumlah pemain, dan status.
- Katalog bersama ada di `lib/games/room-catalog.json`; hanya Grisan Circuit aktif untuk room saat ini. Misi Pulau tetap nonaktif sampai adapter/UI multiplayer siap.
- Lobby server memvalidasi game saat create dan join. Racing-game serta Lounge UI menolak jalur balapan untuk slug selain Grisan Circuit.
- Migration game-aware dan Edge Function sudah lulus CI lokal, tetapi belum diterapkan/deploy ke Production.

### Verifikasi akhir room multi-game — 24 Desember 2026
- Mini Universe CI #688 (run `51515658862`) **SUCCESS** pada source commit `ecb3fc587952f828355a4b0cd8ceec731ead3539`: 26 tes gabungan, Content Pack tests/validation, TypeScript check, dan production build lulus.
- Supabase Functions CI #84 (run `51515210166`) **SUCCESS**: Deno check untuk seluruh Edge Functions, termasuk `racing-lobby` dan `racing-game`; helper room catalog berbagi JSON yang sama dengan UI.
- Database Migration CI #33 (run `51514553421`) **SUCCESS**: seluruh migration diuji dari database Supabase lokal kosong, termasuk penambahan `game_slug` dan RPC create-room game-aware.
- Code Archive #842 (run `51515658823`) **SUCCESS**, artifact `17738949107`, 459.486 byte, source commit `ecb3fc587952f828355a4b0cd8ceec731ead3539`. SHA arsip cocok dengan `main` saat verifikasi.
- Tes CI sempat menemukan dan membantu memperbaiki: kolom `game_slug` yang belum diambil oleh query aktivasi race, serta jalur impor katalog JSON yang keliru. Tes katalog dan seluruh pemeriksaan akhir lulus setelah koreksi.
- Migration belum diterapkan ke Supabase Production; Edge Function dan frontend belum dideploy. E2E dua akun/perangkat masih pending.

## Misi Pulau — integrasi room bersama (24 Desember 2026)
- Misi Pulau kini menjadi game room aktif dalam katalog bersama `lib/games/room-catalog.json`. Satu Lounge dan satu membership backend dipakai; Hub mengarahkan pemain ke Lounge dengan pilihan Misi Pulau terpilih.
- Host memulai lewat aksi server `start_misi_pulau`: server memeriksa host, status, kedaluwarsa, dan roster; menyimpan `active_match_id` serta status `starting`; lalu mengirim satu event `game_start` melalui private topic room.
- `active_match_id` memungkinkan pemain kembali ke pertandingan dari Lounge setelah melewatkan event. Join baru tertutup setelah room berstatus starting.
- Game memakai satu pawn tim pada peta 6×6, tiga artefak, tiga gerbang perkalian/pembagian, giliran 2–15 pemain. Aksi turn dan snapshot hanya Broadcast; tidak ada write DB per langkah.
- Host menjadi coordinator. RLS mengikat `turn_action` ke `auth.uid()` anggota yang mengirim, `sync_request` ke anggota room, dan `state_sync` ke host. Akses SELECT metadata room hanya read-only untuk anggota room. Launch dan room_changed dikirim server service-role.
- Host menyimpan snapshot sesi di sessionStorage untuk pulih dari refresh pada tab yang sama. Jika anggota biasa offline, host dapat membantu giliran mereka. Jika host offline, permainan pause; tidak ada host migration.
- Saat tim menang, setiap akun memanggil `record_universe_game_result` sekali dengan `runId=matchId`, 50 poin tim, 3/3 gerbang. RPC yang sudah ada menjaga idempotensi.
- `universe-games` menampilkan Misi Pulau sebagai game aktif, tetapi aksi standalone quiz untuk slug ini ditolak; Hub mengarahkan ke room Lounge.
- Belum diterapkan ke Supabase Production, belum ada deploy, dan E2E dua akun/perangkat tetap pending.

## Misi Pulau — mode solo dan checkpoint hemat (24 Desember 2026)
- Misi Pulau mendukung 1–15 pemain pada pure game core. Room bersama tetap menggunakan daftar anggota room 2–15; mode solo masuk melalui Hub tanpa membuat room palsu.
- Hub menyediakan dua pintu: MAIN BERSAMA menuju Lounge room, JELAJAH SENDIRI menuju `/games/misi-pulau?solo=1`.
- Mode solo memakai core reducer yang sama dengan multiplayer, satu playerId, tanpa Supabase Realtime/channel.
- Progres solo disimpan dalam satu baris per akun di `misi_pulau_progress`, melalui RPC `get_misi_pulau_checkpoint` dan `save_misi_pulau_checkpoint`. Data hanya matchId, posisi x/y, daftar artefak, gerbang terbuka, dan status playing/won.
- Checkpoint ditulis saat artefak ditemukan, gerbang terbuka, menang, atau setiap lima aksi valid. Tidak ada polling dan tidak ada write per langkah. Jika save sebelumnya masih berjalan, checkpoint terbaru diantrikan.
- Restore membangun ulang peta deterministik dari matchId; challenge aktif dan riwayat aksi tidak disimpan. Jika keluar sebelum checkpoint berikutnya, maksimal empat aksi terakhir dapat diulang.
- Poin kemenangan memakai RPC hasil idempoten yang sudah ada, satu kali per matchId.
- Grisan Circuit mode solo sudah memakai dua rival AI lokal di Three.js; mereka disembunyikan pada balapan room, sehingga tidak dibuat akun dummy atau write Supabase.
- Migration checkpoint masih hanya di repo, belum Production; deployment dan E2E masih menunggu gerbang terpisah.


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

### Status batch terbaru — 24 Desember 2026
- Batch A room lifecycle: source guard dan regression test selesai; Mini Universe CI run `51528990282` SUCCESS.
- Batch B checkpoint SQL: fragmen yatim dibuang, validasi UUID diperketat, dan regression test ditambah. Clean reset migration versi terbaru masih menunggu Database Migration CI run `51528990320` yang masih start disposable Supabase stack.
- Code Archive run `51528990271`, artifact `17745051540`, 495.732 byte, cocok dengan source `0e1fda3957bf6bc99b55e7cf1073981edc318673`.
- Tidak ada Production migration atau deployment; E2E dua perangkat dan private Broadcast tetap pending.

### Hasil gerbang deployment batch — 24 Desember 2026
- Batch A: CI kode lulus (Mini Universe CI #787).
- Batch B: clean migration reset lulus (Database Migration CI #56); source migration tidak berubah setelah pengujian, hanya dokumentasi yang diperbarui.
- Code Archive #1112 cocok dengan commit `92fc5e5b33ced0e4dc877d990a08c644c59124a7`.
- Belum ada perubahan Production. Tahap berikutnya tetap audit/tes private Realtime dua akun, lalu persetujuan deployment DB → Edge Functions → Vercel.

### Audit keamanan Realtime — 24 Desember 2026
- Policy statis Broadcast room telah diperiksa: read dibatasi anggota; action, sync request, dan state snapshot memiliki policy insert terpisah dengan pemeriksaan identitas/membership/status. Presence tetap terpisah.
- E2E private Realtime dua akun/perangkat masih menjadi gerbang sebelum mengaktifkan multiplayer Misi Pulau di Production.
- Code Archive #1113 artifact `17745365974` tersedia untuk source `ec8666b964bfb19e82a05d19891515569720ef44`.

### Status batch terbaru — 24 Desember 2026
- Batch A regression finish/idempotency: 51/51 tests lulus, 4/4 Content Pack tests, TypeScript, validator, production build.
- Batch B clean migration reset: Database Migration CI #56 SUCCESS pada source SQL terbaru; batch test berikutnya tidak mengubah SQL.
- Code Archive run `51529764222`, artifact `17743913790`, source `ec6ff5fa563227e91fed9a71df642c936ea2d971`.
- Tidak ada Production migration atau deployment. Private Realtime E2E dua perangkat tetap menjadi gerbang sebelum aktivasi.

### Perbaikan hasil Misi Pulau per sesi — 24 Desember 2026
- Audit menemukan state hasil solo sebelumnya memakai satu boolean global. Jika pemain memulai petualangan baru sebelum respons penyimpanan hasil lama selesai, respons lama berpotensi menandai sesi baru sebagai sudah tersimpan.
- Diganti menjadi identitas matchId per run: hasil yang sudah tersimpan hanya berlaku untuk run tersebut; respons lama hanya memperbarui UI bila run yang sama masih aktif; poin tampilan direset saat memulai petualangan baru.
- Ditambahkan regression test yang memeriksa guard per-run dan mencegah state respons lama diterapkan pada run baru.
- CI untuk perubahan kode awal berjalan pada commit 551ed318ee4588b0867d7988cc4d1e9142fa601d; hasil final setelah test tambahan harus diverifikasi pada CI commit terbaru sebelum batch dinyatakan lulus.
- Tidak ada perubahan SQL, RPC, skema, atau alur permainan. Tidak ada deploy Production. Uji browser dua perangkat tetap menunggu.

### Verifikasi final batch hasil per-run — 24 Desember 2026
- Mini Universe CI #792 (run 51531059125) SUCCESS pada commit 1a6cdb372c8d43de204b42de0b93e10b5a1a104e: 52/52 game/protocol/security/checkpoint regression tests lulus, 4/4 Content Pack tests lulus, validator Content Pack, TypeScript, dan production build lulus.
- Regression test baru untuk penyimpanan hasil per-run ikut dijalankan dalam CI; 0 gagal.
- Code Archive #1125 (run 51531059164) SUCCESS, artifact 17745399044, ukuran 502.366 byte, SHA-256 ed809969d663f460f16548dd10d4c3a4a460704b7649519700bd2f44c71de268; source SHA sama dengan commit main 1a6cdb372c8d43de204b42de0b93e10b5a1a104e.
- Perubahan sesudahnya hanya pembaruan dokumentasi batch; arsip final dibuat kembali dari commit dokumentasi berikutnya.
- Tidak ada perubahan SQL, tidak ada Production migration/deploy, dan E2E private Realtime dua perangkat tetap tertunda.

### Gerbang akhir pada main — 24 Desember 2026
- Mini Universe CI #793 (run 51531305051) SUCCESS pada commit fea5069eb0cce147e1ad27e502459e8b75f3326a. Game/protocol/security/checkpoint tests: 52/52 lulus; Content Pack tests: 4/4 lulus; validator, TypeScript, dan production build lulus.
- Code Archive #1128 (run 51531307107) SUCCESS untuk source commit yang sama. Artifact 17744663471, ukuran 503.489 byte, SHA-256 d26b0f3a914fce5bc2656960aaff7346b6c1b5bc4da66ce9136e7e78bd1f7c99.
- Tidak ada perubahan SQL atau deploy Production. E2E private Realtime dua perangkat tetap tertunda.

### CI dan arsip kode final — 24 Desember 2026
- Mini Universe CI #794 (run 51531520642) SUCCESS pada commit 5d59de9969a520e9365d31219cc1e84cad5440da: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validasi Content Pack, TypeScript, dan production build lulus.
- Code Archive #1131 (run 51531520536) SUCCESS pada source commit yang sama, artifact 17744968803, ukuran 504.649 byte, SHA-256 3fb86bf219d1cd96cfe7f1a7a970c8622738e694ace67755a6e64c3a3ad7e2aa.
- Snapshot arsip setelah pembaruan dokumentasi dibuat terpisah; verifikasi source SHA dilakukan terhadap main terakhir.

### Batch sinkronisasi snapshot otoritatif Misi Pulau — 24 Desember 2026
- Audit menemukan pemain non-host dapat mengaktifkan kontrol setelah channel tersambung tetapi sebelum menerima snapshot host; state lokal awal belum tentu sama dengan progres room yang sebenarnya.
- Ditambahkan `authoritativeStateReady` sebagai syarat `canPlayMissionRoom`. Host menandai state siap setelah memulihkan/membuat state lokal; pemain non-host baru siap setelah menerima snapshot valid dari host.
- Saat non-host reconnect atau channel error/timeout/closed, readiness direset dan kontrol tetap terkunci sampai snapshot valid diterima kembali. Channel readiness, host presence, room status, dan giliran tetap menjadi syarat yang sudah ada.
- Regression test helper memeriksa bahwa state belum otoritatif tidak dapat memainkan room; TypeScript memastikan properti baru terhubung ke client dan deklarasi tipe.
- Mini Universe CI #796 (run `51536237246`) SUCCESS pada commit `f5d82f8d23ea570df967e06367498667dfb32232`: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1136 (run `51536237271`) SUCCESS untuk source commit yang sama; artifact `17747249803`, ukuran 505.742 byte, SHA-256 `08d970f7f77b5bc11c219662c4962ea97ef7ea322aa7980788f79309ef17b911`.
- Tidak ada perubahan SQL, RPC, atau frekuensi penyimpanan; tidak ada deploy Production. Private Realtime E2E dua perangkat masih belum diverifikasi.


### Batch antrean checkpoint solo — 24 Desember 2026
- saveCheckpoint kini menggunakan antrean serial. Pemanggil menunggu write yang dijadwalkannya, termasuk bila harus menunggu RPC sebelumnya.
- Urutan write tidak dapat saling mendahului; error satu write tidak merusak antrean sehingga retry berikutnya tetap bisa berjalan.
- Tidak ada polling, penulisan per langkah, perubahan RPC/skema, atau perubahan alur gameplay.
- Regression tests ditambahkan untuk in-flight wait, urutan write, dan retry setelah error.
- Source commit 8bfdb6518423fd5a5c37ce3f28260ef610de521b; Code Archive #1139 artifact 17746594195, SHA-256 50e10253fbf2066dd467c6a0a9973e0ed563fed2bb2309253adbebd76e44063b.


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


## Lounge readability correction — 24 Desember 2026
- Audit source menemukan teks empty-state dan tautan avatar/profil masih memakai warna pucat dari tema gelap, sementara room browser sudah mendapat permukaan/latar yang lebih terang. Ini menyebabkan kontras tidak konsisten.
- Batch visual koreksi menyatukan latar biru-kertas/krim yang lembut, pola titik statis berjarak (tanpa starfield bergerak), header biru tua, kartu putih, dan teks biru tua/hijau tua.
- Empty-state “Buat room pertama…” kini berada di panel putih dengan teks gelap; tautan avatar/profil menjadi pill putih dengan teks biru tua dan focus ring.
- Tidak mengubah alur room, identitas, game, atau backend. Regression tests mengunci pola, palet, dan kedua elemen teks.


## Status rilis koreksi keterbacaan Lounge — 24 Desember 2026
- Source runtime: commit df7fe4042c6dedfacd63689ac50ddb124e28bbc2.
- Production frontend: deployment dpl_GHX5GZzsVidpVc6LmdXCvh4veyRv READY; alias utama https://grisan-universe-heins14-6684.vercel.app.
- Mini Universe CI #816 SUCCESS: 68/68 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1200 SUCCESS: artifact 17751312639, 528,534 byte, SHA-256 1d4701bb01cf619ed5d6899fcdffd468a44977ef2eb9c7ee5392adf89051b048. Arsip berisi 186 file pada commit runtime yang sama dengan Production.
- Tidak ada migration, Edge Function, atau perubahan alur/gameplay pada batch ini. Verifikasi browser visual desktop/HP dan E2E dua akun/perangkat tetap pending.

 
## Misi Pulau — 3D world dan ketahanan koneksi — 24 Desember 2026
- Misi Pulau room dan solo kini memakai komponen Three.js `app/games/misi-pulau/world.tsx`: pulau 3D dengan terrain bertingkat, pohon/rintangan, artefak 3D, gerbang, portal keluar, dan model avatar yang sama dari Lounge. Layout/aturan game tetap 6×6 deterministik, tiga artefak, tiga gerbang matematika, dan finish; hanya presentasi visual yang berubah.
- Kontrol WASD/panah di dunia 3D mengirim event melalui `submitAction`; validasi core tetap menjadi sumber aturan. Tombol arah yang sudah ada tetap tersedia untuk perangkat sentuh.
- Sinkronisasi multiplayer: presence host tidak lagi menjadi syarat mutlak tombol bermain; channel dan snapshot otoritatif tetap dipakai. Host tidak terkunci oleh echo presence-nya sendiri. Guest mengulang permintaan snapshot sampai diterima, mengulang broadcast snapshot dua kali bila ACK terlambat, dan mempertahankan satu aksi tertunda untuk retry berkala sampai snapshot host mengonfirmasi sequence.
- Aksi yang diterima host tetap divalidasi oleh protocol/core. Snapshot host tetap disimpan pada sessionStorage agar reconnect host tidak menghapus progres tab.
- Tidak ada migration, tabel baru, Edge Function, atau write per langkah ke database. Hasil tetap dicatat saat misi selesai; solo checkpoint tetap memakai mekanisme lama.
- Regression test baru: `scripts/misi-pulau-world.test.mjs`; ditambahkan ke `npm run test:games`. Verifikasi browser visual, WebGL pada perangkat HP, dan E2E dua akun masih harus dilakukan setelah batch dirilis.

- Aksi host untuk membantu giliran pemain offline memakai `actorId` milik host dan `turnPlayerId` sebagai pemilik giliran. Protocol hanya menerima delegasi jika `actorId === hostPlayerId`; ini tetap cocok dengan RLS yang mengikat actor ke `auth.uid()` dan mencegah guest menyamar sebagai pemain lain.
- Presence hanya dipakai untuk status online dan mendeteksi giliran offline, bukan syarat utama semua pemain boleh bergerak. Guest menyimpan satu aksi tertunda dan mengirim ulang hingga sequence dikonfirmasi snapshot host.


## Misi Pulau 3D — batch rilis Production
- Runtime source: `61e6f3a92dfe1fac2a653710e27582fe14d436a4`.
- Mini Universe CI #838 SUCCESS: 77/77 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build lulus.
- Production deployment `dpl_5dzV8o8V2DktBcYFPEPJBEoJz1xF` READY; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app`.
- Runtime Code Archive #1255 SUCCESS: artifact `17752643966`, 536,445 bytes, 188 file. Arsip terbaru branch docs sebelum catatan rilis: Code Archive #1260, artifact `17754085238`, 536,860 bytes.
- Tidak ada migration atau Edge Function baru. Visual WebGL di desktop/HP dan E2E dua akun masih menunggu pemeriksaan nyata.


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


### Misi Pulau controls/pause/audio batch
- Input direction is camera-relative to a locked initial camera heading; avatar rotation no longer feeds back into camera yaw.
- Manual pause freezes elapsed time and saves solo checkpoint via existing RPC or room state to sessionStorage. Resume shifts startedAt so paused time is excluded.
- Local synthesized SFX/music use Web Audio API; mute available; no external audio or Supabase dependency.
- No schema, Edge, Realtime, or dependency changes. See CHANGELOG for batch verification gates.


### Production release — Misi Pulau controls/pause/audio
- Main source `1c83c04d371fd6f0d03e37dfc023b7ceced64987`; PR #8 plus formatting hotfix PR #9.
- Mini Universe CI #880 SUCCESS: 90/90 game regression tests, 4/4 Content Pack tests, validator, TypeScript, Production build.
- Production Vercel READY: `dpl_5GJUWrYfxno4YQxLKXatvSGnUMUi`; primary alias `mini-universe.vercel.app`.
- Code Archive #1292, artifact `17759012072`, 560,964 bytes, SHA-256 `f0669a9b3a8f5f60e4111d29a0ba4a69ee28591129eaf5cf3ca76c851ee2c633`.
- No Supabase schema/Edge/Realtime changes. Real-device visual/audio and two-device E2E remain pending.


### Misi Pulau camera/input/checkpoint fix — Production
- Controls use actual camera view direction, not avatar facing. Camera follow continues even while question/pause disables movement.
- Checkpoint trigger is re-armed only after a correct answer is recorded; wrong answers retain the active checkpoint.
- PR #10 merged; main CI #883 and PR CI #882 pass (94/94 game tests, 4/4 Content Pack tests, validator, TS, build).
- Production READY `dpl_FBYTvmhEu1PTKLBXuSqfn6C2UBuN` on commit `8dc39609e9b67135f541d3982d5e4c38ec1a835a`.
- Archive #1298 artifact `17758464093`, SHA-256 `cbc8c03f4b2c87f3779e69bbc7385e5d00ef6268cbf627d3c555c126fd779717`.
- Supabase untouched; real browser/device E2E remains pending.

## Misi Pulau — koreksi lateral dan kamera manual (batch berikutnya)
- Branch `fix/misi-pulau-lateral-camera-orbit` membalik sumbu input lateral setelah laporan pengguna bahwa kiri/kanan masih tertukar; maju/mundur dipertahankan.
- Kamera mendapat tombol putar kiri/kanan 45° dengan easing terbatas dan tombol reset. Pergerakan avatar tetap relatif terhadap arah pandang kamera aktual.
- D-pad, checkpoint yang sudah normal, 20 soal, skor, finish, dan room flow tidak diubah.
- Tidak ada perubahan backend/Supabase atau dependency baru.
- Verifikasi CI/arsip/deploy belum dinyatakan sampai workflow selesai; visual WebGL desktop/HP dan E2E perangkat tetap pending.

## Rilis Production — koreksi kiri-kanan dan kamera manual Misi Pulau — 24 Desember 2026
- PR #11 merged ke `main`; source commit `7e9c13955acfb4683ef2d03f55b9347ea433f14a`.
- CI PR #885 dan Main CI #886 SUCCESS. Main: 95/95 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript check, dan Production build lulus.
- Vercel Production READY: `dpl_9Pi5qoxHcqGBg1HGAiQ1VjCSqacc`; alias utama `https://mini-universe.vercel.app` dan alias `https://grisan-universe-heins14-6684.vercel.app`.
- Code Archive #1304 SUCCESS: artifact `17760501633`, 566,193 bytes, SHA-256 `13f01f7be5cff4bf720af4efb646d3765b8513bd85b6bc38107ed29eb79bc1c4`, source commit sama dengan Production; retensi sampai 24 Maret 2027.
- Arsip dokumentasi pascarilis #1321 SUCCESS: run `51573040534`, artifact `17761669224`, 573,174 bytes, SHA-256 `0578cdf491b837845160e9e4a0cad553abb22fbc511ba0a6bebcb370d43483a1`, source docs commit `2c393bb000793ad73cd90b4bc992ebf47f7f2368` (retensi sampai 24 Maret 2027).
- Supabase tidak berubah: tanpa migration, schema, RPC, Edge Function, Realtime, dependency, atau write tambahan.
- E2E WebGL desktop/HP, rasa orbit kamera, kontrol sentuh, dan siklus misi penuh masih perlu pemeriksaan nyata; tidak diklaim lulus dari CI.

## Misi Pulau — HUD skor sementara dan panduan gerbang
- Poin sementara tampil selama misi; dihitung di client dari elapsed time dan wrong answers dengan formula yang sama dengan skor akhir/SQL. Hanya preview; tidak disimpan dan tidak memanggil Supabase.
- Saat 20/20 soal selesai dan run masih playing, tombol panduan membuka minimap dan mengarahkan kamera ke gerbang di koordinat map (0,27). Avatar tetap berjalan manual ke gerbang untuk finish.
- Backend, room flow, checkpoint, skor akhir, dan kebutuhan koneksi tidak berubah.

## Rilis Production — HUD poin sementara dan panduan gerbang Misi Pulau — 24 Desember 2026
- PR #12 merged ke `main`; runtime source commit `02d607ff90df750861c8bbcd47bad4b7ad3ff7f2`.
- Main CI #888 (run `51570600442`) SUCCESS: 97/97 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_VkwWVHyYZXjHP8QoncAy8cSFL8U4`; alias `https://mini-universe.vercel.app`, `https://grisan-universe-heins14-6684.vercel.app`, dan git-main alias aktif.
- Code Archive #1310 SUCCESS: artifact `17760763150`, 569,534 bytes, SHA-256 `ab6383b8a23744a1f56273a4e41d047ee8721cbd18b95ea6e89427082d409c7d`; source SHA sama dengan commit Production; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase: fitur poin sementara dan panduan gerbang dihitung/dioperasikan di client; tanpa migration, schema, RPC, Edge Function, Realtime, query/write baru, atau dependency.
- Verifikasi browser WebGL nyata, layout desktop/HP, arah kamera ke gerbang pada posisi berbeda, dan siklus finish lengkap masih menunggu uji perangkat; tidak diklaim lulus dari CI.

## Avatar Studio — perluasan variasi — 24 Desember 2026
- PR #17 merged ke `main`; source commit `f87ce585ff00bba27587789350a4a7c17eeeab2f`.
- Menambah 4 gaya rambut (Afro, Mohawk, Belah Samping, Dua Sanggul) dan 4 gaya pakaian (Varsity, Gaun, Baju Astronot, Jubah).
- Editor, model 3D bersama untuk preview/Lounge, thumbnail SVG, dan allowlist server diselaraskan; konfigurasi lama tetap kompatibel (`spiky` tetap diterima).
- CI PR #896 SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- Tidak ada perubahan Supabase/schema/RLS/RPC/Edge Function/dependency dan tidak ada deploy Production baru dari batch ini.
- Uji visual browser/WebGL desktop/HP dan konsistensi avatar setelah simpan/muat ulang masih pending; jangan menganggap CI sebagai E2E.

## Avatar Studio — putar preview & aksesori dua slot — 24 Desember 2026
- PR #18 merged ke `main`; commit `0a8a5de8c6c809e1269a295a9fd26c5fd12df93d`.
- Preview 3D kini dapat diputar dengan drag horizontal, tombol putar kiri/kanan 45°, dan reset tampak depan; sudut putaran dipertahankan ketika pilihan avatar berubah.
- Menambah slot aksesori tambahan (syal, ransel, sayap, kalung, gelang lengan, sabuk alat) yang dapat dikombinasikan dengan aksesori kepala/wajah. Editor, builder 3D preview/Lounge, thumbnail SVG, hidden form, dan server allowlist sinkron.
- Field `wearable` opsional untuk kompatibilitas config lama; form lama tanpa field baru diterima sebagai `none`.
- Regression test `scripts/avatar-studio.test.mjs` ditambahkan ke `npm run test:games`, memeriksa opsi lintas layer, pointer rotation, dan kompatibilitas data lama.
- PR CI #901 dan Main CI #902 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, Production build.
- Production READY: `dpl_6ZyajMjJKNuDDWkuLst5wsx5kX4m`, source commit di atas; alias utama aktif.
- Code Archive #1355: artifact `17772330571`, 581,226 bytes, SHA-256 `27d77a1b9f691880d082208e30678578ac07e9dbb7e514aa73946dcdd62dce4a`.
- Tidak ada perubahan Supabase/database/schema/RPC/Edge Function/dependency. Browser visual/WebGL, drag mouse/touch, save-reload, dan Lounge desktop/HP masih pending verifikasi nyata.


## Integrasi bank soal TKA — validasi penerima snapshot — 25 Desember 2026
- Penerima sinkronisasi memvalidasi versi kontrak 1, UUID paket/soal, metadata, tipe soal, sort order, duplikasi, batas 100 paket/5.000 soal/8 MiB sebelum memanggil RPC cache.
- Respons error, JSON rusak, versi tak dikenal, atau payload invalid ditolak sebelum database; cache lama tidak disentuh.
- Tes regresi `scripts/tka-question-snapshot.test.mjs` masuk ke `npm run test:games`; belum diklaim Production aktif atau E2E nyata.

## Integrasi TKA — provider snapshot, receiver, dan kesiapan SSO — 25 Desember 2026
- TKA PR #18 merged ke `hasanaskari88/tka-platform/main`; merge commit `3e3355e90ebf7be9ae0d8f1abb0a976b32d62b49`. CI `51716544380` SUCCESS (22 assertion kontrak, TypeScript, ESLint file integrasi, arsip); artifact `17820748744`, SHA-256 `1e2417d094beb74418094c8081ecd94bd45639320d750cba86878866949fabd7`.
- Grisan PR #32 merged ke `main`; commit `bbfaf5020ec7ced1ea83dca7ebdb240b360ad401`. PR CI: Mini Universe `51716799800` dan Supabase Functions `51716799826` SUCCESS. Main CI: `51716932916` dan `51716932875` SUCCESS.
- Penerima TKA memvalidasi versi, UUID, metadata, duplikasi, batas 100 paket/5.000 soal/8 MiB sebelum cache RPC; tes regresi ada di `scripts/tka-question-snapshot.test.mjs`.
- Supabase Edge Function `admin-player-management` aktif versi 23; verify_jwt tetap false sesuai konfigurasi sebelumnya, autentikasi internal function tidak diubah. Tidak ada migration/schema/database write baru pada batch ini.
- Vercel Production READY: deployment `dpl_CRVy9p25E2UtjVf3EoS4o6j33nmd`, source commit di atas; alias `https://mini-universe.vercel.app` dan alias Grisan aktif.
- Code Archive run `51716932890` SUCCESS; artifact `17820494728`, 615,028 bytes, SHA-256 `f7a37ec44a4e51831c2ccb9c88ce47506de566e18599f245e17f5f0bbe0c288b`; retensi 90 hari.
- API provider TKA sudah masuk repo `main`, tetapi belum live: project TKA tidak ditemukan pada koneksi Vercel/Supabase yang tersedia. Migration TKA dan secret `GRISAN_QUESTION_SYNC_TOKEN` / `TKA_QUESTION_SYNC_URL` / `TKA_QUESTION_SYNC_TOKEN` belum diterapkan. Tidak ada klaim sinkronisasi E2E.
- Jalur SSO terkonfirmasi: Supabase Auth TKA mendukung OAuth 2.1/OIDC Authorization Code + PKCE. Memerlukan OAuth Server diaktifkan, consent page, client Grisan, dan signing key asimetris untuk ID token OIDC. Mapping `(iss, sub)` ke profil Grisan dan pemakaian Hall of Fame belum diimplementasikan.
- Skor, poin, dan riwayat tetap menjadi data Grisan; TKA menjadi sumber identitas dan bank soal setelah aktivasi. Login lokal Grisan tetap fallback.

## TKA OIDC login — callback dan provisioning profil — 25 Desember 2026
- PR #33 disiapkan untuk login TKA opsional melalui Supabase Custom OIDC Provider `custom:tka`; tombol hanya tampil jika `NEXT_PUBLIC_TKA_SSO_ENABLED=true`.
- Callback `/auth/callback` menukar authorization code dengan session, memverifikasi user melalui Auth, dan membatasi `next` ke path same-origin.
- Edge Function `admin-player-management` memiliki action `provision-tka-player` yang hanya menerima identity `custom:tka`; profil dibuat idempotent, role selalu `player`, class_id null, nama tampilan dibatasi, username teknis berasal dari UUID.
- Tes baru: `scripts/tka-player-provision.test.mjs` dan `scripts/tka-oidc-callback.test.mjs`; keduanya masuk `npm run test:games` dan Edge Functions CI.
- Tidak ada migration/schema baru; login lokal tetap aktif. Existing local profiles tidak otomatis digabung dengan akun TKA; account linking aman disiapkan sebagai tahap terpisah.
- CI, merge, deploy Edge Function, dan Production deploy masih menunggu hasil PR. OAuth Server TKA dan Custom OIDC Provider Grisan belum dikonfigurasi.

## SSO TKA — login Grisan siap kode, belum diaktifkan — 25 Desember 2026
- TKA OAuth consent UI PR #19 merged di TKA commit `7144a0fa69c82bcc57a98e29b61580faf8f919b8`; CI `51717518848` SUCCESS; artifact `17822140724`, SHA-256 `344669bec8a783575933d6fe5b62c5fb9e2a6eaafb62579ce099a540ec80026b`.
- Grisan PR #33 merged ke `main` commit `001072f19ea77f2d264acc0e2b9f106ab173bf60`; CI `51718649983` dan `51718649953` SUCCESS.
- Login Grisan memakai Supabase Custom OIDC Provider `custom:tka`; callback `/auth/callback` menukar code, memvalidasi user, dan membatasi redirect same-origin.
- Provisioning profil hanya menerima identitas TKA terverifikasi; role selalu player, kelas null, dan operasi idempotent. Tidak ada migration/schema baru.
- Edge Function `admin-player-management` versi 24 ACTIVE; Vercel Production READY `dpl_A5w4bvK5bt73o3xqZRctnUJ8sPpD`, alias `https://mini-universe.vercel.app`.
- Arsip Grisan `17822007072`, SHA-256 `f1e9b68e205f54644571d59e8c81a263c45bf97b12e3e707c822f739c0c7cdaa`.
- Login TKA belum aktif karena OAuth Server TKA dan Custom OIDC Provider Grisan belum dikonfigurasi; feature flag tetap off. Existing local accounts tidak otomatis digabung; linking aman perlu tahap terpisah.
- API provider soal TKA PR #18 juga sudah merged, tetapi belum live karena project Supabase/hosting Production TKA belum tersedia pada koneksi; migration dan secrets belum diterapkan. Sinkronisasi E2E belum diklaim.


## Pemeriksaan deployment integrasi TKA — 25 Desember 2026
- Vercel Production Grisan Universe READY: `dpl_A5w4bvK5bt73o3xqZRctnUJ8sPpD`, alias `mini-universe.vercel.app`, runtime commit `001072f19ea77f2d264acc0e2b9f106ab173bf60`.
- Vercel Production TKA READY: `dpl_7A5SFQmXNjLqFLUDg9V2o6HtWf6H`, alias `grisan.vercel.app`, source main commit `3b35d7f6a7d873627f13c4d81ab916aeb4cc9d15`.
- Ini konfirmasi deployment dan alias saja; HTTP token tests, manual question sync, dan OIDC E2E belum lulus/belum diverifikasi.
- Token sync tetap menunggu konfigurasi di Vercel TKA dan Supabase Edge Function Grisan. OIDC tetap menunggu OAuth Server/signing key/client dan Custom OIDC Provider. Feature flag SSO tetap off.
- Detail gerbang dan langkah aktivasi: `docs/TKA_PRODUCTION_SYNC_VALIDATION_2026-12-25.md`.


## Integrasi TKA — status setelah token dipasang — 25 Desember 2026
- Pengguna mengonfirmasi token sudah dipasang. Metadata Vercel TKA mengonfirmasi `GRISAN_QUESTION_SYNC_TOKEN` ada pada environment Production (nilai secret tidak dibaca).
- Deployment terbaru TKA Production `dpl_BqxvDYtVvJzigu43bdTf3G7SzVMh` READY pada commit `e3e990be32ae7b33c4efd532296d7b1fb5b269cb`; alias `grisan.vercel.app` terpasang.
- Grisan `admin-player-management` ACTIVE v24; aksi `question-sync` sudah tersedia dan memeriksa URL/token server-side sebelum fetch, validasi snapshot, dan RPC cache. Cache lama dipertahankan jika proses gagal.
- Konektor tidak menampilkan nilai/keberadaan secret Supabase Edge Function secara langsung; status konfigurasi sisi Grisan perlu dikonfirmasi melalui panel admin atau sync run. Endpoint HTTP publik belum dapat diuji dari jalur pemeriksaan ini. Tidak ada klaim 401/200 atau sinkronisasi berhasil.
- Berikutnya: admin Grisan menjalankan satu sync manual, mencocokkan paket/soal, memeriksa riwayat run dan cache. Setelah itu lanjutkan OIDC terpisah; SSO tetap off.


## Batch #45 — Misi Pulau room finish presence recovery — 25 Desember 2026
- Menutup celah ketika broadcast `player_finished` terlewat: status selesai kini ikut disimpan pada metadata Presence pemain dan direkonsiliasi host pada event Presence sync/reconnect.
- Helper `getFinishedRoomPlayerIds` hanya menerima player yang ada di roster room dan presence key yang cocok dengan playerId; broadcast tetap menjadi jalur cepat.
- Menggunakan policy Presence anggota room yang sudah ada. Tidak ada perubahan database, migration, RPC, Edge Function, RLS, dependency, polling, atau write Supabase baru.
- Regression tests ditambahkan untuk roster allowlist, metadata palsu, reconnect/missed broadcast, dan integrasi Presence client. CI/deploy/archive menunggu gerbang batch.
- E2E dua akun/perangkat belum diuji dan tidak diklaim lulus.


### Rilis Production — Batch #45 Misi Pulau room finish presence recovery — 25 Desember 2026
- PR #45 merged; source runtime commit `6c03ab4cf9e076fef7c7ac60d2bc9640c4ca5f7b`.
- PR CI #971 (run `51782568838`) SUCCESS; Main CI #972 (run `51782681530`) SUCCESS. Game/protocol/security/regression 178/178, Content Pack tests 4/4, validator, TypeScript, dan Production build lulus. PR CI #970 awalnya menangkap assertion test yang tidak sesuai jalur `channelRef.current`; diperbaiki dan seluruh CI ulang lulus.
- Vercel Production READY: `dpl_2ZfrripZbVrRk74vGazyrgb9AQhQ`, alias `https://mini-universe.vercel.app`. Smoke check `/`, `/login`, `/games/misi-pulau` HTTP 200; runtime error scan 1 jam bersih.
- Code Archive #1503 SUCCESS: run `51782681498`, artifact `17847920092`, 662,838 byte, SHA-256 `15444fb4ef2d1998b29e355061b4932a162c38deb86d1c0ad1392c7b10eb3362`; retensi sampai 25 Maret 2027.
- Tidak ada perubahan database/Edge Function/RLS/dependency atau database write tambahan. E2E dua akun/perangkat tetap pending dan tidak diklaim lulus.


## Batch #46 — pemulihan ringan saat host gagal menutup room — 25 Desember 2026
- Kegagalan sementara pada `finish_misi_pulau` tidak lagi mengganti layar kemenangan dengan error fatal. Host mendapat tombol manual `COBA TUTUP ROOM LAGI`.
- Tidak ada retry otomatis/polling. Satu aksi manual = satu pemanggilan Edge Function; penutupan server tetap host-only dan idempotent. Status lokal ikut diperbarui saat sukses.
- Tidak ada migration/schema/RPC/RLS/Auth/dependency/Realtime tambahan. Hanya jalur update status room yang memang ada.
- Regression test ditambahkan; CI/deploy/archive menunggu gerbang. E2E dua akun/perangkat tetap pending.


### Rilis Production — Batch #46 pemulihan ringan saat host gagal menutup room — 25 Desember 2026
- PR #46 merged ke `main`, runtime commit `d20245d369bb4c8882c6ac85e4fa509a69950896`.
- PR CI #973 (run `51784480164`) dan Main CI #974 (run `51784588029`) SUCCESS: 179/179 game/protocol/security/regression tests, Content Pack tests/validation, TypeScript, dan Production build lulus.
- Production READY `dpl_4waqnQTBbjfELUGZRpY1dtaf3f5q`; alias `https://mini-universe.vercel.app`. Smoke check `/`, `/login`, `/games/misi-pulau` HTTP 200; runtime error scan 1 jam bersih.
- Code Archive #1508 SUCCESS: run `51784588083`, artifact `17848141665`, 665,009 byte, SHA-256 `c95dcf329f6a6064d90fe3aad85cc20919f794ef720f74c4e1cf2e12ba6a23e5`; retensi sampai 25 Maret 2027.
- Tidak ada polling/retry otomatis, migration/schema/RPC/RLS/Auth/dependency baru. Tidak ada write Supabase baru selain update status room yang memang sudah ada pada aksi finish. E2E dua akun/perangkat tetap pending.


## Penyelarasan database TKA dan Grisan — 25 Desember 2026
- Keputusan: TKA adalah sumber utama paket/soal terbit; Grisan menyimpan cache snapshot privat untuk game. Tidak melebur dua database atau mengganti tabel domain game dengan tabel CBT.
- Audit read-only TKA: 46 paket terbit berisi 1.783 soal; 7 paket belum terbit berisi 129 soal. Total tabel questions 1.912. Profil: 31 siswa, 9 admin.
- Audit read-only Grisan: cache 46 paket/1.783 soal, seluruhnya aktif; sync run terakhir success. Tidak ada payload/hash kosong. Dua pemain dan satu admin tetap pada profile Grisan; dua kelas tetap kelas pemain.
- TKA `exams/questions/answers/exam_sessions/practice_attempts` tetap domain CBT. Grisan `game_profiles/game_classes`, room, racing, Misi Pulau, season, poin dan game sessions tetap domain Universe.
- Cache TKA Grisan (`universe_question_packages`, `universe_questions`, `universe_question_sync_runs`) menggunakan snapshot versi 1 dan sinkronisasi atomik. Paket belum terbit tidak disalin.
- Identitas Auth dan password tetap terpisah; jangan salin jawaban/sesi CBT atau akun admin TKA. VIA/VIB adalah kelompok siswa; GURU adalah kelompok admin, bukan kelas.
- Dokumen keputusan dan rincian audit: `docs/TKA_GRISAN_DATABASE_ALIGNMENT_2026-12-25.md`.
- Audit read-only; tidak ada perubahan database, runtime, secret, RLS, migration, atau Production. E2E render tiap tipe soal/multiakun belum diklaim lulus.


## Koreksi audit adapter soal game — 25 Desember 2026
- Pemeriksaan kode terbaru memastikan Misi Pulau sudah memakai adapter cache TKA di Edge Function `universe-games`: hanya tipe `multiple_choice` dipilih dan dipetakan menjadi payload publik; kunci jawaban tetap diproses server-side.
- Grisan Circuit masih menggunakan `universe_games.question_pack` konfigurasi game sendiri. Penyelarasan Circuit dengan TKA harus melalui adapter server-side terfilter (empat opsi angka), bukan mengganti tabel atau mengirim answer key ke klien.
- Rincian diperbarui pada `docs/TKA_GRISAN_DATABASE_ALIGNMENT_2026-12-25.md`. Tidak ada perubahan runtime/database.


## Batas keamanan kunci jawaban Misi Pulau — 25 Desember 2026
- Audit tes dan implementasi memastikan adapter Misi Pulau sengaja mengirim `answerIndex` + pembahasan ke browser; jawaban diperiksa lokal, tanpa Edge Function call per jawaban. Ini menjaga latency dan pemakaian Supabase tetap rendah.
- Cache DB tetap privat, tetapi key untuk paket game yang dipilih dapat dilihat pemain melalui payload browser. Hanya gunakan paket yang disetujui sebagai bahan latihan/game, bukan soal rahasia atau ujian resmi. Nilai ujian resmi tetap di TKA.
- Jangan mengganti mekanik ini tanpa keputusan dan pengukuran biaya mode server-authoritative. Detail: `docs/TKA_GRISAN_DATABASE_ALIGNMENT_2026-12-25.md`.


## Keputusan penyelarasan profil TKA ↔ Grisan — 26 Desember 2026
- Ruang lingkup dibatasi pada profil siswa: TKA username → Grisan username; nama siswa → display_name; class_code VIA/VIB → game_classes/game_profiles.class_id. Hanya role student yang masuk roster; GURU/admin TKA tidak menjadi kelas atau pemain otomatis.
- Auth UUID, password, role admin, avatar, poin, room, sesi dan riwayat game tetap terpisah. Tidak ada penyatuan database atau penyalinan data CBT.
- Panel Pengelola Grisan sudah mendukung bulk-create per kelas (maksimal 100 baris) dengan password Grisan terpisah. Rekonsiliasi dua pemain lama wajib sebelum impor; jangan duplikasi akun atau menggabungkan berdasarkan nama.
- Audit kode dan prosedur: docs/TKA_GRISAN_PROFILE_ALIGNMENT_2026-12-26.md. Tidak ada perubahan runtime/database/Production pada batch ini; impor dan E2E dummy masih menjadi gerbang operasional.


## Batch penyederhanaan Pengelola Peserta — 26 Desember 2026
- Tambah massal mendukung paste spreadsheet dua kolom username/nama (tab atau pipe); PIN otomatis 8 digit unik dibuat server dan tersedia dalam kartu login cetak/salin. Kolom ketiga PIN khusus tetap kompatibel.
- Sekolah disembunyikan dari UI dan proyeksi API. Kolom DB tetap ada; kelas baru mewarisi school_name internal dari kelas tertua (fallback hanya jika belum ada kelas), sehingga data SD NEGERI GETASAN yang ada tetap konsisten.
- Detail dan gerbang test/deployment: docs/PLAYER_MANAGER_BULK_SIMPLIFICATION_2026-12-26.md.


## Rilis batch Pengelola Peserta — 26 Desember 2026
- PR #56 merged, commit runtime `e8b71b8fcba6eadc86ff3f9931580c88b0133c29`. PR CI dan Main CI (Mini Universe + Supabase Functions) SUCCESS; game/regression, Content Pack, TypeScript, Production build, serta Deno checks lulus.
- Vercel Production deployment `dpl_5ZxQHizeZjdGbLfnPRbr24PR6Pe9` READY; alias utama `https://mini-universe.vercel.app` aktif. Smoke check homepage/login/admin HTTP 200 dan runtime error scan 1 jam bersih.
- Code Archive #51869598968 artifact `17879804906`, SHA-256 `8fcd38f0d9f0d49c42b6cb0228cefeeeac2628bac4db45695a691a0cafb8ef79`.
- E2E admin terautentikasi, pembuatan akun dummy, cetak kartu PIN, login siswa, dan verifikasi riwayat lintas perangkat masih pending.
- Detail: docs/PLAYER_MANAGER_BULK_SIMPLIFICATION_2026-12-26.md.

## Batch adapter soal aritmetika TKA Grisan Circuit — 26 Desember 2026
- Adapter server-side membaca paket TKA dari cache privat Grisan hanya jika admin memasangkannya untuk grisan-circuit.
- Hanya MCQ empat opsi numerik dengan perkalian 1–10 atau pembagian bulat 1–10 dan hasil maksimal 100 yang diterima; kunci diverifikasi terhadap hasil operasi.
- Audit cache menemukan kandidat Matematika yang menyerupai aritmetika masih berupa soal pecahan, sehingga tidak otomatis digunakan. Bank Circuit yang dikurasi admin tetap fallback sampai ada minimal lima soal TKA yang sesuai.
- Solo dan room memakai loader bersama; snapshot/kunci tetap server-side. Tidak ada perubahan schema, cache, assignment, akun, poin, mekanik, atau status aktif game.
- Detail: docs/GRISAN_CIRCUIT_TKA_ADAPTER_2026-12-26.md. CI dan gerbang rilis menunggu verifikasi PR; E2E nyata tetap terpisah.

## Rilis adapter TKA aritmetika Grisan Circuit — 26 Desember 2026
- PR #58 merged, commit `ccd544085a533ad591b97d4321babbdccc713f26`; PR CI dan Main CI untuk Mini Universe serta Supabase Functions lulus, termasuk game regressions, Content Pack validation, TypeScript, build, dan Deno check.
- Supabase Edge Function `racing-game` ACTIVE versi 18; source deploy diverifikasi cocok dengan main. `verify_jwt=false` dipertahankan dan autentikasi internal handler tetap berlaku.
- Code Archive #51870665765 artifact `17880962890`, 690.379 bytes, SHA-256 `a8ae569b0333037710c8a881e7ff8212d6fb251f2f6e0c7360b38d9f43a623c7`.
- Tidak ada Vercel deployment (frontend tidak berubah), migration, schema, RLS, Auth, secrets, dependency, assignment, atau aktivasi game.
- Assignment TKA Circuit belum ada dan status game masih nonaktif; paket TKA yang tersedia belum memenuhi syarat lima soal aritmetika dasar. Bank lokal tetap fallback. E2E browser/dua perangkat masih pending.
- Detail: docs/GRISAN_CIRCUIT_TKA_ADAPTER_2026-12-26.md.

## Batch kompatibilitas format soal aritmetika Circuit — 26 Desember 2026
- Audit read-only Production menemukan bank lokal Circuit memiliki 20 soal. Seluruh 20 prompt aritmetika, empat opsi angka unik, indeks kunci, dan hasil hitung valid; tidak ada baris invalid atau prompt duplikat.
- Ditemukan ketidaksesuaian parser TKA: format “Berapakah hasil 7 × 8?” belum diterima karena parser mengharuskan kata “dari”. Parser diperluas tanpa melonggarkan batas operasi/opsi/kunci.
- Regression tests mencakup format prompt yang benar-benar digunakan bank lokal. Tidak ada perubahan DB/assignment/status game; Circuit tetap nonaktif sampai gerbang aktivasi dipenuhi.
- Detail: `docs/CIRCUIT_ARITHMETIC_PROMPT_COMPATIBILITY_2026-12-26.md`.

## Rilis batch kompatibilitas parser aritmetika Circuit — 26 Desember 2026
- PR #60 merged ke main (`4f885f55adfdd062172ae30fbfe05f06a1c12412`). PR CI dan Main CI untuk Mini Universe dan Supabase Functions semuanya SUCCESS; game regressions, Content Pack tests/validation, TypeScript, Production build, dan Deno checks lulus.
- Bank lokal Production tervalidasi 20/20: prompt aritmetika, empat opsi angka unik, indeks kunci valid, hasil hitung cocok, prompt unik. Parser TKA menerima format kalimat yang sama dengan bank lokal.
- Supabase Edge Function `racing-game` ACTIVE versi 19; parser baru diverifikasi pada source deployment. SHA `d6243a75eb19a7b62c6c76cf791c149c3d10c0977357d1e669ea36cfa54ccbc2`.
- Code Archive run #51871546665, artifact `17881641992`, 692.907 byte, SHA-256 `19f4a00f7cdd0b74c5b50c55a1183ecf8d9898ca164214e487fedf07bd67acbc`.
- Tidak ada Vercel deploy (frontend tidak berubah), DB/assignment/schema/RLS/Auth/secrets/dependency tidak berubah. Game tetap nonaktif dan assignment TKA belum ada; E2E browser/dua perangkat masih pending.
- Detail: `docs/CIRCUIT_ARITHMETIC_PROMPT_COMPATIBILITY_2026-12-26.md`.

## Batch penguncian aktivasi game room — 26 Desember 2026
- Audit read-only Production: `grisan-circuit.is_active=false`, `misi-pulau.is_active=true`. Sebelumnya room catalog/allowlist masih mengaktifkan Circuit dan Edge Function belum menolak start ketika flag nonaktif.
- `racing-game` kini menolak start solo, start room, dan activate room Circuit bila status DB bukan aktif (503 saat query gagal, 409 saat nonaktif). Answer/fail attempt berjalan tetap boleh agar pemain bisa menyelesaikan/menutup riwayat.
- `racing-lobby` memeriksa status aktif sebelum create/join room dan start Misi Pulau; daftar room menyaring game yang tidak selectable. Circuit dinonaktifkan di katalog UI; pilihan default otomatis ke game aktif pertama (Misi Pulau).
- Misi Pulau tetap aktif. Tidak ada perubahan DB/schema/RLS/Auth/grants/RPC/data/secret/dependency.
- Tes regresi baru memeriksa jalur start, fail-closed, penyelesaian attempt lama, create/join/start Misi, filter room, dan sinkronisasi katalog/allowlist.
- Detail: `docs/ROOM_GAME_ACTIVATION_GUARD_2026-12-26.md`. Catatan Circuit disegarkan di `docs/GRISAN_CIRCUIT.md`. E2E browser dua perangkat tetap pending.
- Penyempurnaan batas: flag aktif hanya mengunci pembuatan attempt baru (solo/room), bukan aktivasi countdown atau jawaban attempt yang sudah dibuat. Ini mencegah perubahan status game memutus pemain yang sedang berlomba.
- Pemeriksaan live menemukan tautan BALAPAN SOLO masih tampil saat Circuit nonaktif; tautan kini diganti label non-link `SEGERA HADIR` dan dilindungi regression test. Tidak ada perubahan backend/DB pada perbaikan kecil ini.

## Rilis penguncian aktivasi Grisan Circuit — 26 Desember 2026
- PR #62 merged; server kini menolak start solo/room Circuit saat `is_active=false`, create/join room memeriksa status aktif, room non-selectable disaring, dan Misi Pulau tetap aktif. Attempt/countdown yang sudah berjalan tidak diputus.
- PR #63 merged; tautan BALAPAN SOLO berubah menjadi label SEGERA HADIR saat Circuit nonaktif.
- CI PR/Main lulus; Supabase `racing-game` ACTIVE v20 dan `racing-lobby` ACTIVE v11; Vercel Production READY deployment `dpl_EkCUymsjyrwAHf44BKv8vtwRRGH7` pada commit `8d451f02b0331013faead890f0db622a0e2e41a8`.
- Smoke: `/`, `/lounge`, `/racing`, `/login` HTTP 200; HTML lounge memastikan Circuit solo tidak memiliki link aktif. Runtime error scan 1 jam bersih.
- Code Archive #51873034269 artifact `17883060114`, SHA-256 `a36750584e8749d65a58759b59500ca04b5cdccbe2f9effb1d2d1c617299aba1`.
- Circuit tetap nonaktif; Misi Pulau aktif. E2E browser dua akun/perangkat masih pending.
- Detail: `docs/ROOM_GAME_ACTIVATION_GUARD_2026-12-26.md`.


## Batch pemulihan respons jawaban Grisan Circuit — 26 Desember 2026
- Audit menemukan kondisi respons jaringan tidak pasti: server dapat menyimpan jawaban tetapi browser tidak menerima respons; retry ronde lama kemudian ditolak dan pemain berpotensi tertahan.
- Ditambahkan aksi `resume` yang terikat ke attempt milik user dan mengembalikan hanya progres + satu soal publik aktif, tanpa answer key/pembahasan/sisa snapshot.
- Browser merekonsiliasi ronde atau hasil selesai setelah respons `answer` gagal. Penyelesaian tidak dipanggil ulang sehingga poin tidak digandakan. Jika server belum menyimpan jawaban, pemain tetap dapat mencoba lagi.
- Request pemulihan hanya terjadi pada jalur error; tidak ada polling. Tidak ada schema/migration/RPC/RLS/Auth/secret/dependency/data change.
- Circuit tetap nonaktif. CI/PR/Production deploy dan Code Archive menunggu gerbang. E2E dua perangkat tetap pending.
- Detail: `docs/CIRCUIT_ANSWER_RECOVERY_2026-12-26.md`.


## Rilis Batch pemulihan respons jawaban Circuit — 26 Desember 2026
- PR #65 merged ke `main`, commit `14db6548fcc2091f803eb6090fd57c0ea5e05085`.
- PR CI Mini Universe #51877672668 dan Supabase Functions #51877672744 SUCCESS; Main CI #51877779396 dan Supabase Functions #51877779439 SUCCESS. Test recovery, seluruh game/regression tests, Content Pack validation, TypeScript, Production build, dan Deno Edge Function checks lulus.
- Supabase Edge Function `racing-game` ACTIVE versi 21. File deploy `index.ts`, `question-bank.mjs`, dan `attempt-recovery.mjs` diverifikasi identik dengan `main`; `verify_jwt=false` dipertahankan seperti konfigurasi sebelumnya, dengan validasi session/user di handler.
- Vercel Production READY: `dpl_3jCWENCKirzUu57GvGmdYqLxRwhR`, commit sama, alias `https://mini-universe.vercel.app` aktif. Build Next.js, TypeScript, dan seluruh halaman statis sukses.
- Smoke Production: `/`, `/lounge`, `/racing`, `/login` HTTP 200. Lounge tetap menampilkan Circuit sebagai SEGERA HADIR tanpa tautan solo aktif. Runtime error scan 1 jam: tidak ditemukan error.
- Game flags diverifikasi read-only: `grisan-circuit=false`, `misi-pulau=true`. Tidak ada perubahan schema/migration/RPC/RLS/Auth/secret/dependency/data.
- Code Archive #51877779427 SUCCESS; artifact `17884546735`, 701.779 bytes, SHA-256 `ac62e94d0ddea2d1c177797e8e0730932804f3c8a221c575846ce5c5c8730ccc`, retensi sampai 26 Maret 2027.
- Batas: E2E browser dengan dua akun/perangkat dan simulasi respons jaringan hilang secara live belum dilakukan. Keduanya tetap pending dan tidak diklaim lulus.
- Detail: `docs/CIRCUIT_ANSWER_RECOVERY_2026-12-26.md`.


## Audit siklus room multiplayer — 26 Desember 2026
- Audit room readiness, host handoff, idempotent start/countdown, safe exit, room finish, dan reconnect menemukan bahwa kontrak penting sudah ditangani oleh migrations `20261223050000`, `20261224011037`, serta trigger `room_changed`; tidak perlu perubahan runtime.
- Khusus safe exit: attempt aktif diubah ke failed sebelum membership dihapus; host dipromosikan ke anggota tertua; room selesai ketika tidak ada attempt race aktif.
- Ditambahkan `scripts/racing-room-lifecycle.test.mjs` ke `npm run test:games` untuk mencegah regresi kontrak tersebut.
- Batch test/docs only: tidak ada deployment, schema, RPC, RLS, Auth, secret, dependency, atau data change. Circuit tetap nonaktif. PostgreSQL integration dan E2E dua perangkat masih pending.
- Detail: `docs/RACING_ROOM_LIFECYCLE_AUDIT_2026-12-26.md`.


## Rilis audit siklus room multiplayer — 26 Desember 2026
- PR #67 merged, commit `e001601dc17bf58a04d24b1188a8be7741ca5951`; audit/test batch hanya menambah regression tests dan dokumentasi.
- PR CI #51886704477 SUCCESS dan Main CI #51886803788 SUCCESS: Content Pack tests, seluruh `test:games` (termasuk enam kontrak room lifecycle), Content Pack validation, TypeScript, dan Production build lulus.
- Code Archive #51886803801 SUCCESS; artifact `17886919521`, 705.099 bytes, SHA-256 `7c094c171b4a3090554668b32021bae980b4d931f9eac20bb88e836caded6a84`, retensi sampai 26 Maret 2027.
- Tidak ada runtime code, Edge Function, schema, migration, RPC, RLS, Auth, secret, dependency, atau data yang diubah. Karena itu tidak diperlukan Vercel Production deploy atau Supabase redeploy; website live tetap pada deployment sebelumnya.
- Audit read-only mengonfirmasi `grisan-circuit=false` dan `misi-pulau=true`. Circuit tetap nonaktif.
- PostgreSQL integration test dan E2E dua akun/perangkat belum dilakukan; tidak diklaim lulus. Regression tests ini memverifikasi kontrak migration/source secara statis.
- Detail: `docs/RACING_ROOM_LIFECYCLE_AUDIT_2026-12-26.md`.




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


## Klarifikasi batas multiplayer HTML Hub Game — 26 Desember 2026
Audit lanjutan terhadap kode dan schema Production memastikan:
- Room HTML mengirim satu broadcast `game_start` dengan `roomId` dan `matchId` yang sama ke seluruh anggota.
- Halaman `/games/play/[slug]` saat ini hanya memakai `roomId` untuk menampilkan jalur kembali ke Lounge. `matchId` tidak diteruskan ke aksi `universe-games start`.
- Tabel `universe_game_sessions` belum memiliki kolom `room_id` atau `match_id`. Completion RPC menyimpan hasil per pemain dan memberi poin ke akun masing-masing; belum ada agregasi hasil per room.
- Room HTML tidak otomatis berubah ke status `finished` ketika semua sesi individual selesai. Anggota dapat kembali ke Lounge lalu keluar dari room; host terakhir yang keluar akan menghapus room.
- Jadi fitur ini adalah **shared-start + sesi individual + poin akun**, bukan multiplayer real-time atau klasemen hasil per room. Ini batas yang disengaja/tercatat, bukan sesuatu yang boleh diklaim sudah selesai.

Arah alternatif paling ringan bila kelak diminta: tambahkan konteks room/match opsional hanya saat start, simpan satu hasil per pemain saat game selesai, lalu hitung status/rekap room satu kali. Tetap tanpa sinkronisasi per soal, tanpa polling, dan tanpa networking gerakan pemain. Jangan menambah schema atau beban Supabase sebelum benar-benar dibutuhkan.


## Perbaikan keluar dari balapan solo Circuit — 26 Desember 2026
- Audit menemukan tautan utama ke Lounge pada halaman `/racing` dapat meninggalkan attempt solo yang belum selesai berstatus `active`. Backend sudah memiliki aksi `fail`, tetapi UI belum memanggilnya. Attempt aktif dapat menolak start berikutnya.
- PR #88 merged ke `main`, commit `382195e72ce0735f271e938bb662cd1b1fb1372d`.
- Semua tiga tautan navigasi utama kini memakai satu handler: solo yang belum selesai meminta konfirmasi lalu memanggil `racing-game action=fail`; bila penyimpanan gagal pemain tetap di halaman dan melihat error; attempt selesai tidak diubah menjadi gagal.
- Keluar dari room tetap memakai `racing-lobby action=leave`; pemain yang sudah menyelesaikan attempt dapat kembali ke Lounge untuk melihat hasil sementara tanpa dikeluarkan dari room.
- PR CI #51907751176 SUCCESS; Main CI #51907831402 SUCCESS: Content Pack tests, game/room/regression tests, Content Pack validation, TypeScript, dan Production build lulus.
- Code Archive #51907831395 SUCCESS; artifact `17896132983`, 737.052 bytes, SHA-256 `c94f6a83fa6618813afc6450fc4ffbefb95ab7b6ba988c49559acf678f770fd6`, retensi sampai 26 Maret 2027.
- Vercel Production deployment `dpl_EfYHVLg1KKXz1Xry8wz6u92PkoBh` READY untuk commit yang sama. Smoke `/`, `/lounge`, `/racing`, `/games`, `/login` seluruhnya HTTP 200; runtime error scan 1 jam bersih.
- Tidak ada perubahan Supabase Edge Function, schema, migration, RPC, Auth, RLS, atau data pemain. Tidak ada Preview deploy.
- Batas: smoke memeriksa route publik; alur login dan aksi keluar dengan akun nyata/two-device E2E belum dijalankan. Browser/tab ditutup paksa atau jaringan putus sebelum aksi keluar tetap bukan sesuatu yang dijamin oleh handler navigasi eksplisit.


## Penyempurnaan pesan gagal saat keluar dari Circuit — 26 Desember 2026
- PR #90 merged ke `main`, commit `04f005e6d7103291aeb7dbd175f0b0748e1cec68`.
- Review PR #88 menemukan pesan kegagalan aksi `fail` pada solo masih berada dalam state `error` yang hanya dirender di panel soal. Pesan dipindah ke state `roomExitError` dan area alert di atas halaman, di luar panel soal, sehingga kegagalan penyimpanan terlihat saat balapan berlangsung.
- Tes awal PR #90 menemukan asumsi posisi elemen yang keliru di regression test; test diperbaiki agar memastikan alert berada setelah cabang tautan navigasi dan sebelum header. PR CI #51908267299 SUCCESS setelah koreksi; Main CI #51908346245 SUCCESS: Content Pack tests, game/protocol/regression tests, Content Pack validation, TypeScript, dan Production build lulus.
- Code Archive #51908346351 SUCCESS; artifact `17896238416`, 738.939 bytes, SHA-256 `d93953bd5d019a31ad67e203b4ad9f32c56c0e365cba43088da2247bf336dc9c`, retensi sampai 26 Maret 2027.
- Vercel Production deployment `dpl_CpBszrnLYc6fN5q7Rgihc4QnU7qy` READY untuk commit yang sama, alias `https://mini-universe.vercel.app`. Smoke `/`, `/lounge`, `/racing`, `/games`, `/login` seluruhnya HTTP 200; runtime error scan 1 jam bersih.
- Tidak ada perubahan backend, Supabase, DB, schema, RPC, Auth, RLS, atau data pemain. Tidak ada Preview deploy.
- Batas verifikasi tetap: uji login/aksi keluar dengan akun nyata, browser/tab ditutup paksa, gangguan jaringan, E2E dua perangkat, dan visual QA WebGL belum dilakukan.


## Batch #105 — Validasi attempt sebelum aktivasi room Circuit (26 Desember 2026)
- Audit menemukan jalur `activate_room` idempoten mengembalikan sukses ketika room sudah `racing` tanpa memeriksa apakah attempt milik pemanggil masih aktif.
- Handler kini memuat attempt berdasarkan `room_id`, `player_id` terautentikasi, dan `attempt_type = race`; hanya attempt berstatus `active` yang boleh melewati aktivasi atau retry idempoten. Lookup error menghasilkan 500; attempt hilang/terminal menghasilkan 409 dan klien tidak memulai game lokal.
- Regression test baru mengunci scope lookup dan memastikan validasi berjalan sebelum kedua jalur sukses.
- Tidak ada perubahan UI, gameplay, schema/migration/RPC, Auth/RLS, atau data. Tidak ada Vercel deployment yang diperlukan.
- PR #105 merged ke `main`, commit `d34f5ad8936aa31f8e9b7d41535b05c81f2d6d27`.
- PR CI: Mini Universe #51919281675 SUCCESS dan Supabase Functions #51919281734 SUCCESS. Main CI: Mini Universe #51919378193 SUCCESS dan Supabase Functions #51919378129 SUCCESS.
- Main CI menjalankan 251 game/room/regression tests: 251 lulus, 0 gagal; Content Pack tests/validation, TypeScript, Production build, dan seluruh Supabase Edge Function Deno/type checks juga lulus.
- Supabase Production `racing-game` ACTIVE v26. Source pascadeploy diverifikasi memuat lookup attempt terikat ke room/pemain dan guard status `active`. Bundle SHA-256 `2e5a83eed2d5e6f34c9f75d5c7b33fb063b91a1c68ee0b4b413f743a50660a37`.
- Code Archive otomatis untuk merge commit: run #51919378177 SUCCESS, artifact `17900149946`, 768.107 byte, SHA-256 `487e42fc59793afe34b4afd6dcd5a36320d3539e2aaa7a55c467b34c3040eb9e`, retensi sampai 26 Maret 2027. Arsip final setelah pembaruan catatan batch ini akan dibuat pada commit dokumentasi berikutnya.
- Tidak ada Vercel deployment, perubahan frontend, schema/migration/RPC, Auth/RLS, atau data. E2E dua akun/perangkat dan uji sesi paralel nyata tetap pending; tidak diklaim lulus.


## Batch #106 — Audit konsistensi finish/fail/leave room (26 Desember 2026)
- Audit kode dan definisi RPC Production: completion mengunci row attempt, mensyaratkan status active + ronde yang diharapkan, menyimpan ledger poin secara idempoten, dan tidak mengunci row room setelah row attempt. Leave mengunci row room, menutup attempt yang masih active sebelum menghapus membership, lalu menandai room finished hanya bila tidak ada attempt race aktif. Sync Edge Function hanya mengakhiri room dengan minimal dua attempt terminal dan memeriksa error query/update.
- Tidak ditemukan race condition baru yang terbukti pada jalur finish/fail/leave. Karena itu tidak mengubah runtime, SQL, schema, RPC, Edge Function, frontend, Auth/RLS, atau data. Batch ini memperkuat regression tests untuk mengunci urutan lock, idempotensi ledger, dan conditional status reconciliation.
- Audit read-only Production tidak menemukan room pada saat pemeriksaan; hasil query agregasi kosong. Tidak ada simulasi transaksi paralel live dan E2E dua perangkat masih pending.
- PR/CI dan Code Archive dicatat setelah pemeriksaan selesai. Tidak ada deployment Production yang diperlukan untuk batch test/docs-only.


## Batch #106 — hasil CI dan arsip
- PR #106 merged ke `main`, commit `1fb58566e075bd0dd7ae5a9581d940063a4b3bf0`; [PR #106](https://github.com/heins14/grisan-universe/pull/106).
- PR CI [#51919898284](https://github.com/heins14/grisan-universe/actions/runs/51919898284) SUCCESS dan Main CI [#51919997551](https://github.com/heins14/grisan-universe/actions/runs/51919997551) SUCCESS. Content Pack tests, game core/room protocol/regression tests (termasuk dua tes baru), Content Pack validation, TypeScript check, dan Production build seluruhnya lulus.
- Code Archive [#51919997563](https://github.com/heins14/grisan-universe/actions/runs/51919997563) SUCCESS; artifact `17901386198`, 771.921 byte, SHA-256 `dbea427718c7202aa5d7d9b962e695abc66f613090f1b28e6310cefba1a061d4`, retensi sampai 26 Maret 2027.
- Tidak ada deployment Production karena batch test/docs-only. Tidak ada perubahan runtime, frontend, Supabase Edge Function, DB/schema/migration/RPC, Auth/RLS, atau data. E2E dua akun/perangkat dan simulasi transaksi paralel live tetap pending.


## Batch #107 — Audit pembersihan room kedaluwarsa (26 Desember 2026)
- Audit menemukan cleanup hanya menghapus room `waiting` yang `expires_at`-nya sudah lewat. RPC join dan start mengunci row room sebelum perubahan; foreign key Production memastikan membership cascade tetapi attempt history dipertahankan melalui `ON DELETE SET NULL`.
- Tidak ditemukan race condition yang terbukti. Ditambahkan regression tests untuk filter cleanup, serialisasi join/start terhadap expiry, dan preservasi histori attempt. Tidak ada runtime/DB/deployment changes.
- Detail: [laporan Batch #107](ROOM_EXPIRY_CLEANUP_AUDIT_2026-12-26.md).


## Batch #108 — Tantangan Ingatan (26 Desember 2026)
- Menambahkan mini-game lokal Tantangan Ingatan pada portal Lounge. Delapan pasangan fakta perkalian/pembagian dasar, langkah, timer, acak ulang, dan layar selesai.
- Logika murni dipisahkan pada `public/games/tantangan-ingatan-core.mjs`; game tidak memanggil Supabase/Realtime dan tidak menyimpan hasil akun. Katalog menandai `resultPolicy: local-only`.
- Regression suite ditambahkan ke `test:games`. Detail: [laporan Batch #108](TANTANGAN_INGATAN_2026-12-26.md).

## Rilis Batch #108 — 26 Desember 2026
- PR [#108](https://github.com/heins14/grisan-universe/pull/108) merged ke `main`, commit `6a0d88f663106b91262f57c232a5852b879f5173`.
- PR CI [#51925378639](https://github.com/heins14/grisan-universe/actions/runs/51925378639) SUCCESS; Main CI [#51925513595](https://github.com/heins14/grisan-universe/actions/runs/51925513595) SUCCESS. Game/regression suite 262/262 lulus; Content Pack tests 4/4, validasi Content Pack, TypeScript, dan Production build lulus.
- Code Archive [#51925513613](https://github.com/heins14/grisan-universe/actions/runs/51925513613) SUCCESS; artifact `17903556113`, 780.484 byte, SHA-256 `b81d8de35d30ab88b247ffd003616b4b2f62ebf5c29a7d52ab10a6fea2425a60`, retensi sampai 26 Maret 2027.
- Vercel Production READY: deployment `dpl_B6ZwPaeHewNqK1FGbWNNwaqA6fxN`, commit sama, alias `https://mini-universe.vercel.app`. Tidak membuat Preview deployment.
- Tidak ada Supabase deployment, schema/migration/RPC/Auth/RLS, data, atau dependency baru. Game ini lokal-only dan tidak masuk Poin Universe/Hall of Fame.
- E2E visual/browser pada perangkat nyata belum dilakukan; CI dan build bukan pengganti uji manual. Tidak diklaim lulus.
- Detail: [laporan Batch #108](TANTANGAN_INGATAN_2026-12-26.md).
