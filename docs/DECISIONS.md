## 24 Desember 2026 — keputusan hasil game HTML

- Dikejar Macan dan Charlie Sirkus 3D tetap permainan mandiri; skor, jawaban, koin, dan status akhir saat ini dihitung di browser.
- Jangan menerima skor/hasil dari browser sebagai poin resmi atau menulis langsung ke ledger.
- Integrasi hasil hanya boleh dilakukan setelah sesi server mengikat pemain, soal, dan hasil serta validator server tersedia. Prioritaskan reuse endpoint/RPC yang sudah ada; hindari tabel/layanan baru.
- Saat kontrak aman tersedia, kirim satu ringkasan saat game selesai, bukan frame, posisi, gerakan, atau timer.
- Referensi: [UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

## 24 Desember 2026 — keputusan integrasi paket soal

- Endpoint read-only GET /api/integrations/grisan/questions harus tersedia dari CBT rekanan sebelum assignment paket soal di Grisan dapat diaktifkan.
- Jangan membaca DB rekanan dengan kredensial service-role lintas proyek, menebak payload, atau mengirim kunci jawaban ke browser.
- Generator soal server Grisan tetap menjadi fallback agar alur lima soal, BOOST, finish, dan leaderboard tidak terganggu.
- Setelah endpoint tersedia: validasi kontrak dan tipe soal yang didukung, baru gunakan assignment per game.
- Referensi: [UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md).

# Keputusan Arsitektur (ADR)

Dokumen ini mencatat keputusan penting, konteks, alasan, dan statusnya. Keputusan yang berubah tidak dihapus; tandai sebagai direvisi atau digantikan.

## ADR-001 — Mini Universe aplikasi terpisah
**Status:** Disetujui.  
**Keputusan:** Mini Universe dibuat sebagai website pendamping yang terpisah dari CBT.  
**Alasan:** Menghindari gangguan terhadap sistem CBT yang sudah berjalan dan menjaga batas tanggung jawab.

## ADR-002 — Database terpisah
**Status:** Disetujui.  
**Keputusan:** Seluruh akun dan aktivitas permainan disimpan di database Mini Universe.  
**Alasan:** Isolasi data, keamanan, dan kemandirian pengembangan.

## ADR-003 — CBT hanya sumber soal baca
**Status:** Disetujui.  
**Keputusan:** Akses CBT melalui API baca khusus dan sinkronisasi terkontrol.  
**Alasan:** Melindungi CBT dari perubahan dan beban query berlebihan.

## ADR-004 — Validasi jawaban di server
**Status:** Disetujui.  
**Keputusan:** Kunci jawaban, validasi, skor, XP, dan reward tidak dipercayakan kepada browser.  
**Alasan:** Mencegah manipulasi hasil permainan.

## ADR-005 — Modular Monolith
**Status:** Disetujui untuk fase awal.  
**Keputusan:** Satu aplikasi dengan modul domain terpisah; layanan realtime khusus ditambahkan saat dibutuhkan.  
**Alasan:** Lebih sederhana dan hemat biaya daripada microservices terlalu dini.

## ADR-006 — Next.js dan TypeScript
**Status:** Disetujui sebagai fondasi web.  
**Alasan:** Mendukung aplikasi web full-stack, struktur modular, dan pemeriksaan tipe.

## ADR-007 — Supabase sebagai kandidat database
**Status:** Dipilih untuk evaluasi/implementasi fase fondasi; belum dibuat.  
**Alasan:** PostgreSQL, autentikasi, dan kebijakan akses terintegrasi. Biaya dan kuota perlu dicek sebelum aktivasi.

## ADR-008 — Realtime pada fase multiplayer
**Status:** Disetujui sebagai arah, belum diimplementasikan.  
**Keputusan:** Evaluasi Cloudflare Workers dan Durable Objects untuk room realtime.  
**Alasan:** State permainan realtime tidak semestinya ditulis ke database pada setiap frame.

## ADR-009 — Pengembangan bertahap dan hemat biaya
**Status:** Disetujui.  
**Keputusan:** Mulai dari fondasi dan satu game edukatif sederhana.  
**Alasan:** Membatasi risiko dan biaya sebelum skala bertambah.

## ADR-010 — Dokumentasi bersama kode
**Status:** Disetujui.  
**Keputusan:** Dokumen utama dan dokumen turunan berada di repository GitHub.  
**Alasan:** Riwayat, review, dan kolaborasi lebih mudah ditelusuri.

## ADR-011 — Disiplin lingkup
**Status:** Disetujui.  
**Keputusan:** Pekerjaan aktif mengikuti roadmap; ide baru dicatat sebagai backlog.  
**Alasan:** Menjaga fokus dan mencegah proyek melebar.

## ADR-012 — Visibilitas repository Public
**Status:** Disetujui sementara, 20 Desember 2026.  
**Keputusan:** Repository `mini-universe` tetap Public.  
**Alasan:** Pengguna menyatakan Public atau Private sama-sama dapat diterima dan memilih melanjutkan tanpa mengubah pengaturan. Tinjau ulang sebelum menyimpan kode sensitif atau bila kebutuhan kolaborasi berubah.

Lihat [Arsip Induk](PROJECT_MASTER.md) untuk ringkasan dan indeks dokumentasi.


## ADR-014 — Animasi awal yang sederhana
**Status:** Disetujui, 20 Desember 2026. Menggantikan arah eksplorasi Rive sebelumnya untuk kebutuhan tahap awal.
**Keputusan:** Gunakan CSS Animation untuk gerakan sederhana dan Lottie untuk animasi siap pakai yang diperlukan. Jangan memasang runtime Lottie sampai ada aset/kasus penggunaan pertama. Three.js tetap direncanakan untuk dunia 3D pada fase berikutnya. Rive ditunda dan bukan dependensi proyek saat ini.
**Alasan:** Mengurangi kompleksitas, biaya integrasi, dan kebutuhan membuat aset khusus; memungkinkan pengembangan UI dan fitur inti berjalan lebih dahulu.
**Batasan:** Periksa lisensi aset, ukuran file, performa, aksesibilitas, dan dukungan reduced-motion sebelum penggunaan.


## ADR-015 — Satu jalur deployment langsung ke Production
**Status:** Disetujui pengguna, 20 Desember 2026.
**Keputusan:** Branch main menjadi satu-satunya jalur rilis ke Vercel Production. Preview deployment otomatis dinonaktifkan. Setiap perubahan pada main harus melewati pemeriksaan GitHub Actions (TypeScript dan production build). Vercel SSO Protection tetap aktif untuk semua target sampai ada persetujuan terpisah untuk peluncuran publik.
**Alasan:** Menghindari dua deployment untuk perubahan yang sama, mengurangi penggunaan kuota deployment Vercel, dan menyederhanakan alur kerja.
**Batasan:** Deployment Production tetap bisa dilindungi SSO dan tidak berarti website sudah siap digunakan sebagai aplikasi penuh. Fitur akun, database, game, integrasi CBT, kebijakan privasi, dan pengujian tetap mengikuti roadmap.
**Konsekuensi:** Commit ke main memicu deployment Production; perubahan harus ditinjau lebih teliti sebelum commit. Perubahan dokumentasi saja juga dapat memicu deployment jika konfigurasi Vercel tidak mengabaikannya.

## ADR-016 — Provisioning database Grisan Universe
**Status:** Diimplementasikan, 20 Desember 2026.
**Keputusan:** Proyek Supabase baru khusus Grisan Universe dibuat di organisasi Heins14. Database CBT sumber tidak dipakai ulang dan tidak diubah. Migration awal hanya membuat tabel `game_profiles` dengan RLS kepemilikan.
**Alasan:** Memastikan isolasi data dan menghindari risiko terhadap database CBT yang sudah disempurnakan.
**Batasan:** UI autentikasi dan provisioning akun pemain belum dibuat. Model akun harus mempertimbangkan pengguna usia sekolah, privasi, dan pengelolaan oleh admin/wali.


## ADR-017 — Login kode pemain tanpa email pribadi
**Status:** Dipilih untuk fondasi akun, 20 Desember 2026.
**Keputusan:** Pemain memasukkan kode pemain dan password. Server mengubah kode tersebut menjadi identifier Auth internal deterministik `<kode>@players.grisan.invalid`, lalu menggunakan Supabase Auth untuk memverifikasi password dan mengelola sesi. Kolom `game_profiles.username` menjadi kode pemain. Pendaftaran mandiri tidak disediakan; akun dibuat oleh pengelola.
**Alasan:** Supabase Auth password sign-in mendukung email atau nomor telepon, bukan username khusus. Identifier internal memungkinkan pengalaman kode pemain tanpa mengumpulkan email pribadi siswa, sementara password tetap ditangani Supabase Auth.
**Batasan:** identifier internal tidak menerima email; akun harus diprovisikan/ditandai confirmed oleh pengelola. Panel provisioning, reset password, dan uji akun nyata belum tersedia. Jangan menganggap UI login sudah membuktikan alur akun siap produksi.


## ADR-018 — Three.js untuk scene 3D Grisan Universe
**Status:** Disetujui dan mulai diimplementasikan, 21 Desember 2026.
**Keputusan:** Gunakan Three.js/WebGL untuk visual dunia 3D pada Lounge dan Racing. Tahap pertama memakai geometri low-poly yang dibuat langsung di kode; tidak menambahkan model 3D eksternal, physics engine, Rive, atau multiplayer realtime.
**Alasan:** CSS 3D sebelumnya hanya ilusi perspektif dan belum memberikan pengalaman dunia 3D yang diminta. Three.js menyediakan scene, kamera, material, dan animasi 3D sungguhan dengan kendali atas kompleksitas aset.
**Batasan performa:** Batasi pixel ratio, nonaktifkan shadow map, gunakan geometri sederhana, hormati `prefers-reduced-motion`, dan tampilkan fallback saat WebGL tidak tersedia. Pertahankan soal, login, validasi jawaban, skor, dan navigasi sebagai UI/layanan yang sudah ada.
**Tahap:** Scene Lounge dan Racing dasar; multiplayer, model karakter detail, kontrol kamera bebas, serta aset 3D eksternal tetap backlog sampai versi ringan ini lolos uji perangkat.

## ADR-019 — Grisan Universe sebagai dunia permainan, bukan website sekolah
**Status:** Disetujui pengguna, 21 Desember 2026.
**Keputusan:** Semua pengalaman pemain utama harus game-first dan fullscreen. Lounge adalah ruang tunggu/dunia 3D dengan avatar bergerak dan portal. Racing adalah permainan runner 3D dengan pertanyaan sebagai overlay di tengah arena. Hilangkan kartu, panel, teks instruksional panjang, navigasi, dan elemen dashboard yang tidak diperlukan untuk bermain.
**Alasan:** Tujuan produk adalah pengalaman game edukasi yang dimainkan anak, bukan website sekolah yang diberi latar 3D.
**Batasan:** Login, profil, admin, soal, validasi jawaban, rekam poin, dan leaderboard tetap tersedia sebagai layanan pendukung; sederhanakan UI pemain tanpa mengorbankan validasi server dan rekam hasil.
**Implementasi awal:** Racing fullscreen dan soal campuran perkalian/pembagian; Lounge avatar lokal bergerak. Uji perangkat dan sinkronisasi posisi lintas pemain masih terbuka.


## 22 Desember 2026 — Fondasi lobby sebelum multiplayer balapan
- Lounge tetap menjadi waiting room utama, bukan dashboard/katalog.
- Room persisten dan status siap disimpan di Supabase; Presence hanya untuk status online.
- Mutasi room hanya melalui Edge Function; browser tidak memiliki akses tulis langsung ke tabel room.
- Realtime private Broadcast hanya memberi sinyal perubahan roster; data roster selalu diambil ulang dari Edge Function.
- Kapasitas awal 8 pemain per room dan expiry 60 menit adalah batas operasional fondasi, bukan batas akhir multiplayer.
- Racing solo tetap tersedia. Jangan menyebut room/ready sebagai multiplayer race sebelum start serentak, race session, dan sinkronisasi kart selesai.
- Jangan menyimpan posisi setiap frame ke PostgreSQL; gunakan Broadcast terbatas untuk event gerakan pada tahap lanjutan.


## ADR-020 — Satu membership room aktif per pemain
**Status:** Diimplementasikan, 22 Desember 2026.
**Keputusan:** Satu akun pemain hanya dapat memiliki satu baris membership pada `racing_room_players` pada satu waktu. Database menegakkan aturan melalui unique index pada `player_id`; RPC join mengambil advisory transaction lock per pemain untuk membuat pemeriksaan dan insert aman terhadap permintaan serentak.
**Alasan:** Pemeriksaan membership yang hanya mengunci baris room tidak cukup ketika satu pemain mengirim dua permintaan join ke dua room berbeda secara bersamaan.
**Konsekuensi:** Pemain harus keluar dari room saat ini sebelum bergabung ke room lain. Tidak mengubah alur racing solo atau status multiplayer race.


## ADR-021 — Room-first lounge, avatar URL, dan chat sementara
**Status:** Implementasi awal pada 22 Desember 2026.
**Keputusan:**
- Halaman /lounge menampilkan daftar room jika pemain belum memiliki membership; setelah create/join, pemain masuk ke lounge room.
- Gunakan DiceBear HTTP API untuk empat gaya avatar SVG tanpa unggah atau unduh file. Key avatar yang sudah tersimpan tetap kompatibel.
- Chat hanya dalam room melalui private Realtime Broadcast, dibatasi 120 karakter, menolak tautan, tanpa DM dan tanpa penyimpanan pesan.
- Pesan yang diberi ikon speaker juga ditampilkan sebagai ticker/pengumuman di bagian atas.
- Tidak menambah tabel, migration, dependensi npm, atau perubahan sistem attempt/reward.
**Alasan:** Menggunakan fondasi room, Realtime, dan profil yang sudah ada; menghindari penambahan backend serta beban penyimpanan.
**Batasan:** DiceBear hosted API gratis untuk penggunaan nonkomersial dan bergantung pada layanan pihak ketiga. Filter tautan dan penandaan speaker pada tahap ini adalah pembatas UI, bukan moderasi server-authoritative. Untuk penggunaan sekolah yang lebih luas, evaluasi kebijakan privasi, lisensi, moderasi, dan opsi generate lokal/self-host sebelum peluncuran.


## ADR-022 — Room sebagai sumber kebenaran dan komunikasi server-authoritative
Status: Diimplementasikan sebagian, 22 Desember 2026.
Keputusan:
- PostgreSQL membership/room menjadi sumber kebenaran roster, status siap, dan host. Global Presence dihapus agar peserta 3D tidak tercampur antar-room.
- Create dan leave memakai RPC transaksi atomik dengan advisory lock pemain serta row lock room. Perpindahan host dan penghapusan room kosong tidak dilakukan sebagai beberapa request browser terpisah.
- Trigger database mengirim sinyal room_changed ke private topic; browser hanya mengambil snapshot melalui Edge Function.
- Browser tidak boleh mengirim Broadcast langsung. Chat melewati Edge Function, server memverifikasi membership dan nama tampilan, membatasi teks, lalu mengirim Broadcast sementara. Pesan chat tidak disimpan.
- Rate limit saat ini hanya best-effort per instance Edge Function; bukan jaminan global atau moderasi konten.
Alasan: Mencegah state palsu, kondisi race pada host/leave, roster yang tidak konsisten, dan pengiriman identitas chat yang dapat dipalsukan oleh browser.
Batas: Pastikan Realtime Allow public access nonaktif dan lakukan uji dua akun. Belum ada countdown/race session, sinkronisasi kart, atau physics authoritative.


## ADR-023 — Mode starting grid opsional dan pembaruan room event-driven
Status: Disetujui sebagai arah implementasi, 23 Desember 2026.
Keputusan:
- Room mendukung tiga mode: kualifikasi room, hasil solo/practice terbaik yang sudah selesai, atau starting grid acak.
- Mode hasil solo menggunakan attempt practice selesai milik pemain sendiri; pemain tanpa hasil valid masuk undian server sebagai fallback.
- Mode acak dan semua tie-break disusun server-side; posisi grid race disimpan pada `racing_attempts.grid_position`.
- Roster memakai private Supabase Realtime Broadcast sebagai sinyal perubahan dan snapshot Edge Function sebagai sumber kebenaran; tersedia refresh manual saat perlu.
- Tidak menambahkan polling berkala/agresif, posisi kart per frame ke PostgreSQL, tabel hasil paralel, atau layanan realtime eksternal pada tahap ini.
- Countdown memakai `racing_rooms.started_at`; attempt dan hasil tetap di `racing_attempts`.
Alasan: Memberi fleksibilitas kepada pemain, menghindari kualifikasi berulang, dan menekan beban database tanpa menambah kompleksitas operasional.
Batas: Keputusan ini belum diimplementasikan. Layanan realtime terpisah hanya dievaluasi bila pengukuran membuktikan Supabase Realtime tidak cukup. Lihat [Keputusan Starting Grid dan Realtime Room](ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md).


## ADR-024 — Satu kontrak terpadu untuk room multiplayer
Status: Arah arsitektur disetujui untuk implementasi bertahap, 23 Desember 2026.
- Starting grid memiliki tiga mode: qualification, solo-best, random. Mode disimpan di `racing_rooms` dan dikunci saat start.
- Mode solo-best mengambil hasil practice selesai milik pemain yang sama; peserta tanpa hasil valid mendapat fallback undian server.
- Qualification menentukan grid saja; reward harus dikontrol eksplisit berdasarkan `attempt_type` agar tidak terjadi poin ganda.
- Host start harus atomik/idempotent untuk semua anggota; satu sesi menyiapkan attempt race pada `racing_attempts` yang sama.
- `started_at` menjadi timestamp countdown bersama. Semua klien menghitung mundur lokal, bukan membaca DB per detik.
- Roster memakai private Realtime Broadcast → snapshot Edge Function; refresh manual menjadi fallback. Tidak ada polling berkala.
- Pembersihan room kedaluwarsa tidak dijalankan pada setiap aksi lobby; cukup saat create atau maintenance terjadwal.
- Posisi kart hanya melalui transport realtime terbatas, tidak ditulis per frame ke Postgres. Layanan eksternal hanya dipertimbangkan setelah uji beban/latency.
- Tetap satu scene Three.js, satu `racing-game`, satu `racing_attempts`, satu `racing_rooms`, dan satu `racing_room_players`.
Detail dan status Production: [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Dokumen ini menggantikan asumsi implementasi parsial yang hanya mewajibkan qualification.


## ADR-025 — Satu starting-grid contract dan satu race session atomik
**Status:** Disetujui dan diimplementasikan pada source branch audit, 23 Desember 2026; belum dirilis.

**Keputusan:** Host memilih salah satu mode grid: `qualification`, `solo_best`, atau `random`. Mode disimpan pada `racing_rooms.grid_mode`. Qualification memakai satu attempt room; solo-best memakai attempt practice selesai terbaik sesuai kelas dan slot undian untuk pemain tanpa hasil; random diacak server sekali. Perubahan mode sebelum start me-reset semua ready.

Start dilakukan melalui satu RPC transaksi: validasi host/minimum 2/semua ready/attempt aktif, hitung grid server-side, buat semua attempt `race` pada `racing_attempts`, simpan grid position, dan jadwalkan countdown melalui `racing_rooms.started_at`. Tidak ada tabel hasil/kualifikasi paralel. Qualification tidak memberi poin tambahan; practice dan race tetap melalui reward ledger yang sama.

**Realtime:** Roster/status/chat tetap private Broadcast event → snapshot server. Posisi kart dikirim lewat private Broadcast terbatas sekitar 4 Hz dan hanya untuk rendering; tidak ditulis ke PostgreSQL. Jika pengukuran membuktikan batas Supabase Realtime tidak memadai, evaluasi transport khusus setelah uji 2 dan 15 peserta.

**Alasan:** Menjaga alur Login → Lounge → grid → countdown → Grisan Circuit → hasil, menghindari sistem attempt/score/timer paralel, serta mengurangi beban database.

**Konsekuensi:** Migration, Edge Functions, UI, dan scene harus dirilis bersama. Source branch audit belum diuji browser/multi-akun dan Production tidak berubah. Detail implementasi: [ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md).


## ADR-026 — Fair collision, BOOST feedback, dan room exit yang eksplisit
**Status:** Disetujui dan diimplementasikan pada source `main`, dirilis ke Production 23 Desember 2026.

**Keputusan gameplay**
- Senggolan antar-kart/rival tidak mengurangi nyawa pemain yang tersenggol. Kontak kart adalah respons visual/posisi, bukan penalti damage.
- Rintangan lintasan dapat mengurangi pelindung dengan cooldown, tetapi pelindung nol tidak mengakhiri attempt. Lima soal dan finish tetap menjadi jalur penyelesaian.
- BOOST server tetap 100% dan berdurasi lima detik; efek visual lokal (api knalpot, underglow, speed streaks, FOV) dan speed lebih tinggi membuat reward mudah dirasakan tanpa menambah request database.

**Keputusan room lifecycle**
- Pemain dapat meninggalkan room dari Lounge maupun layar race aktif. Leave menutup attempt qualification/race aktif sebagai failed (riwayat tetap ada), menghapus membership, memindahkan host ke anggota tertua, dan menghapus room bila kosong.
- Setelah leave, pemain kembali ke daftar room dan dapat bergabung ke room teman. Host tidak memiliki hak istimewa untuk mengunci dirinya sendiri di room.

**Alasan:** Multiplayer harus terasa adil dan memberi kendali keluar yang jelas; tabrakan tidak boleh mengakhiri pembelajaran/balapan sebelum lima soal selesai. BOOST harus terlihat sebagai reward, bukan hanya angka HUD.

**Referensi pola yang ditinjau (ide diadaptasi, bukan kode disalin):**
- Three.js Kart Racing Demo — speed lines/particle effects: https://github.com/cconsta1/threejs_car_demo
- GDevelop Multiplayer — leave game dan host migration: https://wiki.gdevelop.io/gdevelop5/all-features/multiplayer/
- Collision detection vs response dan forgiving hitboxes: https://oxford.edu.eu/training/prototyping-2d-games/3/?lang=en

**Konsekuensi dan batas:** tidak ada dependency/layanan baru; tetap satu scene, satu room lifecycle RPC, satu `racing_attempts`. Browser E2E dua akun dan visual/performance test masih wajib.


## ADR-027 — Room start tanpa tahap kualifikasi

**Status:** Diterapkan, 23 Desember 2026.

**Keputusan:** Hapus kualifikasi room sebagai tahap terpisah. Semua pemain cukup bergabung dan menekan SIAP; host memulai; server mengacak posisi start dan memulai lima soal resmi.

**Alasan:** Log Production menunjukkan permintaan kualifikasi berulang ditolak HTTP 409 ketika pemain memiliki attempt kualifikasi lama berstatus `failed`. Gerbang kualifikasi menambah alur dan dapat mengunci pemain sebelum balapan dimulai.

**Dampak:** Room baru dan room waiting aktif memakai `random`; UI tidak lagi menampilkan pilihan mode atau tombol kualifikasi. Attempt kualifikasi lama tetap tersimpan; URL lama ditolak tanpa membuat attempt baru. Jumlah soal, BOOST, reward, race ledger, dan leaderboard tetap sama. Multiplayer E2E dua akun masih wajib.


## ADR-028 — Mode sederhana untuk game HTML dan multiplayer
**Status:** Disetujui pengguna, 23 Desember 2026.

**Keputusan:**
- Game HTML di `public/games/` berjalan mandiri di browser. Gerakan, animasi, timer, efek, dan state sementara disimpan lokal selama sesi.
- Untuk kebutuhan hobi/pembelajaran, skor akhir dari HTML boleh dikirim ke profil Grisan tanpa validasi anti-cheat yang kompleks. Data yang dikirim cukup satu ringkasan saat permainan selesai atau pemain memilih simpan.
- Tidak menulis setiap frame, gerakan, atau jawaban kecil ke PostgreSQL.
- Game yang punya versi multiplayer lebih menarik diprioritaskan. Multiplayer ditambahkan dengan memanfaatkan room/lounge dan kemampuan realtime yang sudah ada jika cocok; tidak membuat server game, tabel baru, Edge Function baru, atau layanan realtime berbayar sebagai langkah awal.
- Sinkronisasi multiplayer dibatasi pada event penting (mulai ronde, jawaban/kemajuan, selesai, skor), bukan posisi/animasi setiap frame. Jika game HTML belum bisa diadaptasi dengan ringan, versi solo tetap tersedia.
- Katalog game tetap satu daftar di `app/games/catalog.ts`; penambahan game HTML cukup menaruh file di `public/games/` dan mendaftarkan metadata di katalog.

**Alasan:** Tujuan utama adalah belajar sambil bermain dan bersenang-senang. Risiko manipulasi skor bukan alasan untuk membangun sistem validasi kompleks yang membebani proyek. Aktivitas visual lokal tidak membutuhkan penyimpanan server.

**Konsekuensi:** Skor game HTML bersifat rekreasi dan tidak dijanjikan sebagai bukti penilaian akademik resmi. Hasil akhir tetap dapat ditampilkan di riwayat Grisan.

## ADR-029 — Satu jalur kerja, tanpa branch fitur rutin
**Status:** Disetujui pengguna, 23 Desember 2026.

**Keputusan:**
- Repository Grisan Universe menggunakan `main` sebagai satu-satunya jalur kerja dan rilis.
- Jangan membuat branch fitur/audit baru untuk pekerjaan rutin. Perubahan langsung dilakukan pada `main`, dikelompokkan dalam commit yang jelas, lalu diuji melalui CI.
- Tidak membuat Preview deployment. Deployment Production hanya untuk perubahan aplikasi yang memang siap dan sudah lulus pemeriksaan.
- Dokumentasi-only commit tidak boleh memicu deployment Vercel; pertahankan pengaturan repo yang mengecualikan perubahan docs dari deployment.
- Assistant/automation bertanggung jawab atas branch yang dibuatnya. Jangan menyatakan pengguna yang membuat atau bertanggung jawab atas branch otomatis tersebut.

**Alasan:** Menghindari pekerjaan berulang, kebingungan source of truth, branch yatim, dan pemborosan kuota deployment.

## ADR-030 — Login satu kali: pilih integrasi paling sederhana yang didukung
**Status:** Keputusan arah, 23 Desember 2026.

**Keputusan:**
- Tujuan UX adalah satu login untuk CBT rekanan dan Grisan Universe, tanpa meminta pemain membuat password kedua.
- Jangan menyalin password CBT ke database Grisan dan jangan meminta pemain mengulang password CBT di endpoint integrasi.
- Langkah pertama adalah memeriksa apakah CBT dapat menerbitkan sesi/tiket login sementara yang dapat diverifikasi Grisan. Jika tersedia, gunakan alur redirect/tiket singkat dan buat sesi Grisan tanpa meminta password lagi.
- Jika CBT tidak mendukung mekanisme tersebut, evaluasi penggunaan penyedia identitas bersama. Jangan membangun sistem token/SSO khusus yang kompleks sebelum dukungan nyata dari aplikasi rekanan dipastikan.
- Selama integrasi belum tersedia, login Grisan yang sekarang tetap menjadi fallback; status ini harus dinyatakan sebagai sementara, bukan SSO aktif.

**Alasan:** Kedua website saat ini menggunakan proyek Supabase Auth berbeda dan identifier internal berbeda. Menyamakan format username/email internal saja tidak menyatukan sesi autentikasi.

**Konsekuensi:** SSO belum aktif. Perubahan pada aplikasi CBT memerlukan akses dan persetujuan pengelola repository rekanan.


## ADR-031 — Sinkronisasi waiting room hemat beban dan tanpa provider tambahan
**Status:** Disetujui sebagai arah perbaikan, 23 Desember 2026.

**Keputusan:**
- Pertahankan Supabase Realtime Broadcast yang sudah terintegrasi dengan Supabase Auth, membership room, dan RLS. Jangan menambah Ably, Pusher, Cloudflare Worker/Durable Object, atau layanan realtime lain hanya untuk roster/ready.
- Trigger Production `broadcast_racing_room_changes()` yang memanggil `realtime.send` tetap menjadi jalur invalidasi room. Jangan mengirim event kedua dari `racing-lobby` untuk mutasi yang sama.
- Broadcast hanya payload kecil `roomId`; snapshot resmi tetap dibaca melalui `racing-lobby`.
- Frontend harus menggabungkan event beruntun menjadi maksimal satu refresh aktif dan satu refresh susulan; tidak ada polling terus-menerus.
- Perbaiki penyebab private-channel `Unauthorized` tanpa membuka channel menjadi public dan tanpa melonggarkan policy anggota room.
- Daftar room tetap menggunakan refresh manual sampai ada kebutuhan dan desain invalidasi yang terbukti ringan.
- Tidak ada migration/tabel/Edge Function baru, biaya provider baru, atau perubahan ledger hasil untuk pekerjaan sinkronisasi ini.

**Alasan:** Database Production sudah memiliki trigger broadcast. Masalah yang teramati mencakup dua log Unauthorized, sementara setiap event di frontend memicu snapshot yang melakukan beberapa query. Menambah provider tidak menghilangkan kebutuhan auth/membership dan justru menambah integrasi serta kemungkinan titik gagal. Polling dapat menghasilkan query berulang saat tidak ada perubahan.

**Konsekuensi dan gerbang verifikasi:** Audit sesi/token dan private-channel policy terlebih dahulu, kemudian coalescing refresh. Uji dua akun/perangkat untuk join, ready, leave, reconnect, dan ukur event/request/latency. Supabase tetap menjadi sumber kebenaran; sinkronisasi bukan bagian inti gameplay dan harus tetap ringan.



## 24 Desember 2026 — keputusan pemulihan room dan kendali admin

- Realtime disconnect bukan bukti membership room masih aktif; jangan membuat UI bergantung pada keberhasilan Realtime untuk dapat leave.
- Leave harus idempotent: server mengonfirmasi left/already_left; client baru membersihkan snapshot setelah konfirmasi, dan memiliki jalur recovery ketika request gagal.
- Logout/ganti akun harus dapat dijangkau dari room, tetapi tidak dianggap membersihkan membership server.
- Force close room hanya boleh dilakukan oleh aksi server yang memverifikasi role admin dan mengubah room/attempt/membership secara atomik; jangan menghapus attempt atau ledger historis.
- Penghapusan riwayat harus dibedakan dari pembersihan data operasional; default pertahankan histori poin/hasil.
- Detail: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).

## 2026-12-24 — Room exit recovery and shortcut order
- Source audit confirmed the SQL RPC `leave_racing_room` already handles live-attempt closure, host transfer, and room deletion, but the Edge Function previously fetched and validated the room snapshot before invoking the RPC. A stale/missing membership or unavailable room snapshot could therefore block the exit path before its idempotent SQL handling ran.
- Updated `racing-lobby` so `leave` calls the server RPC directly after validating the room UUID. `left`, `room_deleted`, `not_member`, and `not_found` are now treated as confirmed exit outcomes; transient RPC failures remain errors and do not falsely clear the UI. No score/ledger deletion is performed.
- Reordered Panel Pengelola shortcuts to follow admin workflow: Rekap & Klasemen → Bank Soal → Hub Game. The room-management console remains planned, not represented by a dead shortcut.
- Verification still required: Deno check + CI, then manual two-account/two-device E2E for waiting/starting/racing/finished rooms, stale membership, network failure, and account switching. No database migration or deployment was performed in this batch.

## 2026-12-24 — Admin Room Management (implementasi awal)
- Ditambahkan halaman `/admin/rooms` dan shortcut Panel Pengelola pada urutan: Rekap & Klasemen → Pengelolaan Room → Bank Soal → Hub Game.
- Daftar room membaca semua status (waiting, starting, racing, finished, cancelled), 50 data per halaman, filter status, pencarian kode/host/pemain pada halaman aktif, ringkasan anggota dan attempt.
- Force close hanya tersedia untuk room waiting/starting/racing. Edge Function memverifikasi sesi dan role admin; RPC `force_close_racing_room` memverifikasi admin lagi di database, mengunci room, menandai attempt aktif sebagai failed, mengubah status room menjadi cancelled, menghapus membership aktif, dan menyimpan event admin beserta alasan.
- Riwayat attempt dan ledger poin tidak dihapus. Room cancelled tetap tersimpan untuk pemeriksaan. Room finished tidak dapat dipaksa tutup.
- Migration baru: `20261224100000_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. CI dan pemeriksaan SQL masih perlu dikonfirmasi.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## 2026-12-24 — Retensi riwayat game
- Keputusan: kontrol admin untuk riwayat mencakup pencarian, filter, pengurutan, dan pagination; tidak menyediakan hapus massal attempt/ledger.
- Alasan: attempt dan ledger menjadi sumber evaluasi, riwayat, dan klasemen. Penghapusan operasional harus dibedakan dari catatan hasil serta memerlukan kebijakan retensi, audit, dan dampak FK yang jelas.
- Force close room menutup sesi aktif dan membership, bukan menghapus catatan hasil/poin.


## 2026-12-24 — Pemuatan awal Rekap & Klasemen
- Keputusan: pemuatan awal ringkasan dan riwayat tetap dilakukan otomatis melalui useEffect yang memanggil loader server-side; tombol Segarkan hanya untuk pemuatan ulang manual. Jangan mengandalkan aksi klik agar halaman pertama kali menampilkan data.
