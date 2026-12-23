## Audit ulang room/gameplay — 23 Desember 2026

- [x] Source menunjukkan dependensi qualification masih ada di lobby response, ready guard, UI room, halaman Racing, dan RPC start.
- [x] Production read-only menunjukkan satu room waiting lama telah expired tetapi masih dikembalikan oleh `action=current`; histori attempt qualification failed/completed masih dipakai untuk label pemain.
- [ ] Verifikasi cleanup room expired menghapus membership melalui FK cascade dan current mengarahkan pemain kembali ke browser room.
- [ ] Verifikasi ready/unready tidak membaca histori qualification.
- [ ] Verifikasi start room acak hanya dengan minimal dua pemain dan semua siap; satu countdown dan satu race attempt per anggota.
- [ ] Verifikasi lima soal, BOOST, finish, hasil, leaderboard, leave, host transfer, reconnect.
- [ ] Jalankan migration CI, Deno check, TypeScript/build, Code Archive, lalu browser E2E dua akun. CI/build tidak menggantikan browser E2E.

Audit full seluruh Universe belum selesai. Lihat [audit akar masalah Room/Gameplay](ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23.md).

# Strategi Pengujian
Diperbarui: 23 Desember 2026.

## Alur room sederhana — rilis 23 Desember 2026
- [x] Room baru otomatis memakai posisi start acak; pemilih kualifikasi dihapus dari UI.
- [x] Semua pemain dapat menekan SIAP tanpa menjalani kualifikasi.
- [x] Host memulai melalui `racing-game`; event `room_changed` dikirim agar anggota lain ikut masuk ke race.
- [x] URL kualifikasi room lama ditolak dengan pesan untuk kembali ke Lounge; tidak membuat attempt baru.
- [x] Riwayat kualifikasi lama tetap dipertahankan.
- [ ] Uji dua akun hingga finish, lalu verifikasi hasil/leaderboard/riwayat.

