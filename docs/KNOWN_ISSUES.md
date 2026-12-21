# Masalah dan Pertanyaan Terbuka

Daftar ini memuat hal yang perlu diselesaikan. Isu tidak dianggap selesai sebelum diverifikasi.

## Fondasi dan deployment
- [x] GitHub Actions run #54 untuk commit konsolidasi sukses.
- [x] Deployment Vercel Production berstatus READY; SSO Protection aktif untuk semua target.
- [ ] Periksa tampilan homepage dan pemilih tema secara visual pada desktop dan ponsel.
- [ ] Tentukan kebutuhan domain khusus setelah persetujuan peluncuran publik.
- [x] Memastikan konfigurasi Ignored Build Step tidak digunakan sebagai cara menghemat kuota; perubahan docs saja dapat memicu deployment Production.
- [ ] Susun strategi backup dan pemulihan sebelum database menyimpan data pemain.

## Akun, data, dan keamanan
- [x] Membuat proyek Supabase terpisah `grisan-universe` di Singapore; estimasi biaya pembuatan US$0/bulan pada paket Free.
- [x] Migration awal `game_profiles` diterapkan; RLS dan policy kepemilikan diverifikasi.
- [x] Hak INSERT/UPDATE/DELETE pemain dicabut; akses anon dicabut; verifikasi privilege dan security check lulus.
- [x] Environment variables URL dan publishable key ditambahkan ke Vercel Production dan Development.
- [x] Menetapkan login kode pemain + password melalui identifier internal server-side; tidak meminta email pribadi siswa.
- [x] Membuat halaman login, Lounge sederhana, dan halaman informasi pendaftaran tertutup.
- [x] Tambahkan role player/admin dengan default player dan halaman /admin yang memeriksa role di server.
- [x] Implementasi Edge Function admin untuk daftar pemain, membuat akun pemain, dan reset password.
- [x] Memperbaiki TypeScript check agar folder Supabase Edge Function berbasis Deno tidak ikut diperiksa oleh Next.js.
- [x] CI run `50696165769` sukses untuk TypeScript check dan production build; deployment Production terbaru berstatus READY.
- [ ] Pengelola membuka `/admin` melalui browser dan mengonfirmasi panel tampil.
- [x] Perbaikan panel bulk-player lulus GitHub Actions run `50697188675` dan Vercel Production deployment `dpl_22AQTVbtEBA3LmbVcsDASGVGMAUw` READY.
- [ ] Uji pemuatan daftar pemain setelah perbaikan token Bearer di browser admin.
- [ ] Uji bulk-create untuk beberapa akun, termasuk satu kode duplikat dan satu baris tidak valid.
- [ ] Uji cetak kartu A6, login menggunakan kredensial kartu, dan penolakan akses untuk role player.
- [x] Pengguna Auth pengelola pertama sudah ada; profil `admin` yang sebelumnya belum ada kini dipasangkan dan diverifikasi.
- [ ] Uji login/logout melalui browser dan pastikan akses /admin berhasil untuk akun admin.
- [ ] Buat akun uji pemain biasa dan pastikan akun non-admin ditolak dari /admin serta Edge Function menolak permintaan non-admin.
- [ ] Tentukan kebijakan privasi, moderasi, retensi, dan perlindungan pengguna anak.

## Audit dan integrasi CBT
- [ ] Periksa struktur JSON correct_answers per jenis soal.
- [ ] Telusuri soal matriks yang belum memiliki correct_val.
- [ ] Telusuri makna correct_option untuk essay dan maze.
- [ ] Periksa kode sumber evaluator jawaban tiap jenis soal.
- [ ] Tentukan API baca aman dan siapa yang mengelolanya.
- [ ] Audit RLS dan akses data sensitif CBT tanpa menampilkan secret.

## Catatan yang sudah diselesaikan
- [x] Repository Grisan Universe terpisah dari CBT sumber.
- [x] Koneksi GitHub–Vercel untuk repository Grisan Universe.
- [x] Fondasi Next.js dan GitHub Actions.
- [x] Homepage Grisan Universe, Lounge ringkas, empat tema, dan animasi CSS ringan telah disiapkan untuk main.
- [x] Strategi Production-first disetujui; Preview deployment dinonaktifkan.
- [x] Proyek Supabase Grisan terpisah dibuat dan migration profil awal diverifikasi.
- [x] Vercel SSO Protection tetap aktif untuk semua target.

Lihat Arsip Induk, Keputusan, dan Deployment untuk konteks lengkap.

- [x] Pembuatan akun dan reset password menghasilkan kredensial sementara satu kali serta kartu login siap cetak.
- [x] Perbaikan ekstraksi token Bearer pada Edge Function dan penambahan input massal hingga 100 akun per proses.
- [x] Daftar pemain mendapat pencarian; kartu login dapat dicetak sekaligus dan disalin.
- [ ] Uji cetak massal kartu login pada lembar A4 dan verifikasi password hasil kartu dapat dipakai login.


