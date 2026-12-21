## [Unreleased] — 2026-12-22 — Grisan Circuit Racing Redesign
### Changed
- Mengubah konsep Racing dari runner dikejar macan menjadi balapan gokart bernama Grisan Circuit.
- Menambahkan gokart pemain dan dua rival AI pada scene Three.js.
- Memperlebar lintasan menjadi 14,4 unit dan menyesuaikan marka, rintangan, koin, gerbang, serta finish.
- Menambahkan tombol jeda, panel resume/keluar, dan shortcut P/Escape; pause menghentikan dunia permainan.
- Mempertahankan generator soal, validasi jawaban, BOOST, serta pencatatan poin server.
### Not yet verified
- CI, browser visual, kontrol perangkat, dan alur penuh belum diverifikasi.
- Multiplayer online belum aktif; rival saat ini adalah AI lokal.

## [Unreleased] — 2026-12-21 — Admin Hub Simplification
### Changed
- Mengganti halaman admin panjang dengan empat tab: Ringkasan, Peserta, Kelas, dan Kartu PIN.
- Menampilkan ringkasan jumlah peserta/kelas dan peserta yang belum ditempatkan.
- Menambahkan gaya tab responsif untuk ponsel.
### Pending
- CI/build, uji browser, dan pemeriksaan cetak kartu setelah perubahan UI.

## [0.9.2-admin-ci-production-verified] — 2026-12-21
### Verified
- GitHub Actions run `50696165769` lulus pada TypeScript check dan production build.
- Deployment Vercel Production untuk commit `b366e7e487e16640ac51d94023abbe0f74261d6e` berstatus READY.
- Route `/admin` menyediakan pengelolaan akun dan kartu login cetak A6.
### Pending
- Pengujian browser oleh pemilik akun admin, akun pemain uji, cetak fisik, dan uji role non-admin.

## [0.9.1-admin-build-fix] — 2026-12-21
### Fixed
- Mengecualikan `supabase/functions` dari TypeScript check Next.js karena file Edge Function menggunakan runtime Deno dan di-typecheck oleh toolchain Supabase.
- Mempertahankan kode Edge Function dan deployment Supabase; hanya cakupan pemeriksaan TypeScript aplikasi yang diperbaiki.
### Pending verification
- CI dan deployment Production setelah perbaikan.
- Uji browser untuk halaman `/admin`, pembuatan akun, kartu login, reset password, dan akses role non-admin.

## [0.8.0-admin-player-management] — 2026-12-21
### Added
- Panel `/admin` kini menampilkan daftar pemain, formulir pembuatan akun, dan pengaturan ulang password.
- Menambahkan Supabase Edge Function `admin-player-management` dengan verifikasi JWT dan pemeriksaan role admin per request.
### Security
- Service-role key hanya digunakan dalam runtime Edge Function; tidak masuk ke source browser atau repository.
- Endpoint tidak menyediakan pendaftaran publik, pembuatan admin, perubahan role, atau penghapusan akun.
- Jika pembuatan profil gagal, Auth user baru dibatalkan.
### Verification
- Deployment Edge Function berstatus ACTIVE dengan `verify_jwt=true`.
- CI dan pengujian alur browser masih menunggu.

## [0.7.0-lounge-auth-profile] — 2026-12-20
### Changed
- Menyederhanakan `/lounge` menjadi ruang berkumpul dengan satu ajakan masuk, identitas visual, dan tautan ke demo Battle Arena.
- Memperjelas bahwa akun pemain disiapkan pengelola; pendaftaran mandiri ditutup karena akun admin pertama sudah tersedia.
- Menambahkan halaman `/register` informatif yang menjelaskan pendaftaran mandiri ditutup dan mengarahkan pengguna ke login.
- Menambahkan pengaturan nama tampilan dan avatar pada `/profile`.
### Security
- Memasangkan profil admin ke akun Auth pengelola yang sudah ada; tidak membuat akun admin kedua.
- Memberi hak update hanya untuk kolom `display_name`, `avatar_key`, dan `updated_at`, dengan policy kepemilikan berdasarkan `auth.uid()`. Username dan role tidak dapat diubah pemain.
- Database CBT dan repository CBT tidak disentuh; Vercel SSO tetap aktif.

## [0.6.0-universe-lounge] — 2026-12-20
### Added
- Menambahkan `/lounge` sebagai pusat masuk Grisan Universe dengan avatar Explorer, status pemain demo, pilihan dunia, misi awal, dan area komunitas.
- Battle Arena menjadi tujuan aktif yang membuka demo tantangan `/play`.
### Changed
- CTA homepage kini masuk ke Universe Lounge; arena bukan lagi halaman awal.
- Navigasi kembali dari demo arena menuju Lounge.
### Scope
- Adventure World, Koleksi, multiplayer, penyimpanan progres, dan avatar akun nyata masih tahap berikutnya.
- Tidak mengubah database Grisan, database CBT, atau repository CBT.
- Vercel SSO Protection tetap aktif.

