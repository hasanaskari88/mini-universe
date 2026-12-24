# Audit dan Perbaikan UX Lounge Universe — 24 Desember 2026

## Temuan dari source sebelum perbaikan

1. **Identitas akun aktif tidak terlihat.** Lounge sudah mengambil `display_name` dari `game_profiles`, tetapi hanya menampilkan avatar dan tombol Ganti Akun. Pemain tidak mendapat konfirmasi akun mana yang sedang aktif.
2. **Hall of Fame tidak menjelaskan sumber poin.** Komponen sebelumnya hanya meminta mode `overall`, yang menjumlahkan `player_point_events`. Edge Function juga menyediakan mode `racing` dari `racing_attempts` selesai, tetapi UI Lounge tidak menyediakan pilihan tersebut.
3. **Poin nol mudah disalahartikan.** Mode Poin Universe memetakan semua profil pemain, termasuk yang belum memiliki event poin, sehingga dapat terlihat sebagai daftar panjang 0. Ini bukan bukti data attempt tidak tersambung: hasil balapan disimpan di `racing_attempts`; event poin resmi ditulis oleh RPC completion bila reward > 0.
4. **Scroll dan ruang kosong kanan.** `.online-lounge` sebelumnya fixed setinggi viewport dan `.room-browser-content` membuat area scroll internal. Ini menimbulkan scrollbar di dalam halaman dan pengalaman gulir yang tidak natural.
5. **Room dan Hub Game tidak dibedakan secara jelas.** Room server `racing-lobby`/ `racing-game` saat ini hanya mengorkestrasi Grisan Circuit. Dua HTML game pada Hub Game masih standalone; mereka belum memiliki sesi multiplayer server.

## Perubahan yang dibuat

- Lounge mengambil `username` selain nama tampilan dan menampilkan panel **AKUN AKTIF** dengan nama dan kode pemain di browser room maupun room aktif.
- Tombol Ganti Akun tetap menggunakan alur sign-out yang sudah ada.
- Lounge menampilkan portal langsung untuk seluruh game aktif dari `app/games/catalog.ts`, sehingga penambahan game baru pada katalog otomatis muncul sebagai portal. Setiap portal menuju game tersebut.
- Label ruang dibuat eksplisit menjadi **Room Balapan**; teks menjelaskan bahwa room multiplayer saat ini untuk Grisan Circuit, sedangkan Hub Game dimainkan langsung. Tidak ada klaim bahwa game HTML sudah mendukung room multiplayer.
- Browser room dikembalikan ke natural page scroll; area konten tidak lagi memakai nested overflow scroll.
- Hall of Fame sekarang memiliki dua mode:
  - **Poin Universe**: agregasi `player_point_events` (riwayat poin resmi).
  - **Hasil Balapan**: hasil terbaik tiap pemain dari attempt Grisan Circuit yang selesai di `racing_attempts`.
- Ketika seluruh total poin nol, UI menjelaskan sumber data dan mengarahkan pemain melihat tab Hasil Balapan. Data tidak dimanipulasi untuk membuat angka terlihat aktif.

## Batas fungsi yang tetap dipertahankan

- Room multiplayer masih Grisan Circuit saja. Menjadikan Dikejar Macan/Charlie Sirkus 3D sebagai room bersama memerlukan kontrak sesi server dan validasi hasil untuk tiap game. Tidak aman hanya meneruskan skor browser atau menamai room balapan sebagai room universal.
- Tidak ada migration, tabel, polling, atau layanan baru pada batch ini.
- Hub Game tetap dapat dimainkan dari portal Lounge maupun halaman Hub Game.

## Validasi dan rilis Production

- Runtime: `app/lounge/room.tsx`, `app/lounge/leaderboard.tsx`, `app/globals.css`.
- Mini Universe CI run `51483317613` SUCCESS (TypeScript + production build).
- Code Archive run `51483601729` SUCCESS untuk HEAD dokumentasi; artifact `17725319180`, 378,181 bytes, berlaku sampai 24 Maret 2027.
- Vercel Production `dpl_H9cRpPWdu64ZHKskGG81q3mheMsp` READY dari source main runtime commit `fb6c262b9aa6febed529aa215a5c5497e3e60d4b`.
- HTTP smoke test `/lounge`, `/games`, `/leaderboard` memberi 200 OK. SSR Lounge memuat markup akun aktif, placeholder status memuat yang jujur, dan portal katalog game.
- Login nyata, akun kedua, interaksi dua pemain, dan tampilan perangkat fisik tetap menunggu verifikasi lapangan. Audit source/CI bukan E2E.


## Permintaan UX lanjutan — 24 Desember 2026

- Lounge browser diperbarui dengan palet cerah (peach, kuning, aqua, lavender), header lebih ringkas, dan identitas pemain hanya menampilkan nama tampilan (username menjadi fallback/tooltip kode).
- Portal Jelajahi Universe dipindahkan ke dropdown agar tidak tercampur dengan tindakan room balapan. Kartu game dibuat ringkas dan daftar dirender per 4 kartu dengan navigasi halaman.
- Catatan arsitektur: katalog saat ini adalah konstanta lokal app/games/catalog.ts, bukan query Supabase. Pagination ini membatasi elemen UI yang dirender; ia tidak mengurangi query database karena tidak ada query katalog. Jika katalog kelak dipindah ke database, gunakan server-side pagination/cursor dan jangan membaca semua game sekaligus.
- Hall of Fame dipindahkan ke kolom sorotan di sisi kanan pada layar desktop; pada layar kecil kembali ke alur satu kolom.
- Integrasi hasil Hub Game belum boleh dianggap selesai. Pemeriksaan Production read-only pada 24 Desember 2026 menemukan 0 paket soal aktif, 0 soal aktif, dan 0 assignment universe_game_question_assignments. Ledger saat ini berisi 2 event poin, keduanya activity_type=grisan_racing; tidak ada event dari dua game HTML Hub yang aktif. Karena game HTML masih menilai skor di browser, skor tersebut belum aman ditulis ke player_point_events.
- Langkah integrasi yang benar: pulihkan/sinkronkan paket soal dari sumber CBT, tetapkan assignment per game_id, lalu buat sesi game server dan validasi jawaban di server sebelum satu ringkasan hasil ditulis ke ledger. Jangan menambah query polling atau menerima skor mentah dari browser.
- Tidak ada migration atau perubahan data Production dalam batch UI ini.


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
