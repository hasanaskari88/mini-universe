# Log Pengembangan

Catatan kronologis sesi kerja. Setiap entri mencatat tujuan, perubahan, hasil verifikasi, kendala, dan langkah berikutnya.

## 20 Desember 2026 — Sesi 0: Persiapan repository dan arsip

**Tujuan:** memastikan repository terpisah dan menyiapkan dokumentasi proyek.

**Pemeriksaan:**
- Akun GitHub terhubung: `hasanaskari88`.
- Repository Mini Universe: `hasanaskari88/mini-universe`.
- Hak akses yang terdeteksi: admin, pull, dan push.
- Branch default: `main`.
- Repository CBT sumber: `hasanaskari88/tka-platform`.
- Repository CBT tidak diubah.

**Keputusan:** repository Mini Universe tetap Public untuk saat ini.

**Perubahan dokumentasi:** README dan dokumen awal di folder `docs/` dibuat melalui GitHub.

**Hasil:** dokumentasi dasar disiapkan; aplikasi, database, dan fitur permainan belum dibuat.

**Kendala:** upaya membuat README sebagai file baru ditolak karena file tersebut sudah ada; file kemudian diperbarui menggunakan SHA terkini.

**Langkah berikutnya:** verifikasi seluruh dokumen dan lanjutkan ke fondasi aplikasi Next.js setelah dokumentasi terkonfirmasi.


## Verifikasi dokumentasi — 20 Desember 2026

**Pemeriksaan:** seluruh 12 file dokumentasi awal berhasil dibaca kembali dari branch default repository, termasuk README, Arsip Induk, keputusan, log, changelog, arsitektur, database, API, keamanan, pengujian, roadmap, dan masalah terbuka.

**Hasil:** semua file ditemukan dan dapat diakses melalui koneksi GitHub. Arsip Induk memuat indeks tautan untuk seluruh dokumen turunan.

**Status akhir sesi:** fondasi dokumentasi tersedia dan terverifikasi. Belum ada kode aplikasi, database, atau fitur permainan yang dibuat.


## 20 Desember 2026 — Sesi 1: Fondasi aplikasi langsung melalui GitHub

**Tujuan:** memulai implementasi tanpa Codespaces agar pengembangan tidak bergantung pada kuota Codespaces.

**Perubahan kode:**
- Menambahkan `package.json` dengan Next.js, React, TypeScript, dan Tailwind CSS.
- Menambahkan konfigurasi Next.js, TypeScript, PostCSS, dan `.gitignore`.
- Menambahkan `app/layout.tsx`, `app/page.tsx`, dan `app/globals.css` sebagai halaman awal Mini Universe.
- Menambahkan `.env.example` tanpa kredensial.
- Menambahkan `.github/workflows/ci.yml` untuk menjalankan pemeriksaan TypeScript dan production build pada push ke main, pull request, atau pemicu manual.

**Perubahan dokumentasi:**
- Memperbarui README dan Arsip Induk ke versi 1.2.
- Menambahkan [Panduan Pengembangan](DEVELOPMENT_SETUP.md) ke indeks Arsip Induk.
- Memperbarui catatan perubahan, arsitektur, dan log sesi ini.

**Keputusan dan batasan:**
- Tidak menggunakan Codespaces sebagai prasyarat.
- GitHub Actions menjadi pemeriksaan otomatis awal.
- Belum menghubungkan Vercel, Supabase, CBT API, atau layanan multiplayer.
- Belum membuat tabel database, autentikasi, akun pemain, atau fitur permainan.
- Tidak mengubah repository CBT sumber.

**Verifikasi:** file dan commit berhasil dikirim melalui GitHub API. Build dan typecheck belum dinyatakan lulus sampai workflow GitHub Actions selesai dijalankan.

**Langkah berikutnya:** periksa hasil workflow CI pada tab Actions; jika gagal, baca log dan perbaiki sebelum melanjutkan fitur berikutnya.


## 20 Desember 2026 — Sesi 2: Verifikasi CI dan kendala koneksi Vercel

**Tujuan:** memastikan fondasi aplikasi lolos pemeriksaan otomatis dan menyiapkan deployment pengujian.

**Verifikasi CI:**
- Workflow `Mini Universe CI` pada run #2 selesai dengan status **success**.
- Commit yang diuji: `286aa4a687b1f5870143db8f4d33ac29bcc9d8d7`.
- Job mencakup pemeriksaan TypeScript dan production build.
- Run #1 berstatus cancelled karena digantikan run berikutnya; bukan hasil kegagalan build.

**Pemeriksaan Vercel awal:**
- Koneksi Vercel terdeteksi pada tim Hobby `heins14-6684's projects`.
- Upaya awal menghubungkan GitHub tertahan karena Login Connection GitHub belum diotorisasi.
- Setelah pengguna menyelesaikan koneksi Login Connection, percobaan berikutnya menunjukkan GitHub App belum mendapat akses repository.
- Pengguna kemudian memberikan akses Vercel ke seluruh repository GitHub.
- Repository CBT `hasanaskari88/tka-platform` tidak diubah.

**Status saat sesi ini ditutup:** CI lulus. Koneksi Vercel masih perlu dicoba ulang setelah akses repository diberikan.


## 20 Desember 2026 — Sesi 3: Vercel terhubung dan Preview deployment

**Tujuan:** menghubungkan proyek Mini Universe ke Vercel dan membuat deployment pengujian saja, tanpa meluncurkan Production.

**Hasil koneksi:**
- Vercel berhasil membuat proyek `mini-universe`.
- Project ID: `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`.
- Repository terhubung: `hasanaskari88/mini-universe`.
- Framework terdeteksi: Next.js.
- Production branch Vercel: `main`.

**Pengendalian lingkungan deployment:**
- Percobaan otomatis pertama menghasilkan deployment dengan target `production`, padahal lingkup persetujuan hanya Preview.
- Deployment tersebut segera dibatalkan sebelum selesai. Deployment ID: `dpl_J7V8CAkpBtmNiW6a4iUKaxTVfhcW`; status akhir terverifikasi: `CANCELED`.
- Untuk menghindari pengulangan, dibuat branch GitHub terpisah `preview/initial` dari commit `fee0ed0080de01b9c1ba17025b74b2e0d99fe5c9`.
- Deployment kedua dibuat dari branch non-production tersebut.
- Deployment ID: `dpl_B53N9DTPrM3rTaQzLK3GY5737vud`.
- URL Preview: https://mini-universe-i7lvq9pqs-heins14-6684.vercel.app
- URL branch alias: https://mini-universe-git-preview-initial-heins14-6684.vercel.app
- Deployment kedua terverifikasi sebagai target **preview**, branch `preview/initial`, commit `fee0ed0080de01b9c1ba17025b74b2e0d99fe5c9`.

**Verifikasi akhir:**
- Status deployment Vercel: **READY**.
- Permintaan halaman utama menghasilkan HTTP **200 OK**.
- HTML yang diterima memuat judul Mini Universe, tagline “Belajar lebih seru. Jelajahi semesta.”, serta bagian Battle Arena, Adventure World, dan Level & Rewards.
- Verifikasi ini memastikan halaman berhasil disajikan; belum menggantikan pengujian visual manual lintas perangkat/browser.

**Batasan:** tidak ada domain khusus yang dikonfigurasi; tidak ada kredensial rahasia yang dimasukkan; tidak ada Supabase/CBT yang dihubungkan; tidak ada perubahan ke repository CBT.

**Langkah berikutnya:** pengguna memeriksa tampilan Preview di browser dan memberi catatan visual. Setelah itu lanjutkan fondasi UI/UX dan rancang database Mini Universe secara terpisah.


## Catatan pengamanan deployment — 20 Desember 2026

**Temuan penting setelah integrasi Git:** pembaruan dokumen pada branch `main` memicu deployment otomatis Vercel bertarget Production. Hal ini terjadi karena koneksi Git proyek telah aktif dan branch `main` merupakan production branch Vercel. Ini tidak sesuai dengan lingkup uji coba Preview yang disepakati.

**Tindakan pengamanan:**
- Membatalkan deployment Production yang masih dapat dibatalkan.
- Pemeriksaan riwayat menunjukkan tiga deployment Production telah mencapai status `READY`; deployment terbaru di antaranya memiliki alias `mini-universe.vercel.app`. Deployment tersebut merupakan artefak deployment, bukan persetujuan peluncuran publik.
- Mengubah Vercel Deployment Protection menjadi SSO untuk **semua** target (`deploymentType: all`).
- Verifikasi pengaturan proyek menunjukkan `live: false`; alias deployment tidak dibuka untuk publik tanpa autentikasi tim.
- Menambahkan `vercel.json` dengan `git.deploymentEnabled.main = false`, agar push pada branch `main` tidak lagi memicu deployment otomatis.
- Deployment Preview yang sudah diverifikasi tetap berstatus `READY`.

**Batasan platform:** upaya mengatur Deployment Policy granular melalui API ditolak karena fitur tersebut memerlukan paket Pro/Enterprise. Tidak dilakukan upgrade paket.

**Verifikasi pengamanan:** setelah `vercel.json` ditambahkan, pemeriksaan riwayat tidak menunjukkan deployment baru untuk commit konfigurasi tersebut. Status proyek tetap `live: false` dan SSO Protection tetap aktif untuk semua target.

**Catatan sisa:** tiga deployment Production berstatus READY masih tercatat di riwayat Vercel. Akses proyek telah dilindungi SSO untuk semua target, tetapi riwayat deployment tersebut tidak dihapus. Jangan promosikan atau membuka akses publik. Bila nanti ingin peluncuran Production, harus ada persetujuan eksplisit dan pemeriksaan sebelum tindakan.


## 20 Desember 2026 — Sesi 4: Penyegaran visual homepage

**Tujuan:** menanggapi umpan balik bahwa tampilan awal terlalu kaku untuk Mini Universe yang ditujukan kepada anak-anak.

**Perubahan pada branch `preview/initial`:**
- Menata ulang homepage dengan bahasa visual yang lebih ceria, ramah anak, dan berorientasi petualangan.
- Mengganti palet gelap menjadi latar terang hangat dengan aksen pastel biru, merah muda, kuning, dan hijau.
- Memperkenalkan ilustrasi dunia/planet berbasis CSS, elemen dekoratif awan/bintang, tombol lebih ekspresif, kartu fitur berwarna, dan banner ajakan.
- Memperbarui teks antarmuka agar lebih mengundang anak untuk menjelajah.
- Menjaga tata letak responsif dan menghormati preferensi reduced motion.

**Berkas:** `app/page.tsx`, `app/globals.css`.

**Status verifikasi:** perubahan berhasil dikomit ke branch Preview. Vercel membuat deployment Preview baru; pada pemeriksaan awal status masih `QUEUED`. Belum dinyatakan READY atau teruji visual sampai build selesai dan halaman diperiksa di browser.

**Batasan:** belum menambahkan model 3D, animasi kompleks, autentikasi, atau fitur permainan aktif. Ilustrasi saat ini merupakan dekorasi CSS ringan untuk tahap desain awal.

**Langkah berikutnya:** tunggu deployment Preview selesai, periksa tampilan desktop dan ponsel, lalu kumpulkan umpan balik sebelum mengembangkan komponen UI berikutnya.


## 20 Desember 2026 — Sesi 5: Rebranding Grisan Universe dan fondasi multi-tema

**Permintaan pengguna:** mengganti nama tampilan menjadi Grisan Universe, mendukung beberapa tema, dan mempertimbangkan animasi dari aplikasi yang akan dikonfirmasi.

**Perubahan pada branch `preview/initial`:**
- Mengganti branding antarmuka dan metadata halaman menjadi **Grisan Universe**; nama repository GitHub tetap `mini-universe` untuk menjaga identitas teknis dan integrasi yang sudah berjalan.
- Menambahkan pemilih tema interaktif: Candy, Space, Jungle, dan Ocean.
- Menambahkan komponen `app/components/theme-picker.tsx` dan token/palet tema pada `app/globals.css`.
- Tema dapat diganti saat halaman digunakan. Persistensi pilihan ke profil atau penyimpanan browser belum diterapkan.
- Animasi eksternal belum diintegrasikan; aplikasi sumber, jenis animasi, format ekspor, dan ketentuan lisensinya masih perlu dikonfirmasi.

**Berkas kode:** `app/page.tsx`, `app/layout.tsx`, `app/components/theme-picker.tsx`, `app/globals.css`.

**Status verifikasi:** perubahan telah dikirim ke branch Preview. Pemeriksaan build dan tampilan akhir belum selesai; tidak menyatakan siap sebelum status deployment dan halaman diperiksa.

**Langkah berikutnya:** periksa deployment Preview, lalu tentukan aplikasi animasi yang dimaksud sebelum memilih format integrasi.


## 20 Desember 2026 — Sesi 6: Konfirmasi Rive untuk animasi

