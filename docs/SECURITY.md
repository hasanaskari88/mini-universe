# Baseline Keamanan

## Status
Baseline diterapkan sebagian. Proyek Supabase terpisah aktif; RLS pada `public.game_profiles` aktif dan policy membatasi akses ke baris milik pengguna yang terautentikasi. Audit menyeluruh dan uji lintas akun masih diperlukan.

## Data dan akses
- Database Grisan Universe terpisah dari CBT; project ref `zkafqrtlobkelyaprncx`.
- URL dan publishable key disimpan sebagai environment variables Vercel untuk Production dan Development. Publishable key memang dapat berada di sisi klien; RLS tetap menjadi batas akses.
- Gunakan RLS dan pemeriksaan otorisasi server-side.
- `game_profiles` hanya mengizinkan pengguna terautentikasi membaca profil miliknya sendiri. Pendaftaran/INSERT dan DELETE tetap dicabut dari anon/authenticated. UPDATE hanya diizinkan untuk kolom `display_name`, `avatar_key`, dan `updated_at`, dengan policy yang membatasi baris ke `auth.uid() = id`; `username` dan `role` tidak dapat diubah pemain.
- Jangan menambahkan kolom XP/koin ke tabel profil yang dapat diperbarui pemain.
- Service-role key hanya di server dan tidak pernah menggunakan prefix variabel publik.
- Jangan meminta, menyimpan, atau mencatat password CBT.
- Jangan menyalin token rahasia CBT/Google Drive.
- Jangan mengekspos kunci jawaban, skor internal, atau data pemain lain ke klien.
- Gunakan validasi input, rate limiting, dan batas ukuran payload.
- Login kode pemain dipetakan server-side ke identifier internal `.invalid`; tidak memakai email pribadi siswa.
- Pendaftaran mandiri ditutup setelah akun pengelola pertama tersedia; akun pemain dibuat oleh pengelola.
- Pesan login gagal dibuat generik agar tidak membocorkan keberadaan kode pemain.
- Password hanya dikirim ke Supabase Auth melalui server action; tidak dicatat atau disimpan pada tabel profil.

## Skor dan ekonomi permainan
- XP, koin, inventory, dan reward dihitung serta diubah melalui server.
- Catat transaksi ekonomi secara audit-able.
- Cegah replay request dan pemberian reward ganda dengan idempotency/constraint yang sesuai.
- Jangan percaya nilai skor atau jumlah koin dari browser.

## Integrasi CBT
- API dengan hak baca minimum.
- Sinkronisasi terjadwal/terkendali, batas waktu, retry terbatas dengan backoff.
- Ambil hanya field yang dibutuhkan.
- Simpan log sinkronisasi tanpa secret.

## Akun anak dan interaksi sosial
Rancang privasi dan moderasi secara konservatif. Batasi data profil publik, sediakan mekanisme pelaporan dan moderasi, dan evaluasi kebutuhan persetujuan wali serta ketentuan hukum yang berlaku sebelum peluncuran.

## Sebelum rilis
Lakukan review RLS, secret scanning, dependency audit, uji otorisasi, dan pemeriksaan log.


## Role administrator
- Role disimpan pada kolom `game_profiles.role` dengan constraint `player/admin`.
- Default semua profil baru adalah `player`.
- Role dibaca pada server setelah verifikasi JWT dan pembatasan RLS ke profil milik pengguna.
- INSERT/DELETE tetap dicabut untuk anon/authenticated. UPDATE hanya dibuka pada kolom tampilan yang aman; role dan username tetap tidak dapat diubah pemain. Perubahan role hanya dilakukan melalui jalur pengelola yang tepercaya.
- Jangan memakai `user_metadata` sebagai dasar otorisasi. Supabase menegaskan metadata tersebut dapat diubah pengguna; role otorisasi harus berada pada sumber tepercaya seperti database terlindungi atau `app_metadata`. <https://supabase.com/docs/guides/auth/managing-user-data>
- Route `/admin` saat ini hanya halaman dasar terproteksi. Fungsi membuat akun pemain harus memakai Edge Function/server tepercaya dengan secret key, memeriksa role admin setiap request, dan tidak pernah mengirim secret ke browser.


## Pengelolaan akun pemain melalui Edge Function
- Fungsi `admin-player-management` aktif dengan JWT verification dan verifikasi token ulang melalui Supabase Auth.
- Setiap request memeriksa `game_profiles.role=admin` sebelum menjalankan aksi.
- Service-role key hanya dibaca dari environment Edge Function; tidak dimasukkan ke GitHub, Vercel client bundle, atau browser.
- Fungsi hanya mengizinkan daftar pemain, pembuatan role player, dan reset password pemain. Tidak ada aksi membuat admin, mengubah role, atau menghapus akun.
- Jika pembuatan profil gagal setelah Auth user dibuat, fungsi mencoba menghapus Auth user tersebut.
- Pengujian otorisasi lintas akun dan percobaan form melalui browser masih diperlukan.