# Catatan Perubahan

## [0.5.0-guest-play-demo] — 2026-12-20
### Added
- Mode tamu tanpa login melalui halaman `/play`.
- Demo kuis tiga pertanyaan dengan umpan balik, skor, hasil akhir, dan main ulang.
- Tombol utama homepage kini memulai permainan; login pemain tetap tersedia sebagai opsi.
### Security and scope
- Panel `/admin` tetap memerlukan autentikasi dan role admin.
- Progres demo tidak disimpan; database Grisan dan CBT tidak diubah.
- Vercel SSO Protection tetap aktif.
### Verification
- Menunggu hasil CI dan deployment Production.


## [0.1.3-preview-safety] — 2026-12-20
- Menambahkan `vercel.json` untuk menonaktifkan deployment otomatis dari branch `main`.
- Mengaktifkan Vercel SSO Protection untuk semua target deployment.
- Mencatat dan membatasi deployment Production yang sempat dipicu oleh sinkronisasi Git; tidak ada persetujuan peluncuran publik.


Ringkasan perubahan proyek yang terlihat oleh pengembang/pengguna. Detail teknis sesi dicatat di [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).

## [0.1.2-preview-setup] — 2026-12-20
- Menghubungkan proyek Vercel `mini-universe` dengan repository GitHub.
- Membuat branch `preview/initial` untuk memisahkan deployment pengujian dari branch produksi `main`.
- Membatalkan deployment pertama yang secara tidak terduga ditandai sebagai Production; tidak diteruskan.
- Membuat deployment dari branch `preview/initial` dengan target Preview.
- Deployment Preview berstatus READY; halaman utama mengembalikan HTTP 200 dan memuat konten beranda yang diharapkan.

## [0.1.1-foundation] — 2026-12-20
- Menambahkan fondasi Next.js App Router, React, TypeScript, dan Tailwind CSS.
- Menambahkan halaman awal Mini Universe dengan tampilan pengenalan konsep.
- Menambahkan workflow GitHub Actions untuk typecheck dan production build.
- Menambahkan panduan pengembangan tanpa Codespaces.
- CI berhasil menjalankan pemeriksaan TypeScript dan production build.

## [0.1.0-docs] — 2026-12-20
- Menetapkan README sebagai pintu masuk dokumentasi.
- Menambahkan Arsip Induk dan indeks dokumen.
- Menambahkan catatan keputusan awal, roadmap, arsitektur konseptual, database konseptual, keamanan, API, pengujian, dan masalah terbuka.
- Mencatat repository tetap Public untuk saat ini.
- Belum ada migrasi database atau fitur permainan.


## [Unreleased] — 20 Desember 2026
### Changed
- Penyegaran homepage pada branch `preview/initial` dengan tema ceria dan ramah anak, ilustrasi dunia berbasis CSS, palet pastel, kartu fitur berwarna, dan penyesuaian responsif.
- Arah visual awal didokumentasikan di Arsip Induk.


## [Unreleased] — 20 Desember 2026
### Changed
- Branding antarmuka dan metadata diubah menjadi **Grisan Universe**; nama repository tetap `mini-universe`.
- Menambahkan pemilih empat tema: Candy, Space, Jungle, dan Ocean.
### Pending
- Catatan ini telah diperbarui: aplikasi animasi sudah dikonfirmasi sebagai Rive; aset .riv, format/struktur animasi, dan pemeriksaan lisensi masih menunggu.


## [Unreleased] — 20 Desember 2026
### Changed
- Mengonfirmasi Rive (rive.app) sebagai kandidat platform animasi interaktif Grisan Universe.
- Memperbarui Arsip Induk dengan rencana runtime React, format .riv, state machine, dan pertimbangan paket/lisensi.
### Pending
- Belum memasang runtime atau menambahkan aset .riv; menunggu aset awal dan uji kompatibilitas dengan versi React proyek.


## [Unreleased] — 20 Desember 2026
### Changed
- Menetapkan CSS Animation + Lottie sebagai pendekatan animasi awal yang lebih sederhana.
- Menunda Rive dan tidak menjadikannya dependensi proyek saat ini.
- Mempertahankan Three.js sebagai teknologi dunia 3D untuk fase lanjutan.
### Notes
- Belum ada runtime Lottie atau aset animasi yang ditambahkan; integrasi menunggu kebutuhan konkret dan aset yang telah ditinjau.