**Konfirmasi pengguna:** aplikasi animasi yang dimaksud adalah **Rive** (https://rive.app).

**Hasil penelusuran dokumentasi resmi:**
- Rive menyediakan runtime web dan React untuk memuat file animasi .riv.
- State Machine memungkinkan animasi merespons input seperti boolean, angka, dan trigger; ini cocok untuk menghubungkan animasi karakter/UI dengan event permainan.
- Runtime Rive bersifat open-source MIT dan tidak mengenakan runtime fee/royalti menurut informasi resmi yang diperiksa.
- Paket Free mengizinkan ekspor runtime, tetapi hasil ekspor menampilkan splash screen Rive. Ketentuan plan perlu diperiksa kembali saat akan menerbitkan aset.

**Rencana penggunaan di Grisan Universe:**
- Kandidat awal: karakter maskot/pendamping, ekspresi karakter, tombol/interaksi UI, feedback benar/salah, dan animasi reward.
- Rive melengkapi ilustrasi CSS dan rencana dunia 3D; tidak menggantikan engine 3D atau sistem multiplayer.
- Aset .riv akan diletakkan pada folder aset khusus setelah tersedia dan ditinjau.
- Integrasi React harus diuji terhadap versi React/Next.js yang digunakan sebelum memilih paket runtime final.
- Tidak memasukkan animasi ke semua komponen sekaligus; mulai dari satu komponen kecil, ukur ukuran aset dan performa, lalu evaluasi.

**Status:** aplikasi telah dikonfirmasi, tetapi belum ada file .riv, paket runtime, atau kode integrasi yang ditambahkan. Belum ada perubahan deployment pada sesi ini.

**Langkah berikutnya:** pengguna dapat menyiapkan atau memilih satu animasi Rive pertama untuk maskot/karakter. Setelah file .riv tersedia, lakukan uji integrasi kecil pada branch Preview dan catat hasilnya.


## 20 Desember 2026 — Sesi 7: Penyederhanaan pendekatan animasi

**Keputusan pengguna:** memilih pendekatan yang lebih sederhana daripada Rive.

**Keputusan arah teknologi:**
- CSS Animation menjadi pilihan utama untuk dekorasi dunia, gerakan elemen UI, transisi, dan feedback visual sederhana.
- Lottie digunakan untuk animasi siap pakai secara selektif, misalnya ikon, loading, hadiah, dan karakter sederhana.
- Tidak memasang runtime/dependensi Lottie sebelum aset dan kasus penggunaan pertama tersedia.
- Three.js tetap berada di roadmap untuk dunia virtual 3D pada tahap lanjutan.
- Rive ditunda dan tidak menjadi kebutuhan maupun dependensi proyek saat ini.

**Dampak:** tidak ada paket baru, file animasi, atau perubahan kode aplikasi pada sesi ini. Keputusan ini menjaga fondasi tetap ringan dan menghindari pekerjaan karakter khusus sebelum fitur inti siap.

**Dokumentasi:** Arsip Induk, Keputusan, Log Pengembangan, dan Catatan Perubahan diperbarui agar keputusan terbaru menggantikan arah Rive sebelumnya. Riwayat pembahasan Rive dipertahankan sebagai catatan historis.

**Langkah berikutnya:** lanjutkan pengembangan fondasi UI/fitur inti. Saat ada kebutuhan animasi konkret, implementasikan CSS terlebih dahulu; tambahkan Lottie hanya untuk komponen yang memang membutuhkan animasi siap pakai.


## 20 Desember 2026 — Sesi 8: Animasi CSS ringan dan sinkronisasi CI Preview

**Tujuan:** memberi homepage sedikit kehidupan tanpa menambah dependensi, menjaga aksesibilitas gerak, dan memastikan branch Preview ikut diperiksa otomatis.

**Perubahan kode pada `preview/initial`:**
- Menambahkan animasi CSS sederhana untuk kilau bintang, gerakan awan, dan gerak mengambang planet pada ilustrasi homepage.
- Menonaktifkan animasi dekoratif saat pengguna mengaktifkan preferensi `prefers-reduced-motion`.
- Memperluas pemicu GitHub Actions agar push dan pull request pada `preview/**` ikut menjalankan typecheck dan production build, selain `main`.

**Berkas:** `app/globals.css`, `.github/workflows/ci.yml`.

**Batasan:** tidak menambahkan Lottie, Rive, Three.js, library animasi, database, atau integrasi CBT. Animasi hanya dekorasi UI; tidak mengubah alur permainan yang direncanakan.

**Verifikasi:** commit kode dan workflow berhasil dibuat di branch Preview. GitHub Actions run #40 selesai dengan status **success**; langkah TypeScript check dan production build keduanya sukses. Deployment Vercel `dpl_DpRG5LkbrXDP1H3FMxoVgV7teC5R` berstatus **READY**, target `preview`, branch `preview/initial`, commit `0f94fe79a5bef3191d20df9d456c0851d4705e89`. Pemeriksaan halaman melalui web checker tidak dapat mengakses URL deployment yang dilindungi; HTTP 200 untuk deployment terbaru belum diklaim. Pemeriksaan visual manual di browser pengguna masih diperlukan.

**Langkah berikutnya:** periksa CI dan deployment Preview. Jika lulus, tandai fondasi UI awal terverifikasi dan lanjutkan satu fitur inti paling sederhana.


## 20 Desember 2026 — Sesi 9: Konsolidasi kode dan perubahan ke Production-first

**Keputusan pengguna:** langsung menggunakan Production agar satu perubahan tidak perlu menghasilkan deployment Preview lalu Production.

**Alasan dan dampak:** strategi Preview ke Production diganti menjadi satu jalur rilis. Branch main menjadi sumber deployment Production; Preview otomatis dinonaktifkan pada proyek Vercel. GitHub Actions tetap menjadi pemeriksaan TypeScript dan production build. Dengan demikian, perubahan kode yang disetujui menghasilkan satu deployment Vercel, bukan dua.

**Konsolidasi kode:** tampilan terbaru yang sebelumnya hanya berada di branch pengembangan disalin ke main dalam satu commit terkoordinasi:
- Homepage Grisan Universe dan ilustrasi dunia.
- Pemilih tema Candy, Space, Jungle, dan Ocean.
- Metadata dan bahasa halaman Grisan Universe.
- Animasi CSS ringan untuk bintang, awan, dan planet, termasuk dukungan prefers-reduced-motion.

**Konfigurasi deployment:**
- Mengaktifkan deployment dari main pada vercel.json.
- Menonaktifkan Preview deployment pada pengaturan proyek Vercel.
- Mempertahankan Vercel SSO Protection untuk semua target; perubahan ini bukan persetujuan untuk membuka website ke publik.
- Repository CBT tidak disentuh; Supabase dan layanan lain belum dihubungkan.

**Verifikasi akhir:**
- Commit konsolidasi pada main: `bbc8d9cb9a0d857d557dc1de57c6211409557adc`.
- GitHub Actions run #54 (`50629753014`) selesai dengan status **success**; TypeScript check dan production build keduanya sukses.
- Deployment Vercel `dpl_CxAixLE1jPBRB2sWL9oy2xnVdcpC` selesai dengan status **READY**, target **production**, branch `main`.
- URL deployment: https://mini-universe-hc525192i-heins14-6684.vercel.app
- Vercel SSO Protection tetap aktif untuk semua target. Deployment Production bukan peluncuran publik.
- Preview deployment otomatis dinonaktifkan pada proyek.
- Project-level Ignored Build Step diatur agar perubahan yang hanya mengubah `docs/**` atau `README.md` tidak membuat deployment Vercel baru; GitHub Actions tetap memeriksa commit. Perilaku skip perlu dipastikan pada push dokumentasi berikutnya.

**Catatan:** akses ke deployment tetap memerlukan autentikasi tim Vercel. Pemeriksaan visual manual lintas perangkat belum dilakukan.

**Langkah berikutnya:** setelah deployment Production terverifikasi, lanjutkan fondasi akun dan profil pemain dengan database Grisan Universe terpisah. Periksa biaya/kuota Supabase sebelum membuat proyek atau tabel.

## 20 Desember 2026 — Sesi 4: Database Supabase dan fondasi koneksi

**Tujuan:** menyiapkan database terpisah untuk Grisan Universe tanpa menyentuh database CBT sumber.

**Keputusan dan provisioning:**
- Pengguna menyetujui penghapusan salah satu atau kedua proyek lama, tetapi agar isolasi data lebih jelas dipilih membuat proyek baru.
- Proyek `grisan-universe` dibuat pada organisasi `Heins14`.
- Project ref: `zkafqrtlobkelyaprncx`.
- Region: Singapore (`ap-southeast-1`).
- Paket organisasi: Free; estimasi biaya pembuatan proyek saat provisioning: US$0/bulan.
- Status diverifikasi `ACTIVE_HEALTHY`; PostgreSQL 17.12.
- Database CBT `tka-platform` tidak disentuh. Proyek lama tidak digunakan ulang oleh Grisan.

**Migration:**
- Migration `20261220132757_create_game_profiles` berhasil diterapkan.
- Tabel `public.game_profiles` dibuat dengan foreign key ke `auth.users`.
- RLS aktif; policy SELECT, INSERT, UPDATE hanya untuk baris dengan `auth.uid() = id`.
- Tabel diverifikasi melalui daftar tabel; saat verifikasi belum ada baris pemain.
- Security, Performance, dan Health checks Supabase selesai tanpa temuan warning/critical.
- Sumber SQL migration disimpan pada `supabase/migrations/20261220132757_create_game_profiles.sql`.

**Koneksi aplikasi:**
- Menambahkan dependensi `@supabase/ssr` dan `@supabase/supabase-js` dengan versi tetap.
- Menyiapkan helper browser, server, dan Next.js Proxy.
- Menambahkan environment variables `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` pada proyek Vercel `mini-universe`, target Production dan Development.
- Nilai key tidak disimpan di repository atau ditulis dalam arsip.

**Koreksi arsip deployment:**
- Menghapus klaim bahwa perubahan docs saja dikecualikan dari deployment.
- Ignored Build Step sudah tidak digunakan; setiap commit main, termasuk dokumentasi saja, dapat memicu Production deployment.
- Pembaruan kode dan arsip digabung dalam satu commit rilis untuk mengurangi deployment yang tidak perlu.

**Batasan dan keputusan lanjutan:**
- UI login/registrasi belum dibuat.
- Model akun pemain perlu diputuskan sebelum UI dibuat, dengan mempertimbangkan pengguna usia sekolah, privasi, dan provisioning oleh admin/wali.
- XP, koin, dan reward tidak dimasukkan ke tabel profil yang dapat diperbarui pemain.
- Belum ada integrasi CBT, realtime, atau fitur permainan yang diaktifkan.

**Langkah berikutnya:** pasang helper Supabase pada source, jalankan CI, verifikasi deployment Production, lalu tentukan alur akun pemain yang aman sebelum membangun UI autentikasi.


**Verifikasi setelah commit sesi 4:**
- Commit GitHub: `4d63b675edefb1a6fd6f8e76a1facc8a80542147`.
- GitHub Actions run #56 (`50631660791`) selesai **success**; dependency install, TypeScript check, dan production build semuanya lulus.
- Deployment Vercel `dpl_8tAU6xVieG31bxMAwhWP5366zeSp` selesai **READY**, target Production, branch main.
- URL deployment: https://mini-universe-4kl6pmfvf-heins14-6684.vercel.app
- Vercel SSO Protection tetap aktif; website belum menjadi peluncuran publik.
- Preview otomatis tetap dinonaktifkan.


## 20 Desember 2026 — Sesi 5: Fondasi login kode pemain dan profil

**Tujuan:** membangun pintu masuk akun Grisan Universe tanpa meminta email pribadi siswa, tetap menggunakan Supabase Auth untuk password dan sesi.

**Temuan teknis:** Supabase Auth password sign-in menerima email atau nomor telepon; tidak ada identifier username khusus pada alur password standar. Karena kebutuhan produk adalah kode pemain + password, dipilih pemetaan server-side deterministik dari kode pemain ke identifier internal `<kode>@players.grisan.invalid`. Domain `.invalid` tidak ditujukan untuk menerima email. Keputusan dicatat pada ADR-017.

**Perubahan kode:**
- Menambahkan helper normalisasi kode pemain dan pemetaan identifier Auth di `src/lib/auth/player-login.ts`.
- Menambahkan Server Action login dan logout pada `app/login/actions.ts`.
- Menambahkan halaman login `app/login/page.tsx` dengan kode pemain + password; tidak ada pendaftaran mandiri.
- Menambahkan halaman profil `app/profile/page.tsx` yang memverifikasi claims dan membaca profil hanya milik pengguna login.
- Menghubungkan tombol masuk homepage ke `/login`.
- Menambahkan gaya responsif halaman login/profil pada `app/globals.css`.

**Keamanan dan batasan:**
- Password tetap diverifikasi Supabase Auth; tidak disimpan pada tabel profil.
- Browser tidak mengetahui service-role key dan tidak ada service-role key yang ditambahkan.
- Pesan login gagal bersifat generik.
- Akun harus dibuat dan dikonfirmasi oleh admin/pengelola. Panel provisioning dan reset password belum dibuat.
- Belum ada akun uji, sehingga login nyata belum diverifikasi.
- Tidak ada perubahan ke database CBT atau repository CBT.

**Verifikasi yang harus dilakukan:** GitHub Actions typecheck dan production build; deployment Vercel READY; setelah itu buat satu akun uji melalui Supabase Dashboard dan uji login/logout serta RLS.

**Langkah berikutnya:** selesaikan CI/deployment, lalu provisioning akun uji dan verifikasi alur login.


**Catatan perbaikan CI — 20 Desember 2026:**
- GitHub Actions run #58 menemukan satu kesalahan tipe pada pembacaan hasil `supabase.auth.getClaims()` di halaman profil.
- Bentuk respons diperbaiki agar membaca `data` langsung sebagai claims, sesuai tipe aktual SDK.
- Perbaikan dicatat pada commit berikutnya dan harus diverifikasi ulang melalui TypeScript check serta production build.


**Koreksi lanjutan pembacaan claims — 20 Desember 2026:**
- Build pertama setelah perbaikan menunjukkan SDK mengembalikan objek `data` dengan payload JWT di properti `data.claims`; `sub` berada pada `data.claims.sub`.
- Pembacaan profil diperbaiki agar menggunakan subject yang sudah diverifikasi dari `getClaims()`.
- Run CI #59 dan deployment pertama untuk commit tersebut gagal pada typecheck karena asumsi struktur respons. Perubahan berikutnya harus lulus sebelum dinyatakan selesai.


**Perbaikan prerender halaman profil — 20 Desember 2026:**
- Setelah typecheck lulus, production build mengungkap halaman `/profile` mencoba membuat klien Supabase saat static prerender di lingkungan CI yang memang tidak memiliki kredensial.
- Halaman profil ditetapkan dinamis (`force-dynamic`) agar pemeriksaan sesi dan koneksi Supabase baru berjalan saat ada permintaan pengguna, bukan pada waktu build.
- Ini juga sesuai kebutuhan halaman privat yang bergantung pada cookie sesi.


**Verifikasi akhir sesi 5 — 20 Desember 2026:**
- Commit kode profil dinamis: `5e881ce2b79619def952d11a3cbab4867f0d9da6`.
- GitHub Actions run #61 (`50634894595`) selesai **success**; TypeScript check dan production build keduanya lulus.
- Deployment Vercel `dpl_9nLrX3KcLDg498b3JA2TLSaB6xgR` selesai **READY**, target Production, branch main.
- Project Vercel diverifikasi tetap `live: false` dan SSO Protection aktif untuk semua target; tidak ada peluncuran publik.
- Dua migration pengamanan profil diterapkan: `lock_profile_writes_to_admin` dan `revoke_anonymous_profile_access`.
- Verifikasi SQL: authenticated dapat SELECT tetapi tidak INSERT/UPDATE; anon tidak memiliki SELECT grant; RLS aktif dengan satu policy SELECT kepemilikan. Security check selesai tanpa warning.
- Tidak ada akun pemain uji atau baris profil yang dibuat. Alur login UI sudah lolos build, tetapi autentikasi nyata belum dapat dinyatakan teruji sampai provisioning akun uji dilakukan.
- Tidak ada perubahan pada repository atau database CBT.

**Langkah berikutnya:** buat satu akun uji terkelola melalui Supabase Dashboard, buat profilnya melalui SQL Editor, lalu uji login/logout. Setelah itu bangun panel admin minimal untuk provisioning dan reset password.


## 20 Desember 2026 — Sesi 6: Role pemain dan fondasi panel pengelola

**Tujuan:** menyiapkan jalur admin tanpa membuka hak tulis tabel profil kepada pemain.

**Perubahan database:**
- Migration Supabase `20261220140753_add_player_roles` diterapkan.
- Kolom `game_profiles.role` ditambahkan dengan nilai `player/admin`, default `player`.
- Hak tabel tetap: authenticated SELECT saja; authenticated tidak dapat INSERT/UPDATE; anon tidak dapat SELECT.
- Migration tercatat di Supabase dan source SQL disimpan pada repository.

**Perubahan aplikasi:**
- Halaman profil membaca role dan menampilkan tautan panel hanya untuk admin.
- Route `/admin` dinamis, memverifikasi claims server-side, membaca profil milik pengguna, dan menolak pengguna tanpa role admin.
- Panel saat ini hanya fondasi aman; pembuatan akun pemain dan reset password belum tersedia.

**Verifikasi database:** migration tercatat sebagai `20261220140753 add_player_roles`; privilege authenticated SELECT=true, INSERT=false, UPDATE=false; anon SELECT=false. Belum ada akun Auth atau profil pemain yang dibuat.

**Langkah berikutnya:** buat satu akun pengelola pertama melalui Dashboard dan pasangkan profil ber-role admin menggunakan panduan `ADMIN_BOOTSTRAP.md`; uji login/logout dan akses /admin sebelum membuat fungsi provisioning pemain.


**Catatan CI #63 — sinkronisasi tipe database — 20 Desember 2026:**
- Deployment pertama untuk commit `315831a0c50cf58e39dc2da6c618b932164bfee9` gagal saat TypeScript karena file `src/types/database.ts` belum memuat kolom `role` yang baru ditambahkan ke Supabase.
- Skema database sudah benar; akar masalah adalah tipe aplikasi yang tertinggal.
- Tipe TypeScript kini diambil ulang dari skema Supabase aktif. Commit perbaikan harus menjalani CI dan deployment ulang sebelum dinyatakan berhasil.


**Verifikasi akhir sesi 6 — 20 Desember 2026:**
- Commit awal role admin `315831a0c50cf58e39dc2da6c618b932164bfee9` gagal build karena tipe TypeScript belum disinkronkan dengan kolom role. Temuan diperbaiki dengan mengambil ulang tipe langsung dari skema Supabase.
- Commit perbaikan: `e9c79463f87aec85f2206b10b11f27f76fcb96b0`.
- GitHub Actions run #64 (`50635526988`) **success**: TypeScript check dan production build lulus.
- Deployment Vercel Production `dpl_5S6oPY9oLNtou6xYLNqtUQDaeGrg` **READY** untuk branch main.
- Query verifikasi: `game_profiles` masih kosong (0 profil, 0 admin, 0 player); belum ada pengguna dibuat.
- Environment variables Vercel `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` diverifikasi ada untuk Production dan Development. Tidak ada secret key yang dibaca atau dimasukkan ke browser.
- Satu commit role pertama sempat gagal build; ini sudah diperbaiki sebelum sesi dinyatakan lulus. Tidak ada perubahan pada repository/database CBT.

**Langkah berikutnya yang diperlukan dari pemilik proyek:** buat satu Auth user pengelola dan baris profil role admin mengikuti `docs/ADMIN_BOOTSTRAP.md`. Jangan kirim password, token, atau secret melalui chat. Setelah langkah itu, uji login dan halaman `/admin`; panel CRUD siswa belum dibuat.


## 20 Desember 2026 — Sesi 7: Bootstrap akun pengelola pertama

**Tujuan:** mengaktifkan akun administrator pertama agar fondasi autentikasi dan panel dapat diuji.

**Tindakan:**
- Pemilik proyek membuat pengguna Auth internal `admin@players.grisan.invalid` melalui Supabase Dashboard.
- Pemeriksaan read-only pada Auth mengonfirmasi satu pengguna dengan email terkonfirmasi.
- Profil dipasangkan pada `public.game_profiles` menggunakan UUID Auth yang sama, username `admin`, display name `Pengelola Grisan`, avatar default `explorer-01`, dan role `admin`.
- Password tidak dibaca, tidak diminta, dan tidak dicatat dalam repository atau arsip.

**Verifikasi database:** join antara `auth.users` dan `public.game_profiles` mengembalikan satu akun yang sesuai; `auth_email_confirmed=true`, `role=admin`. Profil kini bukan lagi kosong.

**Batas verifikasi:** belum ada pengujian login/logout browser dari sisi pengguna; belum dapat menyatakan alur autentikasi end-to-end lulus sampai pemilik proyek mencoba masuk. Panel belum menyediakan CRUD akun pemain atau reset password.

**Langkah berikutnya:** pengguna login memakai kode `admin` dan password yang dibuatnya sendiri; periksa profil, buka `/admin`, lalu logout. Setelah itu lanjutkan fungsi provisioning pemain melalui endpoint server/Edge Function yang memeriksa admin pada setiap permintaan.


## 20 Desember 2026 — Sesi 8: Demo permainan mode tamu

**Keputusan pengguna:** untuk tahap prototipe, pengunjung boleh mencoba permainan tanpa kode pemain dan password. Fokus dipindahkan dari penyelesaian autentikasi ke pengalaman bermain awal.

**Perubahan kode:**
- Menambahkan route `/play` sebagai demo kuis edukatif yang dapat dimainkan tanpa sesi Supabase.
- Demo memuat tiga pertanyaan contoh, pilihan jawaban, umpan balik benar/salah, skor langsung, hasil akhir, dan tombol main ulang.
- Homepage mengarahkan CTA utama dan navigasi ke mode tamu; login akun tetap tersedia sebagai opsi terpisah.
- Tidak ada data demo yang disimpan ke database. Soal demo bukan data dari CBT.

**Batas keamanan:** route `/admin` tetap dilindungi autentikasi dan pemeriksaan role server-side. Tidak ada perubahan hak akses database, akun admin, maupun Supabase Auth. Vercel SSO Protection tetap aktif sehingga deployment belum menjadi website publik.

**Verifikasi:** perubahan kode sudah dikirim ke branch `main`; pemeriksaan GitHub Actions dan status deployment Production masih harus dipantau sebelum demo dinyatakan siap diuji.

**Langkah berikutnya:** pantau CI dan deployment; setelah READY, buka `/play` dan coba satu sesi kuis tanpa login.


## 20 Desember 2026 — Sesi 9: Universe Lounge sebagai hub utama

**Temuan:** route demo `/play` sebelumnya hanya berupa kuis singkat. Itu berguna sebagai uji interaksi soal, tetapi belum memenuhi konsep dunia virtual edukatif dan tidak boleh dijadikan halaman utama produk.

**Perubahan:**
- Membuat route `/lounge` sebagai pusat dunia Grisan Universe.
- Menambahkan area sambutan, avatar Explorer demo, status level/XP/koin contoh, kartu Battle Arena, Adventure World, Koleksi & Hadiah, misi awal, dan panel komunitas.
- Homepage diarahkan ke Lounge; Battle Arena menjadi mode aktif pertama melalui `/play`.
- Menambahkan styling responsif dan mengikuti sistem tema.

**Batasan:** ini masih Lounge 2D berbasis antarmuka, bukan dunia 3D interaktif. Belum ada room, pemain online nyata, chat, penyimpanan avatar/progres, XP/koin persisten, atau integrasi CBT. Angka status adalah placeholder. Tidak ada perubahan database Supabase atau CBT.

**Verifikasi:** perubahan dikirim ke `main`; CI dan deployment Production harus diperiksa. Vercel SSO Protection tetap aktif.


## 20 Desember 2026 — Sesi 10: Lounge ringkas, pendaftaran tertutup, dan profil pemain

**Tujuan:** menyederhanakan Lounge agar terasa seperti ruang berkumpul, memperjelas alur akun, dan memungkinkan pengguna menyiapkan identitas profil.

**Pemeriksaan database:**
- Supabase Auth sudah memiliki satu pengguna internal pengelola `admin@players.grisan.invalid` yang terkonfirmasi.
- Pemeriksaan `public.game_profiles` menemukan belum ada baris profil. Ini berbeda dari catatan arsip sebelumnya; tidak dibuat akun Auth admin baru.
- Profil `admin` dipasangkan ke pengguna Auth yang sudah ada dengan nama tampilan `Pengelola Grisan` dan role `admin`.

**Perubahan aplikasi:**
- Menyederhanakan `/lounge` menjadi ruang utama dengan sapaan, ilustrasi ruang, tombol masuk, dan satu kartu Battle Arena demo.
- Menambahkan `/register` sebagai halaman informasi bahwa pendaftaran mandiri ditutup. Tidak ada pendaftaran publik atau pembuatan admin kedua.
- Memperjelas pada halaman login bahwa akun pemain disiapkan pengelola.
- Menambahkan form profil untuk mengubah nama tampilan dan memilih avatar.
- Menambahkan Server Action yang memvalidasi nama dan daftar avatar yang diizinkan.

**Perubahan keamanan database:**
- Migration `20261220143759_allow_safe_profile_edits.sql` diterapkan dan dicatat di repository.
- Hak UPDATE hanya diberikan pada kolom `display_name`, `avatar_key`, dan `updated_at` untuk role authenticated.
- Policy UPDATE membatasi baris pada `auth.uid() = id`; username dan role tidak dapat diubah melalui form pemain.
- Tidak menambahkan service-role key ke frontend atau source code.

**Hasil dan batasan:** akun admin dan profilnya kini terpasang, tetapi login browser belum diuji dan password tidak diubah. Pendaftaran pemain publik tetap ditutup. Provisioning akun pemain oleh admin belum dibuat. XP, koin, multiplayer, chat, dan progres permainan belum tersedia. Database CBT tidak disentuh; Vercel SSO tetap aktif.

**Langkah berikutnya:** verifikasi CI/deployment, lalu pengguna menguji login akun admin dan menyimpan nama/avatar profil. Setelah itu bangun provisioning akun pemain dari panel admin.


## 21 Desember 2026 — Sesi 11: Panel pengelolaan akun pemain

**Tujuan:** menutup kebutuhan operasional setelah admin berhasil login: pengelola dapat membuat akun pemain tanpa membuka pendaftaran mandiri.

**Pemeriksaan awal:** panel `/admin` sebelumnya hanya menampilkan status akun admin. Belum ada Edge Function pada proyek Grisan. Tidak ada perubahan pada akun admin atau database CBT.

**Implementasi:**
- Deploy Edge Function `admin-player-management` pada Supabase Grisan; status `ACTIVE`, `verify_jwt=true`.
- Fungsi memverifikasi token Supabase dan memeriksa role `admin` dari `game_profiles` pada setiap request.
- Aksi tersedia: daftar pemain, membuat akun role `player`, dan mengatur ulang password pemain.
- Akun Auth menggunakan email internal `{kode}@players.grisan.invalid`; profil dibuat pada `game_profiles`. Jika insert profil gagal, akun Auth baru dibatalkan.
- Panel `/admin` diperbarui dengan form tambah pemain, daftar pemain, tombol muat ulang, dan form reset password.
- Source fungsi disimpan pada `supabase/functions/admin-player-management/index.ts`.

**Keamanan dan batasan:** service-role key hanya digunakan pada runtime Edge Function. Tidak ada endpoint pendaftaran publik, pembuatan admin, perubahan role, atau penghapusan akun. Kode pemain 3–20 karakter lowercase/angka/underscore; nama 1–40 karakter; password minimal 8 karakter. Password tidak disimpan pada `game_profiles`. Vercel SSO tetap aktif; database dan repository CBT tidak disentuh.

**Verifikasi:** Edge Function berhasil dideploy dan berstatus `ACTIVE` dengan JWT verification aktif. CI GitHub Actions dan deployment Vercel untuk perubahan panel masih harus diperiksa. Pengujian browser pembuatan akun, login pemain, reset password, serta penolakan role non-admin belum dilakukan.

**Langkah berikutnya:** setelah CI/deployment berhasil, admin membuat satu akun uji pemain, menguji login dan profil pemain, lalu memastikan akun player tidak dapat membuka `/admin` atau menjalankan Edge Function.


## 21 Desember 2026 — Kartu login cetak dan reset password
**Tujuan:** memudahkan admin membagikan kredensial awal dan membantu pemain yang lupa password.
**Perubahan:** Edge Function membuat password sementara acak pada create/reset dan mengembalikannya satu kali kepada admin. Panel admin menampilkan kartu login, tombol cetak, salin data login, dan pintasan memilih pemain untuk reset. Print layout diarahkan ke ukuran A6.
**Keamanan:** plaintext tidak disimpan di database, log, daftar pemain, atau arsip. Reset mengganti password sebelumnya; kartu lama tidak berlaku.
**Verifikasi:** Edge Function admin-player-management versi 2 berhasil dideploy dan berstatus ACTIVE dengan verify_jwt=true. CI/Vercel serta uji browser/printer dan login hasil kartu masih perlu diverifikasi.


## 21 Desember 2026 — Perbaikan build panel pengelola

**Temuan:** halaman `/admin` dan komponen Kelola Pemain sudah ada di repository, tetapi pengguna belum dapat melihatnya karena deployment sebelumnya gagal pada pemeriksaan TypeScript. Penyebabnya adalah `tsconfig.json` memasukkan file Supabase Edge Function berbasis Deno ke pemeriksaan TypeScript Next.js.

**Perbaikan:** mengecualikan folder `supabase/functions` dari TypeScript check aplikasi Next.js. Edge Function tetap dikelola dan dideploy melalui runtime Supabase; file sumbernya tidak dihapus atau dipindahkan.

**Kredensial cetak:** alur kartu login sudah tersedia di komponen admin. Password acak hanya dikembalikan satu kali saat create/reset; tidak disimpan ke tabel atau arsip. Reset password menerbitkan kartu pengganti.

**Verifikasi:** perubahan konfigurasi dikirim ke branch `main`. CI dan deployment Production baru harus lulus sebelum halaman dinyatakan siap. Pengujian browser dan printer tetap belum dilakukan.


## 21 Desember 2026 — Verifikasi build dan deployment panel admin

- GitHub Actions run `50696165769`: seluruh langkah sukses, termasuk TypeScript check dan production build.
- Deployment Vercel Production commit `b366e7e487e16640ac51d94023abbe0f74261d6e`: status READY; alias Production aktif.
- Halaman admin berada pada route `/admin`; komponen menyediakan pembuatan pemain, daftar, reset password, dan kartu login A6 siap cetak.
- Belum dilakukan pengujian browser menggunakan sesi admin pengguna. Tidak membuat akun pemain uji tanpa konfirmasi pengguna.
- Langkah berikutnya: pengelola membuka `/admin`, membuat satu akun uji, mencetak kartu, lalu memeriksa login dan pembatasan role.


## 21 Desember 2026 — Perbaikan daftar pemain dan input massal

**Keluhan pengguna:** daftar pemain pada panel admin tidak dapat dimuat. Pengguna juga meminta alur yang lebih sederhana, input beberapa pemain sekaligus, dan cetak kartu.

**Diagnosis:** log Edge Function menunjukkan request admin sampai ke fungsi dengan sesi Auth, tetapi fungsi mengembalikan 401 saat memvalidasi token. Pemeriksaan source menemukan ekstraksi token memakai regex dengan escape ganda sehingga awalan `Bearer ` tidak terhapus. Fungsi kemudian mengirim seluruh header sebagai token kepada `auth.getUser`.

**Perbaikan:**
- Mengganti ekstraksi token dengan pemeriksaan awalan `Bearer ` dan pemotongan tujuh karakter secara eksplisit.
- Mempertahankan JWT verification gateway dan pemeriksaan role admin di database.
- Menambahkan aksi `bulk-create` maksimal 100 pemain per request; hasil sukses dan gagal dilaporkan per baris.
- Menyederhanakan panel menjadi input massal, daftar yang dapat dicari, reset password, serta kartu login multi-cetak.
- Layout cetak menggunakan lembar A4 dua kolom; password tetap hanya tampil satu kali saat dibuat/direset.

**Verifikasi:** Edge Function versi 3 berstatus ACTIVE. Commit aplikasi dibuat pada branch `main`; CI dan deployment Production perlu dipantau. Belum membuat akun uji tanpa persetujuan pengguna.


**Verifikasi rilis perbaikan panel — 21 Desember 2026:**
- GitHub Actions run `50697188675` selesai **success**; TypeScript check dan production build lulus.
- Vercel Production deployment `dpl_22AQTVbtEBA3LmbVcsDASGVGMAUw` berstatus **READY** pada commit `0fee9f668570211ed8070d9d21b5fe304b9bd46d`.
- Supabase Edge Function `admin-player-management` versi 3 berstatus ACTIVE dengan `verify_jwt=true`.
- Belum ada akun uji dibuat. Pengujian daftar pemain, bulk create, cetak kartu, dan login masih memerlukan sesi browser admin.


## 21 Desember 2026 — Kelas, PIN sederhana, dan rekam poin

**Kebutuhan:** pengelola meminta kelas untuk tiap pemain, fondasi peringkat kelas/global/sekolah, password siswa yang mudah diingat, serta rekam poin per akun.

**Implementasi:**
- Migration `20261221003807_add_player_classes_and_points_history` diterapkan ke Supabase.
- `game_classes` menyimpan nama sekolah + nama kelas; `game_profiles.class_id` menghubungkan pemain ke kelas.
- Panel admin dapat membuat kelas, menempatkan akun lama, dan membuat batch pemain ke kelas terpilih.
- Password akun siswa baru/reset berupa PIN acak numerik 8 digit. Password akun admin tidak diubah.
- `player_point_events` menjadi ledger append-only; pemain hanya dapat membaca riwayatnya sendiri.
- Profil menampilkan kelas, total poin seluruh riwayat, dan daftar event terakhir.

**Batasan saat ini:** belum ada permainan yang memberi event poin, sehingga total saat ini 0 dan leaderboard belum diaktifkan. Tahap berikutnya adalah game edukatif pertama sebagai sumber poin; peringkat kelas/global/sekolah akan dihitung dari event tersebut.


**Verifikasi kelas dan poin — 21 Desember 2026:**
- Supabase migration `20261221003807` dan `20261221004045` tercatat pada database.
- RLS aktif di `game_classes` dan `player_point_events`; privilege SELECT hanya diberikan ke `authenticated`, tidak ke `anon`.
- Vercel Production deployment `dpl_24HaJ2g6ck2D5tApoGeQLrhGvvxw` berstatus READY. Build berhasil melewati TypeScript, compile, dan generate static pages.
- Edge Function admin versi 4 ACTIVE dengan JWT verification aktif.
- Belum ada kelas/akun contoh yang dibuat otomatis; uji fungsional admin tetap menunggu pengguna.


## 21 Desember 2026 — Penyederhanaan pusat pengelolaan admin

**Masalah:** panel admin sebelumnya menumpuk pembuatan kelas, input massal peserta, daftar pemain, dan reset PIN dalam satu halaman panjang. Ini menyulitkan operator sekolah.

**Perubahan:**
- Membagi panel menjadi empat tab: Ringkasan, Peserta, Kelas, dan Kartu PIN.
- Ringkasan menampilkan jumlah peserta, kelas, dan peserta yang belum memiliki kelas.
- Memindahkan formulir ke menu sesuai tugas agar pengelola tidak melihat semua kontrol sekaligus.
- Menambahkan tata letak tab responsif untuk layar ponsel.

**Batasan:** fungsi data tetap memakai endpoint admin yang sudah ada; belum menambahkan edit profil peserta, status aktif/nonaktif, hapus akun, laporan, atau pengaturan permainan. Tidak ada akun/kelas uji yang dibuat dan tidak ada perubahan pada database CBT.

**Verifikasi:** perubahan kode dan dokumentasi dikomit ke branch `main`; CI dan deployment belum dikonfirmasi pada saat pencatatan.

**Langkah berikutnya:** tunggu CI/build, lalu uji keempat menu melalui browser. Setelah stabil, tambahkan operasi edit peserta dan status akun dengan mekanisme aman di Edge Function.


## 21 Desember 2026 — Perbaikan validasi JSX panel admin

- GitHub Actions menemukan kesalahan sintaks JSX pada `app/admin/player-manager.tsx` akibat karakter newline yang tersimpan sebagai teks literal.
- Karakter pemisah tersebut diperbaiki menjadi baris baru sebenarnya pada commit `845260d80fd989646006f946768f5120eca33004`.
- Workflow untuk commit sebelumnya memang gagal pada tahap TypeScript; production build dilewati. Hasil commit perbaikan masih menunggu CI baru.
- Tidak ada perubahan database, akun, kelas, atau konfigurasi deployment dalam perbaikan ini.


## 21 Desember 2026 — Koreksi lanjutan JSX tab Kartu PIN

- Pemeriksaan CI setelah koreksi pertama menemukan dua sisa masalah: pemisah baris literal sebelum kondisi tab, dan penutup kondisi tab Kartu PIN yang belum lengkap.
- Keduanya diperbaiki pada commit `9e86ae9f3b3679c7900842d88dd3ffe70d6bf03e`.
- CI terbaru harus menjadi acuan; tidak ada perubahan database maupun deployment.


## 21 Desember 2026 — Edit nama peserta dari panel admin

- Pemeriksaan GitHub Actions run `50732028485` sukses: instalasi dependensi, TypeScript, dan production build lulus.
- Deployment Vercel Production untuk commit arsip `2b0b3dc` berstatus READY; proteksi SSO tidak diubah.
- Edge Function `admin-player-management` diperbarui ke versi 5 ACTIVE dengan aksi `update-player-name`. Aksi memverifikasi JWT dan role admin, memvalidasi kode pemain serta nama 1–40 karakter, lalu hanya memperbarui `display_name` dan `updated_at`.
- Panel Peserta kini menyediakan tombol **Edit nama**. Perubahan nama tidak mengubah kode login, PIN, kelas, maupun riwayat poin.
- Perubahan UI terbaru menunggu CI dan deployment berikutnya. Tidak ada akun/kelas uji yang dibuat.


## 21 Desember 2026 — Implementasi awal Lounge dan Grisan Racing

**Pemeriksaan awal:** CI run `50732254962` selesai sukses (TypeScript check dan production build) untuk perubahan edit nama peserta. Deployment Vercel untuk SHA `36a166dc7c4d3c37b1e2b544b0621c5f` belum ditemukan.

**Implementasi baru:**
- Membuat `app/racing/page.tsx`, game balap solo delapan ronde dengan pertanyaan perkalian/pembagian dasar. Soal dibuat acak dengan operand 1–10; operasi pembagian dibentuk dari hasil perkalian sehingga jawabannya bilangan bulat; pilihan jawaban berada pada rentang 1–100.
- BOOST hanya bertambah saat jawaban benar. Perhitungan bonus berdasarkan waktu respons, dengan batas minimum; jawaban salah tidak menambah boost.
- Memperbarui `app/lounge/page.tsx` menjadi social hub bertema pulau, avatar ilustratif, portal, dan kartu destinasi menuju Racing, Mini Challenge, serta Profil.
- Menambahkan CSS responsif untuk scene Lounge dan lintasan Racing di `app/globals.css`, tanpa dependensi eksternal.

**Batas MVP:** visual 3D saat ini adalah CSS 3D-style, bukan Three.js/WebGL. Racing masih solo dan client-side; skor belum tervalidasi server, belum tersimpan ke `player_point_events`, dan belum masuk peringkat. Soal adalah bank aritmetika lokal, bukan data CBT. Tidak ada perubahan pada repo/database CBT atau Supabase schema.

**Pemeriksaan berikutnya:** jalankan CI TypeScript/build pada commit game; perbaiki error sebelum mempertimbangkan deployment. Vercel SSO tetap aktif dan tidak ada perubahan konfigurasi deployment.


## 21 Desember 2026 — Mengamankan alur Grisan Racing

**Verifikasi sebelumnya:** GitHub Actions run `50733254370` sukses untuk Lounge/Racing versi awal: instalasi dependensi, TypeScript, dan production build seluruhnya lulus.

**Perubahan server dan aplikasi:**
- Menambahkan migration `20261221012000_create_private_racing_attempts.sql`; tabel `racing_attempts` hanya dapat diakses service role, dengan RLS aktif dan tanpa grant ke anon/authenticated.
- Menambahkan Edge Function `racing-game` (aktif v1, JWT verification aktif). Fungsi memvalidasi user melalui Auth dan memastikan role `player`; membuat pertanyaan dan kunci di server; browser hanya menerima prompt dan opsi.
- Jawaban dikirim per ronde; server menghitung waktu, ketepatan, boost, dan total. Conditional update berdasarkan ronde mencegah satu ronde yang sama diproses dua kali.
- Pada ronde terakhir, server menulis reward ke ledger `player_point_events` memakai `reference_key` unik untuk idempotensi.
- Mengubah `app/racing/page.tsx` agar meminta login, memakai Edge Function, menampilkan hasil server, dan memulai attempt baru.
- Menyelaraskan tipe database di `src/types/database.ts`.

**Aturan reward:** 10 poin untuk setiap jawaban benar ditambah `floor(boost/10)`; boost bertambah hanya untuk jawaban benar dan bonusnya lebih tinggi jika waktu respons lebih cepat. Tidak ada poin jika semua jawaban salah.

**Batas yang masih ada:** game tetap solo, visual lintasan/lounge tetap CSS 3D-style, leaderboard belum dibuat, dan bank soal CBT belum terhubung. CI untuk commit server-side terbaru harus lulus sebelum dinyatakan siap; deployment Vercel tidak otomatis dijamin karena auto deployment main dinonaktifkan.


**Pemeriksaan keamanan tambahan:** Edge Function diperbarui ke v2 untuk menolak pilihan di luar opsi yang diterbitkan. Query verifikasi database memastikan RLS aktif, anon/authenticated tidak memiliki SELECT, dan service_role memiliki SELECT. Security Advisor menampilkan INFO RLS tanpa policy (disengaja karena tabel hanya untuk service role) serta WARN Leaked Password Protection nonaktif; pengaturan Auth tersebut belum diubah.


**Status verifikasi terakhir:** Supabase migration berhasil diterapkan; query privilege memastikan RLS aktif dan tidak ada SELECT untuk anon/authenticated. Edge Function `racing-game` aktif v2 dengan JWT verification. GitHub Actions run `50733746260` dibatalkan oleh runner saat langkah setup Node (bukan kegagalan TypeScript/build); percobaan ulang belum mengembalikan job. Vercel tidak menemukan deployment untuk SHA UI terbaru `b7d97f98d517abf8979bf6400c6626f15a11eb6a`. Karena itu fitur belum dinyatakan lolos CI atau tayang di Production. Pengujian end-to-end menunggu akun pemain nyata; tidak dibuat akun uji.

## 21 Desember 2026 — Perbaikan verifikasi build Racing

**Temuan:** setelah pemisah baris literal di `app/racing/page.tsx` diperbaiki pada commit `c3290abebb955d839f19b4de23b043a2e72d321d`, GitHub Actions berhasil melewati setup Node, instalasi dependensi, dan TypeScript check. Production build kemudian gagal saat prerender `/racing` karena runner CI tidak memiliki `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; komponen client membuat Supabase client saat prerender.

**Perbaikan jalur CI:**
- Workflow diberi environment placeholder khusus build CI; nilai ini bukan kredensial proyek dan tidak digunakan pada deployment Vercel.
- Perubahan dokumentasi saja dikecualikan dari trigger CI agar pembaruan arsip tidak membatalkan build yang sedang berjalan.
- Commit workflow: `08e70929e7440549abf58a5a5661d3a6a9675728`.

**Status:** workflow run `50736469305` untuk konfigurasi baru masih queued saat pencatatan. TypeScript check pada commit kode sudah lulus; production build belum dinyatakan lulus. Vercel Production tidak diubah dan SSO tetap aktif.


**Hasil lanjutan verifikasi CI — 21 Desember 2026:** GitHub Actions run `50736469305` selesai **success**. Setup Node, install dependencies, TypeScript check, dan production build seluruhnya lulus setelah workflow menyediakan environment placeholder khusus CI. Placeholder hanya untuk build runner; environment Vercel tetap menjadi sumber konfigurasi runtime. Arsip diperbarui dan docs-only tidak lagi memicu CI. Belum ada deployment Vercel untuk kode Racing terbaru.


## 21 Desember 2026 — Papan peringkat pemain
**Tujuan:** mengaktifkan peringkat kelas, sekolah, dan global setelah Grisan Racing menjadi sumber poin pertama.

**Perubahan:**
- Menambahkan Edge Function `leaderboard` yang memverifikasi JWT dan role `player`, membaca profil/kelas/ledger melalui service role, lalu menghitung total poin.
- Menambahkan scope Global, Kelas saya, dan Sekolah saya. Peringkat kelas/sekolah hanya menampilkan lingkup milik pemain yang sedang login.
- Menambahkan halaman `/leaderboard` dengan ringkasan poin dan peringkat pribadi, tab lingkup, serta daftar hingga 100 pemain.
- Menambahkan portal Papan Peringkat pada Lounge dan CSS responsif.
- Fungsi dideploy ke Supabase Grisan versi 1 dengan JWT verification aktif.

**Privasi:** respons hanya menampilkan nama tampilan, kelas/sekolah, poin, dan peringkat. UUID, kode pemain, PIN, email internal, dan kunci jawaban tidak dikirim ke browser.

**Verifikasi:** CI untuk commit akhir fitur masih berjalan/menunggu. Pengujian browser menunggu akun pemain nyata; tidak membuat akun uji. Vercel Production tidak diubah dan SSO tetap aktif.


**Verifikasi papan peringkat — 21 Desember 2026:** GitHub Actions run `50736870155` selesai **success** pada commit kode terakhir `dafe78a2dd7e8b955107a4acb0b92dd831383638`; TypeScript check dan production build lulus. Edge Function `leaderboard` diperbarui ke versi 2 ACTIVE dengan `verify_jwt=true`. Peringkat menghitung posisi akun dari seluruh pemain dalam scope, sementara UI menampilkan hingga 100 entri. Pengujian browser masih menunggu akun pemain nyata. Tidak ada deployment Vercel baru.


## 21 Desember 2026 — Admin dapat mencoba Racing
**Permintaan:** pengelola ingin menguji game menggunakan akun admin yang sudah login, tanpa harus berganti akun pemain.

**Implementasi:**
- `racing-game` mengizinkan role `player` dan `admin` setelah JWT valid dan role diverifikasi dari database.
- `leaderboard` mengizinkan admin/player dan mengambil kedua role ke daftar peserta ranking.
- Attempt Racing dan poin admin tetap terikat pada user ID admin yang sedang login; tidak ada impersonasi atau penulisan ke profil pemain lain.
- Copy pada Racing dan Leaderboard disesuaikan agar tidak mengasumsikan hanya pemain yang dapat bermain.
- Edge Functions dideploy: `racing-game` v3 ACTIVE dan `leaderboard` v3 ACTIVE, `verify_jwt=true`.

**Verifikasi:** deployment Edge Functions sukses. CI untuk perubahan UI/TypeScript masih perlu diperiksa. Belum ada deployment Vercel baru; SSO tetap aktif.


**Verifikasi akhir admin-play — 21 Desember 2026:** GitHub Actions run `50738464484` selesai success; TypeScript check dan production build lulus. Supabase `racing-game` v3 ACTIVE dan `leaderboard` v3 ACTIVE, keduanya `verify_jwt=true`. Query database memastikan profil admin tersedia dengan role `admin`; belum ada kelas yang ditetapkan. Karena deployment Vercel belum dilakukan, perubahan UI belum tersedia di URL Production. Tidak ada akun baru atau perubahan role.


## 21 Desember 2026 — Leaderboard berdasarkan mode permainan
- Menambahkan pilihan Total Poin dan Grisan Racing pada halaman `/leaderboard`.
- Mengubah Edge Function `leaderboard` agar menghitung hasil terbaik Racing per akun menggunakan jumlah jawaban benar, poin BOOST, dan durasi server.
- Menambahkan statistik benar/8 dan waktu balapan pada daftar Racing.
- Menambahkan styling ringkas untuk metadata Racing.
- Edge Function `leaderboard` berhasil dideploy versi 4 ACTIVE, `verify_jwt=true`.
- CI TypeScript/build dan uji end-to-end masih menunggu.
- Deployment Vercel Production tertahan karena batas deployment API harian akun telah tercapai (HTTP 402 `api-deployments-free-per-day`). Tidak ada pengaturan paket, SSO, atau keamanan yang diubah.


## Verifikasi leaderboard multi-mode — 21 Desember 2026
- GitHub Actions run `50739174474` selesai SUCCESS: TypeScript check dan production build lulus untuk perubahan UI leaderboard.
- Edge Function `leaderboard` versi 4 terverifikasi ACTIVE dengan `verify_jwt=true`.
- Pemeriksaan database menemukan belum ada attempt Racing; papan Racing akan terisi setelah permainan selesai dengan akun yang sudah tersedia.
- UI belum dirilis ke Vercel Production karena kuota API deployment harian Vercel (HTTP 402). Deployment terakhir yang READY masih memakai commit `0a054e1373b25344c0bb98db2a23d16cc7dbe2cd`, bukan kode UI terbaru.


## 21 Desember 2026 — Beralih dari CSS 3D-style ke Three.js
**Masalah:** Lounge dan Racing sebelumnya memakai elemen CSS/emoji yang tampak seperti ilustrasi, bukan animasi 3D sungguhan.

**Implementasi:**
- Menambahkan dependency `three`.
- Membuat `ThreeWorldScene` pada `app/components/three-world-scene.tsx`: pulau low-poly, pepohonan, portal, avatar, bangku, awan bergerak, dan idle animation.
- Membuat `ThreeRacingScene` pada `app/components/three-racing-scene.tsx`: lintasan melingkar, batas lintasan, kart low-poly, pengemudi, roda berputar, dan BOOST yang memengaruhi laju.
- Mengganti scene mock CSS pada `/lounge` dan `/racing`; alur login, soal, validasi server, reward, dan leaderboard tidak diubah.
- Menambahkan batas pixel ratio 1.5, tanpa shadow map, reduced-motion, ResizeObserver, cleanup renderer/geometry/material, dan fallback tanpa WebGL.

**Status verifikasi:** Perubahan kode telah tersimpan di branch `main`. CI untuk commit Three.js dan uji browser/perangkat masih perlu diverifikasi. Tidak ada deployment Production yang diklaim; SSO tetap dipertahankan.


## Verifikasi migrasi Three.js — 21 Desember 2026
- Deployment otomatis pertama untuk commit `3f711db403fdd8b07963faeaddf9079dc07160f3` gagal pada TypeScript: deklarasi tipe Three.js belum dipasang dan variabel `progress` dipakai sebelum deklarasi.
- Perbaikan: menambahkan `@types/three` dan memindahkan inisialisasi progress sebelum kart diposisikan.
- GitHub Actions run `50755270741` selesai SUCCESS: install dependencies, TypeScript check, dan production build seluruhnya lulus pada commit kode `eddf6247f78ebf43b2d0afba3b18a3526b98d46a`.
- Percobaan rilis Production untuk commit arsip terbaru ditolak Vercel dengan HTTP 402 `api-deployments-free-per-day`; kuota harian perlu pulih (retryAfter 86400 detik). Tidak ada pengaturan paket, SSO, domain, atau keamanan yang diubah.
- Scene Three.js sudah berada di `main`, tetapi belum terverifikasi tampil di Production. Uji browser dan perangkat tetap menunggu rilis berhasil.


## 21 Desember 2026 — Dikejar Buto Ijo: game pertama

**Tujuan:** mengganti prototipe Racing yang kaku menjadi game runner 3D edukatif yang mengikuti master prompt pengguna, tanpa memutus akun, validasi server, atau leaderboard.

**Perubahan:**
- Nama game dan portal Lounge diubah menjadi **Dikejar Buto Ijo**.
- Scene Three.js Racing diganti menjadi hutan runner tiga lajur dengan petualang, Buto Ijo, rintangan prosedural, koin, debu, dan hoverboard saat BOOST aktif.
- Pemain memilih kelas 3, 4, 5, atau 6; tingkat perkalian disesuaikan: 1–5, 1–10, 1–12, dan 2–15.
- Edge Function `racing-game` versi 5 membuat lima soal perkalian, menyimpan kunci di server, memvalidasi jawaban, dan mencatat reward ke ledger dengan idempotency key yang sama.
- UI menampilkan lima pos kuis, penjelasan singkat, nilai skala 100, dan hasil akhir.

**Keamanan dan batasan:** tidak ada perubahan pada CBT sumber; tidak ada password atau kunci jawaban di browser. Attempt tetap privat dan fungsi tetap `verify_jwt=true`. Scene 3D saat ini merupakan fondasi runner visual dan perpindahan lajur; tabrakan fisik, swipe gesture, Web Audio, dan gerbang finish interaktif masih perlu tahap berikutnya.

**Verifikasi:** Edge Function `racing-game` versi 5 dan `leaderboard` versi 5 ACTIVE, keduanya `verify_jwt=true`. GitHub Actions run `50761542504` dan `50761632666` sukses untuk TypeScript check dan production build. Vercel belum membuat deployment untuk commit `68a29d363298ed3434a1040ca346b1b18225e7dc`; Production masih pada commit `1cdc89c37efb0a50e0ed1553bb3e3d9722ab33c0`. Belum ada klaim uji browser/perangkat nyata.

 
 ## 21 Desember 2026 — Mekanik runner dan perbaikan CI
 
 - Memperbaiki karakter newline literal yang menyebabkan TypeScript gagal pada commit sebelumnya; CI untuk commit perbaikan sebelumnya telah mengidentifikasi baris tepatnya.
 - Menambahkan tiga nyawa, collision rintangan, invulnerability singkat agar satu tabrakan tidak mengurangi banyak nyawa, serta status attempt `failed` di server tanpa reward.
 - Menambahkan koin lokal +10 skor visual, rintangan yang harus dilompati atau dihindari dengan merunduk, kontrol keyboard dan swipe layar sentuh.
 - Permainan berjalan dalam segmen singkat di antara lima pos kuis; scene dijeda saat menjawab agar soal dapat dibaca dengan nyaman.
 - Menambahkan gerbang finish 3D setelah soal kelima.
 - Edge Function `racing-game` versi 6 tetap memvalidasi JWT; status gagal tidak masuk leaderboard karena leaderboard hanya menghitung attempt `completed`.
 - Belum ada klaim deployment Production sebelum CI dan Vercel selesai.
 
 
## 21 Desember 2026 — Perbaikan CI dan mekanik runner

- Memperbaiki dua ekspresi kontrol lajur yang kurang tanda kurung; CI sebelumnya menunjukkan TypeScript gagal dan penyebab sudah ditemukan.
- Menambahkan tiga nyawa, collision rintangan, lompat dan merunduk, kontrol keyboard, tombol sentuh, serta swipe.
- Menambahkan jeda permainan saat pos kuis agar soal terbaca dan alur lari berlangsung dalam segmen singkat.
- Menambahkan gerbang finish 3D dan pencatatan status attempt gagal tanpa poin.
- Menambahkan migrasi status attempt `failed`; status ini tidak termasuk hasil completed di leaderboard.
- Koin bernilai 10 dan jawaban benar bernilai 200 pada skor lokal sesi. Poin permanen akun tetap dihitung server sesuai aturan reward yang sudah ada.
- Edge Function `racing-game` versi 6 ACTIVE dengan `verify_jwt=true`. CI untuk commit mekanik terbaru masih diperiksa.


## Catatan kualitas — 21 Desember 2026
- Pemeriksaan build Vercel untuk commit `b49eabdb4da3c900157aa4f56ef69dca8f380a93` menemukan dua tanda kurung yang hilang pada tombol kontrol lajur. Kode diperbaiki pada commit `f4c2c4a5759039f791fc58dbd3ea3dec9bacfd83`.
- Source dan arsip dinormalisasi agar tidak menyimpan escape newline literal yang mengganggu pembacaan dan berpotensi merusak JSX.
- Status migrasi `allow_failed_racing_attempts` diverifikasi langsung di database: constraint menerima `active`, `completed`, dan `failed`.
- Edge Function `racing-game` versi 6 ACTIVE; JWT verification tetap aktif.


## Verifikasi runner — 21 Desember 2026
- GitHub Actions run `50763015311` pada commit `700e8c495b25f98f5554e1a8719cbbdfde2a2a73` selesai SUCCESS: TypeScript check dan production build lulus.
- Vercel masih belum membuat deployment untuk commit tersebut. Deployment `dpl_ErCygaioNpR7Hho8PNHQGasCfikD` pada commit sebelumnya `b49eabd` ERROR akibat JSX kontrol lajur; kode koreksi ada di commit `f4c2c4a` dan kode/arsip terbaru di `700e8c4`.
- Production alias masih memakai deployment READY sebelumnya `dpl_9P7A6ctBwu7RFWq9LwFMjpdPcX2M`. Tidak ada klaim game terbaru live.


## Sinkronisasi GitHub dan Vercel — 21 Desember 2026
- Integrasi GitHub ChatGPT pada akun pemilik `heins14` berhasil dipasang; operasi tulis repository kini berhasil.
- README diperbarui pada commit `6606d20d62c6091ab7c1ee24149f494e5aa642cc`.
- Vercel project `grisan-universe` telah terhubung ke `heins14/grisan-universe` / `main`; deployment Production `dpl_F4JTtLvJGPWcrjnR8AMZ8MjbGBrH` selesai READY.
- Deployment pembaruan arsip `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` kemudian READY dengan SHA `229e1527dd2363905a3b8bfb1c60775c656848f8`.


## Verifikasi akhir — 21 Desember 2026
- Deployment Production terakhir yang diverifikasi: `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` — READY.
- Source: `heins14/grisan-universe`, branch `main`, commit `229e1527dd2363905a3b8bfb1c60775c656848f8`.
- Build berhasil hingga tahap deploy output; tidak ada error build.
- CI run kode game `50763015311` tetap SUCCESS untuk TypeScript check dan production build pada commit `700e8c4`.


## 21 Desember 2026 — Perbaikan ulang muat Papan Peringkat

**Temuan:** tombol “Coba lagi” pada `/leaderboard` hanya menetapkan ulang nilai mode dan lingkup yang sama. Karena state tidak berubah, React tidak menjalankan ulang pemuatan data.

**Perubahan:** menambahkan state pemicu `reloadKey`; tombol sekarang menaikkan nilainya dan efek pemuatan menjalankan ulang pemeriksaan sesi serta pemanggilan Edge Function leaderboard. Tidak ada perubahan pada kontrak API, database, ledger poin, atau aturan peringkat.

**Verifikasi:** commit kode `ed56de29d617a5511e1f7c1a7622d8e5a013f476` memicu GitHub Actions. Hasil CI harus diperiksa sebelum dinyatakan lulus. Tidak ada deployment Vercel manual; SSO dan Production-first tetap dipertahankan.

**Langkah berikutnya:** pastikan CI sukses, lalu uji `/leaderboard` menggunakan akun admin/pemain yang memang tersedia. Jangan membuat akun uji tanpa persetujuan.


**Hasil verifikasi lanjutan:** GitHub Actions run `50769624582` selesai SUCCESS untuk commit `ed56de29d617a5511e1f7c1a7622d8e5a013f476`; TypeScript check dan production build lulus. Pemeriksaan Vercel berdasarkan SHA tersebut belum menemukan deployment Production baru. Deployment READY terakhir tetap `dpl_Cb8tPzn6UdgukC3X9ET3LaoNR8mB` pada source SHA `229e1527dd2363905a3b8bfb1c60775c656848f8`. Tidak ada deployment manual dan tidak ada perubahan SSO.


## 21 Desember 2026 — Sinkronisasi sumber Grisan Racing

Audit membandingkan `supabase/functions/racing-game/index.ts` di GitHub dengan Edge Function aktif pada proyek Supabase `grisan-universe`. Ditemukan drift: Supabase sudah menjalankan versi 6 dengan lima ronde, tingkat soal berdasarkan kelas, dan penandaan attempt gagal; file GitHub masih berisi versi lama yang tidak sesuai. Sumber GitHub kini disamakan persis dengan `index.ts` dari Edge Function aktif (commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1`).

