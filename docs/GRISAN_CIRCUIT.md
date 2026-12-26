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

## Rekonsiliasi hasil room setelah gangguan sementara — 26 Desember 2026
- PR #95 memperbaiki sinkronisasi status room yang sebelumnya mengabaikan error query attempt dan update status. Error kini terdeteksi, bukan dianggap seolah sinkronisasi berhasil.
- Jika jawaban terakhir sudah tersimpan, server tetap mengembalikan hasil pemain sebagai sukses; `roomSyncPending` menandai bahwa status room perlu direkonsiliasi.
- Ketika anggota membuka ulang room aktif, `start_room` merekonsiliasi status walau tidak ada attempt stale. Dengan demikian room yang tertinggal `racing` dapat berubah menjadi `finished` setelah semua attempt selesai/gagal.
- Edge Function `racing-game` Production ACTIVE v24. PR CI #51910472883, Supabase Functions CI #51910472881, Main CI #51910590602, dan Supabase Functions CI #51910590641 SUCCESS.
- Code Archive artifact `17896419379`, 747,798 bytes, SHA-256 `46293a7923b978509111d7fe37aa48aaaa8396425a234575f729761a9190318f`, retensi sampai 26 Maret 2027.
- Tidak ada schema/migration, Auth/RLS, data pemain, atau frontend/Vercel yang berubah. Reconnect browser dan dua perangkat masih menunggu E2E nyata.

## Pemulihan attempt idle setelah browser tertutup — 26 Desember 2026
- Attempt aktif yang tidak mendapat aktivitas selama 2 jam sekarang dapat ditutup sebagai `failed` melalui `fail_racing_attempt`; tidak ada poin completion dan baris histori tetap dipertahankan.
- Cleanup dipicu saat pemain memulai latihan, saat host/anggota memulai atau membuka ulang room, dan saat attempt di-resume/dijawab. Jika attempt room stale ditutup, status room disinkronkan ketika semua attempt sudah selesai/gagal.
- PR #93 menambahkan TTL; PR #94 memastikan semua cleanup berbasis attempt ID selalu dibatasi oleh `player_id` user yang sudah diverifikasi. Pemeriksaan anggota dilakukan sebelum cleanup room.
- Edge Function `racing-game` Production ACTIVE v23; Supabase Functions CI dan Main CI SUCCESS pada commit `48c658b0b03ded34bc554640492657f5ad434379`.
- Tidak ada migration/schema, Auth/RLS, polling, atau perubahan frontend. Timeout bersifat request-triggered, bukan background cron; jika tak ada request baru, room stale tidak akan dibersihkan sampai ada aktivitas. Uji browser close dan dua perangkat tetap pending.

# Grisan Circuit — rancangan dan kontrak implementasi

Diperbarui: 26 Desember 2026.

## Status implementasi terkini — 26 Desember 2026
- Grisan Circuit sudah memiliki mode solo dan alur room multiplayer di kode: host memulai room, server membuat lima-question snapshot per pemain, countdown/aktivasi, broadcast posisi kart, penyelesaian attempt, dan ringkasan hasil room. Ini status implementasi kode, bukan klaim E2E dua perangkat lulus.
- Bank soal lokal Production berisi 20 soal perkalian/pembagian dasar. Audit read-only memvalidasi 20/20 prompt, empat opsi angka unik, kunci cocok dengan hasil hitung, dan prompt unik.
- Adapter TKA membaca cache privat Grisan hanya dari paket yang dipasangkan admin dan hanya menerima soal yang lolos filter aritmetika; belum ada assignment TKA untuk Circuit, sehingga bank lokal tetap dipakai.
- Status Production `universe_games.is_active` untuk Grisan Circuit saat audit adalah `false`. Katalog room dan backend kini diselaraskan untuk menyembunyikan/menolak start saat nonaktif. Misi Pulau tetap aktif dan dapat dipilih.
- Jawaban/penutupan attempt yang sudah berjalan tetap diizinkan agar riwayat tidak tertinggal saat flag game berubah.
- Browser E2E dua akun/perangkat, visual QA WebGL, dan uji alur create/join/start/finish lintas perangkat masih perlu verifikasi nyata.


## Perbaikan gameplay — 23 Desember 2026
- Kontak kart dengan rival AI adalah efek visual/gerak rival saja; tidak boleh mengurangi nyawa/pelindung pemain yang tersenggol. Kart remote di multiplayer juga tidak saling memberi damage.
- Hit rintangan lintasan dapat mengurangi satu pelindung dengan cooldown 1,2 detik. Kehabisan pelindung bukan kondisi gagal dan tidak memanggil action `fail`; attempt hanya selesai lewat lima soal/finish atau ditutup secara eksplisit saat pemain meninggalkan room.
- BOOST dari jawaban benar tetap ditentukan server. Saat charge mencapai 100%, efek lima detik menambah kecepatan lintasan, menampilkan api knalpot, underglow, speed streaks, dan pelebaran FOV kamera. Tidak ada penulisan database per frame.
- Tombol keluar room tersedia langsung pada layar balapan. Leave menutup attempt aktif sebagai belum selesai, mempertahankan baris riwayat, menghapus membership, memindahkan host ke anggota tertua, dan menghapus room bila kosong.