## [Unreleased] — 20 Desember 2026
### Changed
- Menambahkan animasi CSS ringan pada bintang, awan, dan planet di ilustrasi homepage.
- Menghormati preferensi aksesibilitas `prefers-reduced-motion`.
- Memperluas GitHub Actions agar branch `preview/**` ikut menjalani typecheck dan production build.
### Notes
- Belum menambahkan dependensi animasi eksternal; Lottie tetap menunggu aset/kebutuhan pertama.
- GitHub Actions run #40 sukses (typecheck dan production build); deployment Vercel terbaru berstatus READY pada target Preview. Pemeriksaan visual manual masih diperlukan.


## [0.2.0-production-path] — 2026-12-20
### Changed
- Menyatukan homepage Grisan Universe, empat tema, dan animasi CSS dari branch pengembangan ke main.
- Mengubah strategi menjadi satu deployment langsung dari main ke Vercel Production.
- Menonaktifkan Preview deployment otomatis untuk menghindari deployment ganda.
- Mempertahankan Vercel SSO Protection untuk semua target; belum ada peluncuran publik.
- Menambahkan panduan operasional docs/DEPLOYMENT.md.
### Verification
- GitHub Actions run #54 sukses untuk TypeScript dan production build.
- Deployment Vercel target Production berstatus READY pada branch main.
- SSO tetap aktif; belum ada peluncuran publik.
- Preview deployment dinonaktifkan dan perubahan dokumentasi saja dikecualikan dari deployment Vercel.

## [0.3.0-foundation] — 2026-12-20
### Added
- Membuat proyek Supabase khusus Grisan Universe di Singapore.
- Membuat migration `create_game_profiles` dan mengaktifkan RLS serta policy kepemilikan profil.
- Menambahkan tipe TypeScript database dan helper Supabase SSR untuk browser, server, dan Next.js Proxy.
- Menambahkan URL dan publishable key sebagai environment variables Vercel untuk Production dan Development.
### Changed
- Memilih Supabase sebagai database utama Grisan Universe; tidak menggunakan ulang database CBT.
- Memperbaiki arsip deployment: Ignored Build Step telah dihapus dan perubahan dokumentasi saja dapat memicu Production deployment.
### Verification
- Proyek Supabase berstatus ACTIVE_HEALTHY; PostgreSQL 17.12.
- Tabel `public.game_profiles` terdeteksi dengan RLS aktif.
- Supabase Security, Performance, dan Health checks selesai tanpa temuan warning/critical.
- UI autentikasi dan provisioning akun pemain belum dibuat.

### Verification update
- Commit `4d63b675edefb1a6fd6f8e76a1facc8a80542147` pada main terverifikasi.
- GitHub Actions run #56 sukses untuk instalasi dependensi, TypeScript check, dan production build.
- Deployment Vercel Production `dpl_8tAU6xVieG31bxMAwhWP5366zeSp` berstatus READY; SSO tetap aktif.

## [0.4.0-player-login-foundation] — 2026-12-20
### Added
- Halaman login pemain menggunakan kode pemain dan password.
- Pemetaan server-side dari kode pemain ke identifier internal Supabase Auth pada domain `.invalid`, sehingga siswa tidak perlu email pribadi.
- Halaman profil dasar yang membaca data hanya untuk pengguna yang sedang login.
- Logout melalui Server Action.
### Security
- Tidak ada pendaftaran mandiri.
- Pesan kredensial gagal dibuat generik.
- Password tidak disimpan pada tabel profil.
### Pending
- Provisioning akun pemain oleh admin/pengelola.
- Pembuatan akun uji dan verifikasi login/logout nyata.
- Panel admin dan reset password terkelola.

## [0.4.1-profile-access-hardening] — 2026-12-20
### Changed
- Membatasi `game_profiles` menjadi baca-saja bagi pemain; insert/update/delete hanya melalui pengelola.
- Mencabut privilege anon pada tabel profil.
- Menetapkan halaman profil sebagai dynamic rendering agar sesi diverifikasi pada request, bukan static prerender.
### Verification
- GitHub Actions run #61 sukses: TypeScript check dan production build.
- Deployment Vercel Production `dpl_9nLrX3KcLDg498b3JA2TLSaB6xgR` berstatus READY; SSO tetap aktif.
- Verifikasi privilege: authenticated SELECT=true, INSERT/UPDATE=false; anon SELECT=false; RLS aktif.
- Login nyata belum diuji karena akun uji belum dibuat.


