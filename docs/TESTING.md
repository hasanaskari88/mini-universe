# Strategi Pengujian
Diperbarui: 23 Desember 2026.

## Alur room sederhana — 23 Desember 2026
- [ ] Buat room baru: posisi start acak otomatis dan tidak ada pemilih kualifikasi.
- [ ] Dua pemain bergabung, keduanya tekan SIAP; host mulai; kedua pemain diarahkan otomatis ke balapan.
- [ ] Pastikan lima soal, BOOST, finish, hasil, leaderboard, dan riwayat tetap berfungsi.
- [ ] URL kualifikasi room lama memberi pesan untuk kembali ke Lounge, tanpa membuat attempt baru.
- [ ] Attempt kualifikasi lama tetap ada dan tidak dihapus.

## Status rilis Lounge — 23 Desember 2026
- Main CI #468 SUCCESS (TypeScript + production build): [run](https://github.com/heins14/grisan-universe/actions/runs/51279122878).
- Code Archive #30 SUCCESS dan mencakup source Lounge: [run](https://github.com/heins14/grisan-universe/actions/runs/51279122853).
- Vercel Production deployment `dpl_Gqx3uhtUwT2DwJrGf7kNZN9NEPtx` READY pada commit `6dd70d4`.
- Uji browser HP untuk dropdown, sentuh tahan, pelepasan pointer, dan keyboard desktop masih pending.