Aturan aktif yang dikonfirmasi: kelas 3 menggunakan perkalian 1–5; kelas 4 1–10; kelas 5 1–12; kelas 6 2–15. Setiap sesi berisi 5 soal. Jika pemain kehabisan nyawa, attempt ditandai `failed` oleh server. Edge Function aktif tetap versi 6; tidak perlu deploy ulang karena kode server tidak diubah pada langkah sinkronisasi ini.

**Verifikasi lanjutan:** tunggu CI pada commit sinkronisasi dan pastikan sumber GitHub tetap cocok dengan versi aktif. Uji browser nyata masih memerlukan akun pemain yang tersedia; tidak membuat akun uji.


**Hasil rilis dan pemeriksaan:** Vercel Production deployment `dpl_9BDVjpA6KvAC1bGZjbcEdeiLMvK3` untuk commit `c33d3ffea6283869c53ec7fb54ba1a456b87bca1` berstatus READY. Pada GitHub Actions run `50771100110`, langkah TypeScript check dan production build selesai SUCCESS; status keseluruhan run masih `in_progress` pada langkah cleanup runner, sehingga tidak dicatat sebagai run selesai. Edge Function Supabase `racing-game` tetap ACTIVE versi 6 dan sumbernya sudah disalin ke repository. SSO aktif.


