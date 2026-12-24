# Audit Reuse Sesi Server untuk Game HTML — 24 Desember 2026

Tanggal: 24 Desember 2026  
Branch: `main`  
Cakupan: kemungkinan memakai infrastruktur attempt dan ledger yang sudah ada untuk Dikejar Macan dan Charlie Sirkus 3D, tanpa menerima skor yang dihitung browser.

## Kesimpulan

**Belum aman mengirim hasil game HTML langsung ke `racing_attempts` atau `player_point_events`.** Infrastruktur yang ada bisa menjadi fondasi, tetapi kontrak Grisan Circuit saat ini terlalu spesifik untuk dipakai begitu saja oleh dua game HTML.

Jalur paling sederhana yang tetap aman adalah membuat mode sesi `mini_game` server-side yang terpisah secara logis, lalu memanfaatkan tabel attempt dan ledger yang ada setelah kontraknya diperluas secara eksplisit. Tidak perlu menambah provider realtime, polling, atau mengirim posisi/frame permainan. Implementasi runtime belum dilakukan pada audit ini.

## Bukti dari source

### 1. Penyimpanan attempt memang privat

Migration `20261221051251_create_private_racing_attempts.sql` membuat `racing_attempts` dengan RLS aktif, mencabut akses `anon` dan `authenticated`, dan memberi akses penuh hanya ke `service_role`. Komentar tabel menegaskan bahwa state dikelola server dan tidak diekspos ke browser.

### 2. Kontrak attempt saat ini khusus Grisan Circuit

- Migration `20261223023000_add_room_context_to_racing_attempts.sql` membatasi `attempt_type` ke `practice`, `qualification`, dan `race`.
- Migration `20261222053651_atomic_racing_completion_and_five_question_limits.sql` membatasi `current_round` ke 1–5 dan `correct_count` ke 0–5.
- RPC `complete_racing_attempt` hanya menerima penyelesaian ronde ke-5, memvalidasi benar 0–5 dan BOOST 0–100, lalu menghitung reward dengan rumus Grisan Circuit. Ledger yang dibuat memakai `activity_type='grisan_racing'` dan reference `racing:<attempt-id>`.
- Edge Function `racing-game` menyimpan soal aktif di kolom `question`, memeriksa pilihan terhadap jawaban server, lalu mengganti state soal saat maju ke ronde berikutnya.

### 3. Leaderboard sengaja hanya memasukkan practice/race

Edge Function `leaderboard` pada mode racing memfilter `attempt_type` hanya ke `practice` dan `race`, dengan asumsi lima soal dan rumus poin Grisan Circuit. Menggunakan salah satu tipe tersebut untuk game HTML akan mencampur hasil game tambahan ke klasemen balapan dan menghasilkan label/penilaian yang keliru.

### 4. Satu ringkasan akhir masih memerlukan validasi server

Kedua HTML sekarang mengelola soal, jawaban, skor, dan layar akhir di browser. Jika server hanya menerima angka skor/benar/koin, angka itu dapat dimanipulasi. Untuk satu submit akhir yang aman, server perlu menerbitkan sesi dan menyimpan set soal serta kunci jawaban; client hanya mengirim pilihan jawaban per soal saat selesai. Server menghitung ulang hasil dan reward, bukan mempercayai skor client.

## Rancangan minimum yang direkomendasikan

Jika integrasi hasil game HTML diputuskan untuk dilanjutkan:

1. Gunakan satu mode attempt baru `mini_game` dan identitas `game_id` yang eksplisit; jangan menyamarkan hasilnya sebagai `practice` atau `race`.
2. Edge Function memulai sesi untuk pemain terautentikasi dan memilih bank soal di server. Kunci jawaban tidak pernah dikirim ke browser.
3. Server menyimpan seluruh paket soal sesi pada state privat. Browser menerima prompt dan pilihan publik, bukan kunci.
4. Saat game selesai, browser mengirim satu daftar pilihan jawaban, bukan skor, poin, atau jumlah benar.
5. Server memvalidasi sesi, pemilik, status, game ID, dan jawaban; server menghitung hasil serta mencatat satu event ledger idempoten.
6. Riwayat admin menampilkan nama game dan hasilnya. Leaderboard Grisan Circuit tetap hanya membaca `practice` dan `race`; klasemen game tambahan dibuat terpisah hanya bila memang diperlukan.
7. Game tetap berjalan standalone saat layanan hasil tidak tersedia; kegagalan submit tidak boleh mengubah skor lokal menjadi poin resmi.

Rancangan ini kemungkinan memerlukan satu migration kecil untuk identitas game/jenis attempt, satu RPC penyelesaian khusus mini-game, dan perubahan Edge Function + HTML. Sebelum implementasi, bank soal HTML harus dipindahkan ke sumber server atau diambil dari cache privat yang sudah tervalidasi. Jangan menambah tabel baru jika kolom/state privat yang ada dapat dipakai dengan aman.

## Keputusan batch ini

- Tidak ada perubahan runtime, migration, database Production, Edge Function, atau Vercel.
- Tidak ada insert ledger dari browser.
- Dua game tetap standalone dan dapat dimainkan.
- Pekerjaan berikutnya yang dapat dilakukan tanpa menunggu hasil E2E adalah menyiapkan adapter server hanya setelah bank soal dan kontrak hasil ditetapkan; jika tidak ada kebutuhan leaderboard game tambahan, pertahankan mode standalone agar tidak menambah kompleksitas.

## Validasi dan referensi

Audit dilakukan secara statis pada `main` terhadap:
- `supabase/migrations/20261221051251_create_private_racing_attempts.sql`
- `supabase/migrations/20261222053651_atomic_racing_completion_and_five_question_limits.sql`
- `supabase/migrations/20261223023000_add_room_context_to_racing_attempts.sql`
- `supabase/functions/racing-game/index.ts`
- `supabase/functions/leaderboard/index.ts`
- `public/games/dikejar-macan.html`
- `public/games/sirkus-3d.html`

Audit statis bukan E2E. Pengujian browser dua akun/perangkat dan visual desktop/mobile tetap menunggu.