## Status terbaru setelah gameplay fix — 23 Desember 2026
- Supabase Production 23/23 migration; migration terbaru `20261223050000` memperbaiki penutupan attempt saat leave room.
- Main CI #464 SUCCESS: [run](https://github.com/heins14/grisan-universe/actions/runs/51274984401).
- Database Migration CI #6 SUCCESS: seluruh migration berhasil diterapkan pada Supabase lokal disposable dari database kosong: [run](https://github.com/heins14/grisan-universe/actions/runs/51274984463).
- Code Archive #18 SUCCESS: [run dan artefak](https://github.com/heins14/grisan-universe/actions/runs/51275555540).
- Vercel Production READY pada commit `02eb52a`: [deployment](https://grisan-universe-heins14-6684.vercel.app).
- Browser E2E dua akun, uji visual BOOST, collision, leave/host transfer, dan regresi perangkat **belum dilakukan**. CI dan deployment tidak membuktikan gameplay runtime.

## Prinsip
- Pengujian harus gratis, terisolasi, dan menjalankan migration/kode asli; tidak membuat project cloud berbayar.
- GitHub Actions menjalankan Supabase lokal sementara di runner untuk memvalidasi semua migration dari database kosong. Tidak memakai secret atau database Production.
- CI bukan bukti browser E2E, uji dua akun/perangkat, visual, realtime movement, atau kapasitas 15 pemain.

## Bukti CI terbaru — 23 Desember 2026
- [x] Database Migration CI run #2 pada commit `19a33287a7099fac7f50a51ceb266a05e7e00309` (branch audit): stack lokal berhasil dimulai, semua migration berhasil diterapkan dari database kosong, dan stack dihentikan/dibuang. [Run](https://github.com/heins14/grisan-universe/actions/runs/51255474510).
- [x] Main CI run #453 pada merge commit: TypeScript check dan production build SUCCESS. [Run](https://github.com/heins14/grisan-universe/actions/runs/51259026142).
- [x] Supabase Functions CI #31 pada merge commit: seluruh empat Edge Function lolos Deno type-check. [Run](https://github.com/heins14/grisan-universe/actions/runs/51259026160).
- [x] Code Archive workflow #5 berhasil membuat artefak HTML dari main. [Run](https://github.com/heins14/grisan-universe/actions/runs/51259259718).
- [x] Database Migration CI #4 pada push main: stack Supabase lokal berhasil dimulai, seluruh migration diterapkan dari database kosong, lalu stack dihentikan/dibuang. [Run](https://github.com/heins14/grisan-universe/actions/runs/51259719742).
- [ ] Upgrade test terhadap salinan schema Production belum dijalankan; clean reset tidak membuktikan upgrade dari schema live.
- [x] Mini Universe CI run #451, commit sama: TypeScript check dan production build SUCCESS. [Run](https://github.com/heins14/grisan-universe/actions/runs/51255474484).
- [x] Kesalahan delimiter PL/pgSQL `leave_racing_room` diperbaiki sebelum migration CI sukses.
- [x] Supabase Functions CI #29: Deno type-check seluruh Edge Functions berhasil setelah perubahan server room. Catatan: ini pemeriksaan tipe, bukan uji runtime Edge Function.
- [ ] Browser E2E dan dua akun nyata belum dijalankan.
- [x] Patch refresh room `5503dc5` lolos TypeScript check dan production build pada Main CI #463: [run](https://github.com/heins14/grisan-universe/actions/runs/51273841533).
- [x] Pemeriksaan SQL read-only Production: RLS aktif pada `racing_rooms`, `racing_room_players`, `racing_attempts`, dan `game_profiles`; kebijakan SELECT `realtime.messages` hanya untuk role authenticated yang menjadi anggota room dengan topic `racing-room:<room_id>`; publication Realtime tidak membuka semua tabel (`puballtables=false`). Ini pemeriksaan konfigurasi, bukan pengganti uji dua akun.
- [ ] Uji 15 pemain dan pengukuran Realtime belum dijalankan.
- Catatan: migration CI memvalidasi instalasi bersih pada runner sementara. Penerapan Production dicatat terpisah pada PRODUCTION_SYNC; CI tidak menyentuh database live.

## Room race — urutan uji wajib
### Dua akun/perangkat
- [ ] Create room mode qualification; akun kedua join; roster dan mode konsisten.
- [ ] Qualification: satu attempt per pemain, jawaban/hasil/durasi muncul dan status tersiar tanpa polling.
- [ ] Ready ditolak sebelum qualification selesai; host ganti mode ke solo-best/random dan semua ready direset.
- [ ] Solo-best: practice terbaik sesuai grade/class menentukan grid; tanpa hasil mendapat fallback acak tersimpan.
- [ ] Random: grid ditetapkan satu kali dan tidak berubah setelah refresh/reconnect.
- [ ] Minimal 2 pemain dan semua anggota siap; start ditolak jika ada anggota belum siap.
- [ ] Klik start ganda menghasilkan satu sesi dan satu race attempt per pemain.
- [ ] Countdown menggunakan timestamp server yang sama.
- [ ] Kart remote bergerak via private Broadcast; tidak ada write per frame ke PostgreSQL.
- [ ] Jawaban, BOOST, fail, reward, dan hasil tervalidasi server; qualification tidak memberi reward.
- [ ] Reconnect saat waiting/countdown/race memulihkan sesi; catat keterbatasan posisi lintasan jika belum dipulihkan.
- [ ] Semua attempt terminal membuat room finished dan standings tampil.
- [ ] Player leave dari waiting, qualification, countdown, dan race menutup attempt aktif; host ditransfer; room kosong dihapus; pemain dapat join room lain.
- [ ] Host disconnect tanpa menekan tombol keluar tetap dicatat sebagai keterbatasan sampai ada uji khusus.

### Uji kapasitas
- [ ] Bertahap 2 → 5 → 10 → 15 akun/perangkat.
- [ ] Ukur pesan Broadcast, latency, kart stale, reconnect, Realtime quota dan PostgreSQL.
- [ ] Pastikan tidak ada polling cepat atau write gerak ke database.

## Regresi gameplay solo
- [ ] Login → Lounge → Racing → lima soal → finish → leaderboard pada desktop dan ponsel.
- [ ] Pindah lajur, pause/resume, BOOST, tabrakan, game over, retry dan hasil tersimpan.
- [ ] Skor sesi, poin akun, reward ledger dan leaderboard konsisten.
- [ ] Audio, HUD, WebGL fallback, kontrol sentuh, dan frame rate diuji pada perangkat nyata.

## Avatar dan Lounge
- [ ] Uji dropdown roster/chat pada layar ponsel portrait dan landscape; pastikan tidak menutup portal atau tombol utama.
- [ ] Uji tombol gerak sentuh: tap, tahan, geser keluar tombol, pointer cancel, dan perpindahan arah; pastikan avatar berhenti setelah sentuhan dilepas.
- [ ] Regresi kontrol keyboard WASD/panah desktop setelah pointer control ditambahkan.
- [ ] Simpan/muat ulang avatar; roster dua akun menampilkan avatar masing-masing.
- [ ] Periksa aksesori, outfit, pose, gerak, kamera dan clipping.
- [ ] Uji room list, refresh manual, chat, private channel, ready/unready, host transfer.
- [ ] Desktop dan ponsel; fallback WebGL aman.

Tidak ada checklist browser/multi-akun/kapasitas yang boleh dinyatakan lulus hanya berdasarkan CI/build.