## [0.4.2-admin-role-foundation] — 2026-12-20
### Added
- Kolom role `player/admin` pada profil dengan default `player`.
- Route `/admin` dengan pemeriksaan sesi dan role di server.
- Tautan panel pengelola hanya ditampilkan pada profil ber-role admin.
- Panduan bootstrap akun pengelola pertama.
### Security
- Hak tulis profil tetap dicabut dari anon/authenticated; role tidak dapat diubah oleh pemain.
### Verification
- GitHub Actions run #64 sukses untuk TypeScript dan production build setelah tipe database digenerasi ulang.
- Deployment Vercel Production `dpl_5S6oPY9oLNtou6xYLNqtUQDaeGrg` berstatus READY.
### Pending
- Bootstrap akun admin pertama, verifikasi login nyata, dan Edge Function terproteksi untuk provisioning/reset akun pemain.


## [0.4.3-first-admin-provisioned] — 2026-12-20
### Changed
- Membuat akun Auth pengelola pertama melalui Supabase Dashboard.
- Memasangkan profil `admin` dengan UUID Auth yang sama.
### Verification
- Email Auth terkonfirmasi dan join Auth–profil menunjukkan `role=admin`.
- Password dan UUID tidak disimpan dalam arsip.
### Pending
- Uji login/logout melalui browser dan akses panel admin.
- Provisioning akun pemain dan reset password masih membutuhkan fungsi server/Edge Function terproteksi.

## [0.9.0-printable-login-cards] — 2026-12-21
### Added
- Password sementara acak dibuat otomatis saat akun pemain dibuat atau di-reset.
- Kartu login pemain dapat dicetak dari panel admin dan disalin untuk penyerahan pribadi.
- Daftar pemain menyediakan pintasan memilih akun untuk reset password.
### Security
- Password plaintext hanya dikembalikan satu kali ke admin yang terautentikasi; tidak disimpan ke database, daftar pemain, atau log.
- Reset mengganti password lama; kartu sebelumnya tidak berlaku.
### Verification
- Supabase Edge Function versi 3 aktif dengan JWT verification tetap aktif.
- CI run `50697188675` sukses; deployment Production `dpl_22AQTVbtEBA3LmbVcsDASGVGMAUw` READY.
- CI run `50697188675` sukses untuk TypeScript check dan production build.
- Deployment Vercel Production `dpl_22AQTVbtEBA3LmbVcsDASGVGMAUw` berstatus READY.


## [0.9.1-admin-bulk-players] — 2026-12-21
### Fixed
- Memperbaiki pembacaan token Authorization di Edge Function: token dipotong dengan pemeriksaan awalan Bearer yang eksplisit, bukan regex yang sebelumnya mempertahankan teks "Bearer " sehingga validasi Auth gagal.
### Added
- Formulir input massal hingga 100 pemain dengan format satu baris: kode_pemain | Nama Lengkap.
- Pembuatan akun berjalan per baris; kode duplikat atau baris tidak valid dilaporkan tanpa membatalkan baris lain.
- Kartu login hasil bulk dapat dicetak sekaligus pada lembar A4 dan disalin dalam satu tindakan.
- Daftar pemain dilengkapi pencarian dan pemilihan akun untuk reset password.
### Security
- Token pengguna tetap diverifikasi dengan Supabase Auth; role admin tetap diperiksa dari tabel game_profiles pada setiap permintaan.
- Password acak tetap hanya dikembalikan satu kali dan tidak disimpan di database atau arsip.
### Verification
- Edge Function versi 3 berhasil dideploy dan berstatus ACTIVE; pengujian browser/CI masih perlu diverifikasi.


## [0.9.4-classes-and-player-records] — 21 Desember 2026
### Added
- Pengelolaan nama sekolah dan kelas pada panel admin; akun dapat dibuat massal ke kelas pilihan.
- Pemindahan kelas pemain melalui daftar pemain.
- Profil menampilkan kelas, total poin, dan riwayat event poin pribadi.
- Database memiliki ledger poin append-only untuk rekam jejak per akun dan dasar peringkat.
- PIN siswa acak 8 digit untuk pembuatan/reset akun; password admin tetap tidak berubah.
### Notes
- Peringkat kelas, global, dan sekolah belum ditampilkan karena game belum menghasilkan event poin. Skema data telah disiapkan agar peringkat dapat dihitung dari ledger yang sama.
- Setiap siswa tetap perlu akun sendiri supaya data evaluasi tidak bercampur.


### Verifikasi build kelas dan rekam poin
- Vercel Production deployment `dpl_24HaJ2g6ck2D5tApoGeQLrhGvvxw` pada commit `35b036440c32cce5d3512576f0a76efc36e2ad90` berstatus READY.
- TypeScript check, kompilasi Next.js, dan pembuatan halaman produksi lulus pada build Vercel.
- GitHub Actions untuk commit sebelumnya dibatalkan saat ada commit baru; deployment Production menjadi verifikasi build terakhir.


