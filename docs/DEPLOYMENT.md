# Panduan Deployment Grisan Universe

## Tujuan
Menggunakan satu jalur deployment langsung ke Vercel Production agar setiap rilis tidak perlu membuat Preview lalu Production untuk perubahan yang sama.

## Jalur resmi
1. Kode dan dokumentasi disiapkan pada branch kerja.
2. Periksa diff dan pastikan perubahan memang siap masuk rilis.
3. Masukkan perubahan yang disetujui ke branch main.
4. GitHub Actions menjalankan TypeScript check dan production build.
5. Vercel membuat satu deployment Production dari main.
6. Periksa status deployment, commit, dan log build sebelum menyatakan rilis selesai.

## Pengaturan
- Repository: heins14/grisan-universe.
- Branch Production: main.
- Vercel project: grisan-universe.
- Project ID: prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG.
- Preview deployment otomatis: dinonaktifkan.
- Vercel SSO Protection: aktif untuk semua target.
- Domain khusus: belum ditetapkan.
- Repository CBT: tidak terhubung ke deployment ini dan tidak boleh diubah.

## Batas akses dan peluncuran publik
Target Production adalah lingkungan deployment, bukan otomatis berarti akses publik. SSO Protection tetap dipertahankan sehingga pengunjung perlu autentikasi tim Vercel. Jangan mengubah SSO menjadi terbuka atau menambahkan domain publik tanpa persetujuan eksplisit terpisah.
Website saat ini masih berada pada tahap fondasi. Homepage, proyek database Supabase, tabel profil dasar, helper koneksi, dan konfigurasi environment sudah tersedia. UI login/profil, provisioning akun pemain, permainan, integrasi CBT, kebijakan privasi, dan moderasi belum selesai. Deployment Production tidak boleh digambarkan sebagai produk permainan yang sudah lengkap.

## Hemat kuota dan disiplin rilis
- Hindari push kecil berulang ke main; gabungkan perubahan terkait menjadi satu commit rilis.
- Branch kerja tidak menghasilkan Preview deployment karena Preview dinonaktifkan pada proyek.
- GitHub Actions tetap digunakan untuk pemeriksaan kode; ia bukan deployment Vercel.
- Setiap commit pada main, termasuk perubahan dokumentasi saja, dapat memicu deployment Production. Gabungkan pembaruan arsip dengan perubahan kode dalam commit yang sama bila memungkinkan.
- Jangan mengandalkan Ignored Build Step untuk menghemat kuota; konfigurasi tersebut telah dihapus.
- Jangan menambahkan service atau database sebelum kebutuhan dan biaya diperiksa.

## Pemulihan
Jika deployment Production gagal, baca build log dan perbaiki sumber pada branch kerja. Jika rilis berhasil tetapi menimbulkan gangguan, gunakan fitur rollback Vercel ke deployment Production terakhir yang diketahui baik. Catat ID deployment, commit, alasan rollback, dan tindak lanjut pada DEVELOPMENT_LOG.md.

## Riwayat
- 20 Desember 2026: koreksi operasional. Ignored Build Step sudah dihapus; commit dokumentasi saja sebelumnya tetap memicu deployment Production. Pembaruan arsip dan kode harus digabung dalam satu commit rilis bila memungkinkan.
- 20 Desember 2026: strategi awal Preview dipakai untuk pengujian, kemudian diganti atas persetujuan pengguna menjadi Production-first untuk menghindari deployment ganda. Commit `bbc8d9c` telah terdeploy READY di Production; CI run #54 sukses; SSO tetap aktif.

## Status Grisan Racing — 21 Desember 2026
- Supabase migration `20261221012000_create_private_racing_attempts` berhasil diterapkan dan privilege/RLS telah diverifikasi.
- Edge Function `racing-game` aktif versi 2, `verify_jwt=true`.
- CI run `50733746260` dibatalkan runner pada setup Node sebelum TypeScript/build berjalan; belum ada hasil CI final untuk UI terbaru.
- Tidak ada deployment Vercel untuk commit `b7d97f98d517abf8979bf6400c6626f15a11eb6a`; Production tidak diubah dan SSO tetap aktif.
- Uji permainan nyata menunggu akun pemain yang memang akan digunakan; tidak membuat akun uji.