## 21 Desember 2026 — Perbaikan layar kuis runner
Masukan visual menunjukkan soal sebelumnya berada di bawah area permainan sehingga halaman terasa seperti harus di-scroll dan dunia 3D tidak menjadi fokus. UI /racing diubah agar setelah sesi dimulai, halaman permainan menjadi fullscreen: scene Three.js mengisi viewport, HUD menempel di bagian atas, dan soal/pilihan jawaban muncul sebagai modal terpusat di atas scene. Header dan konten halaman non-game disembunyikan selama sesi aktif. CSS juga menyesuaikan ukuran popup dan HUD untuk layar kecil. Perubahan UI saja; tidak mengubah database, Edge Function, sistem poin, atau aturan attempt.

Commit UI: 8c3c698450ef4a8f3f157b09ddc522ba51552cd7 (halaman) dan 45c9df20b5ca7330066617efa7c1287413cc53ed (CSS). GitHub Actions run 50772719346 masih QUEUED saat pencatatan. Vercel belum menemukan deployment untuk SHA CSS tersebut. Belum dilakukan uji browser nyata; hasil visual akhir harus diperiksa setelah deployment READY. SSO tetap aktif dan tidak ada deployment manual.


## 21 Desember 2026 — Lounge dibangun ulang
Mengganti halaman Lounge yang sebelumnya berupa landing page dan kartu-kartu portal menjadi satu waiting room fullscreen. Lounge memakai Supabase Realtime Presence untuk menghitung dan menampilkan pemain yang sedang online; scene 3D tidak lagi menampilkan avatar contoh statis. Hanya ada satu CTA untuk masuk ke game Dikejar Buto Ijo. Build, deployment, dan uji dua sesi pemain masih menunggu.


