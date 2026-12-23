# Audit Menyeluruh Arsitektur Room dan Balapan Bersama — 23 Desember 2026

## Ringkasan keputusan
Fitur room, kualifikasi opsional, hasil solo, starting grid, countdown, sinkronisasi kart, dan hasil akhir harus dibangun sebagai satu sesi balapan di atas fondasi Grisan Circuit yang sudah ada. Jangan membuat engine, sistem attempt, skor, timer, atau tabel hasil paralel.

Alur produk tetap:
Login → Lounge/room → pemain berkumpul → host memilih mode grid → semua siap (minimal 2) → countdown → Grisan Circuit dengan lima soal/BOOST → finish → hasil dan riwayat.

Latihan solo tetap dapat dimainkan sendiri. Riwayat solo yang sudah selesai dapat dipakai untuk menentukan grid tanpa mengulang kualifikasi.

## 1. Temuan audit source branch

### Fondasi yang sudah ada
- Satu halaman balap: `app/racing/page.tsx`.
- Satu scene Three.js: `app/components/three-racing-scene.tsx`, dengan tiga lane, obstacle, coin, lima gate, BOOST, finish, dan dua rival AI.
- Satu Edge Function gameplay: `supabase/functions/racing-game`, dengan action start/answer/fail.
- Satu Edge Function lobby: `supabase/functions/racing-lobby`, untuk create/join/get/ready/leave/chat.
- Sumber riwayat dan poin: `racing_attempts` serta `player_point_events`.
- Sumber room dan membership: `racing_rooms` serta `racing_room_players`.
- Private Supabase Realtime Broadcast sudah dipakai untuk `room_changed` dan chat. Trigger DB memberi sinyal perubahan roster; browser mengambil snapshot melalui Edge Function.
- Status kualifikasi, skor, waktu, ranking, dan validasi ready sudah ada di branch audit. Ini masih tahap kualifikasi, bukan sesi race multiplayer.

### Kesenjangan fitur
- `racing_rooms` belum menyimpan mode starting grid.
- UI room dan server selalu mewajibkan kualifikasi; belum mendukung hasil solo terbaik atau grid acak.
- Belum ada aksi host start yang memvalidasi seluruh room.
- `started_at` tersedia, tetapi belum dipakai untuk countdown bersama.
- `racing_attempts` belum dibuat sebagai attempt race resmi untuk semua anggota pada satu sesi.
- Scene Three.js belum menerima daftar kart remote; masih pemain lokal + rival AI.
- Belum ada sinkronisasi gerak antarpemain, reconnect race, atau hasil room final.
- Tombol refresh manual tersedia di daftar room, belum di tampilan room aktif.
- Source saat ini tidak memakai interval polling roster. Pembaruan room memakai Broadcast event → snapshot Edge Function.

### Operasi database yang perlu diringankan
`racing-lobby` memanggil `cleanupExpiredRooms` pada hampir setiap aksi list/current/create/join/get/ready/leave. Itu menyebabkan DELETE terhadap seluruh room waiting kedaluwarsa berulang pada permintaan yang sebenarnya hanya membaca atau mengubah status pemain.

Perubahan terpadu yang disarankan:
- List/join tetap memfilter `expires_at` dan status.
- Pembersihan room kedaluwarsa dilakukan saat create room, atau melalui maintenance terjadwal jika kelak memang dibutuhkan.
- Jangan menjalankan cleanup global pada get/refresh/ready.
- Tambahkan refresh manual di room aktif; refresh hanya satu snapshot, bukan loop.
- Realtime error/timeout menampilkan status koneksi dan mengaktifkan fallback refresh manual; jangan membuat retry timer sendiri.

## 2. Pemeriksaan Supabase Production

Project aktif `grisan-universe` diperiksa secara read-only pada 23 Desember 2026.

