# Roadmap

| Fase | Fokus | Status |
|---|---|---|
| 0 | Perencanaan, audit CBT, arsitektur, keamanan, dokumentasi | Berjalan |
| 1 | Repository, Next.js, desain dasar, Supabase terpisah, autentikasi | Login kode pemain, akun admin, profil, provisioning pemain, serta panel admin bertab Ringkasan/Peserta/Kelas/Kartu PIN sudah dikodekan; build dan uji browser perubahan terbaru menunggu |
| 2 | Profil, avatar, XP, level, koin, inventory | Pengaturan nama dan avatar profil sudah tersedia; penyimpanan progres, XP, level, koin, dan inventory belum dimulai |
| 3 | API baca CBT, sinkronisasi, cache, validator server | Belum dimulai |
| 4 | Satu game edukatif dan reward | Belum dimulai |
| 5 | Room realtime, Battle Arena, load test 20–100 pemain | Belum dimulai |
| 6 | Adventure World, event, leaderboard, sosial, moderasi | Belum dimulai |

## Fokus aktif
Fokus aktif: verifikasi build dan uji browser panel admin bertab; pastikan input massal, pencarian, pemindahan kelas, reset PIN, dan cetak kartu tetap berfungsi. Setelah itu bangun satu permainan edukatif yang menulis event poin di server; leaderboard kelas/global/sekolah mengikuti setelah data aktivitas tersedia. Setelah alur akun terverifikasi, lanjutkan ke satu game edukatif yang memakai cache soal CBT baca-saja. Multiplayer penuh tetap tahap lanjutan; panel admin tetap terlindungi.

Perubahan urutan harus dicatat di [DECISIONS.md](DECISIONS.md) dan [Arsip Induk](PROJECT_MASTER.md).


## Pembaruan alur akun
Panel admin kini menerima daftar massal hingga 100 pemain (format kode | nama), membuat password sementara otomatis, menampilkan hasil sukses/gagal per baris, menyediakan pencarian pemain, dan mencetak kartu secara massal. Jika kartu hilang, admin melakukan reset untuk menerbitkan password baru; password lama tidak bisa ditampilkan kembali. Uji browser/printer dan login kredensial hasil kartu masih harus dilakukan.


## Kelas dan rekam jejak pemain
- [x] Tabel kelas dengan label sekolah, relasi kelas pada profil, serta pengelolaan kelas/penempatan pemain dari panel admin.
- [x] Ledger riwayat poin append-only dan tampilan total + riwayat per akun.
- [x] PIN numerik acak 8 digit untuk akun pemain baru/reset; password akun admin tidak diubah.
- [ ] Uji admin membuat kelas, membuat pemain dalam kelas, memindahkan kelas, dan cetak kartu.
- [ ] Implementasikan game pertama sebagai sumber event poin; setelah itu aktifkan peringkat kelas, global, dan sekolah.


## Penyederhanaan panel admin — 21 Desember 2026
- [x] Memecah satu halaman panjang menjadi empat menu: Ringkasan, Peserta, Kelas, dan Kartu PIN.
- [x] Ringkasan menampilkan jumlah peserta, kelas, dan peserta yang belum ditempatkan.
- [ ] CI/build dan uji browser pada layar ponsel serta desktop.
- [ ] Tahap berikut: edit data peserta, status akun aktif/nonaktif, dan pengelolaan kelas yang lebih lengkap; lakukan tanpa mengubah PIN/role secara langsung dari browser.


## Pembaruan 21 Desember 2026 — Game pertama
- [x] Menyusun bank aritmetika awal: perkalian/pembagian dasar dengan operand 1–10 dan hasil maksimal 100.
- [x] Membuat prototipe game Racing 8 ronde dengan BOOST dari jawaban benar dan bonus kecepatan.
- [x] Menyegarkan Lounge sebagai hub sosial 3D-style dengan portal ke permainan.
- [ ] Luluskan CI untuk implementasi Racing/Lounge dan verifikasi tampilan ponsel/desktop.
- [x] Pembuatan soal, pemeriksaan jawaban, dan reward dipindahkan ke server; event poin memakai idempotency key.
- [ ] Setelah alur server aman, aktifkan riwayat poin/peringkat.
- [ ] Integrasikan soal CBT setelah API baca khusus tersedia; jangan akses tabel CBT langsung dari browser.
- [ ] Multiplayer realtime dan scene 3D WebGL/Three.js tetap tahap lanjutan setelah game solo stabil.