## Pembaruan kelas dan rekam poin — 21 Desember 2026
- [x] Migration kelas dan ledger poin diterapkan; RLS aktif pada kedua tabel.
- [x] Edge Function admin versi 4 aktif dengan pengelolaan kelas, penempatan akun, PIN 8 digit, dan batch kelas.
- [x] Profil menampilkan kelas dan total/riwayat poin pribadi.
- [ ] Uji browser pembuatan kelas dan akun kelas baru, pemindahan kelas, serta cetak kartu PIN.
- [ ] Game pertama belum menghasilkan poin; leaderboard belum tersedia sampai event poin nyata tercatat.

- [x] Sinkronisasi tipe TypeScript untuk tabel kelas, profil berkelas, dan ledger poin; Vercel TypeScript/build lulus dan deployment `dpl_24HaJ2g6ck2D5tApoGeQLrhGvvxw` READY.
- [x] Akses anonim pada tabel kelas dan ledger dicabut; hanya pengguna login mendapat SELECT, dengan RLS riwayat poin per pemilik.
- [ ] Pengelola menguji pembuatan kelas, bulk akun dalam kelas, pemindahan kelas, dan cetak kartu PIN.


## Lounge dan Grisan Racing — 21 Desember 2026
- [x] Menambahkan tampilan Lounge 3D-style berbasis CSS dan portal ke game.
- [x] Menambahkan prototipe Racing dengan bank aritmetika perkalian/pembagian 1–10.
- [ ] Jalankan CI TypeScript dan production build untuk commit fitur Lounge/Racing.
- [ ] Uji interaksi dan layout Racing pada ponsel serta desktop.
- [ ] Pindahkan validasi jawaban dan reward dari browser ke server sebelum poin dianggap resmi.
- [ ] Integrasikan event poin ke ledger dengan idempotency dan audit.
- [ ] Tentukan API baca CBT aman; game saat ini belum menggunakan soal CBT.
- [x] Scene Lounge dan Racing telah dipindahkan dari CSS 3D-style ke Three.js/WebGL low-poly.
- [ ] Uji frame rate dan kompatibilitas WebGL pada ponsel kelas rendah/menengah serta desktop.
- [ ] Multiplayer dan sinkronisasi avatar online belum tersedia.


## Server-side Racing — 21 Desember 2026
- [x] Pembuatan soal dan pemeriksaan jawaban dipindah ke Edge Function.
- [x] Attempt disimpan di tabel privat dan tidak dapat diakses browser.
- [x] Reward permainan ditulis ke ledger dengan idempotency key.
- [ ] Jalankan CI terbaru untuk seluruh perubahan server-side.
- [ ] Uji dengan akun pemain yang sudah ada dan konfirmasi event poin tersimpan.
- [ ] Leaderboard kelas/global belum tersedia.
- [ ] Multiplayer dan WebGL 3D belum tersedia.
- [ ] Integrasi bank soal CBT masih menunggu API read-only aman.


## Pemeriksaan keamanan lanjutan — 21 Desember 2026
- [x] Verifikasi RLS dan privilege tabel attempt: anon/authenticated tidak memiliki SELECT; service_role dapat mengakses.
- [x] Validasi server menolak jawaban yang tidak termasuk opsi soal.
- [ ] Leaked Password Protection Supabase Auth masih nonaktif (Advisor WARN); perlu ditinjau terpisah sebelum penggunaan luas.


- [ ] CI run `50733746260` dibatalkan runner saat setup Node; perlu dijalankan ulang dari GitHub Actions hingga TypeScript/build selesai.
- [ ] Belum ada deployment Vercel untuk commit UI terbaru; deployment Production tetap tidak diubah.
- [ ] Uji end-to-end membutuhkan akun pemain nyata; tidak dibuat akun uji.

## Pembaruan verifikasi Racing dan CI — 21 Desember 2026
- [x] Memperbaiki karakter `
` literal yang tersimpan di `app/racing/page.tsx`.
- [x] TypeScript check pada commit `c3290abebb955d839f19b4de23b043a2e72d321d` lulus.
- [x] Menemukan penyebab build: environment Supabase tidak tersedia pada runner CI ketika `/racing` diprerender.
- [x] Menambahkan placeholder khusus CI untuk build dan mengecualikan perubahan docs dari trigger workflow.
- [x] GitHub Actions run `50736469305` sukses: TypeScript check dan production build lulus.
- [ ] Deployment Vercel untuk commit Racing terbaru belum dilakukan; SSO tetap aktif.
- [ ] Uji end-to-end menunggu akun pemain yang memang akan digunakan; tidak membuat akun uji.

- [ ] Deployment Vercel untuk commit kode Racing terbaru masih belum dilakukan; perlu persetujuan rilis eksplisit dan pemeriksaan deployment.