- Project berstatus `ACTIVE_HEALTHY`, region `ap-southeast-1`.
- Database mencatat 18 migration sampai `20261222125801`.
- Tabel saat ini: 3 profil, 2 kelas, 15 attempt, 0 room, 0 room member.
- `racing_rooms.max_players` di Production masih default 8 dan constraint 2–8.
- `create_racing_room` Production masih membuat room dengan kapasitas 8.
- `racing_attempts` Production belum memiliki `room_id`, `attempt_type`, `grid_position`, atau `elapsed_ms`.
- `complete_racing_attempt` Production belum menyimpan `elapsed_ms`.
- `racing_rooms.started_at` sudah tersedia. Status yang diizinkan sudah mencakup waiting, starting, racing, finished, cancelled.
- Trigger broadcast untuk perubahan membership dan perubahan host/status room sudah ada.
- Edge Function Production yang terdaftar: admin-player-management v5, leaderboard v6, racing-lobby v4, racing-game v10.

Artinya branch audit dan Production belum sinkron. Jangan deploy Edge Function branch terbaru sebelum migration terkait diterapkan dan diverifikasi. Jangan menganggap kapasitas 15 atau room qualification sudah aktif di Production.

## 3. Kontrak mode starting grid

Host memilih mode ketika membuat room. Pilihan disimpan pada `racing_rooms.grid_mode`, dikunci saat sesi dimulai, dan dikirim dalam snapshot room.

### Mode A — Kualifikasi room
- Satu attempt qualification per pemain-room, menggunakan pipeline lima soal yang sama.
- Pemain yang menyelesaikan kualifikasi diurutkan: jawaban benar terbanyak, durasi tercepat, BOOST tertinggi, lalu pemutus seri stabil server.
- Attempt gagal tidak menghasilkan posisi kualifikasi.
- Jika ada pemain gagal/tidak memenuhi syarat, host dapat mengganti mode ke hasil solo atau acak sebelum start. Mengganti mode membatalkan status siap semua anggota; riwayat attempt tidak dihapus.

### Mode B — Hasil solo terbaik
- Tidak meminta kualifikasi ulang.
- Server mengambil attempt `practice` yang sudah `completed`, milik pemain itu sendiri, `room_id IS NULL`, dan sesuai kelas/grade room.
- Ambil satu hasil terbaik per pemain: benar terbanyak, durasi tercepat, BOOST tertinggi, lalu waktu selesai/ID stabil.
- Pemain tanpa hasil solo yang sah mendapat posisi undian server di belakang kelompok yang memiliki hasil sah. Roster menjelaskan bahwa posisi tersebut hasil undian, bukan hasil latihan.
- Attempt solo lama tetap menjadi histori; tidak disalin atau dimutasi menjadi attempt room.

### Mode C — Acak
- Server mengacak semua anggota yang ikut sesi menggunakan random yang dibuat di server.
- Browser tidak menentukan urutan dan hasil undian tidak berubah saat refresh/reconnect.

### Konsistensi ready
- Minimum 2 pemain; maksimum mengikuti kapasitas room 15 setelah migration.
- Hanya anggota room yang dapat ready.
- Semua anggota yang masih berada di roster harus siap sebelum host start. Jika ada yang belum siap, host menunggu atau pemain keluar; jangan diam-diam mengeluarkan pemain.
- Syarat kelayakan mengikuti mode: qualification selesai pada mode A; mode B memakai hasil solo atau fallback undian; mode C tidak mensyaratkan attempt sebelumnya.
- Host boleh mengubah mode selama status waiting. Setiap perubahan mode mengatur ulang seluruh `is_ready=false` agar kesiapan tidak berlaku untuk aturan grid yang lama.
- Host start memeriksa tidak ada attempt aktif lain untuk anggota yang akan ikut. Jangan diam-diam menutup latihan solo yang sedang berjalan.

## 4. Satu sumber data, satu pipeline attempt

Tidak menambah tabel `racing_room_qualifications`, `racing_room_results`, atau `starting_grid`.

- `racing_rooms`: lifecycle, host, grade, kapasitas, grid_mode, started_at.
- `racing_room_players`: membership dan is_ready.
- `racing_attempts`: practice, qualification, race; jawaban, status, skor, durasi, room_id, grid_position.
- `player_point_events`: histori poin append-only yang sudah ada.

Migration harus menambahkan kolom opsional yang dibutuhkan ke tabel lama, backfill attempt lama sebagai `practice`, dan mengisi durasi attempt completed lama dari `completed_at - created_at` sebagai nilai historis. Data lama tidak dihapus.

