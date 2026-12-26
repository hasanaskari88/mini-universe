## Audit finalisasi room dan retry rekonsiliasi — 26 Desember 2026
- Temuan: `syncRoomRaceStatus` mengabaikan error dari lookup room/attempt dan update status. Ketika jawaban kelima sudah committed namun sinkronisasi room gagal, response dapat tampak gagal padahal poin sudah tercatat, dan status room dapat tertinggal.
- PR #95: setiap query/update pada helper sinkronisasi memeriksa error. Jawaban terakhir yang sudah committed tetap mengembalikan payload sukses dan `roomSyncPending` jika perlu retry. Action fail juga mempertahankan hasil fail yang sudah committed.
- Request `start_room` saat pemain membuka kembali room selalu menjalankan rekonsiliasi status room, termasuk saat tidak ada attempt stale. Jika semua attempt selesai/gagal, status room disetel `finished`.
- Regression tests: query/update errors, hasil pemain yang committed, dan reconnect tanpa attempt stale.
- PR CI #51910472883 + Supabase Functions CI #51910472881 SUCCESS; Main CI #51910590602 + Supabase Functions CI #51910590641 SUCCESS. Final main commit `fd5f63986cbe4f30de040bd8557636bf53676d46`.
- Supabase Edge Function `racing-game` Production ACTIVE v24; source deployment diverifikasi memuat semua guard di atas.
- Code Archive run #51910590636, artifact `17896419379`, 747,798 bytes, SHA-256 `46293a7923b978509111d7fe37aa48aaaa8396425a234575f729761a9190318f`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan DB/schema/migration, Auth/RLS, data pemain, atau Vercel frontend. E2E browser-close, reconnect dan dua perangkat tetap pending; jangan disamakan dengan CI.

## Audit dan perbaikan attempt idle Circuit — 26 Desember 2026
- Audit menemukan browser close/network drop sebelum leave dapat meninggalkan attempt aktif tanpa batas. Attempt solo bisa memblokir start berikutnya; attempt room dapat menahan status room dan hasil.
- PR #93 menambahkan TTL inactivity 2 jam berdasarkan `updated_at` (timestamp diperbarui pada setiap jawaban yang diterima). Attempt stale ditutup memakai RPC `fail_racing_attempt`; histori tetap ada, tidak ada reward, dan room status disinkronkan jika attempt room ikut ditutup.
- PR #94 memperbaiki satu call site pada action answer yang belum mengirim owner ID; sekarang action answer dan resume keduanya selalu menyertakan player ID dari Auth. Helper menolak cleanup attempt ID tanpa owner. Regression test mengunci dua call site dan menolak call unscoped.
- Verifikasi final: PR #93 CI #51909397104 + Supabase Functions CI #51909397129 SUCCESS; Main CI #51909514652 + Supabase Functions CI #51909514642 SUCCESS. PR #94 CI #51909679312 + Supabase Functions CI #51909679350 SUCCESS; final Main CI #51909763986 + Supabase Functions CI #51909764098 SUCCESS.
- Final main commit `48c658b0b03ded34bc554640492657f5ad434379`. Supabase `racing-game` ACTIVE v23, `verify_jwt=false`; source inspection after deploy confirms helper import and exactly two owner-scoped attempt-ID cleanup call sites.
- Code Archive run #51909764006, artifact `17896902937`, 745,316 bytes, SHA-256 `7e4617126627bb962368a4774aa130aea4899ff038c6bd63baa9942bf9136b9b`, retained until 26 March 2027.
- Tidak ada perubahan DB/schema/migration, Auth/RLS, data pemain, atau Vercel frontend. Tidak ada cron/polling: stale cleanup berjalan saat request relevan berikutnya datang. Uji nyata browser close, reconnect, dan dua perangkat tetap pending.

# Audit pipeline hasil Grisan Circuit dan HTML Hub Game

Diperbarui: 26 Desember 2026.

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