## Pembaruan CI Racing — 21 Desember 2026
- Commit perbaikan sintaks Racing: `c3290abebb955d839f19b4de23b043a2e72d321d`.
- TypeScript check lulus; production build gagal pada prerender `/racing` karena environment Supabase tidak tersedia di runner CI.
- Workflow diperbarui dengan placeholder khusus CI dan trigger `paths-ignore` untuk docs pada commit `08e70929e7440549abf58a5a5661d3a6a9675728`.
- GitHub Actions run `50736469305` selesai success: TypeScript check dan production build lulus.
- Vercel Production tidak diubah; SSO Protection tetap aktif.

- Status setelah CI: kode lulus build, tetapi belum dinyatakan terdeploy. Vercel Production tidak diubah dan SSO Protection tetap aktif.


## Papan peringkat — 21 Desember 2026
- Supabase Edge Function `leaderboard` dideploy versi 2, ACTIVE, `verify_jwt=true`.
- Halaman dan portal Lounge telah ditambahkan pada branch main.
- GitHub Actions run `50736870155` sukses; Vercel Production belum diubah.
- SSO Protection tetap aktif.

**Verifikasi lanjutan:** GitHub Actions run `50736870155` sukses untuk TypeScript check dan production build. Edge Function leaderboard versi 2 aktif. Belum ada deployment Vercel baru; SSO Protection tetap aktif.


## Admin play access — 21 Desember 2026
- Edge Function `racing-game` versi 3 ACTIVE, `verify_jwt=true`.
- Edge Function `leaderboard` versi 3 ACTIVE, `verify_jwt=true`.
- Kedua fungsi memverifikasi role admin/player dari profil database.
- CI UI dan deployment Vercel untuk commit terbaru masih perlu diverifikasi. SSO Protection tidak diubah.

**Verifikasi admin-play:** CI run `50738464484` sukses; fungsi Supabase `racing-game` v3 dan `leaderboard` v3 ACTIVE dengan `verify_jwt=true`. Belum ada deployment Vercel untuk commit UI; SSO tetap aktif.


## Rilis admin-play dan leaderboard mode — 21 Desember 2026
- Persetujuan pengguna untuk deployment Production telah diberikan.
- Percobaan deployment commit UI sebelumnya ditolak Vercel dengan HTTP 402 `api-deployments-free-per-day`; kuota API deployment harian telah terpakai. Tidak ada perubahan paket, project setting, atau SSO.
- CLI fallback tidak dapat digunakan karena tidak ada sandbox/session kerja yang aktif; tidak dibuat sandbox baru agar tidak menambah biaya.
- Kode UI terbaru untuk leaderboard per game telah masuk `main`; Edge Function `leaderboard` versi 4 ACTIVE dengan JWT verification.
- Deployment Production perlu dicoba kembali setelah batas harian Vercel pulih. SSO Protection tetap aktif untuk semua target.


**Pembaruan status rilis — 21 Desember 2026:** GitHub Actions run `50739174474` sukses untuk perubahan leaderboard multi-mode. Edge Function `leaderboard` v4 aktif. Vercel API menolak pembuatan deployment baru karena batas harian `api-deployments-free-per-day` (HTTP 402). Deployment Production READY yang terakhir memakai commit `0a054e1373b25344c0bb98db2a23d16cc7dbe2cd`, sehingga tidak mencakup UI admin-play/leaderboard multi-mode terbaru. Tidak ada deployment baru yang berhasil dibuat; SSO Protection tetap aktif.


## Migrasi Three.js — 21 Desember 2026
- Dependency `three` dan scene WebGL Lounge/Racing sudah masuk branch `main`.
- Deployment Production belum diverifikasi untuk commit Three.js. Sebelumnya Vercel API menolak deployment karena kuota harian; periksa ulang status deployment sebelum menyatakan rilis.
- Tidak mengubah SSO Protection, environment variables, project setting, atau domain.
- CI TypeScript/build dan uji browser/perangkat masih menjadi gerbang sebelum menyatakan visual 3D stabil.