Perbaikan CI Lounge: workflow run 50774488912 menemukan referensi animasi `explorers` yang tertinggal setelah avatar placeholder dihapus. Referensi animasi tersebut sudah dihapus pada commit 6f004833e194edc59b6be38a9a1e53cb53784cf9. Menunggu hasil CI ulang.


## 21 Desember 2026 — Avatar pemain online di Lounge 3D
Scene Three.js kini menerima daftar pemain aktual dari Supabase Realtime Presence dan menggambarkan peserta sebagai avatar 3D sederhana di area tengah pulau. Avatar bergerak idle ringan; daftar nama tetap ringkas. Judul dekoratif dan sapaan bawah dihapus agar dunia 3D dan satu CTA menjadi fokus. Tidak ada akun contoh, tabel baru, atau penulisan frame gerakan ke database.

Commit: scene 617e6f32238a0e4f83581bd541f922fa4af95c2a; integrasi route 45a1b5bb0163a78d24216255d5fafc53cac685cb; lifecycle fix 2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0. CI untuk pembersihan placeholder 6f004833e194edc59b6be38a9a1e53cb53784cf9 lulus pada run 50774626213. CI avatar terbaru dan deployment Production belum ditemukan. Uji dua sesi Presence serta visual setelah deployment tetap wajib.