## Pembaruan 21 Desember 2026 — Server-side Racing
- [x] Simpan attempt Racing pada tabel privat dengan akses service-role saja.
- [x] Pindahkan pembuatan soal dan validasi jawaban ke Edge Function.
- [x] Catat reward ke ledger poin dengan idempotency key.
- [x] Hubungkan halaman Racing dengan login pemain.
- [ ] Selesaikan CI TypeScript dan production build untuk perubahan server-side.
- [ ] Uji satu alur permainan menggunakan akun pemain yang sudah ada (tanpa membuat akun uji).
- [ ] Bangun halaman leaderboard kelas/global berdasarkan ledger.
- [ ] Multiplayer realtime dan scene 3D WebGL tetap tahap berikutnya.
- [ ] Integrasi soal CBT setelah endpoint baca aman tersedia.


## Status verifikasi Racing — 21 Desember 2026
- [x] Perbaikan sintaks client Racing dan TypeScript check.
- [x] Workflow CI memakai placeholder environment khusus build dan tidak terpicu oleh perubahan docs saja.
- [x] GitHub Actions run `50736469305` sukses untuk TypeScript check dan production build.
- [ ] Setelah CI lulus, lanjutkan uji game menggunakan akun pemain yang sudah ada; jangan membuat akun uji otomatis.

- [ ] Rilis Vercel Production tetap menunggu persetujuan eksplisit; SSO tidak boleh diubah.


## Peringkat pemain — 21 Desember 2026
- [x] Edge Function aman untuk agregasi poin global/kelas/sekolah.
- [x] Halaman `/leaderboard` dan portal Lounge.
- [x] Pembatasan data respons ke nama tampilan, kelas/sekolah, poin, dan peringkat.
- [x] GitHub Actions run `50736870155` lulus untuk halaman dan styling leaderboard.
- [ ] Uji tampilan dan data menggunakan akun pemain yang sudah ada.
- [ ] Tambahkan riwayat hasil balapan dan statistik per game setelah leaderboard stabil.

- [x] GitHub Actions run `50736870155` sukses untuk halaman dan styling leaderboard.
- [x] Edge Function leaderboard versi 2 aktif dengan JWT verification.
- [ ] Uji fungsional melalui akun pemain nyata dan verifikasi peringkat kelas/sekolah.
- [ ] Deployment Vercel Production menunggu persetujuan rilis eksplisit.


## Akses bermain admin — 21 Desember 2026
- [x] Izinkan role admin mencoba Racing tanpa berganti akun.
- [x] Poin admin dicatat pada akun admin sendiri, tanpa impersonasi.
- [x] Sertakan admin pada leaderboard global.
- [x] Deploy Edge Functions racing-game v3 dan leaderboard v3 dengan JWT verification.
- [ ] CI UI terbaru dan uji browser menggunakan akun admin aktif.
- [ ] Rilis Vercel Production tetap menunggu persetujuan eksplisit.

- [x] CI run `50738464484` sukses untuk UI admin-play (TypeScript check dan production build).
- [x] Profil admin aktif terverifikasi di database; tidak dibuat akun tambahan dan role tidak diubah.
- [ ] Deployment Vercel untuk UI admin-play; menunggu persetujuan rilis eksplisit.
- [ ] Uji end-to-end setelah UI tersedia di deployment menggunakan akun admin yang sudah ada.


## Peringkat sesuai tipe permainan — 21 Desember 2026
- [x] Pisahkan Total Poin lintas game dan papan khusus Grisan Racing.
- [x] Urutkan Racing berdasarkan akurasi, BOOST dari kecepatan menjawab, lalu waktu total.
- [x] Tampilkan jumlah benar dan durasi pada papan Racing.
- [ ] Uji leaderboard dengan akun admin/pemain yang sudah tersedia tanpa membuat akun uji.
- [ ] Tambahkan Time Attack setelah mode permainan dan sumber waktu terbaik tersedia.
- [ ] Tambahkan Point Battle setelah mode dan aturan poinnya tersedia.


## Verifikasi leaderboard mode — 21 Desember 2026
- [x] GitHub Actions run `50739174474` sukses: TypeScript check dan production build.
- [x] Edge Function `leaderboard` v4 aktif dengan JWT verification.
- [ ] Uji melalui browser setelah UI dapat dirilis ke Production; gunakan akun yang sudah ada.