**Status migrasi Three.js — 21 Desember 2026:** GitHub Actions run `50755270741` sukses (TypeScript check dan production build). Percobaan Vercel Production untuk commit `697692522cc5a2b5ad618bba370ae7c56cfd6012` ditolak HTTP 402 `api-deployments-free-per-day`, dengan batas retry 86400 detik. Deployment build sebelumnya `dpl_G9aSdhEDc4BhQMfoqLCtoCgQMwHU` berstatus ERROR karena kekurangan deklarasi tipe Three.js dan urutan inisialisasi Racing; keduanya telah diperbaiki dan CI terbaru lulus. Belum ada deployment READY untuk kode Three.js; SSO tetap aktif dan tidak ada pengaturan paket/project yang diubah.


## Audit deployment ulang — 21 Desember 2026
Pemeriksaan langsung pada akun Vercel mengonfirmasi:
- Tim pemilik project: `heins14-6684`, paket **Hobby**; tidak ada tim lain pada koneksi Vercel yang tersedia.
- Project `grisan-universe` benar terhubung ke repository `heins14/grisan-universe`, branch produksi `main`.
- `vercel.json` mengatur `git.deploymentEnabled.main = true`; Git deployment untuk main aktif. Preview otomatis tetap dinonaktifkan pada konfigurasi project.
- SSO Protection aktif untuk semua deployment. Tidak diubah.
- Deployment Production READY terakhir yang terverifikasi masih memakai commit `0a054e1373b25344c0bb98db2a23d16cc7dbe2cd`. Commit Three.js belum READY di Production.
- GitHub Actions run `50755270741` lulus untuk TypeScript check dan production build pada commit kode Three.js `eddf6247f78ebf43b2d0afba3b18a3526b98d46a`.

### Penjelasan batas deployment
Ini **bukan larangan khusus untuk Production** dan bukan masalah domain. Namun paket Hobby memang memiliki batas resmi Vercel **100 deployment dalam 24 jam** (serta batas build per jam). REST API mengembalikan HTTP 402 `api-deployments-free-per-day` ketika batas tersebut tercapai. Batas ini berlaku pada pembuatan deployment; mengganti jalur ke CLI atau membuat deployment dari Git reference bukan cara yang sah untuk melewatinya. Rujukan: https://vercel.com/docs/limits dan https://vercel.com/docs/git.
 
### Perbaikan proses rilis
- Penyebab operasional yang perlu dihindari: perubahan file satu per satu langsung ke `main` menghasilkan banyak commit/pemicu deployment terpisah, termasuk saat source masih berada pada kondisi antara.
- Mulai sekarang, kumpulkan perubahan kode dan arsip terkait, jalankan CI, lalu kirim sebagai **satu commit rilis** ke `main`. Jangan membuat deployment uji berulang.
- Setelah jendela batas 24 jam pulih, periksa deployment Git dari commit `main` terbaru. Jika webhook tidak membuat deployment, gunakan jalur Git deployment resmi dari dashboard untuk commit tersebut; tetap satu deployment Production, bukan Preview.
- Jangan membuat tim/proyek Vercel tambahan, mengganti paket, mengubah SSO, atau mengubah pengaturan keamanan sebagai jalan pintas.
- Deployment baru belum dibuat pada audit ini karena Vercel masih menyatakan batas harian aktif. Jangan menyebut versi Three.js sudah live sampai ada deployment berstatus READY dan URL Production diverifikasi.


### Hasil rilis melalui Git — 21 Desember 2026
- Setelah audit, jalur deployment Git yang terhubung ke repository menerima commit `f04458788e99b5abd45f5ae0235bf045e544d9ca` dan berhasil menyelesaikan Production deployment `dpl_8DURKDqoXkCk1CRcyjkV7niHPLxc` dengan status **READY**.
- Build Vercel sukses: instalasi dependency, kompilasi Next.js, TypeScript, pembuatan halaman statis, dan output deployment selesai.
- Deployment berasal dari branch `main`; alias Production terpasang pada `https://mini-universe.vercel.app`.
- Karena commit tersebut dibuat di atas source Three.js yang sudah berada di `main`, hasil Production memuat scene Three.js Lounge dan Racing, serta leaderboard multi-mode.
- Kesimpulan operasional: gunakan integrasi Git resmi sebagai jalur rilis utama. Penolakan sebelumnya terjadi pada pembuatan deployment melalui REST API langsung; Git deployment berikutnya berhasil. Jangan menganggap penolakan REST API sebagai larangan umum pada Production.
- SSO Protection tetap aktif untuk seluruh deployment. Pemeriksaan visual end-to-end melalui browser/perangkat masih perlu dilakukan dengan akses Vercel normal; jangan membuat tautan share sementara yang melewati perlindungan SSO.