### Poin/reward
RPC penyelesaian saat ini memberi poin untuk setiap attempt selesai. Setelah `attempt_type` tersedia, reward harus diputuskan berdasarkan jenis attempt secara eksplisit agar qualification tidak otomatis memberi poin tambahan di luar balapan/latihan. Qualification berfungsi menentukan grid; practice dan official race mengikuti kebijakan poin yang sama-sama ditetapkan dalam RPC. Tidak boleh ada kalkulasi reward di browser.

### Host start atomik
Satu aksi server memvalidasi host, status waiting, minimum anggota, seluruh status ready, mode grid, kelayakan hasil, dan tidak ada attempt aktif yang bentrok. Grid disusun server-side dan attempt `race` untuk seluruh peserta disiapkan pada ledger yang sama. Gunakan satu RPC transaksi untuk mengunci room, menyimpan posisi grid, menyiapkan attempt, dan menetapkan status/countdown; jangan membuat 15 request browser yang dapat menghasilkan sesi setengah jadi.

Satu RPC/aksi ini harus idempotent: klik ganda, reconnect, atau dua request host bersamaan tidak boleh membuat sesi/attempt ganda. Unique index attempt aktif yang sudah ada tetap dihormati.

## 5. Countdown dan transisi sesi

- Gunakan `racing_rooms.started_at` yang sudah tersedia sebagai timestamp start terjadwal (misalnya beberapa detik setelah host start).
- Server menyimpan status sesi dan timestamp sekali. Semua browser menghitung countdown lokal dari timestamp yang sama; tidak membaca database setiap detik.
- Perubahan status waiting → starting memicu `room_changed`. Semua anggota diarahkan ke route Grisan Circuit yang sama dengan `roomId` dan mode race.
- Setelah countdown, server mengizinkan attempt race yang sudah disiapkan. Status starting → racing dilakukan secara aman/idempotent.
- Penyelesaian attempt race memperbarui attempt yang sama. Ketika seluruh attempt anggota selesai/gagal, room ditandai finished dan hasil diturunkan dari attempt tersebut.
- Reconnect memanggil satu snapshot server dan memulihkan status/countdown/attempt yang ada; tidak membuat attempt baru.

## 6. Realtime tanpa polling database

### Roster, ready, status, chat
- Pertahankan private Supabase Realtime Broadcast yang sudah ada.
- Event adalah sinyal perubahan, bukan sumber kebenaran. Setelah event, browser meminta satu snapshot `racing-lobby`.
- Tombol refresh manual tersedia sebagai cadangan saat realtime terputus.
- Tidak ada setInterval polling roster, status room, atau database.
- Tidak perlu layanan realtime eksternal untuk roster/chat tahap ini.

### Gerak kart
Broadcast gerak berbeda dari penyimpanan data. Pesan Broadcast realtime tidak perlu ditulis ke tabel Postgres. Jangan gunakan database sebagai transport posisi per frame.

Tahap awal:
- Gunakan channel private room dan payload posisi minimal (lane/progress/boost/timestamp/sequence).
- Kirim hanya pada interval terbatas/perubahan bermakna, target awal 3–5 update per detik per pemain, bukan setiap frame.
- Render kart remote dengan interpolasi lokal; jangan membuat query database untuk setiap posisi.
- Posisi gerak bersifat visual. Hasil, jawaban, BOOST resmi, durasi, dan reward tetap diverifikasi server dari attempt.
- Uji 2 akun dulu; ukur jumlah pesan, latency, reconnect, serta laporan penggunaan Realtime sebelum menguji 15 akun.
- Bila Realtime quota/latency atau pengikatan identitas pengirim tidak memenuhi syarat, evaluasi layanan realtime khusus (misalnya Durable Objects/layanan multiplayer) sebagai transport gerak saja. Itu keputusan berbasis hasil uji, bukan dependensi awal. Database utama tetap menyimpan room dan hasil akhir.

Supabase merekomendasikan Broadcast untuk kebutuhan realtime yang lebih scalable dibanding Postgres Changes; Broadcast dan Presence juga memerlukan private-channel authorization. Referensi: https://supabase.com/docs/guides/realtime/subscribing-to-database-changes dan https://supabase.com/docs/guides/realtime/authorization.

