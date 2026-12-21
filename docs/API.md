# Kontrak API

## Status
Endpoint pengelolaan akun pemain pertama telah tersedia melalui Supabase Edge Function `admin-player-management`. Endpoint memverifikasi JWT dan memeriksa `game_profiles.role=admin` pada setiap permintaan. Kontrak permainan dan integrasi CBT tetap konseptual.

## Integrasi CBT
Mini Universe membutuhkan API baca khusus dari CBT. Endpoint, autentikasi antarsistem, skema respons, batas akses, dan versi API harus disepakati sebelum implementasi.

Data minimum yang mungkin diperlukan: identitas soal, paket/mata pelajaran, tipe soal, teks soal, media, opsi yang boleh ditampilkan, tingkat kesulitan, dan metadata pembaruan. Kunci jawaban hanya boleh tersedia pada proses server yang berwenang.

## Endpoint internal yang direncanakan
- Account/profile: autentikasi dan profil pemain.
- Learning: daftar paket dan pengambilan soal aman.
- Game: room, match, dan pengiriman jawaban.
- Rewards: riwayat dan ringkasan progres.
- Admin: pengelolaan konten dan moderasi.

Nama, metode HTTP, payload, skema error, otorisasi, dan rate limit akan ditetapkan ketika kebutuhan MVP disepakati.

## Ketentuan
- Validasi input server-side.
- Otorisasi per pemain dan per peran.
- Rate limit untuk endpoint sensitif.
- Jangan pernah mengirim jawaban benar ke browser sebelum aturan permainan mengizinkan pengungkapan.
- Log tanpa menyimpan secret atau data sensitif yang tidak diperlukan.

Lihat [Arsip Induk](PROJECT_MASTER.md) dan [Keamanan](SECURITY.md).


## Supabase Edge Function: admin-player-management
- `POST { action: "list" }` mengembalikan data profil dengan role player saja.
- `POST { action: "create", username, displayName, password }` membuat akun Auth internal dan profil role player. Kode 3–20 karakter lowercase/angka/underscore; nama 1–40 karakter; password minimal 8 karakter.
- `POST { action: "reset-password", username, password }` mengatur password baru untuk akun role player; minimal 8 karakter.
- JWT diverifikasi di gateway dan token diverifikasi ulang. Role admin diperiksa di database pada setiap request.
- Service-role key hanya digunakan pada runtime Edge Function, tidak pernah dikirim ke browser.
- Pendaftaran mandiri tetap tertutup; tidak ada aksi membuat admin atau mengubah role.


## Kartu login pemain (pembaruan 21 Desember 2026)
- Aksi create dan reset-password kini membuat password sementara acak di Edge Function dan mengembalikan kredensial satu kali kepada admin yang terautentikasi.
- Password tidak disimpan di tabel profil, tidak dicatat, dan tidak dapat diambil kembali setelah respons/halaman ditutup.
- UI admin menampilkan kartu login yang dapat dicetak. Reset password menerbitkan password baru sehingga kartu sebelumnya tidak berlaku.
- Admin harus menyerahkan kartu secara pribadi; jangan menyimpan hasil kredensial dalam arsip atau log.


## Pembaruan pengelolaan pemain — 21 Desember 2026
- `POST { action: "bulk-create", players: [{ username, displayName }] }` membuat hingga 100 akun pemain per permintaan.
- Hasil memuat `credentials` untuk akun yang berhasil dan `failed` untuk baris yang gagal; satu baris gagal tidak membatalkan baris lain.
- Password acak tiap akun hanya dikembalikan sekali kepada admin. UI dapat mencetak seluruh kartu sekaligus atau menyalin daftar kredensial.
- Daftar pemain tetap menggunakan `action: "list"`; reset tetap menggunakan `action: "reset-password"`.
- Token Bearer dipotong secara eksplisit sebelum validasi Auth; JWT gateway tetap aktif dan role admin diverifikasi di fungsi.


## Pengelolaan kelas dan poin — 21 Desember 2026
Edge Function `admin-player-management` versi 4 (JWT verification aktif) menambahkan aksi:
- `list-classes`: daftar kelas dan label sekolah.
- `create-class`: membuat kelas dengan `schoolName` dan `className`.
- `assign-class`: mengatur `username` ke `classId`; `classId: null` menghapus penempatan kelas.
- `bulk-create`: sekarang menerima `classId` wajib, sehingga seluruh akun pada batch langsung masuk kelas yang dipilih.
- `list`: menampilkan kelas dan total poin dari ledger.
- `reset-password`: membuat PIN numerik acak 8 digit.

Profil pemain membaca nama kelas dan event poin miliknya sendiri. Total poin dihitung dari seluruh riwayat, bukan hanya sebagian entri.