- [x] Papan peringkat diimplementasikan; Edge Function aktif v2 dan CI run `50736870155` lulus. Uji browser memerlukan akun pemain nyata.

- [x] CI leaderboard: run `50736870155` sukses (TypeScript check + production build).
- [x] Edge Function `leaderboard` versi 2 ACTIVE, `verify_jwt=true`.
- [ ] Uji halaman `/leaderboard` dengan akun pemain nyata; belum ada akun uji dibuat.
- [ ] Vercel Production belum diperbarui untuk commit fitur leaderboard; SSO tetap aktif.

- [ ] Perubahan akses admin bermain sudah diterapkan dan Edge Functions v3 aktif; CI UI serta uji browser admin masih menunggu.
- [ ] Vercel Production belum diperbarui; SSO tetap aktif.

- [x] CI admin-play run `50738464484` sukses (TypeScript + production build).
- [x] Supabase `racing-game` v3 dan `leaderboard` v3 ACTIVE dengan JWT verification.
- [x] Profil admin tersedia dan role admin tetap utuh; belum ada kelas.
- [ ] Vercel Production belum diperbarui untuk UI admin-play; uji browser menunggu rilis yang disetujui.


## Leaderboard per permainan — 21 Desember 2026
- [x] Pilihan Total Poin dan Grisan Racing pada halaman leaderboard.
- [x] Ranking Racing berdasarkan akurasi, BOOST, dan waktu total; satu hasil terbaik per akun.
- [x] Edge Function `leaderboard` v4 ACTIVE dengan JWT verification.
- [ ] CI TypeScript/build setelah perubahan leaderboard mode.
- [ ] Uji browser dengan akun admin/pemain yang telah ada.
- [ ] Rilis UI ke Vercel Production setelah batas deployment harian kembali tersedia.
- [ ] Time Attack dan Point Battle belum aktif karena game sumbernya belum dibuat.


## Verifikasi leaderboard multi-mode — 21 Desember 2026
- [x] GitHub Actions run `50739174474` sukses untuk TypeScript check dan production build.
- [x] Edge Function `leaderboard` versi 4 ACTIVE, `verify_jwt=true`.
- [x] Query agregat memastikan belum ada attempt Racing selesai; ini kondisi data kosong, bukan error.
- [ ] Uji alur end-to-end memakai akun admin/pemain yang telah tersedia.
- [ ] Deployment Production setelah batas deployment API Vercel pulih; SSO tetap aktif.


## Migrasi Three.js — 21 Desember 2026
- [x] Dependency Three.js dan dua scene client-side ditambahkan.
- [x] Lounge menampilkan pulau, portal, avatar, pepohonan, dan animasi idle berbasis WebGL.
- [x] Racing menampilkan lintasan dan kart 3D; BOOST memengaruhi kecepatan gerak.
- [x] Fallback WebGL, reduced-motion, resize observer, serta cleanup resource disiapkan.
- [x] GitHub Actions run `50755270741` sukses: TypeScript check dan production build lulus setelah memasang `@types/three` dan memperbaiki urutan inisialisasi Racing.
- [ ] Uji visual/performa nyata di HP dan desktop belum dilakukan.
- [ ] Deployment Production belum dilakukan untuk commit Three.js; jangan menganggap scene terbaru sudah tampil di website live.


## Status rilis Three.js — 21 Desember 2026
- [x] TypeScript check dan production build lulus pada GitHub Actions run `50755270741`.
- [x] Perbaikan deklarasi tipe Three.js dan urutan variabel Racing sudah masuk branch main.
- [ ] Deployment Production belum berhasil; Vercel mengembalikan HTTP 402 `api-deployments-free-per-day` dengan retryAfter 86400 detik.
- [ ] Uji visual dan performa scene di HP/desktop setelah deployment berhasil.

 
 ## Pembaruan 21 Desember 2026
 - Koin yang dikumpulkan saat berlari masih menjadi skor lokal sesi (+10 per koin), bukan poin akun permanen. Poin akun tetap mengikuti reward server dari lima soal dan BOOST.
 - Efek audio sintetis dan animasi kemenangan penuh belum tersedia.
 - Uji visual browser/ponsel/IFP dan deployment Production untuk mekanik terbaru masih menunggu CI.
 
 
## Pembaruan 21 Desember 2026
- Koin dan bonus skor lari adalah skor lokal sesi, bukan poin akun permanen.
- Efek suara sintetis dan animasi kemenangan belum tersedia.
- Uji visual browser, ponsel, dan IFP masih menunggu deployment Production dan pengujian manual.


