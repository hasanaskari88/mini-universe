# Batch Hub Game — hasil dihitung server — 26 Desember 2026

## Tujuan
Menyambungkan hasil dua game HTML di Hub Game ke riwayat Poin Universe tanpa mempercayai nilai poin yang dikirim browser. Tetap memakai satu sesi server, satu pencatatan saat selesai, dan ledger `player_point_events` yang sudah ada. Hasil masuk ke riwayat akun Grisan, total Poin Universe, leaderboard overall, dan riwayat aktivitas admin; tidak mengubah nilai/rekap ujian resmi di database TKA yang tetap menjadi sumber soal read-only.

## Temuan audit
- Hub Game menampilkan `Dikejar Macan` dan `Charlie Sirkus 3D` dari katalog aktif.
- Kedua game sebelumnya mengirim jumlah poin dan jumlah benar dari iframe ke halaman induk. Halaman induk memanggil RPC `record_universe_game_result`, yang menerima nilai poin dari klien. Walaupun idempotent, jalur ini memungkinkan klien terautentikasi mengajukan reward yang tidak dihitung dari snapshot soal server.
- Fondasi lebih aman sudah tersedia: Edge Function `universe-games` membuat `universe_game_sessions`, menyimpan snapshot paket soal server, dan menyelesaikan sesi melalui `complete_universe_game_session`. RPC tersebut menghitung jawaban benar dan reward dari snapshot, bukan menerima nilai poin dari browser.
- Data Production read-only: dua game HTML aktif; sesi generik sebelumnya belum ada; RPC lama masih memiliki EXECUTE untuk authenticated. Tidak ada data pemain yang diubah saat audit.

## Perubahan
- Halaman game membuat sesi server sebelum memuat iframe.
- Bridge iframe hanya menerima identitas sesi dari parent pada origin yang sama, lalu mengirim lima indeks jawaban; tidak lagi mengirim nilai reward.
- `Dikejar Macan` menyimpan pilihan tiap pos kuis; `Charlie Sirkus 3D` menyimpan pilihan terakhir pada tiap pos (karena ring yang gagal dapat dicoba lagi). Kedua buffer jawaban direset saat pemain mengulang game setelah Game Over.
- Halaman parent memvalidasi sumber pesan, origin, slug, session ID, jumlah jawaban, dan rentang indeks; lalu memanggil Edge Function `universe-games/complete`.
- Reward dihitung server dari snapshot sesi dan ditulis ke ledger dengan reference key idempotent.
- Batas kejujuran: indeks pilihan tetap berasal dari browser, sehingga ini mencegah pengiriman angka poin bebas tetapi belum merupakan anti-cheat yang dapat membuktikan setiap aksi bermain. Poin Universe dipakai untuk motivasi/ranking game, bukan sebagai nilai ujian resmi.
- Parser riwayat aktivitas admin diperbarui agar format alasan baru (`Game: 3/5 jawaban benar`) dan hasil Misi Pulau (`Misi Pulau: 20/20 soal, ...`) menampilkan judul game, jumlah benar, total soal, dan poin dengan benar. Leaderboard overall sudah menjumlahkan semua event pada ledger yang sama.
- RPC legacy `record_universe_game_result` dicabut hak eksekusinya untuk semua role; jalur lama tidak lagi menjadi API reward browser.
- Tidak ada tabel baru, tidak ada polling, dan tidak ada pencatatan gerakan/frame. Satu start dan satu complete per sesi normal.
- Audit daftar migration Production menemukan delapan file migration yang sudah diterapkan memiliki timestamp repo berbeda dari versi yang tercatat di database. Nama file diselaraskan kembali ke versi Production agar `supabase db push` tidak menganggap migration lama sebagai migration baru dan mengulang perubahan yang sudah ada.
- Resolver `latest` Supabase CLI sempat terkena GitHub release API rate limit pada CI. Workflow migration lokal dan Production kini memakai CLI versi tetap `3.8.0`, sehingga hasil reset/dry-run tidak bergantung pada pencarian release terbaru.
- Clean-reset CI juga menemukan policy Misi Pulau dibuat sebelum kolom `racing_rooms.game_slug` tersedia. Pembuatan policy dipindahkan ke migration sesudah penambahan kolom tersebut; policy lama dijatuhkan dan dibuat ulang dengan pembatasan `game_slug='misi-pulau'` yang sama. Kolom `realtime.messages.extension` disebut eksplisit. Ini merapikan urutan migration dan mempertahankan pembatasan room; tidak mengubah tabel atau data pemain.

