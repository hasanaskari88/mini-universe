- Code Archive snapshot `51939221073` SUCCESS; artifact `17907754056`, size 808,146 bytes, SHA-256 `9baa2216930466ee2a483f7f4129a57e25fb38f7d6cfdd388da882711e1bb1b2`, expires 26 March 2027. [Run arsip](https://github.com/heins14/grisan-universe/actions/runs/51939221073).
## Hasil CI, rilis Production & Code Archive Batch #112

- PR [#112](https://github.com/heins14/grisan-universe/pull/112) merged; merge commit `2d1d007f591f3dfe0dcb46b7c93523d981aa155f`.
- PR CI [#51938938390](https://github.com/heins14/grisan-universe/actions/runs/51938938390) SUCCESS: 281/281 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Main CI [#51939056527](https://github.com/heins14/grisan-universe/actions/runs/51939056527) SUCCESS; semua gerbang sama lulus.
- Vercel deployment `dpl_4rddTGJz8NyxuKtX5z6FsAzDi8B3` READY, target Production, alias `https://mini-universe.vercel.app`; bukan Preview.
- Perubahan tidak menyentuh Supabase/backend/database/Auth/RLS/dependency dan tidak menghapus game lain.
- Browser visual/WebGL langsung di desktop dan HP belum diuji; status ini tetap dicatat sebagai pending meskipun CI dan deploy berhasil.

## Batch #112 — Serpentine Snow Course & Memory Render Fix (26 Desember 2026)
- Serpentine: tema arena salju pegunungan, lintasan es, grid gelap, pinus bersalju, dekorasi 3D dan ular jingga kontras.
- Tantangan Ingatan: perbaiki urutan inisialisasi deck penyebab layar hitam dan tambahkan error state bila Three.js/WebGL tidak tersedia.
- Perluasan regression tests; alur gameplay dan local-only dipertahankan. Tidak ada perubahan backend/Supabase.
- Detail: [laporan Batch #112](BATCH_112_SNOW_AND_MEMORY_FIX_2026-12-26.md).

## Hasil rilis Batch #111 — 26 Desember 2026

- PR [#111](https://github.com/heins14/grisan-universe/pull/111) merged ke main; merge commit `f44c35af4a03a46fddb946258534ffcdf41ffe33`.
- PR CI [#51936557707](https://github.com/heins14/grisan-universe/actions/runs/51936557707) SUCCESS dan Main CI [#51936665904](https://github.com/heins14/grisan-universe/actions/runs/51936665904) SUCCESS: 279/279 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript check, dan Production build lulus.
- Vercel Production deployment `dpl_8vQZnJuZtWzVTiVziU7sXG5cwQMY` READY; alias `https://mini-universe.vercel.app`. Target Production, bukan Preview.
- Code Archive merge commit [#51936747926](https://github.com/heins14/grisan-universe/actions/runs/51936747926) SUCCESS; artifact `17908091122`, ukuran 801.981 byte, SHA-256 `c5654001096fa1c0d5ab96ece99e90f4c58b1446735a83c8d339a40c2664e90f`, retensi sampai 26 Maret 2027. Snapshot arsip final sesudah pembaruan dokumen batch ini dibuat otomatis oleh workflow Code Archive.
- Tidak ada perubahan Supabase, database, migration, RPC, Auth/RLS, atau data.
- Browser visual/WebGL smoke test perangkat nyata masih pending; kelulusan CI dan Production build tidak diklaim sebagai pengganti pengujian visual langsung.

## Batch #111 — Penyegaran visual Serpentine 3D dan Tantangan Ingatan 3D (26 Desember 2026)
- Serpentine: kepala ular dengan mata, moncong, lidah, badan bersegmen, apel berpedestal/marker, dan detail taman 3D.
- Tantangan Ingatan: papan 3D Three.js, ubin 3D bertekstur canvas, raycaster untuk pointer, animasi reveal, dan efek gerak ringan. Core permainan tidak berubah.
- Regression tests visual/integrasi diperluas; tidak ada backend/Supabase atau perubahan katalog game.
- Detail: [laporan Batch #111](3D_VISUAL_REFRESH_2026-12-26.md).

## Batch #110 — Tarik Tambang 3D Rebutan Kuis (26 Desember 2026)
- Menambahkan permainan 3D dua tim pada satu layar dengan rebutan tombol, soal matematika, pergerakan tali, kesempatan mencuri, dan kondisi menang.
- Menambahkan modul state murni dan regression tests ke `test:games`; katalog menandai mode cooperative/local-only.
- Detail dan batas verifikasi: [laporan Batch #110](TARIK_TAMBANG_3D_2026-12-26.md).
- PR #110 merged pada commit `a9438362252daef93de12b1d5d60d68b34e53c44`; PR CI #51933344568 dan Main CI #51933467824 SUCCESS (277/277 tests, Content Pack validation, TypeScript, Production build).
- Vercel Production deployment `dpl_ZXZQEvY5uV1NWeSRNY97d6H1dXzB` READY. Code Archive run #51933467818 SUCCESS, artifact `17906571272` (797.704 byte), SHA-256 `ba7b3a9751c4b08161fa60c99aa8536be164f59acfaffd98a1703a2d9794175e`.


## Batch #109 — Serpentine 3D Edukasi (26 Desember 2026)
- Menambahkan game Serpentine 3D dengan Three.js, ular tumbuh, apel kuis matematika, partikel, skor/rekor lokal, pause/restart, keyboard dan joystick sentuh.
- Menambahkan modul logika murni dan regression tests ke `test:games`; game didaftarkan pada katalog dengan kebijakan `local-only`.
- PR #109 merged pada commit `a08dc1cc6df14930d5e2b5f2b71443bf231b7500`. PR CI #51932109520 dan Main CI #51932232066 SUCCESS; seluruh 269 game/regression tests, Content Pack validation, TypeScript, dan Production build lulus.
- Vercel Production deployment `dpl_Hrbh6nhKDM7XzPeTYm3HFYMnV6oh` READY. Tidak ada Preview atau perubahan Supabase.
- Detail dan batas verifikasi: [laporan Batch #109](SERPENTINE_3D_2026-12-26.md).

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

## Circuit room result reconciliation — 26 Desember 2026
- PR #95 memeriksa error baca/tulis pada sinkronisasi status room, menjaga respons sukses untuk hasil pemain yang sudah committed, dan merekonsiliasi ulang room saat anggota membuka kembali sesi.
- Regression tests menutup skenario sinkronisasi sementara gagal dan reconnect tanpa attempt stale.
- Main commit `fd5f63986cbe4f30de040bd8557636bf53676d46`; PR CI, Main CI, dan Supabase Functions CI SUCCESS. Supabase Edge Function `racing-game` Production ACTIVE v24.
- Code Archive run #51910590636, artifact `17896419379`, 747,798 bytes, SHA-256 `46293a7923b978509111d7fe37aa48aaaa8396425a234575f729761a9190318f`, retensi sampai 26 Maret 2027.
- Tidak ada Vercel deployment (frontend tidak berubah), schema/migration, Auth/RLS, atau data pemain. E2E lapangan tetap pending.

## Circuit stale-attempt recovery — 26 Desember 2026
- PR #93 menutup attempt solo/room yang idle lebih dari 2 jam melalui RPC failure yang sudah ada, mempertahankan histori tanpa memberi poin. Cleanup berjalan saat request relevan; tidak ada polling, tabel, migration, atau perubahan Auth/RLS.
- PR #94 memperbaiki dan mengunci owner scoping untuk jalur answer/resume agar hanya attempt milik user aktif yang dapat dibersihkan.
- Final commit `48c658b0b03ded34bc554640492657f5ad434379`; PR CI, Main CI, dan Supabase Functions CI SUCCESS. Edge Function `racing-game` Production ACTIVE v23.
- Code Archive run #51909764006, artifact `17896902937`, 745,316 bytes, SHA-256 `7e4617126627bb962368a4774aa130aea4899ff038c6bd63baa9942bf9136b9b`, retensi sampai 26 Maret 2027.
- Tidak perlu Vercel deploy (frontend tidak berubah). E2E browser-close/dua perangkat masih pending.

## Panduan integrasi game HTML mandiri — 26 Desember 2026
- Menambahkan panduan onboarding game HTML yang sudah ada agar dapat masuk Hub Game tanpa rewrite Next.js: registry, aset publik, allowlist wrapper, sesi server, kontrak postMessage, submit hasil, replay, dan pengujian.
- Memisahkan game kuis yang dapat memakai snapshot soal server dari game arcade dengan skor bebas yang memerlukan aturan reward terverifikasi; skor browser tidak dipercaya.
- Docs-only: tidak mengubah runtime, database, Auth/RLS, Edge Functions, atau Vercel Production.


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

## Batch #71 — jembatan multiplayer ringan Hub Game HTML — 26 Desember 2026
- Room Lounge kini dapat memilih Dikejar Macan dan Charlie Sirkus 3D. Host mengirim satu sinyal mulai; anggota membuka game yang sama dengan match ID bersama.
- Setiap pemain tetap menjalankan ronde sendiri. Poin memakai jalur sesi/ledger yang sudah ada, satu kali saat ronde selesai; boleh diulang. Tidak ada tabel atau polling per soal.
- Ini shared-room simultaneous start, bukan sinkronisasi dunia/gerakan realtime. E2E dua akun/perangkat belum diklaim.
- Detail audit: `docs/HTML_HUB_GAME_ROOM_MULTIPLAYER_2026-12-26.md`.

## Batch #69 — integrasi hasil Hub Game — 26 Desember 2026
- PR #69 merged (`faa270630d8c8a0409014a5c4c7e0fcecfbfd9e4`). Dikejar Macan dan Charlie Sirkus 3D beralih ke sesi server; reward dihitung dari snapshot soal dan hasil masuk ke ledger Poin Universe. Misi Pulau tetap memakai room/hasil yang ada.
- Riwayat admin kini mengenali hasil game session baru, Misi Pulau, dan format legacy. RPC lama yang menerima poin dari browser dicabut EXECUTE untuk semua role.
- Production migrations: `20261226043754` (policy room Misi Pulau) dan `20261226043801` (revoke RPC). Versi file repo disamakan dengan riwayat Production.
- Vercel Production READY `dpl_M8Vqdy5LQsVPZFiDygQpsagcDGcD`; `https://mini-universe.vercel.app`. Smoke tujuh route HTTP 200; runtime errors 1 jam bersih.
- CI lengkap lulus termasuk clean migration reset. Code Archive run #51897557453; artifact `17892715658` (710,160 bytes), SHA-256 `60983504a0f038a32f7910f62bd6c4e80d9333723040fb4864ace847c4081785`, retained until 26 March 2027.
- Tanpa tabel baru/polling/ubah data pemain atau nilai resmi TKA. Hasil game hanya Poin Universe Grisan. E2E dua akun/perangkat pending.
- Misi Pulau tetap multiplayer. Dikejar Macan dan Charlie Sirkus 3D masih solo; bridge multiplayer akan memakai room/Realtime yang sudah ada setelah kontrak room selesai diuji. Grisan Circuit tetap nonaktif.
## Koreksi identitas TKA berdasarkan database Production — 25 Desember 2026
- TKA menggunakan **Username / NISN + Password**, bukan kode peserta khusus. Gunakan username TKA sebagai identifier Grisan bila roster dibuat.
- Read-only snapshot TKA Production: 40 profil (31 student, 9 admin), 39 username terisi dan semuanya cocok pola identifier Grisan; 1 profil belum punya username; 3 class_code berbeda.
- 37/40 profil memiliki nilai pada kolom `plain_password`; audit tidak membaca nilai password. Jangan menyalin password TKA ke Grisan.
- Roster Grisan dapat dibuat massal dari `username | nama`; password Grisan tetap terpisah dan dibuat otomatis. Tidak ada SSO.
- Detail dan batas verifikasi: `docs/TKA_CREDENTIAL_BULK_IMPORT_AUDIT_2026-12-25.md`.
## Klarifikasi password dan input peserta TKA ↔ Grisan — 25 Desember 2026
- Audit kode memastikan bulk-create Grisan sudah bisa memakai daftar `kode | nama`; password Grisan dihasilkan otomatis bila kolom ketiga kosong. Tidak perlu mengetik ulang atau menyalin password TKA.
- Login TKA dan Grisan tetap terpisah tanpa SSO. Password tidak disamakan; kode peserta dapat dipakai untuk pencocokan administratif.
- Login Grisan menerima password string melalui Supabase Auth; label PIN adalah istilah kartu login Grisan. Tidak ada perubahan runtime, Auth, Supabase, database, migration, RLS, secret, dependency, atau Production.
- Rincian audit dan batas E2E: `docs/TKA_LOGIN_ALTERNATIVE_DECISION_2026-12-25.md`.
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
- Tambahkan pilihan Misi Pulau pada pengaturan paket admin.
- Misi Pulau memuat maksimal 20 soal pilihan ganda dari paket yang dipilih; pos yang tersisa memakai soal bawaan. Urutan deterministik per run menjaga konsistensi pemain dalam room.
- Kunci jawaban tetap privat dan divalidasi melalui Edge Function. Dukungan jenis soal lain belum aktif.
- Detail: `docs/MISI_PULAU_TKA_QUESTION_PACK_2026-12-25.md`. CI/merge/Production menunggu gerbang rilis.

## Paket bawaan, balapan solo, dan bank soal ringkas — 25 Desember 2026
- Tambah aksi Kembali ke Bawaan yang menghapus hanya override paket per game, bukan cache paket atau bank bawaan.
- Tambah accordion untuk bank soal di halaman admin dan pintasan Balapan Solo dari browser Lounge ke mode Circuit standalone.
- Room multiplayer tetap mensyaratkan dua peserta. Misi Pulau belum menggunakan paket TKA; integrasi aman membutuhkan validasi jawaban server-side dan akan dikerjakan sebagai batch terpisah.
- Detail: docs/QUESTION_PACKAGE_DEFAULT_SOLO_AND_MOBILE_2026-12-25.md. ## Hasil rilis — 25 Desember 2026
- PR #36 merged ke main pada commit bcbc9ceee275ffbb6155232272588b6e1ebbffe4.
- PR CI #940 dan Supabase Functions CI #149 lulus; Main CI #941 dan Supabase Functions CI #149 lulus. Regression tests, Content Pack validation, TypeScript, Production build, dan Deno type checks berhasil.
- Supabase Edge Function admin-player-management aktif versi 27, verify_jwt=false tetap seperti konfigurasi sebelumnya.
- Vercel Production READY: dpl_2hsiwLH4TfP8CiJYYLtsEYYV9CdD, source commit bcbc9ceee275ffbb6155232272588b6e1ebbffe4, alias mini-universe.vercel.app aktif dan aliasError null.
- Code Archive #1448 SUCCESS: run 51742672495, artifact 17830759640, 634,816 bytes, SHA-256 1e0d14f035af115cb00292ceb10b05fb6c372acf5717e1686d03603bc14218c2, retensi sampai 25 Maret 2027.
- HTTP smoke check admin dengan sesi admin dan pengujian perangkat nyata belum dilakukan; browser E2E tetap menunggu verifikasi.

## Pengelolaan paket soal kosong di Admin — 25 Desember 2026
- Menyembunyikan paket dengan 0 soal dari daftar utama tanpa menghapus atau mengubah data paket.
- Menambahkan pencarian, sorting jumlah soal terbanyak/nama A–Z, dan toggle untuk menampilkan kembali paket kosong.
- Dropdown pemasangan game hanya menawarkan paket aktif dengan minimal satu soal; assignment lama ke paket kosong dipertahankan dan ditandai tidak dapat dipilih ulang.
- Server menolak assignment baru ke paket tanpa soal. Regression tests dimasukkan ke suite test:games.
- Tidak ada perubahan schema, migration, RLS, RPC, Auth, data paket/soal, atau gameplay. PR #35 merged ke main pada commit 9e3d3f0a5dbb1377b0719efbb7014a816d690389. PR CI #938 dan Supabase Functions CI #146 SUCCESS; Main CI #939 dan Supabase Functions CI #147 SUCCESS. Test suite, TypeScript, Production build, serta seluruh Deno checks lulus. Vercel Production READY: dpl_CHzgKQC12mSahNRK36NwvkMZz3Vi, alias mini-universe.vercel.app aktif dan aliasError null. Code Archive #1442 SUCCESS: run 51740786823, artifact 17830518199, 631486 bytes, SHA-256 277c9119fbeae30c3ef268ac3d790552c00fc7e12c31178efc42a4514b4e10be. HTTP/browser smoke check admin dengan sesi nyata belum dapat diverifikasi; E2E visual/admin tetap pending.
- Detail: docs/ADMIN_QUESTION_PACKAGE_FILTER_2026-12-25.md.

## Integrasi TKA Production — API endpoint dideploy — 25 Desember 2026
- TKA Supabase Production (`twjdguiihtettgfwpivg`) menjalankan RPC read-only dengan snapshot 46 paket/1.783 soal; kunci privat tersedia dan EXECUTE hanya untuk service_role.
- TKA PR #20 merged: `10c069c7e437795be1d2c4e49d3dc6f32e7566d2`; CI 26 assertions, TypeScript, ESLint integrasi, dan source archive lulus.
- Vercel Production TKA READY: `dpl_ASstzdGwQZ5cvRdJ2kLqDqowwBR3`, alias `https://grisan.vercel.app`; route API muncul pada output build.
- Arsip TKA artifact `17828751580`, SHA-256 `ec18aec5ac0fd67b84d0efe54f8be781a4d7075261a2e440f5d7ac3851adb395`.
- HTTP auth/sinkronisasi E2E belum diverifikasi karena secret belum disetel dan request publik tidak dapat dijangkau dari lingkungan ini. SSO tetap nonaktif sampai OAuth Server, signing key asimetris, dan Custom OIDC Provider dikonfigurasi.
- Detail: `docs/TKA_PRODUCTION_SYNC_VALIDATION_2026-12-25.md`.

- Dokumen rancangan SSO TKA ↔ Grisan ditambahkan: `docs/PARTNER_LOGIN_SSO_ARCHITECTURE_2026-12-25.md`. Target OIDC Authorization Code + PKCE; tanpa berbagi password; login lokal tetap fallback. Tidak ada perubahan runtime/Auth pada batch dokumentasi ini.

## Pengelola Peserta dan kesiapan SSO/bank soal rekanan — 25 Desember 2026
- PR #31 merged; runtime commit `29c6e9c9d06fdde1c2087d406d0810f31cab2180`.
- Pengelola Peserta tidak lagi memuat ulang daftar kelas pada setiap pencarian, pagination, edit nama, atau assign kelas; daftar kelas dicache per mount dan kegagalan fetch tetap bisa dicoba ulang.
- Regression test `admin-player-manager-cache` masuk suite `test:games`. PR CI #930 dan Main CI #931 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, Production build.
- Audit integrasi: Grisan sudah menyiapkan UI dan server-side snapshot sync token ke endpoint TKA; endpoint dan OIDC issuer belum ada di TKA Platform `main`. Dokumen menetapkan OIDC Authorization Code + PKCE sebagai target dan menjaga login PIN lama sebagai fallback. Belum ada perubahan Auth atau sync aktif.
- Vercel Production READY `dpl_7ynrmh7iYYJ1sPNfwigparwvgNKH`, source SHA cocok, alias `https://mini-universe.vercel.app` aktif. Smoke check login/root/admin HTTP 200; bukan uji admin terautentikasi.
- Code Archive #1410 SUCCESS: run `51713236407`, artifact `17820132738`, 609,758 bytes, SHA-256 `4987dbc82cf5ab3759a3f66ea85d9bd4bdb846968435f58fc71f97d07a658f8e`, source runtime commit cocok; retensi sampai 25 Maret 2027.
- Tidak ada perubahan schema/migration/RPC/RLS/dependency/secret/DB writes atau deployment Supabase. Misi Pulau tetap beku. Browser visual/admin E2E masih pending.

## Penyegaran dashboard admin sesuai tab aktif — 25 Desember 2026
- PR #30 merged; runtime commit `4a3f01b84772f125ac1ab5088ad5eb68545c38f7`.
- Dashboard awal hanya memuat `activity-summary`; tombol Segarkan memilih action sesuai tab aktif agar riwayat, klasemen, dan season tidak dibaca tanpa kebutuhan.
- Regression test baru masuk suite `test:games`. PR CI #928 dan Main CI #929 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, Production build.
- Vercel Production READY `dpl_HjtZNKz35F73VbXDkMPXrD5txrNK`, source SHA cocok, alias `https://mini-universe.vercel.app` aktif. Smoke check login/root/admin activity HTTP 200; bukan uji admin terautentikasi.
- Code Archive #1405 SUCCESS: run `51689244116`, artifact `17810391297`, 605,369 bytes, SHA-256 `d55f59c45fd30f8b7e30c50256c8e3ad68eaa80d4ed585d1f36117c8fa80f11e`, source commit runtime cocok; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, database, schema, migration, RPC, RLS, Auth, dependency, atau write baru. Misi Pulau tetap beku. Browser visual dan E2E admin dengan sesi nyata masih pending.

## Optimasi permintaan season admin — 25 Desember 2026
- PR #29 merged; runtime commit `05220b2a207f4a84586aeab0389f9f923bb06cb9`.
- Daftar season tidak lagi dimuat ulang setiap berpindah tab; tombol Segarkan tetap tersedia untuk fetch manual.
- Setelah season baru dibuat, hanya daftar season yang dimuat ulang; permintaan ringkasan dan riwayat aktivitas yang tidak relevan dihilangkan.
- Regression test baru masuk ke suite `test:games`. PR CI #926 dan Main CI #927 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, Production build.
- Vercel Production READY `dpl_CaPNeakxfwJ4t4aGoW7kaSXmB52z`, source SHA cocok, alias `https://mini-universe.vercel.app` aktif. Smoke check login/root/admin activity HTTP 200; bukan uji admin terautentikasi.
- Code Archive #1400 SUCCESS: run `51688771127`, artifact `17810177441`, 604,011 bytes, SHA-256 `d7aed362fa0f0987869bb70996e5ebd89dbbd7ff7040b2ded0dbb05c8bda183b`, source commit runtime cocok; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, database, schema, migration, RPC, RLS, Auth, dependency, atau write baru. Misi Pulau tetap beku. Browser visual dan E2E admin dengan sesi nyata masih pending.

## Optimasi pembacaan reset PIN peserta terpilih — 25 Desember 2026
- PR #27 merged; runtime commit `e30bf5aabdba11c3eba705d7a2ea43cf1e73beaf`.
- Reset PIN peserta terpilih kini membaca profil langsung berdasarkan username pilihan (maksimal 100), bukan membaca seluruh tabel profil lalu memfilter di Edge Function. Reset seluruh peserta tetap memakai pembacaan paginasi penuh.
- Lookup PIN menggunakan Map; regression test mencakup filter terarah, deduplikasi, dan jalur reset penuh.
- PR CI #923, PR Supabase Functions CI #137, Main CI #925, dan Main Supabase Functions CI #139 SUCCESS.
- Supabase Production `admin-player-management` ACTIVE v22; `verify_jwt:false` dipertahankan karena autentikasi dan role admin divalidasi di handler. Tidak ada perubahan schema/migration/RPC/RLS/Auth/dependency.
- Vercel Production `dpl_7A1PsouotHeq2eKy18mBADEK32k3` READY, source SHA cocok, alias `https://mini-universe.vercel.app` aktif. Smoke check login/root/admin HTTP 200; halaman admin tanpa sesi tetap meminta login, bukan uji admin terautentikasi.
- Code Archive #1393 SUCCESS: run `51686148832`, artifact `17808587296`, 601,839 bytes, SHA-256 `3acc555d172ea051cf4b3af38d3f6196ec7948eaf92c2060c93321bd27e5f6ad`, source runtime commit cocok; retensi sampai 24 Maret 2027.
- Uji reset PIN dengan sesi admin nyata, visual browser desktop/HP, dan E2E akun nyata tetap pending. Misi Pulau tetap beku.
## Optimasi Hall of Fame kelas/sekolah — 25 Desember 2026
- PR #25 merged ke main; runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10.
- Scope kelas/sekolah kini menyaring profil dan sumber data poin/balapan/rekor berdasarkan ID peserta yang relevan; ID dibaca dalam chunk 100. Scope global tetap membaca seluruh data untuk menjaga ranking dan posisi pribadi tetap akurat.
- Aturan total poin, best race, best time, tie-break, dan top 7 Lounge tidak berubah.
- Regression tests leaderboard masuk suite test:games; 117 tes game/protokol/regresi, Content Pack, validator, TypeScript, dan Production build lulus.
- PR CI #920, PR Supabase Functions CI #134, Main CI #921, dan Main Supabase Functions CI #135 SUCCESS.
- Supabase Edge Function leaderboard Production ACTIVE v12 (verify_jwt=true). Vercel Production dpl_J5bHgxfCW5zcVABpz6XMy1uP8UYr READY pada source commit runtime; alias mini-universe.vercel.app aktif.
- Smoke check login HTTP 200 dan root menampilkan Lounge; E2E ranking dengan akun terautentikasi masih menunggu.
- Code Archive #1387: artifact 17806722296, 599,710 bytes, SHA-256 6e433c0aa3a675f734825e95e4f058d4840dbe6b55b1eb2149d0a3db72c8f57a; source runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10; retensi sampai 24 Maret 2027.
- Tidak ada migration/schema/RPC/RLS/Auth/dependency atau perubahan gameplay; Misi Pulau tetap beku.
## Batch penyegaran Lounge, Panel Pengelola, dan Profil — 25 Desember 2026
- PR #24 merged ke `main`; runtime commit `a725fa0dfa0a2f6b3422fd82e1488ed24b87b61c`.
- Lounge/halaman awal kini memakai area lebih lebar (maksimum 1.480 px), dengan portal dan Hall of Fame berdampingan pada desktop; kartu room/portal mendapat depth ringan.
- Panel Pengelola dan Rekap/Klasemen memakai workspace maksimum 1.600 px; menu menyesuaikan 4/2/1 kolom untuk desktop/tablet/HP.
- Profil memakai lebar maksimum 1.440 px; editor avatar 3D dan riwayat poin berdampingan pada desktop, ditumpuk pada layar kecil. Preview 3D dibuat lebih lega.
- Regression test `scripts/ui-layout.test.mjs` ditambahkan ke suite standar `test:games`.
- PR CI #917 dan Main CI #918 SUCCESS, termasuk Content Pack, game/protocol/regression, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_8vdnXtZQDajpr452UsvN7hTLcTQy`, source commit cocok dengan main, alias `https://mini-universe.vercel.app` aktif. Smoke check `/login` HTTP 200 dan root menampilkan Lounge; bukan E2E visual/akun terautentikasi.
- Code Archive #1382 SUCCESS: run `51678618023`, artifact `17806495870`, 596,988 bytes, SHA-256 `051125eba310947edc828174ab460e9edcc128f6c9aeffa50abab6a5ec5124d2`, source commit runtime; retensi sampai 24 Maret 2027.
- Tidak ada perubahan schema/migration/RPC/RLS/Auth/dependency/Edge Function atau gameplay. Misi Pulau tetap beku. Visual browser desktop/HP dan E2E akun nyata tetap pending.

## Batch dashboard aktivitas admin — 24 Desember 2026
- PR #23 merged ke main; commit `a0e49691fbe42db7534190e18261eed07b2a2803`.
- PR CI #914 SUCCESS: Content Pack tests, seluruh game/protocol/regression tests (termasuk dashboard activity tests), validator, TypeScript, dan Production build.
- Supabase Functions CI #131 dan Main CI #132 SUCCESS; Deno check untuk admin-player-management dan fungsi lain lulus.
- Main CI #915 SUCCESS: Content Pack, game/protocol/regression, validator, TypeScript, Production build.
- Supabase Edge Function `admin-player-management` aktif versi 21; `verify_jwt:false` dipertahankan karena bearer token dan role admin divalidasi di dalam handler.
- Vercel Production READY: deployment `dpl_X4BH38fGmEPmJBnrZo4tABjqztWs`, source commit sama dengan main; alias `https://mini-universe.vercel.app` aktif, aliasError null. Smoke check login HTTP 200; route admin tanpa sesi mengembalikan halaman login. Ini bukan uji admin terautentikasi.
- Code Archive #1376 SUCCESS: run `51604609287`, artifact `17774804161`, 594,354 bytes, SHA-256 `bf4b80168e2c2df92e59bcd5882090130bbff423146d469cf66bcf64448c7fd0`; source commit `a0e49691fbe42db7534190e18261eed07b2a2803`; retensi sampai 24 Maret 2027.
- Tidak ada schema, migration, RPC, RLS, Auth, dependency, atau write database baru. Misi Pulau tidak disentuh. Browser visual/admin E2E dengan sesi nyata masih pending dan tidak diklaim lulus.

## Batch dashboard aktivitas admin — 24 Desember 2026
- Ringkasan awal kini memakai exact counts dan hanya mengambil aktivitas terbaru serta aktivitas 7 hari terakhir; tidak lagi memuat seluruh point ledger/racing attempts untuk membuka dashboard.
- Rekap peserta, poin seumur hidup, klasemen kelas/sekolah dipisahkan ke aksi `activity-player-standings` dan baru dimuat saat tab terkait dibuka atau disegarkan.
- Aksi history/filter tetap terpisah. Poin, adjustment, attempt selesai, dan active-player semantics dipertahankan.
- Helper murni dan regression tests ditambahkan; CI/deploy/archive menunggu verifikasi batch.
- Tidak ada schema/migration/RPC/RLS/Auth/dependency/write baru. Misi Pulau tetap beku.

## Batch optimasi daftar pemain dan ringkasan season — 24 Desember 2026
- Daftar peserta kini dimuat per halaman 50 akun; pencarian nama/kode diproses server-side sebelum pagination.
- Total poin daftar pemain dihitung hanya dari ledger untuk ID peserta pada halaman aktif. Jumlah seluruh peserta dan peserta tanpa kelas tetap memakai exact count agar ringkasan tidak berubah saat berpindah halaman.
- Ringkasan season membatasi pembacaan point events dan racing attempts ke 30 season terbaru yang ditampilkan; event tanpa season dan season di luar daftar tidak ikut dipindai.
- Agregasi dipisah ke helper murni dengan regression test untuk pagination, poin per peserta, pemain unik, dan ringkasan season.
- Tidak ada perubahan database/schema/migration/RPC/RLS/Auth, aturan poin, dependency, atau write baru. Misi Pulau tidak disentuh.
- PR #21 dan koreksi PR #22 merged ke main; commit final `b30a6803d02d43a177d57810568901161c16dd15`.
- PR CI #906 dan #908 SUCCESS; Main CI #907 dan #909 SUCCESS, termasuk Content Pack, game/protocol/regression, validator, TypeScript, dan Production build. Supabase Functions CI #124 dan #126 SUCCESS.
- Supabase Edge Function `admin-player-management` aktif versi 20; `verify_jwt:false` dipertahankan karena fungsi memverifikasi bearer token dan role admin di dalam handler.
- Vercel Production READY: `dpl_2w6WZwcG6jJHVrEhqaRnUig3DtUu`, source commit final sama dengan main; alias `https://mini-universe.vercel.app` aktif. Smoke check login HTTP 200; halaman admin tanpa sesi diarahkan ke login. Ini bukan uji interaksi admin terautentikasi.
- Code Archive #1370 SUCCESS: run `51599929770`, artifact `17773467750`, 591,290 bytes, SHA-256 `14db6eaa629e53aab104dbbda81d250eaa3a1c9ead02857958ba6fae866bbda2`, source commit final; retensi sampai 24 Maret 2027.
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, dependency, atau write database baru. Misi Pulau tidak disentuh. Uji visual admin dan E2E dengan sesi admin nyata tetap pending.

## Batch optimasi riwayat aktivitas admin — 24 Desember 2026
- PR #20 merged ke `main`; commit `6bf6ac4beb49394c6b2be322e20ca74d3eca0b5e`.
- Memisahkan aksi ringkasan dashboard (`activity-summary`) dari riwayat halaman/filter (`activity-history`), sehingga navigasi riwayat tidak mengulang pemindaian ringkasan ledger.
- Filter status, jenis permainan, dan pencarian peserta/kelas diterapkan sebelum pengambilan riwayat. Urutan terbaru/terlama membaca kandidat dalam chunk maksimal 1.000 baris; urutan “Benar terbanyak” membaca seluruh hasil cocok demi akurasi.
- Memperbaiki parsing jumlah jawaban benar game santai yang sebelumnya membaca angka skor.
- Regression tests lokal 5/5 lulus; PR CI dan Main CI #905 sukses, termasuk Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build. Supabase Functions CI #122 sukses dengan Deno check.
- Supabase Edge Function `admin-player-management` aktif versi 19; tidak ada perubahan schema, migration, RPC, RLS, Auth, atau tabel/database.
- Vercel Production READY: `dpl_GgYXSWLqUb97hCdEvPkep2ZYePQv`; alias `https://mini-universe.vercel.app` terpetakan ke deployment ini. Smoke check login HTTP 200.
- Code Archive #1361 SUCCESS: run `51597174555`, artifact `17772207372`, 588,081 bytes, SHA-256 `f72c1e98aeb71f8164ea52f8e49417741a8c64e9c94bac119d3af4973a44a4a9`; source commit sama dengan runtime; retensi sampai 24 Maret 2027.
- Browser visual/E2E dengan sesi admin belum dilakukan dan tidak diklaim lulus. Misi Pulau tidak disentuh.

- PR #16 merged ke `main`; merge commit `cc12e8cf47d637dc25aaccc0577ce0fdbdf4ded8`. Audit dokumentasi profil/avatar menyelaraskan status implementasi yang sudah aktif dan checklist verifikasi nyata.
- Code Archive #1347 SUCCESS: run `51589989982`, artifact `17769068589`, 577,510 bytes, SHA-256 `c31f1a7da63c0d8b3093687fe5d6fc5cb685b6bf09d118e3b28598426d0dbf98`; source commit `cc12e8cf47d637dc25aaccc0577ce0fdbdf4ded8`; retensi sampai 24 Maret 2027.
- Tidak ada perubahan runtime, dependency, Supabase, Auth, schema, migration, atau deployment. Tidak ada CI runtime baru karena PR hanya dokumentasi.

## Perbaikan navigasi tab Hall of Fame — 24 Desember 2026
- PR #15 merged ke `main`; merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`.
- Menghapus dua karakter literal `\\n` yang tersisip di antara tombol mode Poin Universe, Hasil Balapan, dan Misi Pulau; struktur JSX kini memakai pemisah baris normal.
- Code Archive #1337 SUCCESS: run `51581661311`, artifact `17766586138`, 575,585 bytes, SHA-256 `a14efac5fbd83966ed8a1cf0d4ae596886cf2800ec84cd4de029a1121bb5b5ea`; source docs commit `c3014d404732a74912ad02b048f150e9f1b8c873`; retensi sampai 24 Maret 2027.
- Vercel Production READY: deployment `dpl_7Ugo6aF5W88LVfS76p3Rn7iHqQ1d`, URL `https://mini-universe.vercel.app`, source runtime merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`; alias utama terpasang, `aliasError: null`.
- Tidak mengubah logika klasemen, query, sumber data, room, gameplay, Supabase, atau dependency.
- PR CI run `51581409723` SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- Deployment Production dan arsip kode mengikuti verifikasi main setelah merge; E2E browser tetap terpisah.

- PR #14 merged ke `main`; runtime source commit `ab584c5b48db8ce9aa857c97e57c63544db355c2`.
- Kamera 3D kini memakai interpolasi posisi `2.8` (sebelumnya `3.8`), dengan dead zone 3,5 unit dan batas follow 4,5 unit/detik.
- Main CI #892 (run `51574093775`) SUCCESS: 98/98 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_ESkE1mZVZYy4dhUgLxUNGJvxVyF8`; source SHA cocok dengan runtime; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` aktif.
- Code Archive #1326 SUCCESS: run `51574093720`, artifact `17762798834`, 573,652 bytes, SHA-256 `7a6d8e1288fcf2b0bbd70ec9a4a0d8c36ccae224793309879da81b7a3079723b`; source SHA cocok dengan runtime; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, migration, schema, RPC, Edge Function, Realtime, atau dependency.
- E2E WebGL desktop/HP, kamera setelah tuning, kontrol sentuh, dan dua akun/perangkat tetap pending; CI/build bukan klaim E2E.

## Penyesuaian lanjutan kamera Misi Pulau — 24 Desember 2026
- Audit source setelah PR #13 menemukan faktor interpolasi posisi kamera 3D masih `3.8`, walau rencana batch menyebut kamera diperlambat. Faktor diturunkan menjadi `2.8` agar kamera mengejar lebih bertahap; dead zone 3,5 unit dan batas follow 4,5 unit/detik tetap.
- Nama regression test dead zone diperbarui agar menyebut nilai aktual 3,5 unit; assertion interpolasi disinkronkan dengan `2.8`.
- Tidak mengubah kecepatan/avatar controls, orbit manual, checkpoint, soal, multiplayer, skor, finish, Supabase, atau dependency.
- Status: branch `fix/misi-pulau-camera-interpolation-sync`; menunggu CI, merge, deployment Production, dan arsip final. Uji WebGL desktop/HP tetap pending.

## Rilis Production — kamera Misi Pulau lebih tenang — 24 Desember 2026
- PR #13 merged ke `main`; runtime source commit `2c325b737e5d45838f9cb0cd6494442bf6b482ea`.
- Dead zone kamera diperlebar dari 2,2 menjadi 3,5 unit; damping follow diperlambat, batas follow menjadi 4,5 unit/detik, dan interpolasi posisi kamera 3D diturunkan agar gerak lebih lembut.
- CI PR #889 dan Main CI #890 (run `51572738099`) SUCCESS: 98/98 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_2k2iNjYo4SYbLFV24T8Gaf9pq23S`, source SHA sama dengan commit runtime; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` aktif.
- Code Archive #1316 SUCCESS: run `51572738094`, artifact `17761614235`, 571,899 bytes, SHA-256 `59a7ac4544ccfdc5c05cc4a09217de9f3d3dcc60d8d5a1c2264287a897bda29e`; source SHA sama dengan Production; retensi sampai 24 Maret 2027.
- Arsip dokumentasi pascarilis #1321 SUCCESS: run `51573040534`, artifact `17761669224`, 573,174 bytes, SHA-256 `0578cdf491b837845160e9e4a0cad553abb22fbc511ba0a6bebcb370d43483a1`, source docs commit `2c393bb000793ad73cd90b4bc992ebf47f7f2368` (retensi sampai 24 Maret 2027).
- Supabase tidak berubah: tanpa migration, schema, RPC, Edge Function, Realtime, query/write, atau dependency baru.
- E2E WebGL desktop/HP, rasa kamera setelah tuning, kontrol sentuh, dan siklus misi penuh tetap menunggu verifikasi nyata; CI/build bukan bukti E2E.

## Batch kamera lebih tenang Misi Pulau — 24 Desember 2026
- Memperlebar dead zone kamera dari 2,2 menjadi 3,5 unit agar avatar dapat bergerak lebih jauh sebelum kamera mulai mengejar.
- Memperlambat damping dan batas kecepatan follow (maksimum 4,5 unit/detik), serta memperhalus interpolasi posisi kamera 3D. Kecepatan avatar dan kontrol gerak tidak diubah.
- Tetap memakai kamera third-person, kontrol orbit manual 45 derajat, dan arah gerak berbasis view kamera aktual.
- Regression test mencakup dead zone 3,5 unit, batas kecepatan, delta waktu, dan interpolasi kamera. Tidak ada Supabase, migration, Edge Function, dependency, atau perubahan alur soal/finish.
- Status: implementasi di branch `fix/misi-pulau-camera-comfort`; CI, Code Archive, dan rilis Production menunggu gerbang. Uji visual WebGL desktop/HP tetap pending dan tidak diklaim lulus.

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

## 24 Desember 2026 — Lounge UX v2 dan bank soal acak Grisan Circuit
- Meningkatkan kontras starfield dan latar Lounge, menyelaraskan tipografi, tombol, game picker, serta layout responsif desktop/HP.
- Menampilkan pintasan Pengelola di topbar Lounge untuk akun admin.
- Menambahkan bank soal Grisan Circuit 20 soal perkalian/pembagian; admin dapat mengelola 5–20 soal melalui halaman Bank Soal.
- Lima soal dipilih acak tanpa pengulangan per attempt; snapshot tersimpan privat sehingga edit bank hanya memengaruhi attempt baru.
- Status CI, migration Production, Edge Function, deployment, dan Code Archive akan ditambahkan setelah gerbang rilis selesai.

## 24 Desember 2026 — Lounge pattern overlay
- Menambahkan overlay CSS-only untuk suasana Lounge yang lebih hidup: titik bintang halus, kilau, dan glow lembut yang bergerak perlahan.
- Konten Lounge tetap di atas overlay; lapisan dekoratif tidak menangkap klik/tap dan menghormati pengaturan reduced motion.
- Tidak menambah gambar eksternal, package, API, Supabase request, atau perubahan gameplay.
- Regression test overlay dimasukkan ke suite game; status CI, arsip, dan deployment dicatat setelah selesai.

## 24 Desember 2026 — rilis batch backend Misi Pulau dan sinkronisasi Production

- Keenam migration Misi Pulau/multi-game diterapkan berurutan ke Supabase Production; ledger bertambah menjadi 41 migration.
- Edge Functions Production diperbarui: `racing-lobby v8`, `racing-game v14`, `admin-player-management v17`, `universe-games v2`, dan `universe-broadcast v1`; semuanya ACTIVE. `leaderboard v10` tetap aktif.
- Sebelum migration Broadcast diterapkan, audit menemukan Grisan Circuit juga memakai event `kart_position`. Policy khusus Circuit ditambahkan agar perubahan keamanan Misi Pulau tidak memutus posisi kendaraan.
- Perbaikan deployability: `racing-lobby` memakai allowlist room game lokal yang diuji tetap sinkron dengan katalog; dependency lintas folder tidak lagi diperlukan untuk helper katalog.
- Perbaikan parsing Bearer token pada `universe-broadcast`.
- Satu deployment frontend Production `dpl_6okXHhcR2zcNCvtF6ae8jYPMYhk6` READY pada alias `https://grisan-universe-heins14-6684.vercel.app`, source commit `f93d8c5793c4d4ee80cb16ab14e6e7b1ce38cc9b`.
- Validasi SQL dan Edge bundling/deploy berhasil. Mini Universe CI #807 SUCCESS: 58/58 game/protocol/security/checkpoint/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. Code Archive #1172 SUCCESS untuk source commit `4ccd005e636d05e37184c658a6452a5da6a60859`, artifact `17750062345` (516,572 byte), SHA-256 `93a71dab886454693bde15cb354eddf8874feaf0353cd744304d09765e207fb1`.
- E2E dua perangkat, reconnect, visual HP/desktop, dan uji beban tetap pending; tidak diklaim lulus.
- Source archive #1147 adalah arsip terakhir sebelum batch ini. Arsip baru wajib cocok dengan HEAD terbaru dan tidak boleh digantikan klaim arsip lama.

## 24 Desember 2026 — arsitektur data terbagi dan pemrosesan offline

- Menetapkan pemisahan tanggung jawab: Supabase untuk identitas/profil/room/season/ledger; repository untuk katalog, aset, soal kasual, dan Map Pack; browser untuk state sesi; Realtime untuk event sementara.
- Pengolahan konten dapat dipisah menjadi tool lokal/offline ringan yang impor, validasi, pratinjau, dan ekspor ContentPack JSON berversi tanpa kredensial atau koneksi ke database Production.
- Tidak menambah database kedua, microservice, broker, tabel, migration, Edge Function, atau deployment. Pemisahan dilakukan melalui domain dan kontrak data terlebih dahulu.
- Target Supabase tetap: nol query/insert per aksi, maksimal satu RPC hasil per pemain di akhir jika diperlukan. Realtime tetap memakai kuota pesan/koneksi.
- Status: arsitektur terdokumentasi; validator, content loader, dan tool offline belum diimplementasikan. CI dan Code Archive mengikuti commit dokumentasi ini.
- Detail: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

## 24 Desember 2026 — baseline platform multi-game

- Menyatukan inventaris permainan dengan kontrak baseline website: katalog tunggal, HTML-first runtime, hasil opsional satu kali di akhir, sinkronisasi room berbasis event, dan Map Pack modular.
- Peta dirancang dapat diperluas dengan menambah area/chunk dan Map Pack lokal berversi; tidak memerlukan tabel peta atau log database.
- Metadata katalog aktif kini menyatakan mode bermain, mode peluncuran, dan kebijakan hasil. Game baru tetap belum aktif sebelum runtime dan E2E siap.
- Menegaskan batas biaya: nol query/insert database selama gameplay; Broadcast ephemeral tetap memakai kuota Realtime. Policy send anggota room mungkin perlu migration otorisasi sempit, bukan tabel/log aksi.
- Tidak ada perubahan Production, database, Edge Function, atau deployment. Code Archive harus diverifikasi untuk commit terbaru setelah workflow selesai.
- Detail: [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md) · [Inventaris Game](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).

## 24 Desember 2026 — arah game multiplayer tambahan

- Audit katalog, room Lounge, private Realtime, dan integrasi hasil game menunjukkan fondasi room dan channel dapat dipakai ulang tanpa membuat backend room kedua.
- Referensi cooperative maze/team puzzle mengarah pada game co-op bergiliran: Misi Pulau. Ini memberi pengalaman berbeda dari Grisan Circuit dan mengurangi kebutuhan stream gerakan.
- Keputusan: gunakan room Lounge dan private Realtime Broadcast untuk event diskret; tanpa tabel, migration, Edge Function, vendor, polling, atau request per soal/gerakan. Satu RPC hasil per pemain hanya di akhir.
- Implementasi belum dimulai; tidak ada perubahan runtime/database/deployment dalam batch keputusan ini.
- Code Archive terbaru yang dapat diverifikasi masih run `51500915606` untuk commit `b976f00550438d85bf3d555245485c3bf21c33a4`; belum mencakup dokumen multiplayer baru. Run otomatis untuk commit dokumentasi terbaru belum muncul pada pemeriksaan ini, jadi arsip terbaru dinyatakan pending dan tidak diklaim selesai.
- Detail: [MULTIPLAYER_GAME_DIRECTION_2026-12-24](MULTIPLAYER_GAME_DIRECTION_2026-12-24.md).

## 24 Desember 2026 — sinkronisasi prinsip dan status dokumentasi

- Menyatukan `PROJECT_MASTER.md`, `ROADMAP.md`, `KNOWN_ISSUES.md`, dan kontrak integrasi agar konsisten dengan jalur Fun First: gameplay browser, satu pencatatan akhir, ledger idempoten, dan skor trust-based.
- Menghapus instruksi lama yang bertentangan dengan integrasi game ringan; tidak mengubah runtime, database, Edge Function, atau deployment.
- Multiplayer game tambahan dicatat sebagai pekerjaan lanjutan dengan batas: prioritaskan fondasi room/private Realtime yang ada jika sederhana dan stabil; tidak menambah polling, tabel, atau request per soal/gerakan.
- Code Archive run `51500915606` SUCCESS untuk source commit `b976f00550438d85bf3d555245485c3bf21c33a4`; artifact `17733576475` (411,113 byte). Commit catatan changelog ini sendiri menyusul dalam arsip berikutnya.

## 24 Desember 2026 — riwayat hasil game selaras dengan Fun First
- Rekap admin kini menghitung hasil game Universe sebagai satu sesi selesai dari ledger; total peserta, sesi, poin, dan aktivitas terakhir ikut diperbarui.
- Tab riwayat permainan menggabungkan attempt Grisan Circuit dan hasil game santai, menampilkan nama game, jumlah benar, poin, dan waktu.
- Hall of Fame Poin Universe sudah membaca seluruh ledger pada season aktif, termasuk `universe_game`; mode Hasil Balapan tetap terpisah.
- Tidak ada request Supabase per soal/gerakan, tabel baru, atau migration baru.
- Supabase Edge Function `admin-player-management` v16 ACTIVE dengan JWT wajib.
- Mini Universe CI #608 (`51498284610`) SUCCESS; Supabase Functions CI (`51498284536`) SUCCESS; Code Archive (`51498284594`) SUCCESS.
- Source commit: `09b33d105940693159672651e857d0e2a8df1488`; archive artifact `17732896816` (411,216 bytes).
- Browser E2E game → ledger → Hall of Fame/riwayat admin masih belum diverifikasi. Frontend Production belum dideploy pada batch ini.
- Skor game santai tetap trust-based untuk gamifikasi, bukan nilai akademik resmi.

## 24 Desember 2026 — UX Lounge dan portal dunia game
- Menampilkan akun aktif (nama tampilan dan kode pemain) berdampingan dengan tombol Ganti Akun.
- Menambahkan portal game Lounge otomatis dari katalog aktif: Dikejar Macan dan Charlie Sirkus 3D.
- Menjelaskan Room bersama saat ini khusus Grisan Circuit; game HTML tetap standalone sampai sesi multiplayer server tersedia.
- Hall of Fame membedakan agregasi poin dari ledger dengan hasil balapan server, termasuk penjelasan saat poin semua akun masih nol.
- Browser room kembali memakai scroll halaman normal, bukan area scroll internal.
- Mini Universe CI `51483317613` SUCCESS; Code Archive terbaru `51483601729` SUCCESS, artifact `17725319180` (HEAD dokumentasi).
- Production deployment `dpl_H9cRpPWdu64ZHKskGG81q3mheMsp` READY; route `/lounge`, `/games`, `/leaderboard` HTTP 200.
- SSR menampilkan status memuat identitas sampai profil Supabase dibaca; tidak menampilkan nama Explorer palsu sebagai akun aktif.
- Detail: [Audit UX Lounge Universe](LOUNGE_UNIVERSE_UX_AUDIT_2026-12-24.md).

## 24 Desember 2026 — audit hasil game HTML
- Mengonfirmasi dua game HTML masih standalone dan seluruh skor/hasil dihitung di browser.
- Tidak ditemukan submit server/Supabase; hasil belum masuk profil, ledger, riwayat, atau leaderboard.
- Menetapkan batas keamanan: tidak memberi poin resmi dari payload browser; integrasi menunggu sesi dan validasi server dengan reuse infrastruktur yang ada.
- Tidak ada perubahan runtime, schema, database, Edge Function, atau deployment.
- Detail: [UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — integrasi bank soal menunggu endpoint CBT
- Memastikan endpoint snapshot read-only yang dipanggil Grisan belum ada pada branch main repositori CBT rekanan.
- Mempertahankan generator soal Grisan sebagai fallback; tidak mengubah database atau membocorkan kunci jawaban.
- Rincian: [Audit Terpadu Alur Pendukung](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — paginasi profil/kelas diseragamkan
- Admin activity, daftar pemain/kelas, reset PIN massal, dan leaderboard kini membaca semua halaman secara stabil.
- Mini Universe CI 51462469809, Supabase Functions CI 51462469871, dan Code Archive 51462469892 SUCCESS.
- Tidak ada migration atau deployment Production/Preview.
- Integrasi assignment paket soal dan hasil game HTML masih menjadi pekerjaan lanjutan.
- Rincian: [Audit Terpadu Alur Pendukung](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — audit terpadu alur pendukung
- Menyelesaikan audit statis admin, pengelolaan akun, rekap, leaderboard, bank soal, Hub Game, dan hasil dua game HTML.
- Mencatat celah paginasi profil/kelas, assignment paket yang belum dibaca runtime, serta hasil HTML yang belum memiliki kontrak server aman.
- Tidak mengubah source runtime, skema, Production DB, Edge Functions, atau deployment.
- Detail: [Audit Terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — validasi audit ledger poin
- Mini Universe CI 51461359260, Supabase Functions CI 51461353094, dan Code Archive 51461499895 SUCCESS.
- Batch konsistensi poin di daftar peserta, profil, dan rekap aktivitas telah lulus validasi otomatis.
- Tidak ada perubahan Production atau deployment; browser E2E tetap menunggu perangkat.

## 24 Desember 2026 — konsistensi total poin dan rekap aktivitas
- Memperbaiki paginasi ledger poin pada daftar peserta dan profil agar total tidak terpotong batas respons.
- Profil menampilkan tanda belum tersedia jika ledger gagal dimuat, bukan total parsial.
- Rekap aktivitas membaca seluruh halaman ledger poin dan riwayat balapan.
- Game HTML tetap standalone dan belum menyimpan hasil ke Grisan; status ini dicatat eksplisit.
- Rincian: [Audit Ledger Poin](POINT_LEDGER_AUDIT_2026-12-24.md). CI menunggu konfirmasi untuk source terbaru.

# Catatan Perubahan

## 23 Desember 2026 — Hub Game HTML mandiri
- Menambahkan halaman `/games` dengan Dikejar Macan dan Charlie Sirkus 3D.
- Menempatkan HTML asli di `public/games/` agar berjalan mandiri; menambahkan tombol kembali ke Hub Game.
- Menambahkan navigasi Hub Game pada header Lounge.
- Kedua game belum terhubung ke skor, profil, leaderboard, atau riwayat Grisan Circuit.


## 23 Desember 2026 — HUD, kontrol touch, dan jarak obstacle
- Audit membandingkan dua HTML referensi dengan scene aktif Grisan Circuit.
- Memperbaiki kontras HUD: panel hijau gelap, border emas, label terang, nilai putih, dan meter BOOST kontras.
- Touch tap sisi kiri/kanan lintasan kini memindahkan lajur; swipe tetap didukung; area tengah netral.
- Tombol arah layar dihilangkan dari UI aktif; tombol jeda tetap tersedia.
- Obstacle diatur ulang agar tidak berimpitan dengan lima gate yang berulang setiap 250 unit.
- Source scene/HUD: `b75ebe87fd1f9d71a17c16ad1b580182891eae12`; petunjuk kontrol diperbarui pada `5a5041c0481c50fb89548db1b3c72335c287299c`.
- Main CI #476 SUCCESS (TypeScript + Production build); Code Archive #46 SUCCESS.
- Vercel Production `dpl_CPJZb8jbUWtRABa4GxeuK7zVheSh` READY; `/racing` HTTP 200 dan petunjuk sentuh terbaru ter-render.
- Uji visual langsung browser/HP dan E2E dua akun masih pending.


## 23 Desember 2026 — Gameplay room disederhanakan
- Menghapus tahap kualifikasi room terpisah. Alur menjadi: gabung room → semua pemain siap → host mulai → posisi start acak → lima soal balapan.
- Room baru dan room waiting aktif memakai mode acak otomatis; pilihan susunan start tidak lagi ditampilkan.
- URL kualifikasi room lama ditolak dengan pesan yang jelas dan tidak membuat attempt baru.
- Riwayat kualifikasi yang sudah ada tetap dipertahankan. Jumlah soal balapan, perhitungan BOOST, reward, dan leaderboard tidak diubah.
- Saat host memulai, fungsi mengirim `room_changed` agar pemain lain ikut berpindah ke layar balapan.
- Diagnosis log: HTTP 409 dipicu riwayat kualifikasi gagal yang memblokir percobaan berikutnya.
- Main CI #472, Functions CI #33, Database Migration CI #8, dan Code Archive #35 SUCCESS.
- Supabase Production 24/24 migration; Edge Functions racing-game v12 dan racing-lobby v6 ACTIVE.
- Vercel Production deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh` READY; halaman `/lounge` dan `/racing` merespons HTTP 200.

## 23 Desember 2026 — Lounge lebih ringkas dan ramah touchscreen
- Daftar pemain room dan chat dipindahkan ke dropdown agar area dunia 3D lebih lapang; chat tertutup secara default dan jumlah pesan terlihat pada pemicunya.
- Tombol gerak avatar kini mendukung sentuh tahan untuk berjalan terus, dengan pelepasan aman saat pointer diangkat/dibatalkan; keyboard desktop tetap memakai kontrol yang sama.
- Tombol sentuh diperbesar, memakai `touch-action: none`, dan memperhitungkan safe-area layar ponsel.
- Tidak mengubah alur room, chat server, Realtime, database, Edge Functions, atau gameplay balapan.
- Main CI #468 (TypeScript + production build) SUCCESS; Code Archive #30 SUCCESS.
- Vercel Production READY pada deployment `dpl_Gqx3uhtUwT2DwJrGf7kNZN9NEPtx` dari commit `6dd70d4`.
- Inspeksi browser ponsel masih menunggu; belum ada klaim uji runtime lulus.


## 23 Desember 2026 — collision fair, BOOST terlihat, dan room exit diperbaiki
- Rival AI kini hanya memberi efek senggolan visual; tidak mengurangi pelindung pemain. Rintangan lintasan masih mengurangi pelindung, tetapi pelindung habis tidak lagi mengakhiri attempt.
- BOOST lima detik kini menambah speed dari baseline 18 menjadi 28 unit/detik dan menampilkan api knalpot, underglow, speed streaks, serta zoom FOV kamera.
- Tombol **KELUAR ROOM** tersedia pada layar balapan room aktif. Tombol Lounge diperjelas menjadi **KELUAR & GANTI ROOM**.
- Migration `20261223050000_allow_safe_room_exit_during_any_phase` diterapkan ke Production: attempt qualification/race aktif ditutup sebagai failed saat pemain keluar; membership dihapus; host berpindah ke anggota tertua; room dihapus saat kosong.
- Main CI #464, Database Migration CI #6, Code Archive #18 SUCCESS.
- Vercel Production READY pada deployment `dpl_4bJA5kZqGuiRAUpC3EcGcRTAPU1S` dari commit `02eb52a`.
- Uji browser dua akun dan regresi visual masih pending; tidak mengklaim gameplay runtime lulus sebelum diuji.

## 23 Desember 2026 — menjaga snapshot room saat koneksi terputus
- Memperbaiki `refreshRoom`: kegagalan request sementara tidak lagi menghapus room dari state; snapshot terakhir dipertahankan dan pesan gangguan ditampilkan.
- Tidak mengubah kontrak Edge Function, database, alur join/ready/start, atau biaya layanan.
- Main CI #463 SUCCESS (TypeScript check + production build): https://github.com/heins14/grisan-universe/actions/runs/51273841533.
- Uji browser runtime dan dua akun masih pending; tidak mengklaim perilaku realtime lulus hanya dari CI.

## 23 Desember 2026 — sinkronisasi Production dan pembaruan status arsip
- Empat migration room/grid diterapkan atomik ke Supabase Production; migration history menjadi 22/22 dengan timestamp asli.
- Edge Functions Production aktif: admin-player-management v6, leaderboard v7, racing-game v11, racing-lobby v5; JWT verification tetap aktif.
- Verifikasi schema/RPC dan pelestarian room lama serta 15 attempt lama dicatat pada [PRODUCTION_SYNC](PRODUCTION_SYNC_2026-12-23.md).
- Main CI #462 SUCCESS; Database Migration CI #5 SUCCESS.
- Memperbarui PROJECT_MASTER, ROADMAP, KNOWN_ISSUES, dan TESTING agar tidak lagi menyatakan migration/Edge Functions masih pending.
- Code Archive #12 berhasil dibuat dari commit `6161845c89e3cd157d6b214f0666187786d7278a`; perubahan dokumen ini akan menghasilkan arsip baru setelah commit.
- Uji browser dua pemain, regresi solo lintas perangkat, dan uji kapasitas tetap menjadi gerbang berikutnya; tidak ada klaim multiplayer siap pakai.
- Tidak ada Vercel deployment baru karena perubahan ini dokumentasi saja dan Git deploy main dinonaktifkan.

## 23 Desember 2026 — CI main dan rekonsiliasi Production
- Workflow Database Migration sekarang berjalan pada push main; run #4 SUCCESS untuk reset bersih seluruh migration.
- Main CI #457 dan Supabase Functions CI #32 SUCCESS.
- Code Archive #6 berhasil menghasilkan HTML dari source main.
- Mencatat perbedaan Production: 18 migration live, empat migration room/grid pending; kapasitas room live 8; Edge Functions live belum sama dengan source main.
- Menjeda Git auto-deploy main agar commit dokumentasi/CI tidak memicu Production deploy berulang. Rilis berikutnya dilakukan satu kali setelah database dan Edge Functions selaras.
- Detail: [Rekonsiliasi Production](PRODUCTION_SYNC_2026-12-23.md).

## 23 Desember 2026 — CI dan arsip dipusatkan pada main
- Memperbaiki trigger workflow TypeScript/build, Supabase Functions, dan Database Migration agar push hanya berjalan pada `main`; menghapus branch audit dari jalur CI push.
- Database Migration CI tetap berjalan pada pull request ke main dan dapat dijalankan manual; push migration di main kini menjalankan Supabase lokal disposable dari database kosong.
- Hasil integrasi: Main CI #453 dan Supabase Functions CI #31 SUCCESS. Migration CI main menunggu hasil setelah perubahan trigger.
- Arsip kode HTML searchable dari main berhasil dibuat pada workflow #5, retensi 90 hari.
- Production tetap belum disentuh; migrasi dan Edge Functions harus diselaraskan lebih dulu.

## 23 Desember 2026 — integrasi penuh ke main
- Pull Request [#3](https://github.com/heins14/grisan-universe/pull/3) berhasil digabungkan ke `main`.
- Merge commit: `426e57d380097ebec8f82a88cb04b343ab9f74c1`; source yang digabung: `90f73a4a374da62db888a2ecd0eb334f5e377d3c`.
- Seluruh 375 commit tertahan dari `audit/comprehensive-2026-12-22` kini menjadi bagian dari riwayat `main`; setelah merge, branch audit tertinggal satu merge commit dan tidak memiliki perubahan unik yang belum masuk.
- Cakupan: UI/avatar/racing/lobby, room qualification dan starting grid, admin PIN massal, migrasi Supabase, Edge Functions, CI, serta dokumentasi.
- Pengembangan selanjutnya wajib berangkat dari `main`; branch audit tidak dipakai lagi untuk pekerjaan baru.
- Merge kode tidak sama dengan rilis Production. Skema Supabase dan Edge Functions Production masih perlu diselaraskan secara terkoordinasi sebelum aplikasi live dianggap selesai.
- Uji browser, dua akun/perangkat, dan 15 pemain belum dinyatakan lulus.


## 22 Desember 2026 — Integritas hasil Grisan Circuit
- Leaderboard menyatakan total lima soal sesuai gameplay.
- Finalisasi attempt dan reward ledger dilakukan atomik lewat RPC `complete_racing_attempt`.
- Constraint database membatasi ronde dan jawaban benar sampai lima.
- Migration berhasil diterapkan; Edge Function racing-game v9 dan leaderboard v6 aktif dengan JWT verification.
- Pengujian browser/dua akun tetap pending.

## 22 Desember 2026 — Fondasi room dan lounge
- Room persisten dengan create/join/list/current/get/ready/leave.
- Create/leave/host transfer atomik, unique membership per pemain.
- Trigger database mengirim event roster pada private topic; chat diverifikasi server-side, ephemeral dan tidak disimpan.
- Global Presence dihapus dari roster 3D room.
- Balapan tetap solo; multiplayer race belum tersedia.

## 22 Desember 2026 — visual karakter dan kart
- Avatar profil kini mengendalikan model karakter 3D di lounge, bukan hanya gambar profil.
- Empat avatar memiliki identitas visual/aksesori berbeda, dengan animasi idle dan gerak sederhana.
- Kart dan pembalap diberi detail geometri membulat, visor, lampu, dan aksen tambahan.
- Tidak menambah dependency, layanan eksternal, atau mengubah alur permainan.


## 22 Desember 2026 — arah hadap dan siklus jalan avatar
- Arah hadap karakter Lounge lokal kini mengikuti vektor gerak WASD/panah dengan transisi putaran halus.
- Gerak diagonal dinormalisasi agar kecepatannya konsisten.
- Siklus jalan menambahkan ayunan kaki berlawanan dengan lengan; saat diam karakter kembali ke idle.
- Sinkronisasi gerak avatar remote dan uji browser/perangkat masih belum tersedia.


## 22 Desember 2026 — editor avatar kustom
- Menambahkan `avatar_config` JSONB dengan allowlist nilai untuk warna kulit, rambut, mata, pakaian, sepatu, gaya rambut, dan aksesori.
- Profil menyimpan pilihan melalui server action; renderer Three.js menerapkannya ke karakter Lounge lokal dan roster room.
- Edge Function `racing-lobby` mengirim konfigurasi avatar dari profil, bukan payload Broadcast browser.
- Akun lama tetap memiliki `avatar_key` sebagai fallback; tidak ada upload selfie/model atau layanan tambahan.
- Pengujian browser dua akun dan lintas perangkat belum dilakukan.


## 22 Desember 2026 — pratinjau 3D langsung pada editor Profil
- Mengganti pratinjau emoji dengan karakter Three.js ringan.
- Perubahan pilihan karakter langsung terlihat sebelum disimpan.
- Menambahkan tombol Acak dan Atur ulang; hanya tombol Simpan profil yang mengirim perubahan ke server.
- Tidak menambah layanan atau dependency baru; uji browser masih pending.


## 22 Desember 2026 — audit produk terpadu (arsip temuan, belum patch)
- Mencatat temuan avatar voxel/outfit/tab/navigation, spacing gerbang-rintangan, nyawa, skor sesi vs poin ledger, dan HUD.
- Tidak ada perubahan runtime atau gameplay pada pembaruan arsip ini.
- Lihat [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md).


## 22 Desember 2026 — audit kode menyeluruh (tanpa perubahan runtime)
- Audit diperluas ke repository, Edge Functions, migrations, CI, dan live Supabase.
- Dicatat risiko default avatar_config, privilege game_profiles, migration timestamp drift, active racing attempts, avatar visual, obstacle spacing, nyawa, HUD, BOOST, skor, room refresh, dan admin.
- Rencana batch 0–3 disusun sebelum implementasi. Tidak ada perubahan aplikasi/database pada tahap ini.
- Detail: [Audit Terpadu](PRODUCT_AUDIT_2026-12-22.md) dan [Rekonsiliasi Migration](MIGRATION_RECONCILIATION_2026-12-22.md).

## 22 Desember 2026 — Batch 1 Avatar Studio voxel (branch audit, belum rilis)
- Builder 3D bersama diubah menjadi karakter voxel/kotak untuk editor dan Lounge.
- Rambut runcing dihapus dari pilihan baru; data lama dirender sebagai rambut pendek.
- Outfit kini membedakan detail badan dan lengan; bawahan serta sepatu dibangun utuh.
- Editor dibagi menjadi tab Karakter, Pakaian, Aksesori; preview tetap terlihat.
- Tombol Kembali ke Lounge ditambahkan pada Profil.
- Thumbnail SVG lokal dipakai pada header, kartu room, dan roster; menghindari request DiceBear.
- Tidak mengubah alur gameplay, room, database, atau dependency.
- Belum build/typecheck/browser test dan belum Production deploy.

## 22 Desember 2026 — verifikasi CI Batch 1
- GitHub Actions #355 lulus untuk TypeScript check dan production build pada branch audit.
- Branch audit tidak menghasilkan deployment Vercel (0 deployment terdaftar).
- Belum ada rilis ke main/Production dan belum ada uji browser.

## 22 Desember 2026 — Batch 2 Grisan Circuit stabilization
- Lintasan dibuat lebih panjang dengan gate interval 250 dan obstacle recycle yang selaras.
- Zona aman setelah gate ditingkatkan; cooldown hit menjadi 1,2 detik.
- HUD memisahkan skor sesi dan poin akun; overlay soal dibuat lebih transparan.
- Aturan tiga nyawa diperjelas.
- question_started_at memperbaiki perhitungan BOOST; satu active attempt per pemain ditegakkan.
- Delapan attempt lama ditutup sebagai failed tanpa menghapus histori.
- Edge Function racing-game v10 aktif. Vercel belum dideploy; uji browser masih pending.

## 22 Desember 2026 — status BOOST lebih jelas
- Meter menunjukkan charge, durasi aktif, dan status terpakai. Nilai BOOST server tetap utuh untuk perhitungan reward.


## 23 Desember 2026 — fondasi Pengelola Universe
- Menambahkan route admin /admin/activity dengan ringkasan peserta, kelas, sesi, hasil, aktivitas tujuh hari, klasemen kelas/sekolah, dan riwayat Grisan Circuit.
- Menambahkan action activity-summary pada Edge Function admin-player-management; JWT dan pemeriksaan role admin tetap wajib.
- Deploy Edge Function admin-player-management v7 ACTIVE; Supabase Functions CI #34 SUCCESS.
- Dashboard admin masuk Vercel Production deployment dpl_GCUyD9cvHThkien7sm1g9gZcnmPw READY.
- Source berikutnya menambahkan komponen klasemen Lounge dengan lingkup Universe/sekolah/kelas dan registry game HTML; menunggu Main CI #491 sebelum Production.
- Menambahkan dokumentasi keputusan sinkronisasi soal rekanan; belum ada endpoint integrasi atau perubahan pada repo/database CBT.


## 23 Desember 2026 — pengaturan paket soal per game
- Menambahkan tabel universe_game_question_assignments dengan RLS dan akses service_role saja.
- Halaman /admin/questions sekarang menyediakan pengaturan paket untuk Grisan Circuit dan seluruh game yang terdaftar pada registry.
- Edge Function admin-player-management v9 menyediakan list paket, sinkronisasi, dan penyimpanan assignment per game.
- Edge Function leaderboard v8 mengecualikan akun admin dari peringkat peserta.
- Database Migration CI #13 SUCCESS; migration diterapkan ke Production. Main CI #506 SUCCESS; Supabase Functions CI #36/#37 SUCCESS.
- Vercel Production dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY pada commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33.
- Batas: paket yang dipilih belum dipakai runtime game; question-provider dan validator server masih harus dibuat. Sinkronisasi TKA belum aktif karena endpoint rekanan belum merge/deploy dan secret belum diatur.


## 23 Desember 2026 — Penyederhanaan arah proyek
- Pengguna menegaskan bahwa Grisan Universe adalah proyek hobi dan pembelajaran; manipulasi skor game HTML bukan alasan membangun validasi anti-cheat kompleks.
- Arah game HTML: permainan berjalan lokal di browser dan hanya mengirim ringkasan hasil akhir. Tidak menyimpan gerakan/frame/timer ke Supabase.
- Multiplayer HTML menjadi prioritas bila dapat memanfaatkan room/lounge dan realtime yang sudah ada tanpa menambah layanan, tabel, atau Edge Function baru. Jika adaptasi tidak sederhana, versi solo tetap dipertahankan.
- Satu jalur kerja `main`; tidak membuat branch fitur/audit baru. Docs-only commit harus tetap tidak memicu Vercel deployment.
- Login satu kali CBT → Grisan menjadi sasaran. Password CBT tidak disalin; opsi paling sederhana adalah tiket/sesi login sementara dari CBT bila didukung. SSO belum aktif dan login Grisan tetap fallback sementara.
- Branch `feat/grisan-readonly-question-sync` di repository rekanan dibuat oleh assistant/automation pada pekerjaan sebelumnya, bukan oleh pengguna. Branch tersebut tidak menjadi jalur kerja aktif dan tidak akan digunakan untuk melanjutkan pengembangan rutin.
- Keputusan rinci: ADR-028, ADR-029, ADR-030.


## 24 Desember 2026 — sinkronisasi reward legacy
- Edge Function mempertahankan guard nol poin untuk attempt `qualification` historis agar sama dengan RPC database; practice dan race room aktif tetap memakai formula normal.
- Guard ini hanya kompatibilitas histori, bukan gerbang qualification pada alur room baru.
- Koreksi pada commit `0b1959f6906ef4f89657b814f969040148284819`; tidak ada deploy Production/Preview.


## 24 Desember 2026 — leaderboard mengabaikan histori qualification
- Mode leaderboard racing kini hanya menghitung attempt completed bertipe `practice` dan `race`.
- Attempt qualification lama tetap ada di riwayat aktivitas admin, tetapi tidak ikut peringkat balapan aktif.
- Commit: `68e1758f860bad3d8ea12e937d70db89c2ad22c4`.
- Belum dideploy ke Production; CI/arsip setelah patch perlu dikonfirmasi.


## 24 Desember 2026 — penyamaan urutan peringkat room dan global
- Hasil room dan leaderboard racing memakai urutan sama: jumlah benar, skor termasuk bonus BOOST, waktu server, lalu pemutus seri.
- Leaderboard membaca `elapsed_ms` server agar countdown room tidak ikut dihitung.
- Commit: `f0e26191319e6ad47764fcf396fef77f0a33b703`, `e8b7b59e9afc27d75d07ae6a5b24bc382f4608d0`.
- Belum dideploy ke Production.


## 24 Desember 2026 — pemain finish lebih awal dapat menunggu di Lounge
- Memperbaiki redirect loop ketika attempt pemain sudah completed tetapi pemain lain masih balapan.
- Lounge kini menampilkan hasil sementara dan menunggu hasil room lengkap; pemain active tetap diarahkan ke Grisan Circuit.
- Tombol siap/mulai hanya tampil saat room waiting.
- Commit: `6c3c208efea98cd512b502639724a9572f112f93`.


## 24 Desember 2026 — menghapus broadcast start room duplikat
- Start room mengandalkan trigger racing_rooms yang sudah mengirim room_changed.
- Menghapus broadcast manual kedua dari Edge Function untuk mengurangi refresh snapshot yang tidak perlu.
- Commit: 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Tidak ada perubahan Production atau deployment.


## Validasi source dan arsip — 24 Desember 2026

- Mini Universe CI #521 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea: TypeScript check dan production build.
- Supabase Functions CI #44 SUCCESS pada commit yang sama: seluruh Edge Functions lolos Deno check.
- Code Archive #197 SUCCESS untuk source commit tersebut; Code Archive #204 SUCCESS setelah pembaruan dokumentasi.
- Database Migration CI #15 sebelumnya SUCCESS untuk clean reset seluruh migration pada source main.
- Browser E2E dua akun/perangkat belum dilakukan. Status ini tetap menunggu perangkat; tidak menghentikan audit source dan arsip.
- Tidak ada perubahan Production DB, deploy Edge Function Production, Vercel Production, maupun Preview deployment.


## 24 Desember 2026 — hardening attempt qualification yatim
- Start room kini menutup attempt qualification lama yang masih active milik anggota, termasuk baris yang room_id-nya sudah NULL setelah room expired dihapus.
- Attempt practice aktif tetap tidak disentuh; seluruh histori tetap dipertahankan.
- Commit migration: edba3762498b950d7726d8191eab876034512d49.
- Menunggu clean migration CI; tidak ada perubahan Production.


## 24 Desember 2026 — sinkronisasi kart private Realtime
- Menyamakan urutan bootstrap JWT channel kart pada halaman Racing dengan Lounge.
- Kart remote subscribe setelah getSession dan realtime.setAuth; pengiriman 4 Hz menunggu SUBSCRIBED.
- Commit: 22fb2fa0266c7024b067c150afe6bb336afcdd11.
- Menunggu CI dan E2E dua akun; belum ada deploy Production.


## Validasi terbaru — 24 Desember 2026

- Mini Universe CI #523 SUCCESS pada commit 22fb2fa0266c7024b067c150afe6bb336afcdd11: TypeScript check dan production build.
- Database Migration CI #16 SUCCESS pada commit edba3762498b950d7726d8191eab876034512d49: Supabase lokal disposable berhasil start, seluruh migration berhasil diterapkan dari database kosong, dan stack dihentikan.
- Supabase Functions CI #44 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Code Archive #220 SUCCESS untuk source kart Realtime; Code Archive #227 SUCCESS setelah pembaruan arsip/dokumentasi.
- Browser E2E dua akun/perangkat masih belum dilakukan; tetap menunggu perangkat dan tidak diklaim lulus.
- Production DB/Edge Functions/Vercel tidak diubah; tidak ada Preview deployment.


## 24 Desember 2026 — konsolidasi batch perbaikan Room/Race
- Menambahkan satu sumber status batch agar temuan selesai tidak dibuka ulang dan semua status CI/E2E/rilis konsisten.
- Memperbaiki reload halaman race untuk attempt completed/failed agar kembali ke Lounge.
- Menyamakan tie-break hasil room dengan leaderboard global hingga nama pemain.
- Commit: `f6d0dd2c6084ff159d1076e859005c5315bb78a7`, `631ef21b817b442c295a610262f80b21e81c1a21`, `94f3b5f54992615de88e13b74cc548a42259f6b2`.
- CI batch terbaru menunggu; tidak ada deploy Production/Preview.



## 24 Desember 2026 — audit pemulihan room dan fitur pengelola

- Menambahkan audit source untuk pemulihan leave saat Realtime putus, ganti akun, room console/force close, serta pengelolaan riwayat.
- Temuan dicatat sebagai pekerjaan batch berikutnya; belum ada perubahan runtime atau database.
- Detail: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).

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
- Migration baru: `20261224011035_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. CI dan pemeriksaan SQL masih perlu dikonfirmasi.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## 2026-12-24
- Admin activity history: search by participant name/code, filter by status and session type, sort by time or correct answers, and paginate 20 rows.
- No deletion of attempt history or points ledger.


## 2026-12-24
- Fixed automatic initial data loading on the admin activity page.


## 24 Desember 2026 — ganti akun dari Lounge
- Menambahkan tombol GANTI AKUN pada header daftar room dan room aktif.
- Leave room dicoba lebih dahulu; bila lobby sedang offline, sign-out tetap dapat dilakukan agar pemain bisa masuk ke akun lain.
- Jika leave gagal, membership room mungkin tertinggal hingga expiry atau tindakan admin. Riwayat attempt dan ledger tetap dipertahankan.
- Commit: 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3. Mini Universe CI run 51471999159 dan Code Archive run 51471999039 SUCCESS; artifact 17721975337 mencakup source commit tersebut. E2E pending.


## 24 Desember 2026 — room connection dan start gate
- Realtime tidak lagi menerima token sesi satu kali secara manual; reconnect berhasil memicu satu snapshot server untuk sinkronisasi room.
- Status koneksi ditampilkan di Lounge. Gangguan Realtime tidak memblokir aksi server SIAP/KELUAR/MULAI.
- Request lobby dibatasi 12 detik dan sign-out 10 detik untuk mencegah tombol terkunci tanpa batas.
- Tombol SIAP menjadi opsional; host dapat memulai dengan minimal dua pemain. Validasi host, kapasitas, attempt aktif, dan pembuatan soal/grid server-side tetap dipertahankan.
- Migration: 20261224011037_make_room_ready_optional.sql. CI migration dan Supabase Functions lulus; Mini Universe TypeScript lulus, production build masih berjalan saat entri ini dibuat. E2E dan deploy Production tetap pending.


### Validasi otomatis — 24 Desember 2026
- Mini Universe CI 51473683161 SUCCESS (TypeScript + production build).
- Database Migration CI 51473441190 SUCCESS; Supabase Functions CI 51473501497 SUCCESS.
- Code Archive 51473683224 SUCCESS, artifact 17722171230. E2E browser masih pending.


### Koreksi private Realtime auth — 24 Desember 2026
- Tambahkan bootstrap JWT pemain dan validasi identitas sebelum subscribe private room channel. Token refresh berikutnya tetap ditangani Supabase Auth SDK.
- Bedakan keberhasilan WebSocket HTTP 101 dari keberhasilan otorisasi private channel; E2E tetap diperlukan.


### Lounge online indicator dan layout — 24 Desember 2026
- Badge room sebelumnya menghitung membership dan dot hijau statis; diganti dengan online Presence dari private Realtime channel.
- Ditambahkan migration INSERT policy khusus Presence untuk anggota room; SELECT policy privat yang ada tetap dipakai.
- Header Lounge dipindah ke normal flow, badge masuk ke action group, dan scene tidak lagi berada di bawah header absolute.
- Migration dan UI belum diterapkan ke Production; CI/E2E menjadi gerbang sebelum rilis.


## 2026-12-24 — Production release
- Apply four outstanding Supabase migrations: unified room gameplay, admin room force-close/audit, optional ready marker, and room Presence INSERT policy.
- Align migration source filenames to the actual Supabase Production ledger versions.
- Deploy and verify racing-lobby v7, racing-game v13, leaderboard v9, and admin-player-management v10.
- Deploy Vercel Production from main commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e; state READY and core routes HTTP 200.
- E2E two-account and responsive visual checks remain follow-up verification.


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.


## 2026-12-24 — Lounge playful refresh
- Ubah palet Lounge browser menjadi cerah dan ramah anak; sederhanakan header identitas menjadi nama tampilan.
- Pindahkan Jelajahi Universe ke dropdown, ringkas kartu game, dan tambahkan pagination empat item per halaman.
- Tempatkan Hall of Fame pada kolom sorotan kanan untuk desktop; layout responsif menjadi satu kolom pada layar kecil.
- Audit integrasi Hub mengonfirmasi paket/soal/assignment belum tersedia di Production; tidak menerima skor HTML browser ke ledger.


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


## 2026-12-24 — Katalog Hub Game dari registry server
- Halaman Hub Game mengambil metadata permainan aktif melalui Edge Function `universe-games` dari tabel `universe_games`.
- Menambahkan state loading, error, dan katalog kosong; tautan launch dibatasi ke path lokal.
- Mini Universe CI #591 dan Database Migration CI #29 SUCCESS; Code Archive #573 SUCCESS (artifact `17730658372`).
- Belum ada integrasi sesi dan poin HTML. Tidak ada deploy Production pada perubahan ini.


## 2026-12-24 — Fun First: hasil game dengan satu RPC
- Mengubah jalur standar game tambahan menjadi client-side; tidak ada validasi server atau request Supabase di setiap soal.
- Menambahkan RPC `record_universe_game_result` untuk satu catatan ledger saat game berakhir, dengan identitas `auth.uid()` dan idempotensi runId.
- Menambahkan wrapper `/games/play/[slug]` dan pesan hasil same-origin untuk dua game HTML awal.
- Statistik Season menghitung game dari event ledger `universe_game`.
- Jalur sesi/validasi lama dipertahankan sebagai opsi khusus, bukan kewajiban. Skor jalur ringan adalah gamifikasi trust-based.


### Verifikasi integrasi ringan — 24 Desember 2026
- Mini Universe CI #605, Database Migration CI #31, dan Supabase Functions CI #63 SUCCESS.
- Code Archive #600 dan #601 SUCCESS.
- Pengujian browser terautentikasi dan deployment frontend masih menunggu gerbang E2E.


## 24 Desember 2026 — inventaris game Fun First dan strategi hemat Supabase

- Menambahkan [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md), berisi inventaris genre yang sudah ada dan kandidat berikutnya: Misi Pulau, Bangun Bersama, Misi Harta Karun, Tantangan Ingatan, Kuis Estafet, Kebun Ajaib, Jelajah Angkasa, Arena Bola Mini, Puzzle Kata, Mini Golf, dan Kreasi Musik/Pola Ritme.
- Menetapkan prioritas Misi Pulau sebagai multiplayer co-op pertama; game lokal non-runner seperti Tantangan Ingatan/Puzzle Kata dapat menyusul tanpa backend.
- Menegaskan batas beban: nol operasi database per aksi selama gameplay; Broadcast diskret tetap memakai kuota Realtime; maksimal satu RPC hasil per pemain di akhir jika perlu masuk Hall of Fame.
- Memperbarui dokumen arah multiplayer, master project, roadmap, known issues, dan testing.
- Tidak ada perubahan runtime, schema, database Production, Edge Function, atau deployment.
- Arsip Code Archive untuk commit dokumentasi ini belum diverifikasi; status tetap pending sampai workflow menghasilkan artifact yang cocok dengan HEAD.


## 24 Desember 2026 — verifikasi jalur sinkronisasi multiplayer paling hemat

- Audit migration memastikan policy Broadcast send client memang belum aktif; policy lama telah dihapus saat hardening room dan policy Presence tidak memberi izin Broadcast.
- Dokumentasi resmi Supabase mengonfirmasi client Broadcast melalui WebSocket bersifat ephemeral secara default, tidak menulis row permanen kecuali `persist` diaktifkan, dan izin channel dihitung ketika join.
- Keputusan: tambahkan policy INSERT yang sangat terbatas untuk extension `broadcast` bagi anggota room saja; jangan izinkan `persistence`; client mengirim aksi langsung melalui satu channel room.
- Dengan pendekatan ini tidak perlu Edge Function atau query database untuk setiap langkah permainan. Realtime tetap memakai kuota pesan/koneksi, dan join/reconnect tetap menjalankan authorization.
- Perubahan runtime/migration belum dibuat; menunggu batch implementasi Misi Pulau dan clean migration CI.


## Status arsip setelah audit Broadcast — 24 Desember 2026

- Code Archive run #637 (51503813177) SUCCESS dan menghasilkan artifact 17734588249 (421,672 byte).
- Log workflow membuktikan archive tersebut dibuat dari commit d08b343beaed7d22281e3fb5e8385edc9f96f158, sedangkan pembaruan inventaris/policy Broadcast setelahnya sudah berada pada HEAD yang lebih baru.
- Karena itu artifact #637 tidak dinyatakan mencakup pembaruan terakhir. Code Archive #643 (run 51504049087) SUCCESS, artifact 17734987793 (423,863 byte, SHA-256 ff235efbedfa88e5d76454dd8cf56ad4bf6c34e419b8e1d0cc076b80288189ec). Log checkout membuktikan arsip berisi 145 file pada HEAD 78844790686094a4363494d0e9dd068e21d1de4d. Pembaruan status ini memicu arsip berikutnya; cocokkan commit checkout terakhir sebelum menyatakan final sinkron.


## 24 Desember 2026 — validator ContentPack offline
- Menambahkan `scripts/validate-content-packs.mjs` untuk memeriksa metadata ContentPack, versi semantik, timestamp UTC, source, array items, ID stabil, dan duplikasi ID.
- Menambahkan tes memakai `node:test` bawaan Node; tidak menambah dependency, service, database, atau koneksi Supabase.
- Mini Universe CI kini menjalankan tes dan validasi paket sebelum TypeScript/build. Folder kosong tetap lolos secara eksplisit sampai paket pertama dibuat.
- Meluruskan dokumentasi: Hub aktif membaca registry `universe_games` melalui Edge Function, sedangkan paket konten/map statis dimiliki GitHub; `app/games/catalog.ts` bukan sumber aktif Hub saat ini.
- Belum membuat Map Pack contoh atau loader karena belum ada konten konkret yang perlu dimuat. Tidak ada perubahan Supabase atau deployment.
- CI dan Code Archive untuk HEAD akhir menunggu verifikasi workflow.


## 24 Desember 2026 — Chat Room dan Broadcast Universe
- Mempertahankan dropdown Chat Room pada room Lounge untuk komunikasi strategi privat anggota room.
- Mengaudit Production `realtime.messages`: SELECT anggota room dan Presence tersedia, tetapi INSERT Broadcast client untuk anggota room belum tersedia.
- Menerapkan migration `20261224041659_authorize_room_broadcast_and_universe_announcements`; verifikasi SQL memastikan policy INSERT room-scoped dan SELECT global authenticated terpasang.
- Menambahkan kanal global privat `universe:announcements`, listener di root layout untuk seluruh route, ikon/panel pengumuman, dan composer admin di Panel Pengelola.
- Menambahkan Edge Function `universe-broadcast` yang memvalidasi sesi dan role admin, membatasi pesan 160 karakter/tanpa tautan, dan tidak menulis pesan ke tabel.
- Menambahkan type-check Edge Function baru ke Supabase Functions CI.
- Verifikasi: Mini Universe CI #626 sukses (tes paket, TypeScript, production build); Supabase Functions CI #69 sukses (termasuk type-check `universe-broadcast`).
- Code Archive #692 sukses pada HEAD `cb8f51b3`; artifact 442.494 byte. Tidak ada deployment frontend/Edge Function dan belum menjalankan E2E dua akun/perangkat.

## 24 Desember 2026 — Audit dan penguatan Chat/Broadcast
- Menyatukan sanitasi dan validasi pesan chat room (maksimal 120 karakter) serta broadcast global (maksimal 160 karakter) pada helper bersama; batas karakter, normalisasi whitespace/control character, dan larangan tautan kini konsisten.
- Menambahkan tes otomatis Node bawaan untuk pesan kosong/non-string, batas karakter, karakter kontrol, normalisasi whitespace, dan URL. CI Supabase Functions menjalankan tes ini sebelum Deno type-check.
- Memperkuat lifecycle listener Broadcast global: menjaga satu channel per sesi, menghindari channel ganda saat pergantian sesi, menangani kegagalan setAuth/getSession, dan mempertahankan referensi channel selama mekanisme reconnect Supabase.
- Memperkuat composer admin dengan try/catch/finally agar tombol tidak terkunci saat jaringan gagal; pesan status tidak mengklaim sukses ketika hasil pengiriman tidak pasti.
- Audit skema Production read-only mengonfirmasi kolom `game_profiles.role` dan `display_name` tersedia. Tidak ada tabel, row pesan, atau migration baru pada batch ini.
- Validasi otomatis pada commit `0c16e197404e11b19ba0774ec50f99bf1a025828`: tes pesan lulus dan seluruh Deno check Edge Function lulus pada Supabase Functions CI #75; Mini Universe CI dan Code Archive menunggu penyelesaian workflow.
- Tidak ada deployment frontend/Edge Function. E2E dua akun/perangkat, isolasi room, broadcast lintas route, dan logout/reconnect masih menunggu verifikasi nyata.

### Verifikasi akhir kode audit komunikasi — 24 Desember 2026
- Mini Universe CI #637 (run 51508645275) **SUCCESS** pada commit source `0c16e197404e11b19ba0774ec50f99bf1a025828`: Content Pack tests, validasi paket, TypeScript check, dan production build.
- Supabase Functions CI #75 (run 51508645352) **SUCCESS** pada commit yang sama: tes validasi pesan dan Deno check seluruh Edge Functions.
- Code Archive #704 (run 51508645288) **SUCCESS**, tetapi berjalan pada commit sebelum pembaruan arsip dokumentasi ini; artifact tersebut tidak dinyatakan sebagai arsip final.
- Pembaruan dokumentasi terakhir setelah CI telah masuk ke `main`. Arsip final harus cocok dengan HEAD setelah commit catatan ini; statusnya pending sampai workflow Code Archive selesai dan checkout SHA diverifikasi.
- Tidak ada deployment, perubahan schema, atau pengujian E2E nyata dalam batch ini.

### Sinkronisasi otomatis Code Archive — 24 Desember 2026
- Workflow Code Archive diperkuat agar membuat arsip untuk push ke `main`, pemanggilan manual, dan setiap keberhasilan Mini Universe CI atau Supabase Functions CI.
- Pada pemicu `workflow_run`, checkout dan nama artifact memakai SHA commit workflow yang lulus, sehingga isi arsip dapat dicocokkan dengan revision yang diuji.
- Arsip #704 tetap tercatat sebagai arsip source commit `0c16e197404e11b19ba0774ec50f99bf1a025828`, bukan sebagai arsip dokumentasi/workflow terbaru.
- Arsip yang mencakup perubahan workflow dan catatan ini masih menunggu workflow berikutnya; jangan menyebut #704 sebagai arsip final HEAD terbaru.

## 24 Desember 2026 — Fondasi core Misi Pulau
- Menambahkan `lib/games/misi-pulau-core.mjs`: reducer turn-based murni untuk co-op satu pion, dua layout pulau 6×6 deterministik, tiga artefak, tiga gerbang matematika, dan titik pulang.
- Menambahkan `scripts/misi-pulau-core.test.mjs` untuk menguji validasi input/event, urutan sequence, giliran, gerakan valid/terblokir, tantangan salah/benar, immutability, kemenangan tim, dan keterjangkauan target.
- Menambahkan perintah `npm run test:misi-pulau` dan `npm run test:games`; Mini Universe CI kini menjalankan tes game core.
- Belum ada UI, room launch, Broadcast adapter, atau RPC hasil. Grisan Circuit dan katalog aktif tidak berubah.
- CI dan arsip untuk commit implementasi final masih menunggu hasil workflow setelah batch perubahan ini.

### Hasil verifikasi core Misi Pulau — 24 Desember 2026
- Mini Universe CI #650 (run 51510033439) **SUCCESS** pada commit `74ef07863c38aace5c3384e5c7b3e3777c1c05ee`: 17 tes gabungan chat/game, Content Pack tests, validasi paket, TypeScript check, dan production build lulus.
- CI awal #648 menemukan satu kegagalan pada tes kunci jawaban; kontrak tes diperbaiki tanpa menaruh jawaban di state yang dibagikan. CI #650 mengonfirmasi perbaikan lulus.
- Code Archive #743 (run 51510033503) **SUCCESS**, artifact ID `17736522418`, 158 file, 451.888 byte. Log checkout dan generator mengonfirmasi isi arsip dibuat dari commit `74ef07863c38aace5c3384e5c7b3e3777c1c05ee`.
- Perbandingan GitHub mengonfirmasi commit tersebut identik dengan `main` saat verifikasi. Tidak ada deployment dan tidak ada E2E.
- Perubahan dokumentasi verifikasi ini sendiri akan memicu Code Archive baru; arsip baru harus diverifikasi kembali terhadap HEAD setelah commit ini.


## 24 Desember 2026 — kontrak protokol room Misi Pulau
- Menambahkan `lib/games/misi-pulau-room-protocol.mjs` untuk validasi payload aksi dan snapshot yang akan dipakai adapter Realtime.
- Menambahkan tes untuk binding room, match, host, roster, sequence, batas ukuran, dan struktur snapshot.
- Memasukkan tes protokol ke perintah CI `npm run test:games`.
- Belum ada UI, adapter Realtime, migration, perubahan Supabase Production, deployment, atau E2E.
- CI dan Code Archive untuk HEAD akhir menunggu verifikasi.

### Verifikasi CI protokol room Misi Pulau — 24 Desember 2026
- Mini Universe CI #663 (run `51512345985`) **SUCCESS** pada source commit `c9df036ba764753fe3d591d0d3135e959320df62`.
- Seluruh 23 tes gabungan validasi pesan, core Misi Pulau, dan protokol room lulus; Content Pack tests, validasi paket, TypeScript check, dan production build juga SUCCESS.
- Tes protokol mencakup pengikatan room/match, aktor giliran, batas payload, host snapshot, roster, map deterministik, artefak, gerbang/tantangan, status finish, serta penerimaan snapshot sequence yang sama untuk pemulihan reconnect.
- Code Archive #777 (run `51512346094`) **SUCCESS**, artifact `17738141191`, 455.385 byte, source commit `c9df036ba764753fe3d591d0d3135e959320df62`.
- Belum ada adapter Realtime, UI/launch room, result RPC Misi Pulau, perubahan Supabase Production, deployment, atau E2E dua akun. Arsip setelah pembaruan dokumentasi ini harus dicocokkan lagi dengan HEAD terbaru.

## 24 Desember 2026 — Lounge room memilih game
- Menambahkan katalog game room terpisah: Grisan Circuit aktif, Misi Pulau tercatat sebagai opsi mendatang yang belum dapat dipilih.
- Menambahkan pilihan game pada form Buat Room serta menampilkan nama game, kode room, host, jumlah pemain, dan status pada daftar room.
- Menambahkan kolom `racing_rooms.game_slug` dengan default Grisan Circuit dan RPC create-room versi game-aware; room lama tetap kompatibel.
- Lobby memvalidasi slug di server; racing-game memeriksa game room sebelum start/activate untuk mencegah room game lain salah masuk ke balapan.
- Menambahkan tes katalog dan memasukkannya ke `npm run test:games`; CI Supabase Functions ikut memantau katalog bersama.
- Migration belum diterapkan di Production; belum ada deployment atau E2E. Status CI dan arsip menunggu hasil workflow.

## 24 Desember 2026 — Verifikasi room multi-game
- Mini Universe CI #688 SUCCESS pada commit `ecb3fc587952f828355a4b0cd8ceec731ead3539`: 26 tes, Content Pack tests/validation, TypeScript, production build.
- Supabase Functions CI #84 SUCCESS; seluruh Deno checks lulus.
- Database Migration CI #33 SUCCESS dari database lokal kosong.
- Code Archive #842 SUCCESS, artifact `17738949107`, 459.486 byte, SHA cocok dengan `main` saat verifikasi.
- CI menemukan dua masalah integrasi yang telah diperbaiki: lookup game pada activate race dan path import katalog JSON di Lounge. Build akhir lulus setelah perbaikan.
- Tidak ada migration Production, deployment, atau E2E dua akun/perangkat pada batch ini.

## 24 Desember 2026 — Misi Pulau masuk ke room Lounge
- Mengaktifkan Misi Pulau sebagai pilihan room; Hub mengarahkannya ke Lounge dan preselect game.
- Menambahkan server action host-only untuk start/finish, status room starting/finished, serta `active_match_id` agar pertandingan dapat dilanjutkan.
- Membuat UI kooperatif 6×6: satu pawn tim, tiga artefak, tiga gerbang matematika, roster 2–15 pemain.
- Menghubungkan turn_action, sync_request, dan state_sync pada private room topic yang sudah ada. Host menyimpan snapshot sesi lokal; host assist dapat mengambil alih giliran anggota yang offline.
- Mengganti policy Broadcast umum dengan policy sempit: aksi anggota hanya atas auth.uid sendiri; snapshot hanya host; metadata room read-only untuk anggota.
- Menambahkan hasil tim 50 poin melalui RPC hasil yang sudah ada, satu kali per akun dengan matchId sebagai runId. Standalone quiz launch untuk Misi Pulau ditolak.
- Mini Universe CI #731 dan Supabase Functions CI #90 SUCCESS. Database Migration CI #44 masih menunggu verifikasi clean reset. Belum ada Production migration/deploy/E2E.

## 24 Desember 2026 — Misi Pulau bisa dijelajahi sendiri
- Mengubah pure core menjadi mendukung 1–15 pemain.
- Hub kini memberi pilihan MAIN BERSAMA dan JELAJAH SENDIRI.
- Mode solo tidak membuat room atau Realtime channel; memakai reducer yang sama dengan mode bersama.
- Menambahkan satu checkpoint per akun. Hanya posisi, status, artefak terkumpul, gerbang terbuka, dan matchId yang disimpan.
- Checkpoint ditulis pada milestone atau setiap lima aksi valid; tidak ada polling dan tidak ada write tiap langkah.
- Menambahkan validasi dan pemulihan checkpoint serta antrean penyimpanan agar checkpoint terbaru tidak hilang ketika save sebelumnya masih berjalan.
- Menambahkan regression tests untuk solo core, checkpoint, cadence, SQL security, dan AI Circuit.
- Circuit solo sudah menggunakan dua AI rival lokal; tidak perlu akun dummy atau beban Supabase tambahan.
- Belum menerapkan migration ke Production atau melakukan deployment.


## 24 Desember 2026 — Misi Pulau solo dan room 1–15 pemain
- Misi Pulau dapat dimainkan sendiri melalui Hub atau dari room Lounge dengan 1–15 anggota. Satu pemain tetap menggunakan aturan giliran yang sama; tidak perlu room kedua.
- Checkpoint solo menyimpan satu ringkasan terakhir per akun: matchId, posisi, status, artefak, dan gerbang. Save terjadi pada milestone atau setiap lima aksi valid; tidak ada polling atau write per langkah.
- Grisan Circuit solo menampilkan dua AI rival lokal. Tidak membuat akun dummy atau operasi Supabase tambahan; AI disembunyikan pada race room.
- Audit menemukan RPC Supabase terlepas dari konteks client pada halaman solo/multiplayer; kedua pemanggilan diperbaiki dengan binding dan regression test ditambahkan.
- Room start server dan tombol Lounge diselaraskan ke kapasitas 1–15 pemain.
- Mini Universe CI #765 SUCCESS (45 tes game/protokol/regresi, 4 Content Pack tests, TypeScript, production build). Code Archive #1027 SUCCESS pada commit 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd.
- Migration Production, deployment, dan E2E tetap belum dilakukan.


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

### Penguncian room selesai + audit SQL checkpoint — 24 Desember 2026
- Memperbaiki celah UI: aksi Misi Pulau room sekarang hanya aktif saat room berstatus `starting`, host online, channel tersambung, dan giliran pemain/host-assist valid.
- Menambah regression test untuk status selesai/menunggu, host/koneksi offline, giliran pemain, dan host assist.
- Audit migration menemukan fragmen SQL yatim setelah grant. Fragmen dibuang dan regression test kini memastikan hanya satu fungsi dan satu assignment UUID yang ada.
- Validasi UUID checkpoint diperketat dengan panjang 36 karakter plus pola UUID. Tidak mengubah alur permainan maupun frekuensi penyimpanan.
- Mini Universe CI run `51528990282` SUCCESS; Code Archive run `51528990271`, artifact `17745051540`, 495.732 byte; source `0e1fda3957bf6bc99b55e7cf1073981edc318673`.
- Database Migration CI run `51528990320` masih di tahap start disposable Supabase; clean reset migration terbaru masih pending. Tidak ada perubahan Production.

### Hasil clean migration reset — 24 Desember 2026
- Database Migration CI #56 (run `51528990320`) SUCCESS: Supabase disposable start dan seluruh migration dari database kosong berhasil diterapkan.
- File migration yang diuji identik dengan file di commit dokumentasi terbaru; setelah CI #56 hanya lima dokumen yang berubah.
- Mini Universe CI #787 (run `51528990282`) SUCCESS. Code Archive #1112 (run `51529314654`) SUCCESS, artifact `17743204893`, 497.380 byte, source `92fc5e5b33ced0e4dc877d990a08c644c59124a7`.
- Ini validasi lokal disposable, bukan penerapan Production atau E2E dua perangkat.

### Audit policy Realtime — 24 Desember 2026
- Pemeriksaan statis mengonfirmasi pembacaan Broadcast dibatasi anggota room; pengiriman aksi hanya anggota yang mengirim sebagai identitas sendiri ke room Misi Pulau aktif; sync request hanya anggota; state snapshot hanya host terautentikasi. Presence memakai policy terpisah.
- Code Archive #1113 (artifact `17745365974`) berhasil untuk source `ec8666b964bfb19e82a05d19891515569720ef44`.
- Ini belum menggantikan uji private Realtime dua browser.

### Regression finish dan hasil akhir — 24 Desember 2026
- Menambahkan test kontrak idempotensi hasil: unique reference per player+run, retry tidak menambah poin kedua, dan response menandai duplikat.
- Menambahkan test finish room: host-only, update bersyarat, dan retry aman setelah status finished.
- Mini Universe CI #788 (run `51529764189`) SUCCESS: 51/51 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, production build.
- Code Archive run `51529764222` SUCCESS, artifact `17743913790`, 499.540 byte, source `ec6ff5fa563227e91fed9a71df642c936ea2d971`.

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


### Batch antrean checkpoint Misi Pulau — 24 Desember 2026
- Ganti pola checkpoint in-flight + pending yang tidak ditunggu dengan antrean serial Promise.
- Setiap pemanggil menunggu checkpoint miliknya selesai; urutan write terjaga dan kegagalan tidak merusak antrean retry.
- Tambah regression tests untuk write tertunda, urutan, dan pemulihan setelah kegagalan.
- Source commit: 8bfdb6518423fd5a5c37ce3f28260ef610de521b. Code Archive #1139 artifact 17746594195, SHA-256 50e10253fbf2066dd467c6a0a9973e0ed563fed2bb2309253adbebd76e44063b.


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


## 24 Desember 2026 — Lounge readability & background correction
- Mengganti starfield bergerak yang terasa ramai dengan pola titik statis, jarang, dan berkontras rendah di atas latar gradasi biru muda–lavender–krim.
- Menyatukan header biru tua, kartu room putih, dan teks biru tua/hijau tua agar komponen memakai satu sistem warna.
- Memperjelas empty-state “Buat room pertama dan undang teman menggunakan kode room” serta tautan “Atur avatar dan profil” dengan panel/permukaan putih dan teks kontras.
- Menambahkan regression tests untuk pola, palet, empty-state, dan link profil. Alur room/game/backend tidak diubah.
- Referensi visual: prinsip background tidak boleh bersaing dengan komponen game dan prioritas kontras dari Board Game Arena UX Guidelines; pola tekstur titik transparan yang halus dari contoh Cozy Gamer.
- Status CI, Production deployment, dan Code Archive ditambahkan setelah gerbang batch selesai.


## 24 Desember 2026 — rilis koreksi keterbacaan Lounge
- Production frontend READY: dpl_GHX5GZzsVidpVc6LmdXCvh4veyRv, source commit df7fe4042c6dedfacd63689ac50ddb124e28bbc2.
- Mini Universe CI #816 SUCCESS: 68/68 regression/game/protocol tests dan 4/4 Content Pack tests; validator, TypeScript, production build lulus.
- Code Archive #1200 SUCCESS: artifact 17751312639, 528,534 byte, SHA-256 1d4701bb01cf619ed5d6899fcdffd468a44977ef2eb9c7ee5392adf89051b048 (186 file).
- Perubahan visual yang dirilis: latar biru muda/lavender/krim, pola titik statis halus, header navy-teal, kartu putih, teks gelap; empty-state room dan tautan avatar/profil diberi permukaan dan warna teks kontras.
- Tidak ada perubahan backend, database, atau gameplay. Pemeriksaan nyata pada layar desktop/HP dan E2E dua perangkat belum diklaim lulus.

 
## 24 Desember 2026 — Misi Pulau 3D & reconnect
- Mengganti papan petak 2D dengan pulau 3D Three.js yang menggunakan model avatar Universe, pohon, artefak, gerbang matematika, dan portal finish. Mode room dan solo memakai scene yang sama.
- Pergerakan keyboard WASD/panah dipetakan ke event game lama; tombol arah tetap tersedia di panel agar HP bisa bermain.
- Presence host tidak lagi menjadi gate untuk mengaktifkan permainan setelah snapshot otoritatif diterima. Guest mengulang permintaan snapshot sampai mendapat state; aksi tertunda dikirim ulang otomatis hingga snapshot mengonfirmasi sequence.
- ACK broadcast yang terlambat dianggap gangguan sementara, bukan alasan meminta host menyambungkan ulang manual. Snapshot tetap tersimpan pada tab host.
- Menambahkan regression tests untuk scene 3D, integrasi room/solo, validasi navigasi, serta retry sinkronisasi. Tidak ada perubahan database/Edge Functions atau penulisan DB setiap langkah.

- Memperbaiki bantuan giliran offline: host tidak lagi mengirim identitas pemain lain sebagai actor. Event memakai identitas host yang terautentikasi plus `turnPlayerId`; protocol memverifikasi delegasi host-only dan core memvalidasi pemilik giliran.


## 24 Desember 2026 — Misi Pulau 3D dirilis
- Production READY: `dpl_5dzV8o8V2DktBcYFPEPJBEoJz1xF` pada alias `mini-universe.vercel.app`.
- Source runtime `61e6f3a92dfe1fac2a653710e27582fe14d436a4`.
- CI #838 SUCCESS: 77/77 game/protocol/regression tests; 4/4 Content Pack tests; validator, TypeScript, dan Production build lulus.
- Runtime archive #1255 SUCCESS: artifact `17752643966` (536,445 bytes; 188 file). Arsip HEAD dokumentasi sebelum catatan rilis #1260 SUCCESS, artifact `17754085238`.
- Verifikasi visual browser desktop/HP dan E2E dua akun/perangkat masih belum dilakukan; tidak diklaim lulus.


## Batch kendali arah, jeda, dan audio Misi Pulau — 24 Desember 2026

- **Arah gerak:** WASD/panah dihitung relatif terhadap heading kamera yang dikunci pada orientasi pandang awal. Kamera hanya mengikuti posisi dengan dead zone dan batas kecepatan; rotasinya tidak lagi mengejar rotasi avatar. Avatar tetap berputar menghadap arah gerak. Ini menghilangkan feedback loop kamera-avatar yang dapat membuat input terasa berbalik atau berputar liar.
- **Jeda + simpan manual:** tombol jeda menghentikan gerakan dan timer. Saat ditekan, elapsed time dipertahankan dengan menggeser startedAt; solo menyimpan checkpoint melalui RPC yang sudah ada, sedangkan room menyimpan snapshot ke sessionStorage. Resume melanjutkan dari waktu yang sama.
- **Audio:** musik latar ringan dan efek suara jawaban/checkpoint dibuat secara sintetis di Web Audio API, tanpa file musik eksternal, request jaringan, atau Supabase. Musik berhenti ketika permainan dijeda atau selesai; pengguna dapat mematikannya.
- **Beban backend:** tidak ada tabel, migration, Edge Function, Realtime event baru, atau dependency. Jeda solo menambah paling banyak satu pemanggilan checkpoint saat pemain menekan tombol simpan; room tetap lokal.
- **Tes regresi:** gerak cardinal pada yaw 0/90 derajat, input netral, heading kamera terkunci, resume timestamp, callback penyimpanan solo/room, serta kontrak audio lokal.
- **Batas verifikasi:** CI/TypeScript/build dan tes kode wajib lulus sebelum Production. Pengujian visual WebGL, audio browser, dan dua perangkat tetap dicatat sebagai E2E yang menunggu verifikasi nyata.


### Rilis Production — batch kendali arah, jeda, dan audio Misi Pulau — 24 Desember 2026
- PR #8 membawa perbaikan arah relatif kamera, tombol jeda/simpan/resume, dan audio lokal. CI PR #877 awalnya menemukan dua karakter newline literal pada callback solo/room; masalah diperbaiki melalui PR #9, bukan diabaikan.
- Mini Universe CI #879 SUCCESS pada PR hotfix; Mini Universe CI #880 SUCCESS setelah merge main commit `1c83c04d371fd6f0d03e37dfc023b7ceced64987`: 90/90 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build lulus.
- Production Vercel READY: `dpl_5GJUWrYfxno4YQxLKXatvSGnUMUi`, source commit `1c83c04d371fd6f0d03e37dfc023b7ceced64987`. Alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` terpasang.
- Code Archive #1292 SUCCESS: run `51563533055`, artifact `17759012072`, 560,964 bytes, SHA-256 `f0669a9b3a8f5f60e4111d29a0ba4a69ee28591129eaf5cf3ca76c851ee2c633`, source commit sama dengan Production.
- Tidak ada perubahan Supabase: tanpa migration, tabel, RPC baru, Edge Function, Realtime event, atau dependency. Pause solo memakai RPC checkpoint lama; pause room hanya sessionStorage. Audio sepenuhnya lokal.
- E2E visual WebGL, uji audio pada browser/HP, dan dua akun/perangkat belum diuji nyata dan tetap pending.


## Batch perbaikan arah pandang, kamera, dan pemicu soal Misi Pulau — 24 Desember 2026

- **Kontrol berbasis kamera aktual:** vektor input horizontal dihitung dari `camera.getWorldDirection()` yang diproyeksikan ke bidang X/Z. Rotasi avatar tidak menjadi basis kontrol. Kamera diinisialisasi ke view awal sebelum frame input pertama agar tidak ada satu frame arah terbalik.
- **Kamera tidak berhenti saat panel:** pembaruan positional follow berjalan setiap frame, terpisah dari gate input/avatar. Saat soal terbuka atau permainan dijeda, avatar tetap diam tetapi kamera tetap menyelesaikan gerak follow yang tertunda.
- **Bug soal berhenti setelah pos pertama:** penyebabnya penanda `triggeredQuestion` direset pada blok yang tidak berjalan ketika panel soal menonaktifkan dunia. Helper `getMissionCheckpointTrigger` sekarang menjaga trigger saat jawaban salah, mereset hanya setelah soal berhasil masuk `completedQuestionIds`, lalu memungkinkan pos berikutnya aktif.
- **Tes regresi:** arah gerak pada view kamera aktual, tidak menggunakan yaw avatar, kamera tetap follow ketika input disabled, checkpoint re-arm setelah jawaban benar, jawaban salah tidak memicu ulang, dan checkpoint selesai tidak dibuka ulang.
- **Beban Supabase:** tidak ada migration, tabel, RPC, Edge Function, Realtime event, atau penambahan write. Semua perubahan client-side.
- **Gerbang:** PR #10 CI #882 SUCCESS; main CI #883 SUCCESS: 94/94 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build lulus.
- **Production:** Vercel READY `dpl_FBYTvmhEu1PTKLBXuSqfn6C2UBuN`, source `8dc39609e9b67135f541d3982d5e4c38ec1a835a`; alias utama `https://mini-universe.vercel.app`.
- **Code Archive #1298:** artifact `17758464093`, 562,990 bytes, SHA-256 `cbc8c03f4b2c87f3779e69bbc7385e5d00ef6268cbf627d3c555c126fd779717`.
- **E2E pending:** arah dan rasa kamera, sentuhan mobile, dan siklus semua 20 checkpoint masih perlu konfirmasi visual nyata di browser/perangkat; CI tidak dianggap pengganti E2E.

## Batch koreksi kiri-kanan dan kamera manual Misi Pulau — 24 Desember 2026

- Input lateral dibalik pada helper kamera karena hasil uji nyata pengguna menunjukkan tombol kiri/kanan masih tertukar; gerak maju/mundur dan checkpoint tidak disentuh.
- Ditambahkan kontrol kamera manual di sisi kanan layar: putar kiri/kanan per 45 derajat dengan transisi halus, serta tombol reset ke sudut awal. Kontrol ini terpisah dari D-pad dan tidak mengubah rotasi avatar.
- Gerak tetap dihitung dari arah pandang kamera aktual; selama kamera berputar, basis gerak mengikuti view yang sedang terlihat.
- Regression tests diperbarui untuk arah lateral pada sudut kamera dasar/berputar, dan kontrol kamera manual, easing, reset, serta pemisahan dari input avatar.
- Tidak ada perubahan Supabase, schema, RPC, Edge Function, Realtime, dependency, aturan checkpoint, soal, skor, atau finish.
- Status saat PR dibuat: CI, Production deployment, dan Code Archive menunggu gerbang batch. Uji WebGL desktop/HP serta E2E nyata tetap dicatat terpisah; tidak diklaim lulus.

## Rilis Production — koreksi kiri-kanan dan kamera manual Misi Pulau — 24 Desember 2026
- PR #11 merged ke `main`; source commit `7e9c13955acfb4683ef2d03f55b9347ea433f14a`.
- CI PR #885 dan Main CI #886 SUCCESS. Main: 95/95 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript check, dan Production build lulus.
- Vercel Production READY: `dpl_9Pi5qoxHcqGBg1HGAiQ1VjCSqacc`; alias utama `https://mini-universe.vercel.app` dan alias `https://grisan-universe-heins14-6684.vercel.app`.
- Code Archive #1304 SUCCESS: artifact `17760501633`, 566,193 bytes, SHA-256 `13f01f7be5cff4bf720af4efb646d3765b8513bd85b6bc38107ed29eb79bc1c4`, source commit sama dengan Production; retensi sampai 24 Maret 2027.
- Supabase tidak berubah: tanpa migration, schema, RPC, Edge Function, Realtime, dependency, atau write tambahan.
- E2E WebGL desktop/HP, rasa orbit kamera, kontrol sentuh, dan siklus misi penuh masih perlu pemeriksaan nyata; tidak diklaim lulus dari CI.

## Batch HUD poin sementara dan panduan gerbang Misi Pulau — 24 Desember 2026
- HUD menampilkan poin sementara yang dihitung lokal setiap pembaruan timer dengan `calculateMissionScore`, rumus yang sama dengan skor akhir client dan fungsi SQL hasil akhir. Label menjelaskan bahwa angka berlaku jika pemain menyelesaikan misi saat itu.
- Setelah 20/20 soal benar, tombol `TUNJUKKAN ARAH GERBANG` muncul. Tombol membuka peta dan memutar kamera secara halus ke arah gerbang aktual (0,27); tidak memindahkan/teleport avatar dan tidak mengubah syarat finish.
- Tidak ada Supabase query/write, migration, schema, RPC, Edge Function, Realtime, atau dependency baru untuk kedua fitur.
- Regression tests mengunci konsistensi rumus skor, batas nol, bearing gerbang, visibilitas tombol hanya setelah semua soal, serta tidak adanya persistence Supabase pada HUD.
- Status saat batch disiapkan: CI/build/arsip/deploy menunggu gerbang. Visual WebGL dan E2E perangkat tetap pending.

## Rilis Production — HUD poin sementara dan panduan gerbang Misi Pulau — 24 Desember 2026
- PR #12 merged ke `main`; runtime source commit `02d607ff90df750861c8bbcd47bad4b7ad3ff7f2`.
- Main CI #888 (run `51570600442`) SUCCESS: 97/97 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_VkwWVHyYZXjHP8QoncAy8cSFL8U4`; alias `https://mini-universe.vercel.app`, `https://grisan-universe-heins14-6684.vercel.app`, dan git-main alias aktif.
- Code Archive #1310 SUCCESS: artifact `17760763150`, 569,534 bytes, SHA-256 `ab6383b8a23744a1f56273a4e41d047ee8721cbd18b95ea6e89427082d409c7d`; source SHA sama dengan commit Production; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase: fitur poin sementara dan panduan gerbang dihitung/dioperasikan di client; tanpa migration, schema, RPC, Edge Function, Realtime, query/write baru, atau dependency.
- Verifikasi browser WebGL nyata, layout desktop/HP, arah kamera ke gerbang pada posisi berbeda, dan siklus finish lengkap masih menunggu uji perangkat; tidak diklaim lulus dari CI.

## Perluasan variasi Avatar Studio — 24 Desember 2026
- PR #17 merged ke `main`; commit `f87ce585ff00bba27587789350a4a7c17eeeab2f`.
- Menambah empat siluet rambut: Afro, Mohawk, Belah Samping, Dua Sanggul; serta empat bentuk pakaian: Varsity, Gaun, Baju Astronot, Jubah.
- Editor, model 3D preview/Lounge, thumbnail SVG, dan allowlist server diperbarui bersama. `spiky` tetap diterima sebagai nilai legacy.
- CI PR #896 SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build lulus.
- Tidak mengubah Supabase, database, RLS, RPC, Edge Function, dependency, atau alur save. Tidak ada deploy Production pada batch ini.
- Verifikasi browser/WebGL dan perangkat nyata tetap pending.

## 24 Desember 2026 — Avatar Studio: putar pratinjau dan aksesori dua slot
- PR #18 merged ke `main`; source commit `0a8a5de8c6c809e1269a295a9fd26c5fd12df93d`.
- Pratinjau 3D dapat diputar dengan drag horizontal, tombol 45° kiri/kanan, dan reset tampak depan. Drag mendukung pointer/touch dan pointer capture/cancel.
- Menambah slot aksesori tambahan: syal, ransel, sayap, kalung, gelang lengan, sabuk alat; dapat dipakai bersamaan dengan aksesori kepala/wajah yang sudah ada.
- Model 3D preview/Lounge, editor, thumbnail SVG, dan allowlist server diselaraskan. Config lama tanpa `wearable` tetap fallback ke `none`; server menerima form lama tanpa field itu.
- Regression test Avatar Studio baru masuk `npm run test:games` untuk sinkronisasi opsi lintas layer, kontrol putar, dan kompatibilitas data lama.
- PR CI #901 dan Main CI #902 SUCCESS: Content Pack tests, game/protocol/regression, validator, TypeScript, Production build.
- Vercel Production READY: `dpl_6ZyajMjJKNuDDWkuLst5wsx5kX4m`, source commit sama; alias utama aktif.
- Code Archive #1355 SUCCESS: artifact `17772330571`, 581,226 bytes, SHA-256 `27d77a1b9f691880d082208e30678578ac07e9dbb7e514aa73946dcdd62dce4a`.
- Tidak ada perubahan Supabase, schema, migration, RPC, Edge Function, dependency, atau frekuensi save.
- Uji browser/WebGL, drag mouse/touch, save-reload, dan konsistensi Lounge desktop/HP tetap pending; tidak diklaim lulus.


## Integrasi bank soal TKA — hardening receiver Grisan — 25 Desember 2026
- Menambahkan validasi kontrak versi 1, UUID, metadata, duplikasi, sort order, dan batas payload sebelum snapshot masuk ke RPC cache.
- Respons HTTP/JSON gagal dan snapshot tidak valid ditolak; cache sebelumnya tetap dipertahankan.
- Menambahkan regression test untuk valid/invalid payload dan menggabungkannya ke suite `test:games`.
- Menunggu CI, merge, deploy function, serta aktivasi endpoint TKA; uji E2E live belum dilakukan.

## Integrasi TKA ↔ Grisan — batch API dan receiver — 25 Desember 2026
- TKA provider API read-only merged (#18), commit `3e3355e`; CI final sukses dan source artifact `17820748744` tersimpan dengan SHA-256 `1e2417d094beb74418094c8081ecd94bd45639320d750cba86878866949fabd7`.
- Grisan receiver hardening merged (#32), commit `bbfaf50`; kontrak versi 1, UUID, metadata, duplicate, sort-order, 8 MiB, 100 paket, dan 5.000 soal divalidasi sebelum RPC.
- PR CI dan main CI lulus; Supabase Edge Function `admin-player-management` deployed versi 23; Vercel Production READY pada `dpl_CRVy9p25E2UtjVf3EoS4o6j33nmd`.
- Arsip Grisan `17820494728` (615,028 bytes), SHA-256 `f7a37ec44a4e51831c2ccb9c88ce47506de566e18599f245e17f5f0bbe0c288b`.
- Provider API TKA belum aktif di Production karena akses project Vercel/Supabase TKA belum tersedia; migration dan secret belum diterapkan. Sinkronisasi live belum diuji dan tidak diklaim berhasil.
- SSO diperbarui berdasarkan dokumentasi Supabase: gunakan OAuth 2.1/OIDC Authorization Code + PKCE bawaan Supabase Auth TKA, bukan custom token/broker bila OAuth Server dapat diaktifkan. Asymmetric signing key wajib untuk ID token OIDC. Belum ada perubahan login atau Hall of Fame.

## TKA OIDC login — callback dan provisioning profil — 25 Desember 2026
- PR #33 disiapkan untuk login TKA opsional melalui Supabase Custom OIDC Provider `custom:tka`; tombol hanya tampil jika `NEXT_PUBLIC_TKA_SSO_ENABLED=true`.
- Callback `/auth/callback` menukar authorization code dengan session, memverifikasi user melalui Auth, dan membatasi `next` ke path same-origin.
- Edge Function `admin-player-management` memiliki action `provision-tka-player` yang hanya menerima identity `custom:tka`; profil dibuat idempotent, role selalu `player`, class_id null, nama tampilan dibatasi, username teknis berasal dari UUID.
- Tes baru: `scripts/tka-player-provision.test.mjs` dan `scripts/tka-oidc-callback.test.mjs`; keduanya masuk `npm run test:games` dan Edge Functions CI.
- Tidak ada migration/schema baru; login lokal tetap aktif. Existing local profiles tidak otomatis digabung dengan akun TKA; account linking aman disiapkan sebagai tahap terpisah.
- CI, merge, deploy Edge Function, dan Production deploy masih menunggu hasil PR. OAuth Server TKA dan Custom OIDC Provider Grisan belum dikonfigurasi.

## TKA OIDC login — code batch merged and deployed — 25 Desember 2026
- TKA consent page PR #19 merged, CI lulus, artifact `17822140724`.
- Grisan PR #33 merged, commit `001072f`; tes regresi, TypeScript, production build, provisioning test, dan Deno check lulus.
- Edge Function `admin-player-management` deployed v24; Vercel Production READY `dpl_A5w4bvK5bt73o3xqZRctnUJ8sPpD` dengan alias `https://mini-universe.vercel.app`.
- Source archive `17822007072` (622,120 bytes), SHA-256 `f1e9b68e205f54644571d59e8c81a263c45bf97b12e3e707c822f739c0c7cdaa`.
- Login TKA masih disembunyikan sampai OAuth Server TKA, asymmetric signing key, dan Custom OIDC Provider Grisan dikonfigurasi. Tidak ada klaim SSO E2E aktif.
- Provider bank soal TKA belum Production aktif karena project Supabase/hosting TKA belum terhubung; migration/secrets belum diterapkan.


### Pemeriksaan ulang deployment integrasi TKA — 25 Desember 2026
- Konfirmasi Vercel: Grisan Universe Production READY pada `dpl_A5w4bvK5bt73o3xqZRctnUJ8sPpD` (runtime commit `001072f19ea77f2d264acc0e2b9f106ab173bf60`); TKA Production READY pada `dpl_7A5SFQmXNjLqFLUDg9V2o6HtWf6H` (main commit `3b35d7f6a7d873627f13c4d81ab916aeb4cc9d15`).
- Pemeriksaan hanya memvalidasi deployment dan alias. Tidak ada klaim HTTP auth, question sync E2E, atau SSO E2E.
- Belum ada perubahan runtime, database, secrets, atau feature flag. Langkah aktivasi tetap tercatat di `docs/TKA_PRODUCTION_SYNC_VALIDATION_2026-12-25.md`.


## Pembaruan integrasi TKA — 25 Desember 2026, 13:20 WIB
- Pengguna mengonfirmasi token sudah dipasang. Pemeriksaan metadata Vercel (tanpa dekripsi secret) menemukan `GRISAN_QUESTION_SYNC_TOKEN` pada target Production project `grisan` di tim Heins14.
- Deployment Production terbaru `dpl_BqxvDYtVvJzigu43bdTf3G7SzVMh` READY, commit `e3e990be32ae7b33c4efd532296d7b1fb5b269cb`, alias `https://grisan.vercel.app` aktif.
- Grisan Edge Function `admin-player-management` ACTIVE v24 dan aksi `question-sync` sudah memvalidasi konfigurasi server, fetch HTTPS dengan bearer token, validasi snapshot versi 1/batas ukuran, lalu memanggil RPC cache. Jalur error mempertahankan cache sebelumnya.
- Nilai secret tidak pernah dibaca atau dicatat. Keberadaan secret Supabase Grisan belum dapat diverifikasi melalui konektor; konfirmasi pengguna diterima, tetapi harus dibuktikan dari status integrasi admin atau sync run.
- Endpoint tidak dapat diakses oleh pemeriksa web pada percobaan ini. HTTP 401/200 dan sinkronisasi live belum diklaim lulus.
- Gerbang berikutnya: jalankan sync manual dari admin Grisan, periksa 46 paket/1.783 soal (angka dasar snapshot Production sebelumnya), dan pastikan run sukses. SSO tetap belum dikonfigurasi/aktif.


## Batch #45 — Misi Pulau room finish presence recovery — 25 Desember 2026
- Host kini merekonsiliasi pemain selesai dari metadata Presence; pemain memublikasikan `finished: true` dan memulihkannya saat channel tersambung kembali. Broadcast `player_finished` tetap dipertahankan.
- Helper memvalidasi roster dan kesesuaian presence key/playerId. Tes regresi mencakup missed broadcast/reconnect, outsider, spoof key, dan state malformed.
- Tidak ada migration, tabel, RPC, Edge Function, RLS, dependency, polling, atau database write baru.
- Status CI, Production deployment, dan Code Archive menunggu gerbang batch. E2E dua perangkat tetap pending.


### Rilis Production — Batch #45 Misi Pulau room finish presence recovery — 25 Desember 2026
- PR #45 merged ke `main`, commit runtime `6c03ab4cf9e076fef7c7ac60d2bc9640c4ca5f7b`.
- PR CI #971 dan Main CI #972 SUCCESS: 178/178 game/protocol/security/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build lulus. PR CI #970 pertama kali menangkap mismatch pada assertion test; diperbaiki sebelum merge.
- Production READY `dpl_2ZfrripZbVrRk74vGazyrgb9AQhQ`; alias utama aktif. Smoke check `/`, `/login`, `/games/misi-pulau` HTTP 200; runtime error scan 1 jam bersih.
- Code Archive #1503 SUCCESS: artifact `17847920092`, 662,838 byte, SHA-256 `15444fb4ef2d1998b29e355061b4932a162c38deb86d1c0ad1392c7b10eb3362`.
- Tidak ada migration/schema/RPC/Edge Function/RLS/dependency/database write baru. E2E dua akun/perangkat tetap pending.


## Batch #46 — pemulihan ringan saat host gagal menutup room — 25 Desember 2026
- Error sementara saat host menutup room tidak lagi menutup layar permainan; tombol manual `COBA TUTUP ROOM LAGI` tersedia.
- Tidak ada retry otomatis, polling, migration, schema, RPC, RLS, dependency, atau Supabase write tambahan. Aksi finish tetap idempotent.
- Regression test ditambahkan; CI, Production, dan Code Archive menunggu gerbang batch. E2E dua perangkat belum dilakukan.


### Rilis Production — Batch #46 pemulihan ringan saat host gagal menutup room — 25 Desember 2026
- PR #46 merged ke `main`, commit `d20245d369bb4c8882c6ac85e4fa509a69950896`.
- PR CI #973 dan Main CI #974 SUCCESS: 179/179 game/protocol/security/regression tests; Content Pack tests/validation, TypeScript, Production build lulus.
- Production READY `dpl_4waqnQTBbjfELUGZRpY1dtaf3f5q`; alias utama aktif. Smoke check beranda/login/Misi Pulau HTTP 200; runtime error scan 1 jam bersih.
- Code Archive #1508 SUCCESS: artifact `17848141665`, 665,009 byte, SHA-256 `c95dcf329f6a6064d90fe3aad85cc20919f794ef720f74c4e1cf2e12ba6a23e5`.
- Tidak ada retry otomatis/polling atau migration/schema/RPC/RLS/dependency baru. E2E dua perangkat tetap pending.


## Penyelarasan database TKA dan Grisan Universe — 25 Desember 2026
- Audit Production read-only membuktikan Grisan telah menyimpan snapshot bank soal TKA: 46 paket terbit dan 1.783 soal aktif, sama dengan sumber TKA. TKA juga memiliki 7 paket belum terbit berisi 129 soal yang memang tidak masuk cache.
- Keputusan arsitektur: TKA menjadi source of truth untuk konten akademik; Grisan memakai snapshot/cache privat untuk game. Jangan menyalin seluruh tabel CBT atau melebur dua database.
- Akun/Auth/kelas/room/season/ledger/riwayat permainan tetap di Grisan; jawaban dan sesi ujian/latihan CBT tetap di TKA. Username dapat dipakai untuk provisioning setelah rekonsiliasi, tetapi password dan Auth UUID tidak disalin.
- Menegaskan VIA/VIB sebagai kelompok siswa dan GURU sebagai kelompok admin, bukan kelas.
- Detail matriks kepemilikan tabel, hasil audit, keamanan cache, dan tahapan adapter tipe soal: `docs/TKA_GRISAN_DATABASE_ALIGNMENT_2026-12-25.md`.
- Tidak ada database write, migration, RLS, Auth, secret, runtime, dependency, atau deployment. Belum mengklaim E2E visual seluruh tipe soal.


## Koreksi adapter TKA untuk game — 25 Desember 2026
- Audit kode memperjelas bahwa Misi Pulau sudah memakai cache TKA melalui Edge Function, dengan pemilihan multiple choice dan pemetaan payload publik. Answer key tetap dipakai server-side.
- Grisan Circuit masih memakai question_pack konfigurasi game sendiri; adapter TKA untuk Circuit belum diimplementasikan dan harus menyaring format empat opsi angka di server.
- Dokumentasi arsitektur diperbarui; tidak ada perubahan runtime/database atau deployment.


## Batas keamanan kunci jawaban Misi Pulau — 25 Desember 2026
- Koreksi dokumentasi setelah audit kode dan test: payload Misi Pulau memang berisi `answerIndex` + pembahasan; pemeriksaan jawaban lokal di browser dan tidak ada request Edge Function per jawaban.
- Ini tradeoff disengaja untuk mode latihan/game yang ringan. Cache database tetap privat, tetapi key pada paket game terpilih terlihat di browser; paket wajib layak dipakai untuk latihan dan tidak boleh menjadi soal rahasia/ujian resmi.
- Penilaian resmi tetap di TKA. Tidak ada perubahan runtime/database atau mekanik game.


## Penyelarasan profil TKA ↔ Grisan Universe — 26 Desember 2026
- Memperjelas bahwa hanya profil administrasi siswa yang diselaraskan: username, nama, dan kelas VIA/VIB. Domain soal/ujian TKA serta domain game Grisan tetap terpisah.
- Mengunci kebijakan: hanya role student yang masuk roster; GURU/admin tidak diimpor sebagai siswa; Auth UUID/password TKA tidak disalin; avatar, role internal, poin, sesi, room, dan riwayat tetap milik Grisan.
- Audit struktur dan kode bulk-create: sudah mendukung pembuatan per kelas maksimal 100 akun, username unik, password Grisan acak, dan rollback Auth bila insert profil gagal.
- Tidak ada perubahan runtime, database, Auth, RLS, secret, atau Production. Tidak ada siswa nyata yang diimpor. Rekonsiliasi dua pemain lama dan E2E dummy dua kelas masih pending.
- Detail: docs/TKA_GRISAN_PROFILE_ALIGNMENT_2026-12-26.md.


## Batch pengelolaan peserta lebih sederhana — 26 Desember 2026
- Input akun massal menerima dua kolom yang dapat ditempel langsung dari spreadsheet: username dan nama. PIN otomatis unik dibuat per akun dan ditampilkan di kartu login hasil batch; tidak perlu mengisi PIN manual untuk tiap siswa.
- Informasi sekolah disembunyikan dari UI dan proyeksi API sementara. Kolom DB dipertahankan untuk pengembangan multi-sekolah mendatang.
- Kelas tetap dipilih sebelum membuat satu batch; daftar akun, reset PIN, edit nama/kelas, dan riwayat yang sudah ada tidak diubah.
- Tes regresi ditambahkan untuk format input tab/pipe dan memastikan field sekolah tidak muncul pada UI/API. Detail: docs/PLAYER_MANAGER_BULK_SIMPLIFICATION_2026-12-26.md.


## Batch penyederhanaan Pengelola Peserta — 26 Desember 2026
- Tambah massal kini dapat menerima dua kolom hasil copy spreadsheet (username dan nama) dengan pemisah tab, atau format pipe lama. PIN otomatis unik 8 digit dibuat server dan ditampilkan pada kartu login; PIN khusus kolom ketiga tetap opsional.
- Field sekolah disembunyikan dari UI dan API list. Kolom database tetap dipertahankan; kelas baru memakai konteks school_name yang sudah ada agar tidak membuat duplikasi kelas placeholder.
- Tes regresi UI/API ditambahkan. Tidak ada migration, perubahan RLS/Auth policy, secrets, dependency, impor roster TKA, atau perubahan progres game.
- Detail: docs/PLAYER_MANAGER_BULK_SIMPLIFICATION_2026-12-26.md. PR CI, Main CI, dan deployment harus diverifikasi sebelum batch dinyatakan rilis.


## Hasil verifikasi dan rilis — 26 Desember 2026
- PR #56 merged ke `main`, commit `e8b71b8fcba6eadc86ff3f9931580c88b0133c29`.
- PR CI Mini Universe #51869500959 dan Supabase Functions #51869500879 SUCCESS. Content Pack tests, seluruh game/protocol/regression tests, validasi Content Pack, TypeScript, Production build, test safeguards, dan seluruh Deno type-check Edge Functions lulus.
- Main CI Mini Universe #51869598958 dan Supabase Functions #51869598977 SUCCESS.
- Code Archive #51869598968 SUCCESS; artifact `17879804906`, 685.289 bytes, SHA-256 `8fcd38f0d9f0d49c42b6cb0228cefeeeac2628bac4db45695a691a0cafb8ef79`, retensi sampai 26 Maret 2027.
- Vercel Production deployment `dpl_5ZxQHizeZjdGbLfnPRbr24PR6Pe9` READY untuk commit yang sama; alias `https://mini-universe.vercel.app` aktif (`aliasError=null`). Build Vercel selesai, TypeScript selesai, seluruh halaman statis terbangun.
- Smoke check Production: `/`, `/login`, dan `/admin` mengembalikan HTTP 200; tanpa sesi, `/admin` diarahkan ke login. Runtime error scan 1 jam: tidak ditemukan error.
- Batas: admin UI terautentikasi, submit batch akun dummy, verifikasi kartu PIN, login siswa, dan uji riwayat lintas perangkat belum dilakukan. E2E tersebut tetap pending dan tidak diklaim lulus.

## Adapter aritmetika TKA untuk Grisan Circuit — 26 Desember 2026
- Circuit kini dapat memakai paket TKA yang dipasangkan admin melalui cache privat Grisan, dengan filter ketat untuk perkalian 1–10/pembagian bulat dan empat opsi angka 0–100.
- Jika paket tidak memiliki minimal lima soal yang cocok, Circuit otomatis memakai bank soal lokal yang sudah dikurasi; soal pecahan/nonaritmetika tidak masuk ke balapan.
- Solo dan room memakai loader server yang sama; kunci tetap privat di snapshot attempt. Tidak ada perubahan schema, assignment, akun, poin, atau gameplay.
- Detail dan batas verifikasi: docs/GRISAN_CIRCUIT_TKA_ADAPTER_2026-12-26.md.

## Rilis adapter TKA aritmetika Grisan Circuit — 26 Desember 2026
- PR #58 merged; PR CI dan Main CI seluruhnya SUCCESS, termasuk game regressions, Content Pack tests/validation, TypeScript, Production build, dan Deno type-check.
- Supabase Edge Function `racing-game` ACTIVE versi 18; source deploy diverifikasi cocok dengan main. Code Archive #51870665765 artifact `17880962890`, SHA-256 `a8ae569b0333037710c8a881e7ff8212d6fb251f2f6e0c7360b38d9f43a623c7`.
- Tidak ada Vercel deployment karena frontend tidak berubah. Tidak ada migration/schema/RLS/Auth/secrets/dependency atau perubahan data.
- Game tetap nonaktif dan belum ada assignment TKA Circuit; bank lokal tetap fallback sampai tersedia minimal lima soal TKA yang sesuai. E2E browser/dua perangkat belum dilakukan.
- Detail: docs/GRISAN_CIRCUIT_TKA_ADAPTER_2026-12-26.md.

## Kompatibilitas prompt aritmetika Circuit — 26 Desember 2026
- Audit SQL read-only memvalidasi 20/20 soal bank lokal Circuit: empat opsi angka unik, kunci sesuai hasil hitung, dan prompt unik.
- Parser adapter TKA kini juga menerima format “Berapakah hasil 7 × 8?” yang digunakan bank lokal; variasi “Hasil 9 × 9 adalah …” dan ekspresi langsung ikut diuji.
- Filter TKA tetap ketat. Tidak ada perubahan database, assignment, status aktif game, atau deployment sebelum CI.
- Detail: `docs/CIRCUIT_ARITHMETIC_PROMPT_COMPATIBILITY_2026-12-26.md`.

## Rilis parser aritmetika Circuit — 26 Desember 2026
- PR #60 merged; PR CI dan Main CI seluruhnya SUCCESS untuk game regressions, Content Pack, TypeScript, Production build, dan Deno checks.
- Parser adapter TKA diperbaiki untuk menerima format prompt bank lokal. Audit read-only mengonfirmasi 20/20 soal lokal valid dengan empat opsi angka unik dan kunci yang benar.
- Supabase `racing-game` ACTIVE versi 19; Code Archive artifact `17881641992`, SHA-256 `19f4a00f7cdd0b74c5b50c55a1183ecf8d9898ca164214e487fedf07bd67acbc`.
- Tidak ada Vercel deploy atau perubahan DB. Circuit tetap nonaktif dan assignment TKA belum ada; E2E browser/dua perangkat pending.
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

## Rilis penguncian aktivasi Circuit — 26 Desember 2026
- PR #62/#63 merged; inactive Circuit tidak bisa dibuat/dimulai melalui room atau solo, dan UI menampilkan SEGERA HADIR. Attempt yang sudah berjalan tetap dapat dilanjutkan; Misi Pulau tetap aktif.
- PR/Main CI lulus; Supabase `racing-game` v20 dan `racing-lobby` v11 ACTIVE; Vercel Production READY deployment `dpl_EkCUymsjyrwAHf44BKv8vtwRRGH7`.
- Smoke `/`, `/lounge`, `/racing`, `/login` HTTP 200; link solo Circuit tersembunyi; runtime error scan 1 jam bersih.
- Code Archive artifact `17883060114`, SHA-256 `a36750584e8749d65a58759b59500ca04b5cdccbe2f9effb1d2d1c617299aba1`. E2E dua akun/perangkat tetap pending.
- Detail: `docs/ROOM_GAME_ACTIVATION_GUARD_2026-12-26.md`.


## Grisan Circuit — pemulihan respons jawaban — 26 Desember 2026
- Menutup kondisi ketika jawaban sudah tersimpan di server tetapi respons hilang di jaringan: browser memuat ulang status attempt milik pemain, lalu melanjutkan ronde berikutnya atau memulihkan hasil selesai.
- Payload pemulihan tidak memuat answer key, hint, atau remaining questions. Poin tidak dihitung/ditulis ulang; tidak ada polling dan request tambahan hanya terjadi saat respons jawaban tidak pasti.
- Ditambahkan unit/regression tests dan integrasi ke CI Edge Functions. Tidak ada perubahan schema/RPC/RLS/Auth/dependency/data. Circuit tetap nonaktif; E2E dua perangkat pending.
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
- Tambah regression tests untuk safe room exit, host succession, room finish, idempotent start/readiness policy, Realtime reconnect snapshot, dan kart position resync.
- Audit memastikan safe-exit dan pergantian host sudah ditangani migration yang ada; tidak ada perubahan runtime atau database.
- Circuit tetap nonaktif; PostgreSQL integration test dan E2E dua perangkat pending.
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


## Batch #104 — Guard aktivasi room Circuit (26 Desember 2026)
- Menangani race condition ketika status room berubah dari `starting` sebelum conditional activation update berhasil. Handler sebelumnya tetap menjawab sukses meski update mengubah nol baris.
- Handler sekarang mensyaratkan row hasil update ada; jika tidak, ia mengembalikan HTTP 409 agar browser tidak memulai balapan pada room yang sudah berubah/selesai.
- Regression test baru mengunci cabang no-row. Detail: [laporan Batch #104](docs/CIRCUIT_ROOM_ACTIVATION_RACE_GUARD_2026-12-26.md).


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


## Batch #107 — audit room expiry (26 Desember 2026)
- Audit pembersihan room expired dan potensi race dengan join/start; tidak ditemukan bug runtime yang terbukti.
- Tambah tiga regression tests; tidak ada perubahan runtime, schema, Supabase, frontend, atau deployment.
- Laporan: `docs/ROOM_EXPIRY_CLEANUP_AUDIT_2026-12-26.md`.


## Batch #108 — Tantangan Ingatan (26 Desember 2026)
- Tambah game lokal baru untuk mencocokkan delapan pasangan fakta perkalian/pembagian dasar.
- Tambah logika deck teruji, timer/langkah/progres, tombol acak ulang, dan tautan portal Lounge.
- Game tidak menulis ke Supabase atau Poin Universe. Detail: `docs/TANTANGAN_INGATAN_2026-12-26.md`.

## Rilis Batch #108 — 26 Desember 2026
- PR [#108](https://github.com/heins14/grisan-universe/pull/108) merged ke `main`, commit `6a0d88f663106b91262f57c232a5852b879f5173`.
- PR CI [#51925378639](https://github.com/heins14/grisan-universe/actions/runs/51925378639) SUCCESS; Main CI [#51925513595](https://github.com/heins14/grisan-universe/actions/runs/51925513595) SUCCESS. Game/regression suite 262/262 lulus; Content Pack tests 4/4, validasi Content Pack, TypeScript, dan Production build lulus.
- Code Archive [#51925513613](https://github.com/heins14/grisan-universe/actions/runs/51925513613) SUCCESS; artifact `17903556113`, 780.484 byte, SHA-256 `b81d8de35d30ab88b247ffd003616b4b2f62ebf5c29a7d52ab10a6fea2425a60`, retensi sampai 26 Maret 2027.
- Vercel Production READY: deployment `dpl_B6ZwPaeHewNqK1FGbWNNwaqA6fxN`, commit sama, alias `https://mini-universe.vercel.app`. Tidak membuat Preview deployment.
- Tidak ada Supabase deployment, schema/migration/RPC/Auth/RLS, data, atau dependency baru. Game ini lokal-only dan tidak masuk Poin Universe/Hall of Fame.
- E2E visual/browser pada perangkat nyata belum dilakukan; CI dan build bukan pengganti uji manual. Tidak diklaim lulus.
- Detail: [laporan Batch #108](docs/TANTANGAN_INGATAN_2026-12-26.md).