## Koreksi verifikasi Lounge — 21 Desember 2026
CI GitHub Actions run `50775351350` untuk commit avatar 3D `2f5a7e4aa7efbe9c7501e70968f29f9bce3433e0` selesai **SUCCESS**; langkah TypeScript check dan production build keduanya lulus. Deployment Production yang saat ini tercatat READY adalah `dpl_72fo1UBzeVbkJfrBAM7th4yQ7eTM`, tetapi source SHA-nya `c65c9af732ed791c3ff6cc7c186e032abf79891c` (versi waiting room Presence sebelum avatar 3D). Belum ada deployment untuk SHA avatar terbaru `2f5a7e4`; karena itu avatar 3D belum boleh dinyatakan tayang. Tidak membuat deployment manual. SSO tetap aktif.

## 21 Desember 2026 — Sesi: Lounge interaktif, pendekatan game-first

**Tujuan:** mengurangi kesan dashboard dan membuat Lounge berfungsi sebagai ruang tunggu game.

**Perubahan:**
- `app/components/three-world-scene.tsx`: menambahkan avatar pemain lokal yang dapat bergerak memakai WASD/tombol panah; gerak dibatasi di area pulau; portal balapan dapat diaktifkan saat pemain mendekat dan menekan E atau mengetuk portal.
- `app/lounge/room.tsx`: menghapus panel daftar pemain yang menutupi dunia; mempertahankan indikator jumlah pemain online; menambahkan kontrol sentuh ringkas dan akses langsung ke Racing.
- `app/globals.css`: menambahkan gaya kontrol sentuh yang ringkas dan responsif.
- Presence pemain lain tetap tersedia dan avatar online tetap dirender di scene.

**Batasan yang diketahui:** gerakan avatar lokal belum disinkronkan antarperangkat; Presence saat ini menampilkan pemain lain sebagai avatar idle. Racing belum diubah pada sesi ini. Kontrol sentuh mengirim input gerak lokal; belum ada joystick analog.

**Verifikasi:** perubahan tersimpan di branch `main` dalam commit kode `a7685476011b60e313ad42639a8bbf8ae4655fcc`, `8ce18debc474002032a3528a74623bc3ec67f731`, dan `31ec4f36494ab427ddaf18232f4b218aa2ecc9ab`. Pemeriksaan workflow untuk commit terakhir belum mengembalikan run; combined status hanya menampilkan pemeriksaan Vercel gagal karena batas build rate (`build-rate-limit`). TypeScript/build belum dinyatakan lulus. Belum ada verifikasi visual browser.

**Langkah berikutnya:** jalankan TypeScript dan production build melalui CI, perbaiki error jika ada, lalu lanjutkan menyatukan UI pertanyaan Racing menjadi overlay terpusat di atas arena.

## 21 Desember 2026 — Racing game-first dan soal campuran

**Perubahan UI:**
- /racing sekarang memakai mode fullscreen game dari layar awal. Scene 3D menjadi latar utama; layar mulai, soal, transisi lari, dan hasil tampil sebagai overlay.
- Header dan teks penjelasan halaman sekolah disembunyikan pada mode game.

**Perubahan server:**
- Generator racing-game menghasilkan soal perkalian dan pembagian secara acak pada lima ronde.
- Pembagian selalu menghasilkan bilangan bulat; kunci jawaban tetap di server, validasi opsi dan reward ledger tidak berubah.
- Supabase Edge Function racing-game berhasil dideploy dan diverifikasi ACTIVE versi 7, verify_jwt=true; isi aktif terkonfirmasi memuat pembagian.

**Verifikasi kode:** GitHub Actions run 50777211870 selesai SUCCESS. TypeScript check dan production build sukses.

**Deployment:** Vercel Production deployment dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR READY dari commit dbe84a81ca74c60df561e1fe477306686a8136d4 (fullscreen sejak layar awal). CSS lanjutan commit dd4f11be88154aba46b2fc0b1b0cb54b21223d0b dan source server commit 51fb60ab8dde272b657728ba674078bb54097980 belum mendapat deployment Production; pemeriksaan Vercel menunjukkan build-rate-limit. Tidak ada deployment manual.

**Batasan:** pengujian browser/ponsel dan uji end-to-end dengan akun pemain nyata belum dilakukan. SSO Protection tetap aktif. Jangan menyatakan CSS lanjutan atau soal pembagian sudah tersedia di website Production sebelum deployment terbaru READY.

**Langkah berikutnya:** tunggu batas build Vercel pulih, pastikan satu deployment Production dari commit terbaru READY, lalu uji layar awal, lima ronde perkalian/pembagian, hasil, dan pencatatan poin memakai akun yang sudah tersedia.

## 21 Desember 2026 — Root langsung ke Lounge
- Menghapus landing page pemasaran/kartu fitur dari route root.
- Root / sekarang redirect ke /lounge agar pemain langsung masuk ke dunia permainan.
- Metadata aplikasi diselaraskan menjadi Grisan Universe — Game World.
- Commit: 23b7b15f8d4171b3044f2a5f4b3de2447d73fde3 dan d8143190ef1f10bfee345440e02b8b6bc5cb1783.
- CI run untuk commit 23b7b15 sempat dibatalkan oleh push berikutnya; job dijalankan ulang. Perlu cek hasil ulang sebelum menyatakan validasi root selesai. Deployment Production belum ada untuk dua commit tersebut; Vercel masih build-rate-limit.


## 21 Desember 2026 — Koreksi overlay soal Racing
- Audit `app/racing/page.tsx` menemukan soal ditampilkan dalam kartu modal besar di tengah layar, dengan bayangan gelap fullscreen. Ini menutupi lintasan dan rintangan; selain itu, runner berhenti saat soal menunggu jawaban.
- CSS diubah agar panel soal ringkas, berada di sisi kanan atas di bawah HUD, tanpa backdrop gelap fullscreen; layar awal dan panel hasil tetap menggunakan tata letak tersendiri.
- Setelah segmen lari selesai, lintasan tetap bergerak saat panel soal tersedia. Setelah pemain menjawab, permainan berhenti sejenak untuk menampilkan feedback, lalu dilanjutkan.
- Commit UI: `48465d814d0f2edcf0843462e48794dac651d551`, `872608d4b244f46fc9f7f52cc06ef8a622be814c`, `f92201fd42108544e5a94404df059e8aef9a2950`, `1a651bb71d0a33a9d55511559a97bf1a65b165bc`.
- GitHub Actions run `50779342847` masih pending pada saat pencatatan. Belum ada klaim build lulus atau Production terdeploy; perlu cek CI dan deployment otomatis sebelum uji browser.