### Status setelah perubahan Dikejar Buto Ijo — 21 Desember 2026
- Source commit terbaru: `68a29d363298ed3434a1040ca346b1b18225e7dc`.
- CI GitHub Actions run `50761632666` sukses (TypeScript dan production build).
- Vercel belum menampilkan deployment untuk SHA tersebut pada pemeriksaan terakhir. Production terverifikasi masih deployment `dpl_9P7A6ctBwu7RFWq9LwFMjpdPcX2M` dari commit `1cdc89c37efb0a50e0ed1553bb3e3d9722ab33c0`.
- Tunggu jalur Git deployment resmi; jangan mengulang REST API create deployment atau mengubah SSO/paket/pengaturan keamanan.


### Catatan deployment runner — 21 Desember 2026
Deployment untuk commit `b49eabdb4da3c900157aa4f56ef69dca8f380a93` gagal karena dua ekspresi JSX kontrol lajur. Perbaikan berada pada commit `f4c2c4a5759039f791fc58dbd3ea3dec9bacfd83`; CI untuk commit tersebut masih antre saat dokumentasi ini diperbarui. Jangan membuat deployment manual melalui REST API; ikuti integrasi Git otomatis pada `main`.


## Pemeriksaan terakhir — 21 Desember 2026
- CI run `50763015311` untuk commit `700e8c495b25f98f5554e1a8719cbbdfde2a2a73` SUCCESS.
- Vercel belum menampilkan deployment untuk SHA terbaru pada pemeriksaan terakhir.
- Deployment Production READY terakhir yang terverifikasi masih `dpl_9P7A6ctBwu7RFWq9LwFMjpdPcX2M`, commit `1cdc89c37efb0a50e0ed1553bb3e3d9722ab33c0`.
- Deployment `dpl_ErCygaioNpR7Hho8PNHQGasCfikD` untuk commit `b49eabd` gagal karena parse error kontrol lajur. Perbaikan sudah diuji CI dan production build.
- Tidak menggunakan endpoint create deployment manual karena pernah terkena batas harian; tunggu integrasi Git resmi pada branch `main`.


## Integrasi GitHub/Vercel setelah pemindahan repository — 21 Desember 2026
- Repository Vercel yang terhubung telah dikonfirmasi: `heins14/grisan-universe`, branch `main`.
- Project Vercel tetap satu: `grisan-universe` (`prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`).
- Pembaruan README pada commit `6606d20d62c6091ab7c1ee24149f494e5aa642cc` memicu deployment Production `dpl_F4JTtLvJGPWcrjnR8AMZ8MjbGBrH` dari repository dan branch yang benar.
- Deployment arsip terbaru `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` telah **READY**, source SHA `229e1527dd2363905a3b8bfb1c60775c656848f8`.
- Build log menunjukkan kompilasi Next.js, TypeScript, dan pembuatan halaman statis berhasil.
- Alias Production yang terverifikasi: `mini-universe.vercel.app` (nama domain lama), `grisan-universe-heins14-6684.vercel.app`, dan `grisan-universe-git-main-heins14-6684.vercel.app`.
- SSO Protection aktif dan Preview otomatis nonaktif. Pengaturan keamanan tidak diubah.


## Status akhir sinkronisasi — 21 Desember 2026
- Repository resmi `heins14/grisan-universe` dan branch `main` terhubung langsung ke satu project Vercel `grisan-universe`.
- Deployment `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` untuk commit `229e152` berstatus READY.
- Preview otomatis tetap nonaktif dan SSO Protection tetap aktif.
- Alias lama `mini-universe.vercel.app` masih tercatat di project; domain baru Vercel yang terverifikasi adalah `grisan-universe-heins14-6684.vercel.app`.