## [0.9.5-admin-jsx-fix] — 2026-12-21
### Fixed
- Memperbaiki pemisah baris JSX pada pusat pengelolaan admin agar lolos parsing TypeScript.
### Verification
- Workflow untuk commit sebelumnya gagal pada tahap TypeScript; commit perbaikan menunggu workflow baru. Production build belum dinyatakan lulus.


## [0.9.6-admin-tabs-jsx] — 2026-12-21
### Fixed
- Menuntaskan pemisah JSX antartab dan penutup kondisi tab Kartu PIN yang belum lengkap.
### Verification
- Menunggu CI untuk commit perbaikan terakhir.


## [0.9.7-player-name-edit] — 2026-12-21
### Added
- Tombol Edit nama pada daftar peserta admin.
- Aksi Edge Function terotorisasi untuk mengubah nama tampilan pemain.
### Security
- Aksi memvalidasi JWT dan role admin, kode pemain, serta panjang nama; tidak memberi akses update langsung ke browser.
- Kode login, PIN, kelas, dan riwayat poin tidak berubah.
### Verification
- Edge Function versi 5 ACTIVE. CI/deployment untuk perubahan UI masih menunggu.


## [0.10.0-math-racing-lounge] — 21 Desember 2026
### Added
- Game `/racing` solo: 8 ronde soal acak perkalian dan pembagian dasar 1–10, hasil maksimal 100.
- Sistem BOOST sederhana: jawaban benar memberi boost yang dipengaruhi kecepatan respons; jawaban salah tidak memberi boost.
- Lounge diperbarui dengan ilustrasi hub sosial 3D-style, avatar, portal, dan destinasi permainan.
### Changed
- Menggunakan CSS ringan dan responsif; tidak menambahkan library 3D eksternal.
### Limitations
- Belum multiplayer, belum WebGL/Three.js, belum menyimpan skor atau event poin.
- Soal matematika lokal bukan bank soal CBT; integrasi CBT tetap menunggu endpoint baca khusus yang aman.
### Verification
- CI untuk commit fitur ini menunggu.


## [0.11.0-server-racing] — 21 Desember 2026
### Added
- Tabel privat `racing_attempts` untuk status permainan server-side.
- Edge Function `racing-game` untuk membuat soal, memeriksa jawaban, menghitung boost, dan memberi poin dengan idempotency key.
### Changed
- `/racing` sekarang memerlukan login pemain dan menampilkan hasil yang diverifikasi server.
- Skor akhir dicatat ke `player_point_events`: 10 poin per jawaban benar + bonus kecepatan berdasarkan boost.
### Security
- Jawaban benar tidak dikirim ke browser.
- Tabel attempt tidak dapat dibaca/ditulis oleh anon atau authenticated; service role hanya di Edge Function.
- Edge Function mewajibkan JWT dan role pemain.
### Verification
- CI terbaru untuk perubahan server-side menunggu.
- Tidak ada deployment Production yang diklaim.


## [0.11.1-ci-build-fix] — 21 Desember 2026
### Fixed
- Memperbaiki pemisah baris literal pada halaman Racing.
- Menambahkan placeholder Supabase khusus runner CI agar prerender build dapat berjalan tanpa kredensial proyek.
- Perubahan docs saja tidak lagi membatalkan workflow CI.
### Verification
- TypeScript check lulus pada commit perbaikan Racing.
- Production build untuk commit tersebut mengungkap kebutuhan environment saat prerender; hasil run setelah penyesuaian workflow masih menunggu.


### Verification update — 21 Desember 2026
- GitHub Actions run `50736469305` berhasil penuh: TypeScript check dan production build lulus.
- Vercel Production belum diperbarui; SSO tetap aktif.


## [0.12.0-player-leaderboard] — 21 Desember 2026
### Added
- Halaman `/leaderboard` dengan peringkat Global, Kelas saya, dan Sekolah saya.
- Portal Papan Peringkat pada Lounge.
- Edge Function `leaderboard` untuk agregasi poin dari ledger dengan verifikasi JWT dan role pemain.
### Security
- Respons hanya memuat nama tampilan, kelas/sekolah, poin, dan peringkat; tidak mengekspos kode pemain, UUID, PIN, email internal, atau jawaban benar.
### Verification
- Edge Function aktif versi 2 dengan JWT verification.
- CI run `50736870155` lulus untuk TypeScript check dan production build; uji browser menunggu akun pemain nyata.

### Verification update — 21 Desember 2026
- GitHub Actions run `50736870155` sukses penuh: TypeScript check dan production build.
- Edge Function `leaderboard` versi 2 ACTIVE dengan JWT verification.
- Uji browser masih menunggu akun pemain nyata; Vercel Production belum diubah.


