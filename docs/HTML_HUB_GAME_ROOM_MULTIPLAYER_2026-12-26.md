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

# HTML Hub Game Room Bridge — 26 Desember 2026

## Tujuan
Menghubungkan Dikejar Macan dan Charlie Sirkus 3D ke room Lounge yang sudah ada. Prinsipnya Fun First: host memulai sekali, semua anggota menerima sinyal mulai yang sama, lalu setiap pemain memainkan ronde game HTML masing-masing. Setiap ronde tetap memakai jalur hasil game yang sudah ada dan mencatat Poin Universe sekali saat selesai. Pemain boleh mengulang game; setiap ronde baru menghasilkan sesi dan rekap poin tersendiri.

## Perubahan batch
- Room catalog menampilkan dua game HTML sebagai pilihan room.
- Migration `20261226045746_enable_html_hub_games_in_rooms.sql` memperluas constraint `racing_rooms.game_slug` dan validasi RPC room yang sudah ada; tidak membuat tabel atau backend room baru.
- Edge Function `racing-lobby` menambahkan aksi `start_hub_game_room`: host memulai room, server menetapkan `active_match_id`, lalu broadcast satu event `game_start`.
- Anggota room menerima event dan diarahkan ke route game yang sama. Jika event terlewat, tombol `MAIN SEKARANG` pada room memakai `active_match_id` yang sama.
- Route HTML tetap membuat sesi game biasa per pemain. Ketika selesai, satu ringkasan lima indeks jawaban dikirim ke Edge Function `universe-games`; RPC yang ada menghitung poin dan menulis ledger. Tidak ada request per soal tambahan.
- Setelah ronde, pemain dapat kembali ke room. Ronde ulang membuat sesi baru dan poinnya kembali direkap.

## Makna multiplayer pada batch ini
Ini adalah **shared-room / simultaneous-start multiplayer**: pemain berkumpul di room yang sama, mulai game yang sama bersama, dan poin masing-masing masuk ke akun/leaderboard. Gerakan, rintangan, dan keadaan dunia game HTML tidak disinkronkan antar-pemain; setiap pemain mengendalikan ronde sendiri. Ini sengaja dipilih sebagai jembatan paling ringan dan stabil tanpa mengubah game HTML menjadi game realtime penuh.

## Batas dan penanganan
- Host memulai room dengan minimal 2 dan maksimal 15 pemain; readiness tetap bukan gerbang wajib.
- Tidak menambah tabel, channel baru, polling per soal, atau validasi anti-cheat tambahan.
- Hasil game tetap poin motivasi Grisan, bukan nilai resmi TKA.
- Room dan poin tidak bergantung pada pemain harus menuntaskan pada waktu yang sama. Pemain yang terlambat dapat memakai tombol `MAIN SEKARANG` selama room masih memiliki `active_match_id`.
- Grisan Circuit tetap nonaktif dan tidak disentuh oleh batch ini.

## Pengujian kode
Regression tests mengunci migration allowlist, otorisasi host, jumlah pemain, broadcast match ID, route semua pemain, fallback jika broadcast terlewat, pemakaian sesi/ledger yang sama, tombol kembali ke room, dan ketersediaan kedua game pada picker.
CI PR dan main lulus: 218 game/regression tests (218 lulus, 0 gagal), TypeScript, Production build, Supabase Functions CI, dan clean migration reset. Migration Production diterapkan dan diverifikasi; `racing-lobby` aktif versi 12. Vercel Production READY pada `dpl_2YrH96Zd6CkFteqyrZT313XKSjaV`; smoke route utama dan dua game HTML HTTP 200, runtime error scan satu jam bersih. Code Archive run #51899852458, artifact `17893645467` (715,184 bytes), SHA-256 `50435b4adce6d67c159c7359111e5588cfe5518d28d517deaeb3f7daa709a06a`, retained until 26 March 2027.

## Catatan smoke test
- Pemeriksaan Production menemukan route kembali ke `/lounge/room` tidak tersedia; PR #72 mengubahnya ke `/lounge`. PR #72 CI lulus dan Production deploy `dpl_31hfcbjJ4UuRcV4DhJa72LFk9i99` READY pada commit `10ceecad`; smoke `/lounge` HTTP 200 dan seluruh route terkait HTTP 200. Runtime error scan satu jam bersih. Code Archive untuk commit 10ceecadffa5406270364f88510f89883f9d4c0f: artifact 17893965244, 715,178 bytes, SHA-256 3621e8180b4e8d64addc9ac55c1955f2144eed543ff6ed99bb7bfa77754e01ee, retensi sampai 26 Maret 2027.

## Belum diklaim
Pengujian dua akun/perangkat sungguhan, kondisi reconnect Realtime nyata, dan verifikasi poin di akun siswa masih menunggu uji lapangan. CI statis bukan pengganti E2E tersebut.

## Batch berikutnya — rekap ronde HTML yang berakhir lebih awal — 26 Desember 2026
- Audit menemukan kedua HTML game hanya mengirim hasil jika kelima soal terjawab. Ronde yang berakhir Game Over lebih awal tidak tercatat sama sekali.
- Perbaikan mempertahankan satu sesi per ronde dan satu pemanggilan `complete_universe_game_session`. Jawaban yang sudah dikerjakan tetap dihitung; soal yang belum dijawab tidak menambah poin. Ronde tanpa jawaban tetap ditutup sebagai sesi 0 poin.
- Tidak ada tabel baru, polling, atau anti-cheat tambahan. RPC tetap mengunci sesi milik pemain, mengembalikan hasil jika dipanggil ulang, dan hanya memberi poin dari jawaban benar.
- Migration `20261226052000_allow_partial_html_game_results.sql` mengubah batas array jawaban menjadi maksimal jumlah soal dan melewati indeks yang belum dijawab. Edge Function, iframe bridge, dan kedua HTML game menerima hasil parsial.
- Regression tests menutup early Game Over, array kosong/parsial, batas lima soal, idempotensi sesi, dan denominator total lima soal. CI/clean migration reset menunggu hasil PR.
- Production belum diubah; deployment hanya setelah seluruh CI PR dan main lulus.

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