## Referensi desain yang ditinjau
- [Three.js Kart Racing Demo](https://github.com/cconsta1/threejs_car_demo): inspirasi visual boost pads, particle effects, dan speed lines; mekanik dan aset tidak disalin.
- [GDevelop Multiplayer — leaving a game and host migration](https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/): pola leave yang eksplisit dan host migration agar anggota dapat keluar tanpa membuat lobby menggantung.
- [Oxford College — Collision detection and response](https://oxford.edu.eu/training/prototyping-2d-games/3/?lang=en): membedakan deteksi tabrakan dari respons gameplay dan memakai hitbox yang lebih toleran agar permainan terasa adil.

Adaptasi untuk Grisan Universe sengaja ringan: satu scene Three.js, tanpa physics package baru, tanpa layanan realtime baru, dan tanpa mengubah lima soal/ledger.

## Tujuan
Balapan kart edukatif: hindari rintangan, kumpulkan koin, jawab lima soal, isi BOOST, finish, dan peroleh poin akun.

## Scene
- Satu kart pemain dan dua rival AI lokal.
- Tiga lajur, rintangan, koin, lima gerbang soal, pause/resume, BOOST lima detik, finish.
- Lintasan 1.200 unit.
- Soal awal perkalian/pembagian angka 1–10, hasil maksimal 100.
- Jawaban benar, validasi, attempt, dan reward tetap di server.

## Fondasi multiplayer Lounge
- Presence menunjukkan pemain online.
- Room dengan kode undangan enam karakter, daftar room, join, roster, ready/unready, leave.
- Kapasitas awal 8 pemain; room expired 60 menit.
- Room dan membership tersimpan di Supabase.
- Private channel `racing-room:<uuid>` hanya untuk anggota; event `room_changed` hanya sinyal refresh.
- Host berpindah ke anggota berikutnya saat keluar; room dihapus saat kosong.

## Catatan historis fondasi room — 22 Desember 2026 (sudah diperbarui)
Pada tanggal catatan awal, room/ready baru fondasi waiting room. Sejak itu, race session, countdown, attempt room, broadcast posisi kart, dan ringkasan hasil room sudah ditambahkan. Verifikasi E2E lintas perangkat tetap pending.

## Kontrak Racing
- `racing-game.start`: membuat attempt privat dan mengirim soal publik.
- `racing-game.answer`: validasi ronde/pilihan, feedback, BOOST, soal berikutnya, poin.
- `racing-game.fail`: menandai attempt gagal.
Ledger memakai idempotency; formula reward tidak diubah.

## Verifikasi
Migration room telah diterapkan dan tabel/RLS/grants/RPC diperiksa. CI/Production batch lobby dan uji dua akun browser belum diverifikasi.


## Audio balapan
- Efek suara dan musik latar dibuat ringan memakai Web Audio API; tidak memuat paket audio atau file musik eksternal.
- Efek: koin, benturan, gerbang, BOOST, jawaban benar/salah, mulai, dan finish.
- Tombol **Efek ON/OFF** dan **Musik ON/OFF** terpisah di area permainan. Preferensi disimpan lokal pada perangkat/browser pemain.
- Musik hanya berjalan setelah interaksi pemain memulai balapan, berhenti saat jeda/kuis, dan berhenti saat permainan selesai atau komponen ditinggalkan.
- Audio mengikuti kebijakan autoplay browser; jika browser menangguhkan audio, pemain dapat mengaktifkannya lewat tombol audio.
- Audio adalah lapisan presentasi lokal; tidak mengubah validasi soal, skor, attempt, atau komunikasi multiplayer.


## Gameplay revision — BOOST manual, AI adil, dan HUD (22 Desember 2026)
- Tombol **BOOST** membuka soal aktif dan menjeda lintasan; jawaban benar tetap menambah charge melalui Edge Function yang sama. Gerbang kuis otomatis tetap dipertahankan.
- Rival AI tidak lagi teleport ke belakang. Kecepatan memakai baseline pemain dengan variasi kecil dan rubber-banding terbatas.
- AI mendeteksi rintangan di depan, mencoba pindah ke lajur aman, dan kehilangan satu dari tiga kesempatan serta melambat jika gagal menghindar.
- HUD, audio, tombol BOOST, dan kontrol arah dipisahkan agar tidak saling menutupi; tata letak ponsel disesuaikan.
- Batas pada saat catatan 22 Desember dibuat: mode ini masih solo dengan AI lokal. Implementasi room race dan broadcast posisi ditambahkan setelah revisi ini; lihat Status implementasi terkini di bagian atas.
- Tidak ada perubahan Edge Function soal, attempt, poin, ledger, database, atau CBT sumber.


## Konsistensi membership room — 22 Desember 2026
Database memastikan satu akun hanya tercatat di satu room pada satu waktu. Unique index pada `racing_room_players.player_id` dan advisory transaction lock di RPC join melindungi permintaan join yang bersamaan. Ini hanya perbaikan waiting room; balapan lintas perangkat belum aktif.


## Perbaikan kontrol sentuh dan rival — 22 Desember 2026
- Kontrol arah ponsel menggunakan tombol kiri/kanan yang lebih besar dan mudah dijangkau, tetap mendukung swipe horizontal dan keyboard desktop.
- Ambang swipe diturunkan dan gerak vertikal diabaikan agar scroll halaman tidak mudah terbaca sebagai belok.
- Rival sekarang mulai di belakang kart pemain, lalu mengejar secara bertahap; tidak lagi memulai jauh di depan.
- Ditambahkan deteksi kontak kart pemain–AI. Benturan memberi penalti nyawa dengan jeda antarbenturan dan mendorong rival agar tidak menumpuk.
- Tabrakan rintangan pemain juga memakai jeda singkat agar satu rangkaian kontak tidak mengurangi beberapa nyawa sekaligus.
- Referensi pola kontrol: tombol sentuh/swipe sederhana dari Lane Rush dan Neon Racer; pola input multi-platform dari Multiverse Kart. Implementasi disederhanakan untuk tiga lajur dan scene Three.js yang sudah ada.


## Room-first lounge dan avatar/chat — 22 Desember 2026
- Jika pemain belum memiliki room, /lounge menampilkan daftar room, buat room, dan gabung dengan kode.
- Create/join membuka lounge 3D room dengan roster, kode, ready/unready, dan leave.
- Avatar UI memakai DiceBear SVG via URL untuk empat gaya; key profil lama tetap digunakan.
- Chat sementara memakai private Realtime Broadcast; pesan tidak ditulis ke database. Ikon speaker menampilkan pesan sebagai ticker di bagian atas.
- Pada saat catatan ini dibuat, tombol masuk balapan masih mode solo dan room belum memulai race lintas perangkat. Status terbaru dijelaskan di bagian atas.
- Batas: chat belum dimoderasi server-side; avatar eksternal bergantung pada DiceBear API. Avatar 3D dalam scene masih model low-poly generik dengan variasi warna.


### Catatan historis fondasi room — 22 Desember 2026
Room memakai transaksi atomik untuk create/leave/host transfer, trigger database untuk perubahan roster, dan chat server-validated yang tidak disimpan. Pada tanggal catatan ini, balapan Circuit masih solo. Implementasi countdown, race session, attempt per pemain, dan broadcast posisi ditambahkan sesudahnya; E2E dua perangkat masih menunggu verifikasi.


### Pemulihan jawaban ketika respons jaringan hilang — 26 Desember 2026
Jika server sudah menyimpan jawaban tetapi respons tidak sampai ke browser, halaman Circuit meminta snapshot attempt milik pemain melalui aksi `resume`. UI melanjutkan ke ronde aktif berikutnya atau memulihkan hasil selesai tanpa mengirim jawaban ulang dan tanpa menggandakan poin. Jalur normal tidak menambah request/polling. Detail: `docs/CIRCUIT_ANSWER_RECOVERY_2026-12-26.md`. Circuit tetap nonaktif; uji dua perangkat nyata pending.


## Audit multiplayer Circuit — 26 Desember 2026
- Koreksi audit sebelumnya: komentar di scene yang menyebut grid 15 pemain belum dirender ternyata stale. Implementasi sudah membuat kart remote secara dinamis untuk setiap playerId segar, memetakan lajur, gridPosition, dan progress; kart yang sudah stale disembunyikan setelah data roster kedaluwarsa. AI lokal disembunyikan pada room race.
- Kapasitas database room memang 15 pemain (migration 20261223010000_expand_racing_room_capacity_to_15.sql); setiap pemain memiliki kamera/scene lokal dan menerima broadcast posisi teman. Ini bukan kamera spectator atau satu simulasi server authoritative.
- Ditambahkan regression contract untuk rendering peer, mapping posisi, cleanup peer stale, serta kapasitas 15. Ini mengunci perilaku kode, bukan pengganti uji WebGL dua perangkat.
- Temuan aktivasi yang masih nyata: server allowlist SELECTABLE_ROOM_GAME_SLUGS belum memuat grisan-circuit; katalog room dan universe_games.is_active juga tetap nonaktif. Migration seed memiliki ON CONFLICT yang mengaktifkan game, jadi migration lama tidak boleh dijalankan ulang sebagai cara aktivasi. Aktivasi kelak harus memakai perubahan eksplisit kecil setelah gerbang akhir selesai.
- Production read-only: grisan-circuit.is_active=false, bank lokal 20 soal tersedia. TKA belum di-assign; fallback lokal sesuai tujuan saat ini.
- CI main untuk commit 9a5b66e telah selesai SUCCESS: seluruh job, termasuk test suite, TypeScript, dan Production build. UI toolbar PR #79 belum dideploy; tunggu gerbang deployment batch runtime berikutnya.
- Pengujian lintas perangkat dan visual QA WebGL tetap pending.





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