## [0.12.1-admin-play-access] — 21 Desember 2026
### Added
- Admin dapat bermain Grisan Racing tanpa berganti akun.
- Admin dapat melihat leaderboard dan ikut daftar global.
### Security
- Admin tetap role admin; tidak ada pergantian role atau impersonasi.
- Attempt dan reward menggunakan identitas akun admin sendiri.
- JWT verification tetap aktif untuk kedua Edge Functions.
### Deployment
- `racing-game` v3 ACTIVE.
- `leaderboard` v3 ACTIVE.
- CI UI dan deployment Vercel masih perlu diverifikasi.

### Verification update — admin-play
- GitHub Actions run `50738464484` sukses untuk TypeScript check dan production build.
- Profil admin tersedia dan role tetap `admin`; belum memiliki class assignment.
- Supabase Edge Functions `racing-game` v3 dan `leaderboard` v3 ACTIVE, JWT verification aktif.
- UI belum tersedia di Production karena belum ada deployment Vercel.


## 21 Desember 2026
- Added separate Total Points and Grisan Racing leaderboards.
- Racing rankings use each account's best completed attempt: accuracy first, then BOOST points, then total elapsed time.
- Deployed leaderboard Edge Function v4 with JWT verification enabled.
- Vercel Production release is currently blocked by the daily deployment API quota (HTTP 402); SSO remains enabled.


## [0.13.0-threejs-scenes] — 21 Desember 2026
### Added
- Dependency Three.js untuk rendering 3D WebGL.
- Scene Lounge low-poly: pulau, pepohonan, portal, avatar, bangku, awan bergerak, dan idle animation.
- Scene Racing 3D: lintasan melingkar, kart low-poly, pengemudi, roda berputar, dan animasi yang kecepatannya dipengaruhi BOOST.
### Changed
- Mengganti mockup CSS 3D pada Lounge dan Racing dengan scene Three.js.
- Mempertahankan soal, login, validasi jawaban server, poin, dan leaderboard yang sudah ada.
### Performance and fallback
- Pixel ratio maksimum 1.5, shadow map nonaktif, reduced-motion dihormati, dan resource WebGL dibersihkan saat komponen dilepas.
- Fallback teks ditampilkan bila WebGL tidak tersedia; UI soal tetap HTML.
### Verification
- CI, uji perangkat mobile, dan deployment Production menunggu verifikasi.


## 21 Desember 2026
- Game pertama diubah dari Grisan Racing menjadi **Dikejar Buto Ijo**.
- Scene Three.js runner hutan tiga lajur, karakter petualang, Buto Ijo, rintangan, koin, dan BOOST hoverboard.
- Lima soal perkalian dengan pemilihan tingkat kelas 3–6; pembuatan dan validasi soal tetap di Edge Function.


## 21 Desember 2026 — sinkronisasi repository
- Memperbarui identitas repository resmi menjadi `heins14/grisan-universe`.
- Memperbarui tautan CI dan tautan repository pada README.
- Integrasi Vercel dikonfirmasi menunjuk ke project `grisan-universe` dan repository baru.
- Commit README `6606d20` dan pembaruan arsip `229e152` berhasil melalui deployment Production READY. Deployment terakhir `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` memakai repository `heins14/grisan-universe` / `main`.


## 21 Desember 2026 — verifikasi Production
- Deployment Production `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` READY dari commit `229e152`.
- Build Next.js, TypeScript, dan prerender halaman berhasil.
- SSO Protection aktif; alias domain lama masih dipertahankan.


## 21 Desember 2026
- Memperbaiki tombol “Coba lagi” pada `/leaderboard`: sekarang memicu pemuatan ulang data, sesi, dan permintaan Edge Function, bukan mengatur ulang state yang sama.
- Tidak mengubah database, Edge Function, aturan skor, atau integrasi CBT.
- Pemeriksaan CI untuk commit perbaikan masih menunggu hasil.

- GitHub Actions run `50769624582` lulus untuk perbaikan retry; belum ada deployment Production baru untuk commit tersebut.

- Menyamakan sumber Edge Function `racing-game` di GitHub dengan versi 6 yang sudah aktif di Supabase: lima soal per sesi, rentang perkalian sesuai kelas 3–6, dan status attempt `failed` saat pemain kehabisan nyawa. Tidak ada deploy ulang fungsi karena versi aktif sudah memuat perilaku tersebut.

- Vercel Production deployment `dpl_9BDVjpA6KvAC1bGZjbcEdeiLMvK3` READY untuk commit sinkronisasi `c33d3ff`. Langkah TypeScript check dan production build pada GitHub Actions run `50771100110` sukses; status workflow keseluruhan masih tertahan pada cleanup runner.