## 7. Scene dan gameplay
- Pertahankan satu `ThreeRacingScene`; tambahkan props/komponen remote kart, jangan buat scene atau engine kedua.
- Grid 5×3 hanya layout starting point untuk 15 kart. Sesuaikan kamera, lebar lintasan, jarak antar-kart, collision, dan posisi spawn supaya tidak bertumpuk.
- Rival AI solo tetap tersedia saat mode practice; dalam race room, pemain room menggantikan slot rival AI sesuai jumlah anggota.
- Kontrol lane, obstacle, coin, gate soal, BOOST, dan finish tetap memakai logika scene yang ada.
- Lima soal dan scoring tetap melewati `racing-game`; jangan kirim jawaban benar ke client.
- Sinkronisasi gerak tidak boleh menentukan reward atau jawaban benar.

## 8. Urutan implementasi terpadu
1. **Schema contract:** satu migration untuk grid_mode, attempt context/type, grid_position, elapsed_ms, index/constraint, backfill practice, dan RPC atomik; audit ulang migration sebelum apply.
2. **Server contract:** satukan validasi mode, qualification/solo/random, ready, host start, countdown, attempt race, idempotency, dan penyelesaian hasil.
3. **Lounge UI:** pilihan mode saat create, ubah mode oleh host saat waiting, roster menunjukkan dasar grid, ready sesuai mode, refresh manual, koneksi realtime.
4. **Race route:** satu route/engine untuk practice, qualification, dan official race dengan mode eksplisit; reconnect tidak membuat attempt baru.
5. **Scene:** grid dan remote kart; broadcast posisi terbatas; interpolasi; tetap satu Three.js scene.
6. **Release:** CI, migration review, deploy Supabase functions + migration terkoordinasi, Vercel production deploy hanya setelah source lengkap.
7. **Testing:** solo regression; dua akun/perangkat; mode qualification, solo-best dengan/ tanpa hasil, random, host leave/disconnect, reconnect/countdown, gagal/selesai; baru uji 15 peserta dan ukur Realtime.

## 9. Kriteria selesai sebelum klaim multiplayer
- Solo practice tidak berubah dan riwayat lama tetap terbaca.
- Semua mode grid menghasilkan urutan server-side yang stabil.
- Host tidak dapat start dengan satu peserta, anggota belum siap, mode qualification belum lengkap, atau attempt aktif bentrok.
- Klik ganda dan reconnect tidak menggandakan attempt.
- Semua anggota menerima countdown yang sama tanpa polling.
- Semua kart peserta room tampil di satu scene dan bergerak halus pada 2 akun; kemudian diuji sampai 15.
- Jawaban, skor, BOOST resmi, elapsed time, poin, dan hasil final berasal dari server.
- Refresh manual berfungsi ketika Realtime gagal.
- Tidak ada per-frame write ke PostgreSQL dan tidak ada polling berkala.
- Uji dan deployment terdokumentasi.

## 10. Status saat audit (snapshot historis sebelum implementasi terpadu)
- Source branch audit pada titik audit awal: kualifikasi room/roster/rank sudah ada; mode solo-best/random, host start, countdown, race attempt, remote kart, dan manual refresh room belum ada. Status ini telah digantikan oleh addendum implementasi di bawah.
- Production: 18 migration; room capacity 8; kolom room attempt context belum ada; Edge Functions live: lobby v4, game v10; belum menerapkan migration batch audit.
- CI source terbaru yang diketahui pada audit sebelumnya: Supabase Functions CI #11 dan Mini Universe CI #397 berhasil.
- Pada audit ini tidak ada perubahan database, deployment, atau gameplay code. Dokumen ini menyatukan keputusan sebelum batch implementasi berikutnya.