## Peralihan Three.js — 21 Desember 2026
- [x] Tambahkan dependency Three.js.
- [x] Ganti ilustrasi CSS Lounge dengan scene pulau 3D low-poly, portal, avatar, dan gerakan idle.
- [x] Ganti lintasan Racing CSS dengan lintasan 3D dan kart yang bergerak; BOOST memengaruhi kecepatan animasi.
- [x] Batasi pixel ratio dan shadow map; sediakan fallback tanpa WebGL dan reduced-motion.
- [ ] Verifikasi GitHub Actions TypeScript check dan production build untuk perubahan Three.js.
- [ ] Uji tampilan dan frame rate pada ponsel kelas rendah/menengah serta desktop.
- [ ] Perbaiki proporsi, kamera, dan responsif berdasarkan hasil uji nyata.
- [ ] Multiplayer, avatar kustom, dan aset 3D detail tetap backlog; jangan menambah kompleksitas sebelum scene dasar stabil.


### Verifikasi migrasi Three.js — 21 Desember 2026
- [x] GitHub Actions run `50755270741` sukses untuk TypeScript check dan production build.
- [x] Perbaikan tipe Three.js dan urutan inisialisasi Racing.
- [ ] Rilis Vercel Production setelah kuota API harian pulih.
- [ ] Uji Lounge/Racing pada perangkat nyata setelah rilis.


## Pembaruan fokus game pertama — 21 Desember 2026
- [x] Ubah identitas Grisan Racing menjadi Dikejar Buto Ijo.
- [x] Terapkan lima soal perkalian dengan level kelas 3–6 di server.
- [x] Bangun scene Three.js forest runner tiga lajur dengan Buto Ijo pengejar, rintangan, koin, dan BOOST visual.
- [x] Kontrol swipe, lompatan/merunduk, collision tiga nyawa, dan gerbang finish 3D dasar.
- [x] Migrasi status `failed` pada attempt privat.
- [x] CI TypeScript dan production build untuk commit `700e8c495b25f98f5554e1a8719cbbdfde2a2a73` (run `50763015311`).
- [ ] Vercel Production deployment READY dan uji visual langsung.
- [ ] Efek suara sintetis, animasi kemenangan penuh, dan uji visual desktop, ponsel, serta IFP.


## Status kerja 21 Desember 2026
Perbaikan fungsi ulang muat leaderboard sudah dikomit dan CI run `50769624582` lulus. Belum ada deployment Production baru untuk commit tersebut. Fokus aktif diperbarui menjadi: (1) pastikan CI terbaru sukses, (2) uji alur nyata memakai akun admin/pemain yang sudah tersedia, (3) rapikan bug yang ditemukan, lalu (4) siapkan API baca CBT dan sinkronisasi cache yang aman. Integrasi CBT tetap read-only; tidak ada akses langsung browser ke database CBT. Multiplayer dan fitur sosial tetap ditunda sampai game solo, rekam poin, serta keamanan akun terverifikasi.


## Status 21 Desember 2026 — Racing
Sumber Edge Function di GitHub telah disamakan dengan Supabase `racing-game` v6. Aturan server lima soal per sesi dan level perkalian sesuai kelas 3–6 sudah dikonfirmasi. Production deployment untuk commit sinkronisasi `c33d3ff` berstatus READY. TypeScript check dan production build pada CI run `50771100110` sukses, walau workflow masih tertahan di langkah cleanup. Fokus berikutnya bukan menambah mode, melainkan uji browser nyata dengan akun yang sudah tersedia untuk alur login, pilih kelas, lima soal, penyelesaian/kehabisan nyawa, serta pencatatan poin. Setelah itu uji visual/performa di perangkat siswa.


## Rebuild Lounge sebagai online waiting room — 21 Desember 2026
- [x] Batalkan landing page dengan banyak kartu/keterangan yang tidak diperlukan.
- [x] Jadikan /lounge satu layar fullscreen dengan scene 3D, indikator pemain online, daftar pemain, dan satu tombol mulai.
- [x] Gunakan Supabase Realtime Presence untuk daftar pemain yang benar-benar online; payload hanya nama tampilan dan avatar.
- [x] Hapus tiga avatar placeholder dari scene agar tidak menampilkan pemain palsu.
- [ ] Jalankan CI TypeScript dan production build.
- [ ] Uji dua sesi akun nyata untuk memastikan daftar online bertambah/berkurang saat join/leave.
- [ ] Uji layar desktop/ponsel dan performa scene.
- [ ] Tahap lanjutan setelah waiting room stabil: host/ready state dan start balapan serentak; jangan membuat fitur room privat atau sinkronisasi gerakan sebelum diperlukan.


## Fokus Lounge — 21 Desember 2026
- [x] Ganti landing page berkartu menjadi waiting room fullscreen.
- [x] Gunakan Supabase Realtime Presence untuk pemain online aktual.
- [x] Tampilkan pemain online sebagai avatar 3D sederhana di scene.
- [ ] Luluskan CI avatar terbaru dan pastikan deployment Production otomatis READY.
- [ ] Uji dua sesi pemain nyata pada browser.
- [ ] Setelah Lounge stabil, implementasikan ready/host dan sinyal mulai bersama secara minimal; room privat dan sinkronisasi gerakan penuh tetap ditunda.