## Kontrak untuk game Hub berikutnya
- Daftarkan slug aktif dan `question_pack` server (prompt, urutan options, answerIndex) di `universe_games`.
- Cocokkan prompt/options/answerIndex dengan bank kuis di game HTML; regression test parity wajib lulus.
- Muat `universe-result-bridge.js`, catat lima indeks pilihan, kosongkan buffer saat retry, lalu panggil `GrisanUniverseResult.submit({ slug, answers, score })` setelah run selesai.
- Jangan kirim `points`, `correctCount`, atau reward dari browser. Parent mengikat pesan ke slug dan session ID yang dibuat server.
## Multiplayer
- Misi Pulau sudah memakai room Lounge/Realtime yang sama untuk petualangan bersama; tiap pemain menjalankan sesi lokal dan hasilnya dibandingkan di room.
- Dua game HTML saat ini tetap mode solo. Constraint `racing_rooms.game_slug` dan allowlist Edge `racing-lobby` saat ini baru mengizinkan Grisan Circuit/Misi Pulau, jadi kedua slug HTML belum boleh masuk room.
- Jembatan multiplayer yang paling sederhana tetap memakai `racing_rooms`, `active_match_id`, dan channel `racing-room:<id>` yang sudah ada: perluas allowlist/constraint secara eksplisit, host memulai match, tiap pemain memainkan sesi sendiri, hasil sesi masing-masing dikumpulkan, lalu room ditutup setelah semua selesai. Tidak perlu backend room baru.
- Batch ini belum mengaktifkan dua game HTML sebagai room game. Hal itu ditahan sampai kontrak start/finish, exit/disconnect, dan pengumpulan hasil dapat diuji sebagai satu alur; tidak mengubah perilaku game live menjadi setengah-multiplayer.

## Rilis Production
- PR #69 merged; Production Vercel READY pada `dpl_M8Vqdy5LQsVPZFiDygQpsagcDGcD` (`https://mini-universe.vercel.app`). Smoke tujuh route HTTP 200 dan runtime error scan satu jam bersih.
- Production migrations diterapkan dan diverifikasi: `20261226043754_misi_pulau_room_broadcast_game_scope` serta `20261226043801_revoke_untrusted_universe_game_result`. Nama file repo disamakan ke versi aktual yang tercatat.
- Code Archive run #51897557453; artifact `17892715658` (710,160 bytes), SHA-256 `60983504a0f038a32f7910f62bd6c4e80d9333723040fb4864ace847c4081785`, retained until 26 March 2027.
- Hasil E2E akun pemain/two-device tetap pending.

## Pengujian
- Regression tests mengunci sesi server, validasi iframe/origin, pengiriman indeks jawaban, penggunaan Edge Function completion, dan pencabutan RPC lama.
- CI juga menjalankan seluruh game tests, validasi Content Pack, TypeScript, dan Production build.
- Tes source tidak menggantikan uji browser nyata. E2E dua akun/perangkat dan verifikasi hasil pada akun pemain tetap pending.

## Batas rilis
- Production DB migration hanya boleh diterapkan setelah PR dan CI lulus, melalui workflow Production Database Migration (dry-run terlebih dahulu).
- Supabase Edge Function `universe-games` tidak diubah; memakai kontrak start/complete yang sudah ada.
- Vercel Production deployment diperlukan karena halaman parent dan game HTML berubah; hanya setelah merge dan CI lulus.
- Grisan Circuit tetap nonaktif. Tidak ada perubahan akun, Auth, RLS, kelas, profil, atau histori pemain.