## Status sinkronisasi repository — 21 Desember 2026
- [x] Repository resmi menggunakan `heins14/grisan-universe`.
- [x] Integrasi GitHub ChatGPT terpasang pada akun pemilik repository dan commit README berhasil.
- [x] Vercel project tunggal terhubung ke repository baru pada branch `main`.
- [x] Deployment README `6606d20` READY.
- [x] Deployment arsip `229e152` READY pada Production.
- [ ] Uji visual browser, ponsel, dan IFP untuk fitur runner terbaru masih diperlukan setelah deployment siap.
- SSO Protection tetap aktif; tidak membuat Preview atau deployment manual.



## Pemeriksaan terbaru — 21 Desember 2026
- [x] Memperbaiki tombol “Coba lagi” pada `/leaderboard` agar benar-benar mengulang pemuatan data.
- [x] GitHub Actions run `50769624582` sukses untuk commit `ed56de29d617a5511e1f7c1a7622d8e5a013f476` (TypeScript check dan production build).
- [ ] Uji ulang halaman leaderboard dengan akun yang sudah tersedia; belum membuat akun uji.
- [ ] Uji visual/performa Three.js pada ponsel dan desktop masih terbuka.
- [ ] Integrasi bank soal CBT tetap menunggu API baca khusus; aplikasi CBT sumber tidak disentuh.

**Catatan status:** deployment Production READY yang terakhir diverifikasi memakai source commit `229e1527dd2363905a3b8bfb1c60775c656848f8`. Commit kode leaderboard retry yang baru belum dinyatakan live sampai ada deployment READY yang memuatnya. SSO tetap aktif.