## Koreksi verifikasi Lounge — 21 Desember 2026
CI GitHub Actions run `50775351350` untuk commit avatar 3D `2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0` selesai **SUCCESS**; langkah TypeScript check dan production build keduanya lulus. Deployment Production yang saat ini tercatat READY adalah `dpl_72fo1UBzeVbkJfrBAM7th4yQ7eTM`, tetapi source SHA-nya `c65c9af732ed791c3ff6cc7c186e032abf79891c` (versi waiting room Presence sebelum avatar 3D). Belum ada deployment untuk SHA avatar terbaru `2f5a7e4`; karena itu avatar 3D belum boleh dinyatakan tayang. Tidak membuat deployment manual. SSO tetap aktif.

## Fokus aktif — game-first (21 Desember 2026)

**Tujuan tunggal:** Grisan Universe adalah dunia permainan edukasi. Pemain masuk ke Lounge 3D, menggerakkan avatar, lalu masuk ke Racing. Hindari memperluas website menjadi portal sekolah, dashboard siswa, atau katalog kartu.

- [x] Lounge fullscreen dengan avatar lokal bergerak, Presence pemain online, dan portal menuju Racing.
- [x] Racing fullscreen dari layar awal sampai hasil; soal berada di overlay tengah arena.
- [x] Lima soal campuran perkalian/pembagian dibuat dan divalidasi server; Edge Function v7 ACTIVE.
- [x] GitHub Actions run 50777211870 SUCCESS (TypeScript + production build).
- [x] Deployment Production dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR READY untuk commit UI dbe84a8.
- [ ] Rilis commit CSS/server terbaru setelah batas Vercel pulih; jangan buat deployment manual.
- [ ] Uji browser desktop dan ponsel dengan akun yang sudah tersedia; tidak membuat akun uji.
- [ ] Uji alur penuh lima soal, hasil, dan satu kali pencatatan poin.
- [ ] Sinkronisasi gerak Lounge antarpemain tetap backlog; jangan menambah multiplayer balapan sebelum game solo stabil.

## Pintu masuk Game World — 21 Desember 2026
- [x] Menghapus landing page berkartu dari route root.
- [x] Membuka /lounge langsung saat pemain mengakses root.
- [ ] Menunggu CI ulang untuk perubahan root dan deployment Production setelah batas Vercel pulih.
- [ ] Uji alur akun belum login → login → Lounge dengan akun pemain yang sudah tersedia.


## Koreksi roadmap dan fokus aktif — 21 Desember 2026
Status ini menggantikan pernyataan fase lama yang masih menandai Racing/Three.js sebagai belum dimulai.

**Sudah tersedia di source:**
- [x] Lounge waiting room 3D dengan Presence, avatar lokal bergerak, dan portal menuju Racing.
- [x] Racing solo Three.js dengan lintasan, rintangan, koin, nyawa, gerak tiga lajur, lompat/merunduk, Buto Ijo, dan BOOST.
- [x] Lima ronde soal perkalian/pembagian yang dibuat serta divalidasi server; reward masuk ledger secara idempotent.
- [x] Overlay soal ringkas di kanan atas tanpa menutup lintasan; runner tetap bergerak saat soal menunggu.
- [x] GitHub Actions run `50779342847` SUCCESS untuk TypeScript check dan production build pada kode Racing terbaru.

**Urutan kerja berikutnya (tanpa memperluas lingkup):**
1. Pastikan Vercel Production otomatis memuat commit koreksi Racing. Deployment READY terakhir masih source SHA `dbe84a81ca74c60df561e1fe477306686a8136d4`, jadi koreksi overlay belum live.
2. Setelah READY, uji browser desktop dan ponsel: lintasan/rintangan harus tetap terlihat, soal ringkas dan terbaca, kontrol bekerja, lima ronde selesai, dan hasil tercatat.
3. Uji dengan akun yang sudah tersedia; tidak membuat akun uji dan tidak mengubah database CBT sumber.
4. Setelah game solo stabil, lanjutkan API baca CBT khusus dan cache soal. Sinkronisasi gerak multiplayer tetap backlog.

Lounge dan Racing sudah dikodekan; pengujian visual/perangkat nyata dan validasi end-to-end tetap terbuka. Jangan menyatakan rilis selesai hanya berdasarkan CI.