## Game pertama: Grisan Racing (MVP lokal)
- Halaman `/racing` menghasilkan 8 soal aritmetika secara lokal: perkalian dua faktor 1–10 atau pembagian dari produk faktor 1–10; hasil/jawaban berada pada rentang 1–100.
- Browser saat ini menerima prompt, pilihan, dan jawaban untuk mekanisme demo; ini hanya bank soal buatan lokal, bukan soal CBT.
- BOOST dihitung pada klien sebagai demonstrasi dan belum boleh dianggap sebagai reward resmi. Belum ada endpoint submit attempt atau penulisan `player_point_events`.

## Kontrak server yang dibutuhkan sebelum reward resmi
- Server membuat attempt dan menyimpan set soal/seed serta kunci jawaban di sisi server.
- Klien hanya menerima prompt dan opsi; jawaban dikirim ke endpoint submit dengan attempt ID dan nonce.
- Server memeriksa jawaban, waktu, status attempt, batas percobaan, dan idempotency sebelum menghitung BOOST/poin.
- Server menulis event ke `player_point_events`; browser tidak pernah mengirim nilai poin final atau kunci jawaban.
- Integrasi CBT tetap memerlukan endpoint baca terpisah, autentikasi antarsistem, cache, dan pemetaan jenis soal. Jangan mengambil data langsung dari database CBT.


## Edge Function: `racing-game`
- URL fungsi: `/functions/v1/racing-game`; JWT verification wajib aktif.
- Aksi `start`: hanya user role `player`; server membuat attempt dan mengembalikan `attemptId` serta soal publik (prompt, pilihan, ronde, total). Jawaban benar disimpan hanya pada `racing_attempts.question`.
- Aksi `answer`: menerima `attemptId`, `round`, dan `choice`; server memeriksa kepemilikan attempt, status aktif, nomor ronde, jawaban, dan waktu respons.
- Ronde diproses melalui conditional update berdasarkan ronde aktif. Ronde yang telah maju tidak dapat dikirim ulang.
- Saat selesai, server menulis event `grisan_racing` ke `player_point_events` dengan reference key `racing:<attempt-id>`.
- Reward: 10 poin per jawaban benar + `floor(boost/10)`; boost per jawaban benar minimum 8 dan maksimum 24, total boost dibatasi 100.
- Tabel attempt tidak memiliki grant ke anon/authenticated. Jangan menambahkan akses browser langsung ke tabel tersebut.
- Bank soal adalah generator matematika internal, bukan CBT. Integrasi CBT perlu endpoint terpisah.


## Edge Function: `leaderboard`
- URL fungsi: `/functions/v1/leaderboard`; JWT verification aktif.
- Hanya akun role `player` yang dapat membaca.
- Aksi menerima `scope`: `global`, `class`, atau `school`.
- Server menghitung total dari `player_point_events` dan menggabungkan profil/kelas; data jawaban, PIN, email internal, dan UUID tidak dikirim ke browser.
- Respons berisi hingga 100 entri dengan peringkat, nama tampilan, kelas/sekolah, dan poin; posisi akun sendiri dihitung dari seluruh daftar, bukan hanya 100 teratas.
- Peringkat kelas dan sekolah dibatasi pada kelas/sekolah milik pemain yang sedang login.


**Verifikasi leaderboard — 21 Desember 2026:** Edge Function `leaderboard` versi 2 ACTIVE dengan JWT verification. Perhitungan posisi pemain memakai seluruh daftar yang memenuhi scope; daftar yang dikirim ke UI dibatasi 100 entri.


## Pembaruan izin admin — 21 Desember 2026
- `racing-game`: role `player` dan `admin` dapat menjalankan `start` dan `answer`; identitas reward tetap user ID pemanggil.
- `leaderboard`: role `player` dan `admin` dapat membaca peringkat. Profil dengan kedua role masuk daftar global.
- Admin tanpa class_id tetap dapat melihat global ranking dan poin pribadinya; scope kelas/sekolah menampilkan pesan bahwa kelas/sekolah belum ditetapkan.
- Fungsi aktif versi 3, JWT verification aktif.

**Verifikasi:** fungsi `racing-game` v3 dan `leaderboard` v3 ACTIVE; role admin/player didukung. JWT verification tetap aktif.


## Leaderboard per game — 21 Desember 2026
- Endpoint Edge Function `leaderboard` menerima `scope: global | class | school` dan `mode: overall | racing`.
- `overall` mengembalikan total poin dari ledger `player_point_events`.
- `racing` mengembalikan hasil terbaik per akun dari attempt Racing yang selesai, diurutkan berdasarkan jumlah benar, poin BOOST, kemudian durasi.
- Respons hanya berisi nama tampilan, kelas/sekolah, poin, peringkat, dan statistik Racing yang diperlukan; tidak mengirim UUID, PIN, email internal, atau soal/kunci jawaban.
- Fungsi tetap memerlukan JWT dan memvalidasi role `player` atau `admin`.