## 11. Update implementasi source — 23 Desember 2026
Rancangan di atas kini sudah mulai diimplementasikan pada branch audit:
- Migration source `20261223040000_unify_room_grid_and_atomic_start.sql` menambah `grid_mode`, RPC set mode + reset ready atomik, reward gating qualification, dan RPC start room atomik.
- `racing-lobby` memuat grid mode, mode eligibility untuk ready, solo-best availability/fallback pada roster, refresh manual, serta cleanup expired hanya pada create.
- `racing-game` memuat action `start_room` dan `activate_room`, membuat race attempts seluruh anggota melalui RPC, memulihkan attempt yang ada saat reconnect, dan mengubah status room menjadi racing/finished.
- Lounge menyediakan pilihan mode saat create, host dapat mengubah mode saat waiting, dan host dapat start jika minimal dua pemain serta seluruh roster siap.
- `ThreeRacingScene` tetap satu engine; room race menyembunyikan rival AI dan menampilkan kart remote dari private Broadcast sekitar 4 Hz/pemain.
- Qualification tetap tidak memberi reward poin; solo practice aktif tidak ditutup otomatis.
- Cleanup room kedaluwarsa tidak lagi dipanggil pada list/current/get/join/ready/leave.

Verifikasi pada snapshot implementasi awal: Supabase Functions CI #28 SUCCESS; Mini Universe CI #443 SUCCESS (TypeScript check dan production build). Saat snapshot tersebut ditulis, migration belum diuji. Hasil pengujian lokal yang lebih baru tercatat pada bagian pengujian gratis di bawah. Belum ada browser test, dua akun, 15 peserta, atau pengukuran Realtime. Production schema/Edge Functions belum diperbarui; main dan Vercel Production tidak berubah.

Status gap: pemulihan penuh posisi lintasan saat reconnect, pengujian 2/15 peserta, dan review SQL migration masih terbuka. UI standings room dasar sudah tersedia dari ledger. Rincian: [ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md).

## Addendum implementasi dan verifikasi — 23 Desember 2026
Bagian status awal pada dokumen ini adalah snapshot sebelum batch implementasi. Status terbaru:
- Tiga mode grid (qualification/solo-best/random), mode change yang reset ready, atomic host start, countdown timestamp bersama, race attempt pada ledger yang sama, remote kart Broadcast, standings, dan manual refresh sudah ada pada source audit.
- Atomic start mengunci semua row roster sebelum membaca ready count.
- Leave saat starting/racing menandai attempt pemain yang keluar sebagai failed dengan elapsed dari started_at; attempt tetap ada untuk standings. Profil pemain yang keluar tetap dimuat dari ledger.
- RPC yang dibuat/diubah dalam migration terpadu memakai search_path kosong, relasi public-qualified, dan EXECUTE hanya untuk service_role.
- Supabase Functions CI #29 SUCCESS; Mini Universe CI #447 SUCCESS.
- Production masih 18 migration; empat migration room baru (20261223010000, 20261223023000, 20261223030000, 20261223040000) belum diterapkan ke Production. Migration lokal ephemeral telah lulus; jalur upgrade Production tetap perlu review. Jangan deploy sebelum rilis disetujui.
- Satu-satunya project Supabase yang terhubung adalah Production. Tidak perlu membuat Development Branch untuk pengujian. Pengujian schema/RPC menggunakan PostgreSQL ephemeral gratis di GitHub Actions (repo public); tidak ada database cloud persisten atau biaya Supabase.
- Belum ada uji browser dua akun, 15 peserta, reconnect visual penuh, atau host disconnect tanpa aksi leave.


## 10. Strategi pengujian gratis dan terisolasi (keputusan 23 Desember 2026)
- Dilarang menjadikan Supabase Development Branch berbayar sebagai prasyarat testing.
- Repo public dapat menjalankan GitHub Actions pada runner sementara. Workflow saat ini menjalankan Supabase local stack ephemeral (termasuk PostgreSQL) dan menerapkan semua migration dari database kosong; seluruh stack dibuang setelah job selesai.
- Jalankan pemeriksaan source (Deno/TypeScript/build) dan database secara terpisah agar kegagalan mudah dilacak.
- Untuk uji dua akun, gunakan lingkungan lokal yang menjalankan backend dan frontend yang sama; jangan membuat backend tiruan yang mengganti aturan server. Bila membutuhkan layanan auth/realtime lokal, gunakan stack lokal open-source dan data fixture, bukan project Production.
- Production hanya menjadi target rilis setelah CI database lulus dan alur dua akun tervalidasi. Tidak ada migration/deploy Production otomatis dari workflow pengujian.