## 21 Desember 2026 — Verifikasi koreksi overlay Racing
- Pemeriksaan ulang branch `main` mengonfirmasi HEAD dokumentasi `703dd2b4041de05b11c7f9fc8ec02f6e5e79b2f3`; kode Racing terbaru tetap pada commit `1a651bb71d0a33a9d55511559a97bf1a65b165bc`.
- GitHub Actions run `50779342847` selesai **SUCCESS**; TypeScript check dan production build lulus untuk commit kode tersebut.
- Deployment Production terakhir READY masih `dpl_3ihKgVM5U4rCWQqqgcusT8qZFTcR`, source SHA `dbe84a81ca74c60df561e1fe477306686a8136d4`. Belum memuat koreksi overlay terbaru.
- Koreksi yang sudah ada di source: soal ringkas di kanan atas tanpa backdrop fullscreen; runner terus bergerak saat soal tersedia; feedback jawaban memberi jeda.
- Belum ada uji browser. Tidak mengklaim tampilan live atau kecocokan penuh dengan referensi HTML sampai keduanya benar-benar diverifikasi.
- Langkah berikut: tunggu/cek deployment otomatis Production dari main; setelah READY, uji desktop dan ponsel, fokus pada keterlihatan lintasan/rintangan, keterbacaan soal, kontrol, dan alur lima ronde.


## Racing — implementasi alur gerbang kuis dari referensi HTML (21 Desember 2026)

Referensi HTML yang baru diberikan pengguna memperjelas alur yang dimaksud: runner bergerak di lintasan, gerbang kuis fisik berada di jalur, dan soal hanya dibuka ketika gerbang dilewati. Saat kuis terbuka, runner dan lintasan dijeda; setelah jawaban diperiksa dan pemain menekan lanjut, balapan berjalan kembali. Setelah lima gerbang, gerbang finish bergerak mendekati pemain dan memicu hasil akhir. Ini menggantikan pendekatan timer segmen dan panel soal yang sebelumnya muncul terus di tengah/kanan layar.