## Status rilis room sederhana — 23 Desember 2026
- Main CI #472 SUCCESS; Functions CI #33 SUCCESS; Database Migration CI #8 SUCCESS; Code Archive #35 SUCCESS.
- Supabase Production 24/24 migration; racing-game v12 dan racing-lobby v6 ACTIVE.
- Vercel Production deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh` READY pada commit `9ed7f2e`; `/lounge` dan `/racing` HTTP 200.
- CI #8 sedang memeriksa nama file migration yang disejajarkan dengan versi Production.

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


## Audit HUD, kontrol touch, dan lintasan — 23 Desember 2026
- [x] Dua HTML referensi dan source aktif dibandingkan.
- [x] Source HUD diperbaiki agar teks tidak putih di atas kartu putih.
- [x] Tap area sisi kiri/kanan lintasan mengubah lajur; swipe horizontal tetap didukung.
- [x] Tombol arah layar dihilangkan; jeda tetap tersedia.
- [x] Jarak obstacle terhadap gate diperlebar dan diselaraskan dengan periode recycle.
- [ ] CI build/typecheck commit `b75ebe87`.
- [ ] Deploy Production setelah CI sukses.
- [ ] Uji visual pada desktop dan HP.
- [ ] Uji dua akun sampai finish dan verifikasi hasil/leaderboard/riwayat.


## Rilis HUD dan kontrol sentuh — 23 Desember 2026
- [x] Main CI #475 SUCCESS untuk perubahan scene/HUD/steering.
- [x] Main CI #476 SUCCESS untuk teks petunjuk kontrol terbaru.
- [x] Code Archive #46 SUCCESS untuk commit `5a5041c0481c50fb89548db1b3c72335c287299c`.
- [x] Vercel Production `dpl_CPJZb8jbUWtRABa4GxeuK7zVheSh` READY.
- [x] `/racing` HTTP 200; HTML production memuat petunjuk sentuh sisi kiri/kanan dan tidak lagi menyebut tombol arah layar.
- [ ] Uji visual langsung di HP dan desktop.
- [ ] Uji dua akun sampai finish dan cek hasil, leaderboard, serta riwayat.


## Hub Game HTML — 23 Desember 2026
- [ ] Buka `/games` dari header Lounge.
- [ ] Jalankan Dikejar Macan pada desktop dan HP.
- [ ] Jalankan Charlie Sirkus 3D pada desktop dan HP.
- [ ] Gunakan tombol kembali ke Hub Game dari masing-masing permainan.
- [ ] Pastikan Grisan Circuit, room, dan leaderboard tidak berubah.
- Catatan: game HTML mandiri belum menyimpan skor ke profil/leaderboard.


## Hasil smoke check Hub Game — 23 Desember 2026
- [x] Main CI #481 SUCCESS (TypeScript + Production build).
- [x] Production READY: `dpl_3B4fQH5Edr2VJN7BYBPvJdf5YeWx`.
- [x] HTTP 200: `/games`, `/games/dikejar-macan.html`, `/games/sirkus-3d.html`, `/lounge`.
- [x] HTML Lounge memuat tautan `/games`.
- [ ] Uji visual dan main sampai selesai pada desktop/HP.


## Fondasi Pengelola dan Klasemen Lounge — 23 Desember 2026
- [x] Supabase Functions CI #34 SUCCESS untuk action activity-summary.
- [x] Main CI #486 SUCCESS untuk route dashboard admin dan komponen rekap.
- [x] Vercel Production READY pada commit e41bfba56d69fc5a79dd970e4959b17eaacc7bc6; admin dashboard sudah termasuk.
- [ ] Main CI #491 untuk klasemen Lounge dan registry game.
- [ ] Login sebagai admin dan buka /admin/activity; validasi semua angka dengan query read-only.
- [ ] Login sebagai non-admin dan pastikan akses /admin/activity diarahkan keluar.
- [ ] Uji scope Universe, sekolah, kelas dengan peserta yang sudah ditempatkan.
- [ ] Uji pemain tanpa kelas/sekolah; pesan fallback harus jelas.
- [ ] Uji refresh, empty state, mobile overflow tabel, dan room aktif.
- [ ] Verifikasi Production setelah commit terbaru berhasil deploy.
- Catatan: tidak ada E2E browser atau pengujian dua akun yang dinyatakan lulus pada batch ini hanya berdasarkan CI.


## Validasi batch bank soal dan pengaturan game — 23 Desember 2026
- [x] Database Migration CI #11 SUCCESS (cache soal).
- [x] Database Migration CI #13 SUCCESS (assignment game-paket).
- [x] Production schema: RLS aktif pada empat tabel bank soal/assignment; privilege aplikasi hanya service_role.
- [x] Supabase Functions CI #35, #36, #37 SUCCESS.
- [x] admin-player-management v9 ACTIVE dan leaderboard v8 ACTIVE, verify_jwt=true.
- [x] Main CI #506 SUCCESS setelah null guard diperbaiki.
- [x] Code Archive #98 SUCCESS.
- [x] Vercel Production dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY; build mencantumkan route /admin/activity dan /admin/questions.
- [ ] Uji login admin dan gunakan tombol refresh/sinkron/pilih paket setelah endpoint + secret tersedia.
- [ ] Uji akses non-admin pada route admin.
- [ ] Uji leaderboard Universe/sekolah/kelas dengan akun nyata.
- [ ] Uji soal dan validasi server pada setiap game; mapping paket belum berarti runtime game sudah memakai bank cache.
- [ ] Uji visual desktop/HP dan E2E dua akun.


## Lounge / Waiting Room sync — baseline dan gerbang verifikasi (23 Desember 2026)
- [x] Verifikasi read-only Production: trigger database mengirim private `room_changed`; snapshot dibaca melalui `racing-lobby?action=get`.
- [x] Verifikasi private channel policy tetap berbasis keanggotaan room.
- [x] Baseline log: dua penolakan `Unauthorized` pada private topic; penyebab belum diketahui.
- [x] Baseline volume 24 jam: 11 event tersimpan pada 3 room topic; bukan hitungan billing messages.
- [ ] Telusuri lifecycle auth/session dan token sebelum subscribe; uji expiry/refresh token, urutan join-subscribe, pergantian room, dan cleanup channel lama.
- [x] Implementasi coalescing frontend: debounce 120 ms, satu request aktif dan satu refresh susulan; timer dibersihkan saat room berubah/unmount.
- [x] Respons/error dari room lama tidak boleh mengganti snapshot atau pesan error room aktif.
- [ ] Pastikan snapshot terakhir tetap terlihat saat refresh gagal dan tombol refresh manual tetap berfungsi.
- [ ] Dua akun: join, ready/unready, perubahan mode, leave/host transfer; semua layar harus menampilkan roster/status yang sama.
- [ ] Reconnect dan pergantian sesi: tidak ada channel ganda, membership ganda, atau request refresh bertumpuk.
- [ ] Ukur event, jumlah `get`, latency, error channel dan penggunaan Realtime setelah patch.
- [ ] Regresi Grisan Circuit, hasil, reward ledger dan leaderboard.
- [x] Main CI #509 SUCCESS pada commit kode terakhir `106436a` (TypeScript check + production build).
- [x] Code Archive #129 SUCCESS pada commit kode terakhir.
- [ ] Baru setelah seluruh uji browser dua akun, reconnect, dan pengukuran lulus, tandai Roadmap/Known Issues selesai dan pertimbangkan deploy Production.

Catatan: CI/build saja tidak membuktikan sinkronisasi browser dua akun. Jangan mengaktifkan polling, channel public, broadcast duplikat, atau provider baru sebagai jalan pintas.


## Private room token bootstrap — patch 23 Desember 2026

- [x] Source @supabase/supabase-js 2.120.1 diperiksa: private-channel join payload menggunakan accessTokenValue; subscribe() tidak menunggu bootstrap token asynchronous yang dimulai oleh connect().
- [x] Log Production dua penolakan Unauthorized menunjukkan issuer API key, bukan issuer sesi pemain.
- [x] Patch 4d292e2 menunggu getSession() dan realtime.setAuth(access_token) sebelum channel dibuat dan subscribe() dijalankan.
- [ ] Main CI #510: menunggu hasil TypeScript check + production build.
- [ ] Code Archive #143: menunggu hasil.
- [ ] Uji dua browser/account pada room yang sama; verifikasi roster dan SIAP/tidak SIAP sama pada kedua layar.
- [ ] Uji keluar room, pergantian host, reconnect, dan pemulihan subscription tanpa channel ganda.
- [ ] Setelah rilis yang disetujui, pastikan log baru tidak lagi memakai issuer API key untuk subscription anggota room.
- [ ] Jangan tandai sinkronisasi selesai dan jangan deploy Production sebelum tes runtime dua akun/reconnect lulus.


## Lounge controls regression — 23 Desember 2026

- [x] Source CSS mengonfirmasi parent overlay memakai pointer-events:none sehingga tombol bottom actions sebelumnya tidak menerima klik.
- [x] Patch pointer-events:auto untuk action group dan tombol.
- [x] Tombol DAFTAR ROOM di topbar ditambahkan untuk jalur keluar yang mudah ditemukan; memakai server action leave yang sama.
- [x] Badge status topbar diubah dari gaya putih lama menjadi badge gelap transparan; titik hijau tetap indikator pemain/status.
- [ ] Main CI #512 TypeScript + production build.
- [ ] Code Archive #146.
- [ ] Browser test: tekan SAYA SIAP, pastikan roster berubah; tekan BATAL SIAP, pastikan status kembali.
- [ ] Keluar melalui tombol topbar dan tombol bawah; pastikan kembali ke daftar room, kemudian bergabung ke room berbeda.
- [ ] Uji host keluar dan transfer host; tidak ada room/member tertinggal.
- Tidak ada Production deployment sebelum browser verification.

### Hasil validasi regresi kontrol Lounge — 23 Desember 2026
- Main CI #512 SUCCESS pada commit kode d631b723820b9e3a1836edf474f1e7c2fbc0eaa4: TypeScript check dan production build.
- Code Archive #146 SUCCESS pada commit kode yang sama.
- Code Archive #147 SUCCESS pada commit arsip cc23ca3c75c06591412cd66b4598269c4cdb9939.
- Browser E2E tetap belum dijalankan dari lingkungan ini; verifikasi interaktif SIAP/keluar/gabung ulang masih perlu dilakukan sebelum deployment Production.


## Regresi wajib setelah penyatuan room/gameplay — 23 Desember 2026

- [ ] Database migration reset dari kosong.
- [ ] Deno check untuk racing-lobby dan racing-game.
- [ ] TypeScript check dan production build.
- [ ] Code Archive workflow.
- [ ] Browser dua akun: room baru selalu random; ready/unready sinkron; start hanya host setelah minimal dua pemain dan semua siap; countdown sama.
- [ ] Lima soal, BOOST, finish, attempt tersimpan sekali, hasil/leaderboard benar.
- [ ] Leave sebelum/saat race, host transfer, room expired, reload dan reconnect.
- [ ] Uji desktop dan HP.

CI/build bukan pengganti E2E. Belum ada klaim stabil atau deployment Production.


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