## 21 Desember 2026 — Rebuild Lounge
- Lounge lama berbentuk landing page/kumpulan kartu dihapus dari route utama.
- Lounge baru berupa fullscreen online waiting room dengan scene 3D, daftar pemain realtime, dan tombol mulai.
- Avatar dekoratif yang bukan pemain sungguhan dihapus.
- Uji koneksi Realtime, build, dan deployment masih pending.


## 21 Desember 2026 — Lounge 3D online
- Menampilkan pemain yang benar-benar online sebagai avatar 3D sederhana di scene.
- Menghubungkan Supabase Realtime Presence ke komponen Three.js.
- Menghapus judul dekoratif dan sapaan yang tidak diperlukan; satu CTA tetap menjadi aksi utama.
- CI untuk pembersihan placeholder sebelumnya sukses (run 50774626213); CI avatar terbaru dan deployment Production menunggu verifikasi.


## Koreksi verifikasi Lounge — 21 Desember 2026
CI GitHub Actions run `50775351350` untuk commit avatar 3D `2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0` selesai **SUCCESS**; langkah TypeScript check dan production build keduanya lulus. Deployment Production yang saat ini tercatat READY adalah `dpl_72fo1UBzeVbkJfrBAM7th4yQ7eTM`, tetapi source SHA-nya `c65c9af732ed791c3ff6cc7c186e032abf79891c` (versi waiting room Presence sebelum avatar 3D). Belum ada deployment untuk SHA avatar terbaru `2f5a7e4`; karena itu avatar 3D belum boleh dinyatakan tayang. Tidak membuat deployment manual. SSO tetap aktif.

## 21 Desember 2026 — Lounge game-first
- Menambahkan avatar lokal yang dapat bergerak di pulau Lounge menggunakan keyboard.
- Menambahkan aktivasi portal balapan berdasarkan kedekatan pemain dan tombol E/ketukan.
- Menghapus panel daftar pemain dari scene dan menggantinya dengan kontrol gerak sentuh minimal.
- Mempertahankan Supabase Presence dan indikator jumlah pemain online.
- Status: kode tersimpan di `main`; CI dan deployment belum terverifikasi. Vercel melaporkan batas build rate.

## 21 Desember 2026 — Racing game-first
- Menjadikan Racing fullscreen dari layar mulai hingga hasil; dunia 3D menjadi latar utama dan pertanyaan berada dalam overlay.
- Mengurangi teks dan navigasi yang memberi kesan website sekolah.
- Mengganti generator soal server dari perkalian saja menjadi campuran perkalian dan pembagian dengan hasil bilangan bulat.
- Supabase Edge Function racing-game versi 7 ACTIVE; validasi jawaban, boost, lima ronde, dan pencatatan poin server tetap dipertahankan.
- GitHub Actions run 50777211870 SUCCESS (TypeScript + production build).
- Vercel Production dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR READY untuk commit dbe84a8; CSS dan server source terbaru masih menunggu deployment akibat build rate limit.

## 21 Desember 2026 — Pintu masuk Game World
- Route root / sekarang langsung mengarahkan pemain ke Lounge 3D.
- Landing page pemasaran dengan katalog fitur/kartu dihapus dari jalur utama.
- Metadata aplikasi diperbarui menjadi Grisan Universe — Game World.


## [Unreleased] — 2026-12-21 — Racing usability pass
### Changed
- Meningkatkan kecepatan runner dasar dan respons BOOST.
- Memperpanjang lintasan dan marka, serta memberi jarak gerbang kuis yang lebih wajar.
- Memindahkan panel kuis ke kanan atas dan menghilangkan backdrop yang menutupi lintasan.
- Memperjelas HUD dengan kontras lebih tinggi, teks lebih besar, dan tata letak responsif.
### Verification
- GitHub Actions run 50845115630 SUCCESS untuk commit kode 52698efb31e206ca85b43acb7f5538b2ba53696b (TypeScript check dan production build).
- Vercel Production deployment dpl_G9VD4NN22ESvS8cSpnGJHxu2ipk2 READY untuk commit kode tersebut.
- Deployment Production dokumentasi b6b2320dc4be03f7c9492e07342a962c9ee8ff51 juga READY dan membawa source kode yang sama.
- Uji visual desktop/ponsel dan pengujian alur lima gerbang sampai finish masih diperlukan.


### Racing — obstacle & coin pattern
- Mengganti susunan rintangan acak dengan pola satu rintangan per baris pada jarak konsisten.
- Mengatur koin menjadi jalur kelompok yang lebih mudah dibaca dan dikumpulkan.
- Memperlebar jendela deteksi koin agar pengambilan tidak menuntut posisi yang terlalu presisi.

- Mengganti rintangan cabang melintang yang tampak seperti palang dengan hewan hutan bergaya kura-kura/landak.