Implementasi pada \`app/components/three-racing-scene.tsx\` menambahkan lima gerbang 3D dengan trigger berurutan, callback saat gerbang dilewati, trigger gerbang finish, dan callback finish. \`app/racing/page.tsx\` kini membuka kuis berdasarkan trigger gerbang, menjeda scene saat kuis aktif, mempertahankan feedback jawaban pada gerbang terakhir, melanjutkan runner setelah tombol lanjut, serta mereset scene Three.js untuk attempt baru. Kontrol sentuh arah/lompat/merunduk ditampilkan selama berlari dan disembunyikan saat kuis terbuka. CSS overlay kembali ke panel tengah hanya saat mode kuis aktif; tidak ada panel soal selama lintasan berjalan.

Perubahan kode terakhir: \`519347777636f17505bc26fa2bbc7d5e5323c313\`. GitHub Actions untuk commit tersebut masih antre saat catatan dibuat; deployment Production untuk commit tersebut juga masih antre. Deployment READY untuk commit sebelumnya \`226ac623a45563fe9d226f559ef5cf297779a5b8\` bukan bukti bahwa kode terbaru sudah tayang. Belum dilakukan uji browser visual atau end-to-end. Jangan menyatakan implementasi cocok 100% atau sudah teruji sebelum CI, deployment terbaru, dan pengujian browser selesai.


## 21 Desember 2026 — Diagnosis akses Vercel dan koreksi SSO
- Menelusuri deployment dpl_4azj9dYWME398FcT5sbf3gjmA8bp beserta build events, bukan mengasumsikan status gagal karena SSO.
- Build log menunjukkan Next.js compiled successfully, TypeScript selesai, static generation selesai, dan deployment completed. Deployment berstatus READY.
- Menemukan SSO Protection project sebelumnya berlaku untuk semua target deployment. Ini menjelaskan mengapa URL Production meminta autentikasi Vercel; bukan penyebab build gagal.
- Mengubah SSO Protection menjadi Preview, sehingga Preview tetap privat dan Production bisa diakses pemain umum. Login pemain aplikasi tetap aktif.
- Verifikasi ulang project settings mengonfirmasi ssoProtection.deploymentType=preview.
- Beberapa deployment dengan status CANCELED merupakan build yang digantikan commit lebih baru saat push beruntun; jangan dicatat sebagai kegagalan build.
- Production READY saat pemeriksaan: dpl_4azj9dYWME398FcT5sbf3gjmA8bp, SHA 8c5dcaaef95ef48b9f70478fc432dd338b4277e9.
- Belum dilakukan uji browser visual atau gameplay end-to-end. Berikutnya uji akses publik dan alur game menggunakan akun pemain yang sudah tersedia; jangan membuat akun baru.


## 21 Desember 2026 — Perbaikan panel Racing di antara gerbang
- Audit ulang setelah diagnosis SSO menemukan bug tampilan terpisah: komponen panel kuis selalu ada di DOM, dan CSS memasang backdrop penuh bahkan ketika isi panel kosong. Ini berpotensi membuat lintasan tertutup saat pemain berlari.
- Menambahkan state class yang menampilkan panel hanya pada layar awal/pemuatan/hasil dan saat kuis dipicu gerbang. Saat berlari di antara gerbang, panel dan backdrop disembunyikan sepenuhnya.
- Memastikan kondisi kuis terakhir tetap menampilkan feedback dan tombol untuk melanjutkan ke garis finish.
- Copy instruksi diperjelas menjadi perkalian dan pembagian.
- Validasi CI, Production deployment, dan uji visual browser menunggu hasil setelah commit ini.


## 21 Desember 2026 — Menyelaraskan tekanan pengejar dan skor Racing
- Skor lari lokal kini bertambah seiring waktu ketika runner bergerak, ditambah koin dan jawaban benar.
- Buto Ijo bergerak mendekati pemain saat jawaban salah atau tabrakan; jawaban benar mengurangi ancaman dan menjauhkannya.
- Tabrakan tetap mengurangi nyawa. Pencatatan poin akun dan validasi jawaban tidak dipindah ke browser.
- Menjaga lingkup tetap solo runner, lima gerbang kuis, dan finish; belum menambah sistem multiplayer.


## 21 Desember 2026 — Koreksi hasil CI untuk panel kuis
- CI run 50843992051 menangkap kesalahan sintaks TS1127 karena karakter newline literal tersisip pada page.tsx saat penambahan class panel. Ini bukan masalah logika game maupun SSO.
- Mengganti karakter literal tersebut dengan newline sebenarnya sebelum menjalankan validasi ulang.
- Perubahan gameplay skor lintasan dan tekanan Buto Ijo tetap berada di source; tunggu CI dan deployment terbaru untuk konfirmasi.


## 21 Desember 2026 — Audit dan perbaikan kenyamanan Racing
- Memeriksa konfigurasi project Vercel dan riwayat deployment. ssoProtection.deploymentType=preview; Production tidak dilindungi SSO.
- Membaca build log dua deployment ERROR: keduanya berhenti pada build Next.js karena Expected unicode escape di app/racing/page.tsx (commit 2ad0673 dan 93751b3), bukan karena SSO. Deployment Production terbaru yang diperiksa sebelum perubahan UI, commit 6599809, berstatus READY; GitHub Actions run 50844259785 SUCCESS.
- Audit Three.js menemukan kecepatan dasar 3.2 unit/detik dan jarak gerbang 36 unit, sehingga gerak terasa lambat dan jeda antar-kuis terlalu pendek.
- Menaikkan kecepatan dasar menjadi 8.2 unit/detik dan membuat BOOST menambah kecepatan hingga sekitar 3.6 unit/detik.
- Memperlebar jarak gerbang menjadi 100 unit setelah gerbang pertama, memperpanjang lintasan dan marka agar jalur tetap berlanjut sampai seluruh ronde.
- Memindahkan panel kuis ke kanan atas dengan lebar terbatas, menghapus backdrop fullscreen, serta memperbesar kontras dan tipografi HUD. Scene caption dekoratif disembunyikan saat bermain.
- Commit kode: d20442b, 1a7db9b, 52698ef. CI dan deployment untuk perubahan ini menunggu hasil otomatis dari branch main.
- Belum melakukan uji browser visual; belum menyatakan bahwa tampilan sudah sesuai sampai scene diuji di desktop dan ponsel.


## 21 Desember 2026 — Pola rintangan dan koin Racing
- Meninjau kembali kode Three.js terhadap contoh runner yang dilampirkan: masalah utama adalah enam rintangan lama disusun hanya berjarak 7 unit pada awal permainan, lalu respawn acak pada jarak 38–48 unit. Pola tersebut membuat ritme rintangan tidak konsisten.
- Koin lama ditempatkan setiap 4,3 unit dengan pergantian lajur dan respawn acak per koin, sehingga jalur koin tidak membentuk pola yang mudah dibaca.
- Mengganti pola awal menjadi satu rintangan per baris dengan jarak tetap 19 unit dan pola lajur bergantian; respawn mempertahankan jarak baris berdasarkan rintangan terdepan.
- Koin disusun dalam kelompok tiga pada satu lajur aman, dengan jarak antar-koin 2,8 unit dan antar-kelompok 19 unit. Jendela pengambilan diperlebar agar tidak harus tepat menyentuh titik tengah.
- Memperlebar toleransi deteksi tabrakan secara terukur, tetap mempertahankan kebutuhan lompat/merunduk.
- Belum mengubah validasi jawaban, sistem BOOST, pencatatan poin server, atau alur lima gerbang.

- Mengganti rintangan cabang horizontal yang terlihat seperti palang dengan hewan hutan kecil bergaya kura-kura/landak, mengikuti contoh HTML. Aksi lompat atau merunduk dapat menghindarinya; tidak ada lagi batang melintang di jalur sebagai rintangan rutin.


## 21 Desember 2026 — Perbaikan gerbang dan responsivitas Racing
- Memisahkan animasi gerbang kuis dari loop gerak dunia utama. Saat pemain mencapai gerbang, gerbang tetap bergerak melewati kamera walaupun permainan dijeda untuk menjawab soal; gerbang tidak lagi tertahan tepat di depan karakter.
- Kamera Three.js kini menyesuaikan aspect ratio, field of view, dan jarak pandang berdasarkan ukuran area permainan (ponsel portrait, layar normal, dan layar lebar), serta memperbarui proyeksi saat ukuran berubah.
- Panel soal tidak lagi dipatok di kanan. Pada layar lebar panel berada di tengah bagian atas; pada ponsel panel memakai lebar layar dengan tombol jawaban lebih besar dan jarak sentuh lebih nyaman.
- Tidak mengubah generator/validasi soal server, BOOST, skor, nyawa, koin, atau alur lima ronde.
- Referensi teknis kamera/resizing: panduan resmi Three.js Responsive Design (https://threejs.org/manual/pages/responsive.html) dan PerspectiveCamera (https://threejs.org/docs/pages/PerspectiveCamera.html).
- Status verifikasi: kode sudah dikomit; CI dan deployment Production menunggu. Uji visual nyata di laptop dan HP belum dilakukan, sehingga belum diklaim lulus.


## 21 Desember 2026 — Penyempurnaan ritme lintasan Racing
- Memperbaiki daur ulang koin agar setiap koin kembali ke jalur/lajur asalnya, bukan mengikuti koin terjauh dari semua lajur. Jalur kelompok koin tetap terbaca dan bisa dikumpulkan berurutan.
- Mengatur posisi awal rintangan dengan zona kosong di sekitar gerbang kuis. Saat rintangan didaur ulang, posisi baru dilewati jika terlalu dekat dengan gerbang yang belum terpicu.
- Mempertahankan pola lajur rintangan berurutan dan jarak dasar antarrintangan; tidak menambah jenis rintangan atau mengubah mekanik jawaban.
- Perbaikan ini melengkapi gerak gerbang, kamera responsif, dan panel soal desktop/ponsel yang dicatat di bagian sebelumnya.
- Status CI/Production untuk rangkaian perubahan terbaru masih perlu dikonfirmasi; belum ada klaim uji visual browser.

- Penyelarasan akhir jalur koin: kelompok kelima dipindahkan melewati gerbang pertama, dan respawn koin juga menghindari zona 10 unit di sekitar gerbang kuis yang belum dilewati agar koin tidak bertumpuk pada portal.


### Verifikasi kode Racing terbaru — 21 Desember 2026
- GitHub Actions run `50848290356` (run #306) SUCCESS pada commit `bf7b646bfa3357e17c351d9f11d2d2b9e5eb2254`; instalasi dependensi, TypeScript check, dan production build lulus.
- Commit tersebut memuat perbaikan kamera responsif, gerbang yang terus bergerak setelah memicu kuis, panel soal desktop/ponsel, jalur koin per lajur yang menghindari zona gerbang, serta zona aman rintangan.
- Vercel Production terbaru yang terverifikasi saat pencatatan masih deployment `dpl_EHdanYToHRt59VDVH3WATNiob26o` READY untuk commit `4aa05f4`; deployment untuk commit `bf7b646` belum ditemukan saat pemeriksaan. Karena itu perubahan paling akhir belum dinyatakan tayang.
- Uji visual manual di laptop dan HP masih belum dilakukan; jangan menganggap CI sebagai bukti visual/gameplay.


### Kendala rilis Production — 21 Desember 2026
- Status check Vercel pada commit `bf7b646bfa3357e17c351d9f11d2d2b9e5eb2254` menyatakan `Deployment rate limited — retry in 24 hours`.
- Ini batas deployment Vercel, bukan SSO dan bukan kegagalan TypeScript/build. GitHub Actions run `50848290356` tetap SUCCESS.
- Tidak dilakukan deploy manual berulang agar tidak membuang percobaan. Source terbaru aman tersimpan di `main`; Production saat ini masih commit `4aa05f4` sampai batas Vercel pulih.


## 21 Desember 2026 — Audit langsung terhadap game dikejar macan.html
Referensi: file game dikejar macan.html yang diunggah ke root repository pada commit 318e9ea02b0fc1556080b39ed8feb6cc46b8277b.

Perbedaan yang ditemukan sebelum koreksi: kecepatan scene hanya 8,2 unit/detik (referensi 18), interval gerbang hanya 100 unit (referensi sekitar 216 unit), gerbang yang sudah terpicu masih bergerak saat kuis dijeda (berlawanan dengan state gameState quiz pada HTML), pengejar masih Buto Ijo, gerbang kuis dan finish lebih kecil/sederhana, serta aturan CSS panel kuis menumpuk dan saling menimpa.

Perubahan kode yang dibuat:
- Mengembalikan kecepatan dasar 18 dan BOOST +9 saat aktif.
- Mengatur lima gerbang pada jarak awal 82 dan interval 216 unit; gerak gerbang dipindah ke loop dunia aktif sehingga seluruh dunia membeku saat kuis dan bergerak kembali setelah lanjut.
- Menata ulang jarak rintangan ke 24,3 unit dan mempertahankan zona aman portal; koin tetap berupa kelompok tiga dan didaur ulang pada lajur asal.
- Mengembalikan macan kartun sebagai pengejar, bukan Buto Ijo.
- Menyesuaikan lebar jalan, ukuran portal kuis, dan finish gate (spanduk, checker line, palang akhir).
- Menyatukan aturan akhir CSS Racing: modal kuis di tengah, backdrop gelap, opsi dua kolom desktop/satu kolom ponsel, tombol sentuh besar, kontrol kanan bawah.
- Kamera mengikuti portrait/normal/ultrawide; generator/validasi soal dan ledger skor server tidak diubah.

Verifikasi:
- GitHub Actions run #311 (50851960002) SUCCESS pada commit kode c1a33db0a13b4fac821095b1d2c25960dd0e31c1; langkah TypeScript check dan production build selesai SUCCESS.
- Deployment manual Production untuk commit referensi HTML 318e9ea READY: dpl_HauCd2k2SoBajk17bqKoE7ihYpHX.
- Deployment source terbaru c1a33db ditolak dengan HTTP 402 api-deployments-free-per-day (lebih dari 100 deployment per hari; retry 24 jam). Ini batas deployment, bukan build failure/SSO.
- Belum dilakukan uji visual manual di laptop/HP dan uji penuh lima gerbang sampai finish.


## 21 Desember 2026 — Koreksi akhir ritme rintangan dan finish
- Setelah membandingkan lagi dengan HTML, tiga tipe rintangan dipertahankan sesuai referensi: batu, semak, dan hewan hutan (kura-kura/landak). Tidak ada palang horizontal sebagai rintangan rutin.
- Rintangan awal yang terlalu dekat dengan gerbang pertama dihapus dari urutan awal; pola awal sekarang memberi ruang aman sebelum portal. Respawn tetap menjaga jarak 18 unit dari gerbang yang belum dilewati.
- Garis finish dipindahkan ke 85 unit setelah pos kuis kelima, sesuai HTML yang memberi lintasan lanjutan sebelum finish.
- CI run #312 (50852541984) SUCCESS pada commit c7e475626a406868bca9988b286ca4be780f99db. Commit eac678447e3b55bb3aab60521751f987b426b422 memuat penyesuaian jarak finish dan menunggu CI berikutnya.
- Deployment Production untuk kode terbaru masih tertahan oleh respons Vercel HTTP 402 api-deployments-free-per-day; Production READY saat ini masih commit 318e9ea.

- Verifikasi susulan: GitHub Actions run #313 (50852713312) SUCCESS untuk commit eac678447e3b55bb3aab60521751f987b426b422; TypeScript check dan production build lulus setelah perubahan jarak finish.

- Konsolidasi CSS akhir: aturan fullscreen/modal Racing yang berulang dibersihkan dan diganti satu blok responsif; layar awal dan tautan keluar juga diberi style eksplisit. README dan ikon start diperbarui agar konsisten memakai nama Dikejar Macan.


## 21 Desember 2026 — Port model macan persis dari HTML dan verifikasi ulang
- Model pengejar di Three.js diselaraskan langsung dengan fungsi createTiger pada game dikejar macan.html: badan belang, kepala, moncong, hidung, taring, mata/alis, telinga, ekor, dan empat kaki.
- CI run #317 sempat menemukan nama variabel head ganda. Log dibaca, variabel model diberi awalan tiger, dan perbaikannya dikomit sebagai 9bb6e437f1dd19308e4d314916b7a252241ac0df.
- GitHub Actions run #318 (50853823614) SUCCESS: TypeScript check dan production build lulus.
- Vercel Production terbaru tetap deployment READY dpl_HauCd2k2SoBajk17bqKoE7ihYpHX untuk commit 318e9ea; source terbaru belum tayang karena batas deployment harian.
- Rujukan resmi batas Vercel: https://vercel.com/docs/limits (Hobby 100 deployment per 24 jam; Pro 6000 per 24 jam). Batas ini terpisah dari pemakaian build/traffic biasa.


## 22 Desember 2026 — Fondasi lobby multiplayer
### Audit
- Lounge sebelumnya hanya memiliki Presence global; tidak ada room persisten, roster per room, host, atau status siap.
- Presence cocok untuk status online, bukan menyimpan keanggotaan room atau menjadi sumber kebenaran.
- Tabel room belum tersedia; racing solo dan AI lokal tidak boleh disebut multiplayer.

### Implementasi database
- Migration `20261222005827_create_racing_rooms_and_lobby_membership` membuat `racing_rooms`, `racing_room_players`, index, RLS, membership policy, RPC `join_racing_room` dengan row lock, dan private Realtime policies.
- Migration `20261222005836_deny_direct_racing_room_access` menambahkan deny policy eksplisit untuk akses langsung ke room.
- Verifikasi: migration tercatat, tabel terlihat dengan RLS aktif, RPC tidak dapat dieksekusi authenticated dan dapat dieksekusi service_role.
- Security advisor masih melaporkan isu historis `racing_attempts` RLS tanpa policy dan leaked-password protection nonaktif; jangan mengubah akses attempt yang memang sengaja tertutup tanpa audit.

### Implementasi aplikasi
- Edge Function `racing-lobby`: list/current/create/join/get/ready/leave.
- Lounge menampilkan panel ringkas untuk membuat room, join kode, daftar room terbuka, roster, ready, dan leave.
- Private room channel mengirim event `room_changed`; roster diambil ulang dari Edge Function.
- Host berpindah ke anggota berikutnya saat keluar; room dihapus ketika kosong.
- Daftar room tidak melakukan polling; refresh saat panel dibuka dan tombol manual.

### Batas
- Belum ada start/countdown serentak, race session, atau sinkronisasi kart lintas perangkat.
- Uji dua akun/browser dan verifikasi setting private channel belum dilakukan.
- CI/Production batch lobby menunggu hasil setelah commit.


## 22 Desember 2026 — Audio Grisan Circuit
- Mengacu pada bagian Web Audio API Synthesizer dari arsip `game dikejar macan.html`; pendekatan synthesizer ringan dipertahankan tanpa mengimpor kode game lama secara langsung.
- Membuat `app/racing/use-race-audio.ts`: suara sintetis untuk koin, tabrakan, gerbang, BOOST, jawaban benar/salah, mulai, dan finish; musik latar chiptune berulang.
- Menambahkan tombol Efek ON/OFF dan Musik ON/OFF secara terpisah pada area scene. Preferensi disimpan di localStorage.
- Musik hanya berjalan saat balapan aktif, berhenti ketika pause/kuis atau game berakhir. AudioContext dibuka dari interaksi pemain untuk mematuhi pembatasan autoplay browser.
- Tidak mengubah Edge Function, skema database, generator soal, validasi jawaban, atau reward.
- Status: source dan dokumentasi disiapkan dalam satu batch; CI, build, dan uji browser belum diverifikasi. Jangan menyatakan audio sudah tayang sebelum commit dan deployment Production diverifikasi.


## 22 Desember 2026 — Penguatan membership room

**Tujuan:** mencegah satu akun tercatat di dua room ketika dua permintaan join terjadi hampir bersamaan.

**Perubahan database:**
- Memeriksa data aktif: tidak ditemukan pemain dengan lebih dari satu membership.
- Menambahkan unique index `racing_room_players_one_room_per_player_idx` pada `player_id`.
- Memperbarui RPC `join_racing_room` agar mengambil advisory transaction lock per pemain sebelum validasi dan insert; akses EXECUTE tetap hanya untuk `service_role`.
- Migration tercatat sebagai `prevent_multiple_racing_room_memberships`.

**Verifikasi:** migration berhasil diterapkan; query katalog PostgreSQL mengonfirmasi unique index tersedia. Belum dilakukan uji dua browser bersamaan.

**Batasan:** ini memperkuat waiting room, bukan mengaktifkan countdown atau balapan multiplayer. Temuan advisor terpisah: `racing_attempts` memiliki RLS tanpa policy (akses tertutup), dan leaked-password protection Supabase Auth belum aktif. Keduanya tidak diubah pada patch ini.


## 22 Desember 2026 — Koreksi kontrol HP dan AI

Audit scene menemukan dua akar masalah: rival dimulai pada koordinat z negatif yang menempatkannya jauh di depan pemain; dan belum ada collision test antara kart pemain dengan rival. Kontrol swipe juga sudah ada, tetapi tombol arah berukuran kecil.

Patch memperbesar tombol sentuh kiri/kanan, menurunkan ambang swipe dengan penyaring gerak vertikal, memindahkan titik spawn rival ke belakang pemain agar mereka mengejar, serta menambahkan deteksi benturan pemain–rival dengan cooldown dan knockback. Collision obstacle pemain juga diberi cooldown agar satu momen kontak tidak menghabiskan beberapa nyawa.

Belum ada klaim uji browser/ponsel. Uji perangkat nyata tetap diperlukan untuk menyetel posisi awal, sensitivitas sentuh, dan tempo AI.


## 22 Desember 2026 — Sesi: Room-first lounge, avatar, dan chat
**Audit sebelum perubahan**
- Repository main berada pada commit 3d46ae73bf90de76d50073554a255607e68f0859.
- Fondasi racing-lobby sudah menyediakan list/current/create/join/get/ready/leave; racing_rooms dan racing_room_players sudah aktif.
- Profil sudah menyimpan avatar_key dengan empat key. Belum ada layanan avatar, chat, atau UI daftar room sebagai halaman awal.
- Room belum menjadi multiplayer race; tombol racing masih solo.

**Implementasi**
- Mengubah /lounge menjadi alur room-first: pemain tanpa room melihat daftar room, create, dan join kode; pemain yang sudah bergabung masuk ke lounge 3D.
- Lounge room menampilkan roster, status siap, kode undangan, edit avatar, chat, ticker speaker, dan keluar room.
- Avatar UI memakai DiceBear SVG melalui HTTP API dengan seed hash stabil; tidak mengunduh/menyimpan gambar.
- Chat memakai private Realtime Broadcast, batas 120 karakter, menolak tautan, tanpa DM dan tanpa tabel penyimpanan.
- Mempertahankan key avatar, schema, Edge Function membership, soal, attempt, ledger, dan mode racing solo.
- Menyesuaikan model low-poly lounge berdasarkan pilihan avatar melalui variasi warna.

**Batas dan pengujian**
- DiceBear hosted API gratis untuk nonkomersial; perlu tinjauan privasi/lisensi sebelum penggunaan lebih luas.
- Chat belum memiliki moderasi server-side atau rate limit yang kuat; UI filter bukan pengaman lengkap.
- Avatar 3D belum dibangun dari karakter DiceBear; gambar avatar tampil pada profil dan roster.
- Uji dua akun browser, visual ponsel, serta fallback API avatar masih pending.


## Audit fondasi room dan koreksi arsitektur — 22 Desember 2026

Temuan audit menyeluruh:
1. Scene sebelumnya memakai global Presence untuk avatar 3D, sehingga peserta dari room lain dapat tampil seolah-olah berada di room yang sama; pemain lokal juga berpotensi digambar dua kali.
2. Browser dapat mengirim payload Broadcast sendiri. Nama pengirim dan playerId pada chat dapat dipalsukan, dan filter UI mudah dilewati.
3. Perubahan roster pada ready/leave bergantung pada event dari klien. Host leave terdiri dari beberapa operasi terpisah sehingga ada celah kondisi race ketika join/transfer host berlangsung bersamaan.
4. Room waiting kedaluwarsa dapat meninggalkan membership hingga ada proses cleanup.

Perbaikan fondasi:
- Global Presence dihapus. Scene menerima roster dari room aktif dan mengecualikan pemain lokal.
- Policy INSERT pada realtime.messages untuk browser dihapus. Broadcast client tidak lagi menjadi jalur tulis.
- RPC create_racing_room mengunci pemain dan membuat room + membership host dalam satu transaksi.
- RPC leave_racing_room mengunci pemain dan room, menghapus membership, memindahkan host, atau menghapus room kosong secara atomik.
- Trigger membership/host mengirim event room_changed melalui private topic; snapshot tetap dimuat ulang dari Edge Function.
- Action chat pada racing-lobby memverifikasi membership, mengambil display name dari profil server, membersihkan teks, membatasi 120 karakter dan tautan, memakai rate limit best-effort per instance, lalu mengirim Broadcast sementara. Tidak ada tabel atau arsip isi chat.
- Cleanup room waiting kedaluwarsa dijalankan pada operasi lobby; belum menggunakan cron.

Verifikasi:
- Migration diterapkan ke Supabase zkafqrtlobkelyaprncx; pemeriksaan katalog mengonfirmasi dua RPC, fungsi trigger, dua trigger aktif, dan policy INSERT client telah dihapus.
- Database saat audit tidak memiliki room/member aktif, sehingga tidak ada data pemain yang disentuh.
- Pemeriksaan Supabase security issues masih menunjukkan satu warning: Leaked Password Protection nonaktif.
- Belum ada uji dua akun nyata, pengujian broadcast lintas akun, atau verifikasi pengaturan Realtime Allow public access.
- Commit implementasi awal b62edca sempat gagal type check karena fallback messageId terhapus; diperbaiki pada commit 80c94074579c0dd6781ba501984cabf48c08e208.
- GitHub Actions run #331: SUCCESS; TypeScript check dan production build selesai.
- Vercel Production deployment dpl_BoWe8n68LDsQrHxsXJpe5inwxRM6: READY untuk SHA 80c94074579c0dd6781ba501984cabf48c08e208.
- Supabase Edge Function racing-lobby v2: ACTIVE, verify_jwt=true.
- Migration aktif di Supabase: 20261222041658_harden_room_lifecycle_and_server_broadcasts.
- Belum ada uji browser dua akun/perangkat atau verifikasi dashboard Realtime Allow public access.

Batas yang dipertahankan:
- Chat tidak disimpan dan tidak dibuat tabel riwayat.
- Belum ada start countdown, race session, sinkronisasi kart, atau multiplayer race.
- Rate limit chat bukan global; moderasi konten dan pelaporan masih backlog.