## Pemeriksaan terbaru — game-first Racing (21 Desember 2026)
- Project Vercel: grisan-universe (prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG), repository heins14/grisan-universe, branch main.
- Deployment Production READY terbaru yang terverifikasi: dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR, source SHA dbe84a81ca74c60df561e1fe477306686a8136d4, URL https://grisan-universe-fd4z3hkkv-heins14-6684.vercel.app.
- Commit CSS lanjutan dd4f11be88154aba46b2fc0b1b0cb54b21223d0b dan commit source Edge Function 51fb60ab8dde272b657728ba674078bb54097980 belum terdeploy; Vercel status check melaporkan build-rate-limit.
- GitHub Actions run 50777211870 SUCCESS: TypeScript check dan production build selesai.
- Supabase Edge Function racing-game ACTIVE versi 7; perubahan fungsi sudah live terpisah dari deployment web.
- Jangan membuat deployment manual/preview untuk melewati limit. Tunggu integrasi Git resmi setelah limit pulih, lalu verifikasi satu deployment Production untuk commit terbaru.
- SSO Protection tetap aktif. Belum ada uji browser visual yang dapat diklaim.

## Perubahan pintu masuk Game World — 21 Desember 2026
- Route root dialihkan ke /lounge pada commit 23b7b15f8d4171b3044f2a5f4b3de2447d73fde3; metadata Game World pada d8143190ef1f10bfee345440e02b8b6bc5cb1783.
- Kedua commit belum masuk deployment Production yang terverifikasi. Vercel check masih menunjukkan build-rate-limit.
- CI run 50777574983 sempat cancelled setelah push berikutnya; job rerun diminta. Catat hasilnya sebelum menyatakan lulus.


## Pemeriksaan akses Production — 21 Desember 2026 (terbaru)
- Root cause akses tertahan ditemukan: Vercel SSO Protection sebelumnya enabled=true, deploymentType=all.
- SSO Protection sudah diubah menjadi deploymentType=preview; Preview tetap dilindungi, Production tidak lagi mewajibkan login anggota tim Vercel.
- Deployment Production terbaru dpl_4azj9dYWME398FcT5sbf3gjmA8bp berstatus READY untuk SHA 8c5dcaaef95ef48b9f70478fc432dd338b4277e9.
- Build log mengonfirmasi Next.js compile sukses, TypeScript selesai, halaman statis dibuat, dan deployment completed.
- Status CANCELED pada beberapa deployment sebelumnya bukan error SSO/build; deployment tersebut digantikan oleh commit berikutnya.
- Belum dilakukan verifikasi visual browser. Jangan menyamakan status READY dengan uji gameplay end-to-end.


## Status akses dan deployment terakhir — 21 Desember 2026
- SSO Protection project diatur ke Preview saja; Production tidak lagi memerlukan login anggota tim Vercel.
- Deployment Production READY setelah perubahan SSO: dpl_C7ucFraZ8e9Ay5YhdVTxcG95M9CH, source SHA 7da15acc52ae3f82fbacd08fa1b33bafcc63a261.
- Build log menunjukkan proses Next.js dimulai dan deployment selesai. Build untuk commit kode Racing sebelumnya juga telah sukses (GitHub Actions run 50842753177).
- Setelah perbaikan tampilan panel kuis pada commit berikutnya, verifikasi ulang CI dan deployment sebelum menyebut versi tersebut live.


## Koreksi build panel Racing — 21 Desember 2026
- Commit 93751b3 gagal typecheck karena karakter newline literal di app/racing/page.tsx (TS1127). Penyebab telah diisolasi dari log CI.
- Perbaikan newline dimasukkan ke commit sesudahnya; jangan menganggap deployment 93751b3 sebagai rilis yang berhasil.
- Deployment Production READY terakhir sebelum koreksi ini tetap dpl_C7ucFraZ8e9Ay5YhdVTxcG95M9CH. Rilis kode terbaru harus menunggu CI dan Vercel build berikutnya.