## [Unreleased] — Racing gate & responsive layout
### Fixed
- Gerbang kuis berhenti bersama dunia saat panel soal membuka, lalu bergerak kembali setelah pemain menekan lanjut.
- Kamera 3D menyesuaikan layar portrait, normal, dan lebar.
- Panel kuis dipusatkan untuk desktop dan diperbesar untuk ponsel; pilihan jawaban lebih mudah disentuh.
### Verification
- CI dan Production deployment menunggu verifikasi. Uji visual browser laptop/ponsel belum dilakukan.


### Racing — lintasan yang lebih adil
- Koin didaur ulang pada jalur lajur asalnya agar pola pengambilan tidak bergeser acak.
- Rintangan awal dan rintangan hasil respawn menjaga zona bebas di sekitar gerbang kuis.
- Bersama perbaikan sebelumnya, gerbang yang sudah memicu soal tetap bergerak keluar layar, kamera mengikuti rasio layar, dan panel kuis menyesuaikan desktop/ponsel.
- CI dan Production deployment untuk perubahan terakhir menunggu verifikasi.

- Jalur koin juga diberi zona aman di sekitar portal kuis: kelompok awal tidak lagi bertumpuk pada gerbang pertama dan respawn melewati area gerbang yang belum dilewati.


### Verification update — Racing gate & responsive pass
- GitHub Actions run `50848290356` SUCCESS pada commit `bf7b646bfa3357e17c351d9f11d2d2b9e5eb2254` (TypeScript check + production build).
- Deployment Production untuk commit terbaru belum ditemukan pada pemeriksaan; deployment READY terakhir masih menggunakan commit `4aa05f4`.
- Uji visual desktop/ponsel dan permainan penuh masih diperlukan.


### Release status — 21 Desember 2026
- GitHub Actions run `50848290356` SUCCESS pada source terbaru `bf7b646`.
- Vercel menolak deployment commit tersebut karena batas deployment harian (`retry in 24 hours`), bukan karena SSO atau build error.
- Source tetap tersimpan di branch `main`; Production sementara masih menggunakan commit `4aa05f4`.


## [Unreleased] — Dikejar Macan HTML fidelity pass (2026-12-21)
### Fixed
- Menyelaraskan kecepatan runner (18) dan BOOST (+9) dengan referensi HTML.
- Menempatkan lima gerbang pada jarak 82 + interval 216 unit; gerbang berhenti bersama dunia saat kuis terbuka dan bergerak lagi setelah lanjut.
- Mengembalikan macan kartun sebagai pengejar; menyelaraskan ukuran gerbang kuis dan finish.
- Finish gate kini memakai spanduk, garis checker, dan palang yang hanya muncul di garis akhir.
- Rintangan berjarak lebih teratur; kelompok koin tetap berada di jalur lajur masing-masing.
- CSS panel kuis dikonsolidasikan: modal tengah, backdrop, layout desktop/ponsel, dan kontrol sentuh kanan bawah.
- Jalan lebih lebar dan kamera menyesuaikan rasio layar.
### Verification
- GitHub Actions #311 (50851960002) SUCCESS pada commit c1a33db (TypeScript + production build).
- Production deployment commit referensi HTML 318e9ea READY (dpl_HauCd2k2SoBajk17bqKoE7ihYpHX).
- Deployment commit kode terbaru c1a33db mendapat HTTP 402 api-deployments-free-per-day (>100 deployment harian; retry 24 jam). Belum tayang.
- Uji visual desktop/ponsel dan gameplay penuh belum dilakukan.


### Racing — koreksi lintasan akhir
- Rintangan awal tidak lagi berada terlalu dekat dengan portal pertama; pola batu, semak, dan hewan hutan mengikuti jenis rintangan di HTML.
- Garis finish ditempatkan 85 unit setelah gerbang kuis kelima agar pemain masih memiliki segmen lari setelah menjawab soal terakhir.
- CI run #313 SUCCESS untuk commit eac6784 (TypeScript + production build).


### Racing — CSS consolidation and branding
- Menghapus CSS fullscreen/modal Racing yang bertumpuk dan menyatukan aturan desktop/ponsel menjadi satu blok.
- Memperbarui README, judul, dan ikon layar awal agar konsisten memakai Dikejar Macan.


### Racing — model macan dan verifikasi terakhir
- Model macan mengikuti geometri createTiger dari HTML referensi (termasuk empat kaki, belang, wajah, dan ekor).
- Kesalahan TypeScript karena nama variabel head ganda diperbaiki.
- GitHub Actions run #318 SUCCESS pada commit 9bb6e43 (TypeScript + production build).
- Vercel Hobby membatasi 100 deployment/24 jam menurut dokumentasi resmi; Production saat ini masih commit referensi HTML 318e9ea, belum memuat kode terbaru.