## Kartu login dan password sementara
- Password akun pemain dibuat acak di Edge Function pada saat pembuatan akun atau reset; password plaintext hanya dikirim satu kali dalam respons HTTPS ke admin yang lolos pemeriksaan role.
- Password tidak disimpan dalam tabel aplikasi, daftar pemain, log, atau repository.
- UI menyediakan printout dan salin data login; admin bertanggung jawab menyerahkan kartu secara pribadi dan menjaga hasilnya.
- Jika password hilang, admin harus melakukan reset. Reset mengganti password lama dan membuat kartu baru; password lama tidak dapat dipulihkan.
- Jangan memotret, mengunggah, atau menyimpan salinan kartu login di lokasi publik.


## Verifikasi token dan provisioning massal — 21 Desember 2026
- Edge Function memotong awalan `Bearer ` secara eksplisit sebelum memanggil `auth.getUser(token)`. Jangan menggunakan regex string yang ter-escape ganda untuk pemrosesan header ini.
- JWT verification gateway tetap aktif; fungsi juga memverifikasi token melalui Auth dan memeriksa role admin dari database.
- Bulk provisioning dibatasi maksimal 100 baris per permintaan. Setiap akun dibuat melalui Auth Admin lalu profil role player disisipkan; jika insert profil gagal, akun Auth yang baru dibuat dibatalkan.
- Kredensial hanya dikembalikan untuk baris yang berhasil; jangan menyimpan plaintext ke log, database, atau arsip.
- Kartu cetak berisi data login dan harus dibagikan secara pribadi; hasil cetak/clipboard harus dijaga oleh pengelola.


## PIN siswa dan pemisahan rekam jejak — 21 Desember 2026
- Akun siswa menggunakan PIN numerik acak 8 digit untuk memudahkan anak membaca dan memasukkan kredensial dari kartu. Ini hanya untuk akun pemain; akun admin tetap menggunakan password admin yang sudah ada.
- PIN tetap tidak disimpan plaintext di database atau arsip; hanya dikembalikan sekali saat pembuatan/reset dan ditampilkan pada kartu cetak.
- Setiap anak perlu akun sendiri. Berbagi akun akan menggabungkan poin/riwayat ke satu profil dan membuat evaluasi per anak tidak akurat.
- Jangan memberi pemain hak tulis ke tabel kelas atau ledger poin. Perubahan kelas dan event reward harus melalui Edge Function/logika server dengan verifikasi role/identitas.
- Riwayat poin append-only dan hanya dapat dibaca oleh pemilik akun; kelas hanya memuat metadata sekolah/kelas yang boleh dibaca pengguna terautentikasi.


## Grisan Racing server boundary — 21 Desember 2026
- Edge Function `racing-game` memakai `verify_jwt=true`, memanggil Auth `getUser(token)`, dan memeriksa `game_profiles.role = player`.
- Tabel `racing_attempts` memiliki RLS aktif; akses anon/authenticated dicabut; hanya service role yang dapat mengelola state.
- Field `question` menyimpan kunci jawaban dan tidak pernah dikembalikan oleh Edge Function. Klien hanya menerima prompt dan pilihan.
- Reward dihitung server-side dan ditulis ke ledger dengan reference key unik.
- Jangan pernah memindahkan service-role key ke environment `NEXT_PUBLIC_*` atau kode browser.


### Pemeriksaan Advisor (21 Desember 2026)
- Advisor INFO `rls_enabled_no_policy` pada `racing_attempts` adalah desain yang disengaja: tabel hanya diakses Edge Function menggunakan service role; grant anon/authenticated dicabut dan sudah diverifikasi.
- Advisor WARN `auth_leaked_password_protection` masih muncul. Fitur perlindungan kata sandi bocor belum diaktifkan; belum diubah dalam pekerjaan ini.
- Edge Function v2 memvalidasi bahwa pilihan yang dikirim pemain termasuk opsi yang disediakan untuk soal aktif.


## Admin dapat mencoba game tanpa berganti akun — 21 Desember 2026
- Role `admin` dan `player` boleh memulai Racing melalui Edge Function setelah JWT diverifikasi dan role dibaca dari `game_profiles`.
- Role akun tidak diubah. Admin tetap admin dan tetap menggunakan area pengelolaan.
- Attempt dan event poin milik admin tetap menggunakan `auth user id` admin sendiri; tidak menulis atas nama pemain lain.
- Edge Function leaderboard menerima role admin/player; data admin masuk ranking global. Scope kelas/sekolah tetap membutuhkan kelas yang terpasang pada profil.
- Edge Function tetap `verify_jwt=true`; tabel `racing_attempts` tetap tidak dapat diakses langsung oleh anon/authenticated.

- Pemeriksaan profil admin di database memastikan akun admin tersedia; role tetap `admin` dan tidak memiliki class saat ini. Global leaderboard dan Racing tetap dapat dipakai; tab kelas/sekolah menampilkan petunjuk penempatan kelas jika diperlukan.