## Sinkronisasi Racing — 21 Desember 2026
- [x] Membandingkan sumber GitHub dengan Edge Function `racing-game` yang aktif di Supabase.
- [x] Menyamakan file GitHub dengan Edge Function aktif versi 6 (commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1`).
- [x] Memastikan aturan server: 5 ronde; kelas 3 = perkalian 1–5, kelas 4 = 1–10, kelas 5 = 1–12, kelas 6 = 2–15; attempt gagal ditandai `failed`.
- [x] Langkah TypeScript check dan production build pada GitHub Actions run `50771100110` selesai SUCCESS; runner masih tertahan pada langkah cleanup sehingga status workflow keseluruhan belum selesai.
- [ ] Uji browser alur mulai, pilih kelas, jawab 5 soal, hasil, dan rekam poin dengan akun yang tersedia.
- [ ] Uji frame rate dan kontrol di ponsel/desktop.

- [x] Vercel Production deployment `dpl_9BDVjpA6KvAC1bGZjbcEdeiLMvK3` READY pada source commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1`; SSO tetap aktif.


## Perbaikan UI runner — 21 Desember 2026
- [x] Mengubah pengalaman saat sesi berjalan menjadi fullscreen, dengan scene 3D memenuhi viewport.
- [x] Memindahkan soal ke popup/modal di tengah layar; HUD tetap terlihat di bagian atas.
- [x] Menambahkan penyesuaian popup dan HUD untuk layar kecil.
- [ ] Menunggu CI run 50772719346 (masih QUEUED saat dicatat).
- [ ] Menunggu deployment Production otomatis untuk commit 45c9df20b5ca7330066617efa7c1287413cc53ed.
- [ ] Uji visual nyata pada desktop, HP, dan IFP; belum boleh menganggap layout sudah lolos sebelum dilihat di browser.


## Lounge online waiting room — status verifikasi
Perubahan UI Lounge telah dikomit dan menggunakan Presence channel bersama. Risiko yang masih harus diuji: konfigurasi Realtime project, status koneksi ketika tab tidur/terputus, nama tampilan ganda, serta keluar/cleanup channel. Jika Presence belum aktif atau channel gagal, halaman saat ini menampilkan daftar kosong; jangan menganggap itu berarti tidak ada pemain. Build/deploy belum terverifikasi.


- [x] Menghapus referensi animasi yang masih menunjuk ke avatar placeholder Lounge yang sudah dihapus (commit 6f004833e194edc59b6be38a9a1e53cb53784cf9).
- [ ] Verifikasi CI ulang dan Presence melalui dua sesi browser.


## Lounge online — verifikasi terbaru 21 Desember 2026
- [x] CI penghapusan referensi animasi placeholder commit 6f004833e194edc59b6be38a9a1e53cb53784cf9 sukses pada run 50774626213.
- [x] Scene menerima Presence dan membuat avatar 3D untuk pemain online (617e6f3, route 45a1b5b).
- [x] Perbaikan lifecycle material saat Presence berubah (2f5a7e4).
- [ ] CI TypeScript dan production build untuk commit avatar terbaru.
- [ ] Deployment Production yang memuat avatar 3D; jangan deploy manual dan jangan klaim tayang sebelum READY.
- [ ] Uji dua sesi browser: join/leave, perubahan daftar, dan avatar di scene.
- [ ] Uji layout serta performa WebGL desktop/ponsel.
- [ ] Host/ready/countdown, start serentak, dan sinkronisasi gerakan balapan belum dibuat.


## Koreksi verifikasi Lounge — 21 Desember 2026
CI GitHub Actions run `50775351350` untuk commit avatar 3D `2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0` selesai **SUCCESS**; langkah TypeScript check dan production build keduanya lulus. Deployment Production yang saat ini tercatat READY adalah `dpl_72fo1UBzeVbkJfrBAM7th4yQ7eTM`, tetapi source SHA-nya `c65c9af732ed791c3ff6cc7c186e032abf79891c` (versi waiting room Presence sebelum avatar 3D). Belum ada deployment untuk SHA avatar terbaru `2f5a7e4`; karena itu avatar 3D belum boleh dinyatakan tayang. Tidak membuat deployment manual. SSO tetap aktif.

## Lounge game-first — 21 Desember 2026
- [x] Avatar lokal di Lounge dapat digerakkan dengan WASD/tombol panah.
- [x] Portal balapan menerima aktivasi saat pemain mendekat dan menekan E; portal juga dapat diketuk saat pemain berada dekat.
- [x] Panel daftar pemain yang menutupi scene dihapus; indikator pemain online tetap dipertahankan.
- [x] Kontrol arah sentuh ringkas ditambahkan.
- [ ] Avatar pemain lain masih idle; sinkronisasi posisi gerak antarperangkat belum dibuat.
- [ ] Uji browser desktop dan ponsel belum dilakukan.
- [ ] CI TypeScript/production build belum terkonfirmasi untuk commit UI Lounge terbaru.
- [ ] Vercel check gagal dengan alasan build rate limit; tidak ada klaim bahwa perubahan sudah terdeploy.
- [ ] Racing masih menampilkan panel soal di bawah scene; target berikutnya adalah overlay soal terpusat tanpa scroll.

## Racing game-first dan soal campuran — 21 Desember 2026
- [x] Halaman Racing fullscreen sejak layar mulai, bukan hanya setelah sesi dimulai.
- [x] Overlay soal, transisi lari, dan hasil berada di atas scene 3D.
- [x] Edge Function racing-game versi 7 ACTIVE, verify_jwt=true; soal campuran perkalian dan pembagian.
- [x] GitHub Actions run 50777211870 SUCCESS: TypeScript check dan production build lulus.
- [x] Vercel Production deployment dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR READY untuk commit dbe84a81ca74c60df561e1fe477306686a8136d4.
- [ ] CSS penyempurnaan terbaru (dd4f11b) dan source server (51fb60a) belum masuk deployment Production karena build-rate-limit.
- [ ] Uji browser desktop/ponsel dan alur lima soal dengan akun pemain nyata.
- [ ] Pastikan soal perkalian dan pembagian keduanya muncul dalam sesi nyata, serta reward tersimpan satu kali.
- [ ] Uji avatar Lounge dan kontrol sentuh di perangkat nyata; sinkronisasi posisi antarperangkat belum tersedia.


## Overlay soal Racing — perbaikan sedang diverifikasi
- [x] Soal tidak lagi memakai modal besar di tengah dengan backdrop gelap fullscreen.
- [x] Panel soal ringkas dipindahkan ke sisi kanan atas, di bawah HUD, agar area lintasan utama tetap terlihat.
- [x] Runner tetap bergerak ketika panel soal menunggu jawaban; setelah jawaban dikirim, feedback ditampilkan saat jeda.
- [ ] GitHub Actions untuk commit terbaru harus SUCCESS.
- [ ] Verifikasi tampilan desktop dan mobile setelah Production deployment terbaru READY.
- [ ] Cocokkan kembali hasil visual dengan referensi HTML pengguna; referensi aslinya belum tersedia pada konteks pemeriksaan ini.


## Status terkini Racing dan rilis — 21 Desember 2026
- [x] Koreksi overlay soal: panel kecil di kanan atas, tanpa backdrop gelap fullscreen.
- [x] Runner tidak berhenti hanya karena soal sedang menunggu jawaban.
- [x] GitHub Actions run `50779342847` SUCCESS pada commit kode `1a651bb71d0a33a9d55511559a97bf1a65b165bc` (TypeScript check dan production build).
- [ ] Vercel Production belum memuat koreksi tersebut. Deployment READY terakhir `dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR`, source SHA `dbe84a81ca74c60df561e1fe477306686a8136d4`.
- [ ] Uji visual browser desktop dan ponsel setelah deployment terbaru READY.
- [ ] Cocokkan tampilan dengan HTML referensi pengguna; sumber HTML belum ditemukan dalam file repository yang diperiksa, sehingga kemiripan 100% belum dapat diklaim.
- [ ] Uji end-to-end memakai akun yang sudah tersedia; jangan membuat akun uji.
- [ ] Sinkronisasi gerak avatar Lounge antarperangkat belum dibuat; ini bukan penghalang untuk menyelesaikan game solo.
- [ ] Integrasi bank soal CBT masih menunggu API baca khusus. Database CBT sumber tetap read-only dan tidak boleh diakses langsung dari browser.

Catatan: entri lama yang menyebut CI run `50779342847` masih pending atau menyebut Racing/Three.js belum dibuat telah digantikan oleh status verifikasi di atas.


## Racing gate flow — status 21 Desember 2026
- [x] Lima gerbang kuis 3D ditambahkan ke lintasan; trigger kuis berasal dari gerbang yang dilewati, bukan timer segmen.
- [x] Runner dan scene dijeda saat kuis terbuka, lalu dilanjutkan setelah pemain menekan tombol lanjut.
- [x] Soal tidak ditampilkan selama berlari; panel tengah hanya muncul saat mode kuis aktif.
- [x] Gerbang finish dan callback penyelesaian ditambahkan; scene di-reset untuk attempt baru.
- [x] Kontrol sentuh ditampilkan selama lintasan aktif dan disembunyikan saat kuis.
- [ ] CI untuk HEAD \`519347777636f17505bc26fa2bbc7d5e5323c313\` belum selesai saat pembaruan ini.
- [ ] Deployment Production untuk HEAD tersebut belum READY saat pembaruan ini.
- [ ] Uji visual browser desktop/ponsel dan alur lengkap lima gerbang sampai finish belum dilakukan.
- [ ] Perilaku Buto Ijo, jenis rintangan, koin, nyawa, boost, dan reward server masih perlu uji end-to-end bersama alur gerbang.


### Verifikasi implementasi gerbang kuis — 21 Desember 2026
- [x] GitHub Actions run \`50842753177\` SUCCESS pada commit kode \`519347777636f17505bc26fa2bbc7d5e5323c313\`; TypeScript check dan production build lulus.
- [x] Vercel Production deployment \`dpl_366mtwwq6QXHa4zU7UYqxEBXT6mw\` READY untuk commit kode tersebut.
- [x] Dokumentasi alur gerbang kuis tersimpan pada DEVELOPMENT_LOG dan KNOWN_ISSUES.
- [ ] Uji visual browser desktop/ponsel belum dilakukan; Vercel SSO Protection tetap aktif.
- [ ] Uji end-to-end lima gerbang, jawaban benar/salah, nyawa, Buto Ijo, boost, koin, finish, dan pencatatan reward dengan akun pemain nyata belum dilakukan.


## Koreksi SSO dan deployment — 21 Desember 2026 (terbaru)
- [x] Penyebab akses Production terhalang ditemukan: Vercel SSO Protection sebelumnya berlaku untuk semua target.
- [x] SSO diubah menjadi cakupan Preview; akses Production tidak lagi meminta autentikasi anggota tim Vercel.
- [x] Pengaturan SSO diverifikasi ulang setelah perubahan.
- [x] Production deployment dpl_4azj9dYWME398FcT5sbf3gjmA8bp READY untuk SHA 8c5dcaaef95ef48b9f70478fc432dd338b4277e9.
- [x] Build log menunjukkan compile Next.js, TypeScript, static generation, dan deployment selesai.
- [x] Status deployment lama CANCELED dijelaskan sebagai digantikan commit berikutnya, bukan kegagalan akibat SSO.
- [ ] Uji akses publik melalui browser setelah perubahan SSO.
- [ ] Uji login pemain, mulai racing, lima gerbang, jawaban benar/salah, nyawa, boost, koin, finish, dan pencatatan reward end-to-end.
- [ ] Uji visual desktop dan ponsel.


## Panel kuis saat runner bergerak — 21 Desember 2026
- [x] Penyebab panel kosong/backdrop masih menutupi lintasan ditemukan: elemen kuis selalu dirender dan CSS memberi panel serta backdrop meskipun belum ada soal aktif.
- [x] Panel kuis kini hanya terlihat saat layar awal/pemuatan/hasil atau ketika trigger gerbang kuis aktif.
- [x] Kondisi ronde kelima juga tetap menampilkan feedback dan tombol lanjut sebelum gerbang finish.
- [ ] CI dan deployment Production untuk commit koreksi panel ini.
- [ ] Uji visual browser dan alur penuh di perangkat desktop/ponsel.


## Tekanan pengejar dan skor lintasan — 21 Desember 2026
- [x] Skor lintasan bertambah saat pemain berlari, serta mendapat tambahan dari koin dan jawaban benar.
- [x] Jawaban benar menjauhkan Buto Ijo; jawaban salah dan tabrakan mendekatkannya.
- [x] Tabrakan mengurangi nyawa; semua poin akun tetap melalui validasi server.
- [ ] CI, deployment, dan uji browser untuk perubahan ini.


## Perbaikan sintaks panel kuis — 21 Desember 2026
- [x] CI run 50843992051 menemukan karakter newline literal yang tersisip saat menambah state panel; error TypeScript TS1127 pada app/racing/page.tsx baris 89.
- [x] Karakter newline literal dibersihkan menjadi baris baru sebenarnya.
- [ ] CI ulang dan deployment Production untuk commit perbaikan sintaks.


## Racing — perbaikan kenyamanan terbaru (21 Desember 2026)
- [x] Mengidentifikasi kecepatan dasar lama 3.2 unit/detik sebagai penyebab gerak terlalu lambat.
- [x] Menaikkan kecepatan dasar ke 8.2 unit/detik dan mengatur BOOST agar menambah kecepatan tanpa mengubah validasi server.
- [x] Mengatur jarak gerbang menjadi 100 unit setelah gerbang pertama dan memperpanjang jalan/marka untuk seluruh lintasan.
- [x] Memindahkan panel kuis ke kanan atas, membatasi ukurannya, dan menghapus backdrop fullscreen yang menggelapkan/menutupi jalan.
- [x] Memperkuat latar HUD, memperbesar tulisan, dan menyembunyikan caption dekoratif yang tidak diperlukan saat bermain.
- [x] Pemeriksaan Vercel membuktikan SSO hanya aktif untuk Preview. Build ERROR sebelumnya berasal dari kesalahan sintaks Expected unicode escape pada dua commit lama, bukan SSO.
- [ ] GitHub Actions dan Vercel Production untuk commit perbaikan terbaru.
- [ ] Uji visual desktop dan ponsel: lintasan terlihat penuh, panel kuis tidak menutupi pusat layar, HUD mudah dibaca, gerak terasa responsif, dan kontrol tetap nyaman.
- [ ] Uji end-to-end lima gerbang, jawaban, boost, nyawa, koin, finish, dan pencatatan poin dengan akun pemain yang sudah tersedia.


### Verifikasi perbaikan Racing — 21 Desember 2026
- [x] GitHub Actions run 50845115630 SUCCESS pada commit kode 52698efb31e206ca85b43acb7f5538b2ba53696b; TypeScript check dan production build lulus.
- [x] Vercel Production deployment dpl_G9VD4NN22ESvS8cSpnGJHxu2ipk2 READY untuk commit kode 52698efb31e206ca85b43acb7f5538b2ba53696b.
- [x] Deployment Production berikutnya untuk dokumentasi b6b2320dc4be03f7c9492e07342a962c9ee8ff51 juga READY dan membawa perubahan kode tersebut.
- [x] SSO Protection terverifikasi hanya untuk Preview; dua deployment ERROR sebelumnya disebabkan Expected unicode escape di page.tsx, bukan SSO.
- [ ] Uji visual manual di browser desktop/ponsel dan alur permainan penuh tetap diperlukan. Akses browser otomatis tidak berhasil mengambil halaman deployment, jadi belum ada klaim uji visual.


### Pola rintangan dan koin — 21 Desember 2026
- [x] Menghapus jarak rintangan awal yang terlalu rapat dan respawn acak yang menyebabkan pola tidak konsisten.
- [x] Menyusun rintangan satu per baris dengan jarak 19 unit dan rotasi lajur terukur.
- [x] Menyusun koin menjadi kelompok tiga pada satu lajur, memperlebar area pengambilan, dan menjaga jarak kelompok.
- [ ] Uji visual dan permainan langsung untuk memastikan ritme rintangan terasa wajar dan tidak ada rintangan yang berimpit dengan gerbang kuis.
- [ ] Evaluasi visual cabang/rintangan merunduk; pastikan tidak tampak seperti palang yang menghalangi jalur secara tidak sengaja.

- [x] Mengganti cabang horizontal yang tampak seperti palang dengan rintangan hewan hutan yang lebih sesuai referensi.


## 21 Desember 2026 — Perbaikan gerbang dan layar Racing
- [x] Memisahkan gerbang kuis dari pause dunia: gerbang yang sudah memicu soal tetap bergerak keluar dari pandangan dan tidak membeku di depan pemain.
- [x] Mengganti panel soal yang menempel di kanan menjadi panel tengah untuk desktop dan panel lebar dengan tombol lebih besar untuk ponsel.
- [x] Menyesuaikan kamera 3D terhadap rasio layar dan perubahan ukuran area permainan.
- [x] CI TypeScript dan production build run #312 lulus untuk commit c7e4756; perubahan jarak finish pada commit eac6784 menunggu CI run berikutnya.
- [ ] Deployment Vercel Production untuk commit terbaru.
- [ ] Uji visual di laptop dan HP serta uji lima gerbang sampai finish; belum ada klaim pengujian visual.


### Ritme rintangan dan jalur koin — 21 Desember 2026
- [x] Koin yang diambil/dilewati didaur ulang ke ujung jalur pada lajur yang sama, agar susunan kelompok tidak tercampur antar-lajur.
- [x] Menyediakan jarak aman sebelum/sesudah gerbang kuis; algoritme respawn menghindari area gerbang yang belum dilewati.
- [ ] CI terbaru dan deployment Production untuk perubahan ritme lintasan.
- [ ] Uji visual dan kontrol langsung di layar laptop dan HP.


### Verifikasi kode Racing — 21 Desember 2026
- [x] GitHub Actions run `50848290356` SUCCESS untuk commit `bf7b646bfa3357e17c351d9f11d2d2b9e5eb2254` (TypeScript dan production build).
- [ ] Vercel Production deployment untuk commit `bf7b646` — belum ditemukan saat pemeriksaan; deployment READY terakhir masih pada commit `4aa05f4`.
- [ ] Uji visual dan permainan langsung di laptop dan HP. CI tidak menggantikan pengujian visual.


### Kendala deployment terakhir
- [x] Penyebab keterlambatan rilis diketahui: Vercel memberi status `Deployment rate limited — retry in 24 hours` pada commit `bf7b646`.
- [x] Bukan masalah SSO; bukan kegagalan build. GitHub Actions run `50848290356` SUCCESS.
- [ ] Production perlu mengambil source `bf7b646` setelah batas deployment Vercel pulih. Deployment READY terakhir masih commit `4aa05f4`.


## Status Racing setelah audit HTML — 21 Desember 2026
- [x] Menjadikan game dikejar macan.html di root repository sebagai referensi implementasi yang dibaca langsung.
- [x] Menyamakan kecepatan dasar dengan HTML (18) dan BOOST (+9).
- [x] Menyamakan jarak gerbang: awal 82 unit, interval 216 unit.
- [x] Membekukan seluruh dunia dan gerbang ketika modal kuis terbuka; gerbang melanjutkan gerak setelah pemain menekan lanjut.
- [x] Mengembalikan macan kartun sebagai pengejar dan menyelaraskan ukuran quiz gate serta finish gate.
- [x] Menyatukan CSS modal desktop/ponsel; panel berada di tengah, backdrop aktif, target sentuh ponsel lebih besar.
- [x] GitHub Actions run #311 (50851960002) SUCCESS: TypeScript dan production build.
- [x] Deployment Production manual commit 318e9ea READY (dpl_HauCd2k2SoBajk17bqKoE7ihYpHX).
- [ ] Deployment source terbaru c1a33db — Vercel mengembalikan HTTP 402 api-deployments-free-per-day (>100 deployment harian; retry 24 jam). Source terbaru sudah ada di main, belum tayang.
- [ ] Uji visual nyata di laptop/HP dan uji gameplay dari start, lima gerbang, game over, sampai finish.
- Catatan: pembatasan ini khusus jumlah permintaan deployment harian, bukan bukti bahwa kuota build/usage umum habis dan bukan masalah SSO.


### Penyempurnaan lintasan dan finish — 21 Desember 2026
- [x] Tiga tipe rintangan mengikuti referensi (batu, semak, hewan hutan); tidak ada palang melintang sebagai rintangan rutin.
- [x] Mengosongkan jarak awal di sekitar gerbang pertama.
- [x] Menempatkan finish 85 unit setelah pos kuis kelima, sesuai referensi HTML.
- [x] GitHub Actions run #312 (50852541984) SUCCESS untuk commit c7e4756.
- [x] CI run #318 (50853823614) SUCCESS untuk commit 9bb6e43; TypeScript check dan production build lulus.
- [x] Kesalahan TypeScript nama variabel head ganda pada port model macan (run #317) sudah diperbaiki pada commit 9bb6e43.


### Pembersihan CSS Racing — 21 Desember 2026
- [x] Menghapus blok aturan fullscreen/modal yang berulang dan saling menimpa; kini hanya ada satu blok layout Racing responsif.
- [x] Memperjelas tampilan layar awal dan tautan kembali; ikon awal menggunakan macan.


## Grisan Circuit — status redesign 22 Desember 2026
- [x] Arah produk dikoreksi: balapan gokart, bukan pelarian dari macan.
- [x] Model gokart pemain dan dua rival AI ditambahkan ke scene.
- [x] Lebar lintasan, marka, posisi obstacle/koin, gerbang, dan finish disesuaikan.
- [x] Tombol pause dan resume ditambahkan; scene memakai state paused yang sama dengan kuis.
- [ ] CI branch redesign harus diperiksa sebelum merge.
- [ ] Uji visual desktop/ponsel, pause/resume, tabrakan, lima soal, BOOST, dan finish belum dilakukan.
- [ ] Multiplayer online belum aktif; belum ada sinkronisasi posisi/progres lintas akun/perangkat.
- [ ] Penyeimbangan AI rival, overtaking, dan interaksi antar pembalap perlu diuji pada gameplay nyata.
