# Kontrak Integrasi Dinamis Game Universe — 24 Desember 2026

## Tujuan
Menjadi satu pintu integrasi untuk game tambahan Grisan Universe. Game baru tidak perlu membuat Edge Function, mekanisme skor, atau tabel hasil khusus sendiri. Setiap game didaftarkan ke katalog pusat dan memakai kontrak sesi yang sama.

Grisan Circuit tetap memakai alur balapan dan endpoint `racing-game` yang sudah ada. Kontrak ini khusus game tambahan di Hub Game.

## Komponen pusat
- Tabel `universe_games`: identitas game, judul, deskripsi, path HTML, ikon, urutan, status aktif, nilai poin per jawaban benar, dan bank soal JSON.
- Tabel `universe_game_sessions`: sesi privat per pemain, snapshot bank soal, season saat sesi dimulai, jawaban akhir, hasil validasi, dan poin.
- Edge Function `universe-games` (JWT wajib): satu API generik untuk katalog, mulai sesi, pemeriksaan jawaban, dan penyelesaian.
- RPC `complete_universe_game_session`: validasi final dan pencatatan ledger dalam satu transaksi database.
- Edge Function `admin-player-management`: aksi admin `game-list` dan `game-save` untuk membaca dan mengelola katalog. Aksi ini hanya tersedia setelah pemeriksaan role admin yang sudah ada.

## Kontrak API
Semua aksi dikirim sebagai POST JSON ke Edge Function `universe-games`, dengan sesi login pemain.

| action | Input | Output / perilaku |
|---|---|---|
| `catalog` | `{ action }` | Daftar metadata game aktif; tidak mengirim kunci jawaban. |
| `start` | `{ action, slug }` | Membuat sesi, mengunci snapshot soal dan season aktif; mengembalikan prompt serta pilihan tanpa kunci. |
| `check` | `{ action, sessionId, questionIndex, selectedIndex }` | Memeriksa jawaban terhadap snapshot server dan mengembalikan benar/salah, pilihan benar, dan penjelasan. Tidak menulis row setiap kali anak menjawab. |
| `complete` | `{ action, sessionId, answers: number[] }` | Mengirim satu ringkasan pilihan. Server menghitung ulang seluruh jawaban, menutup sesi, dan memberi poin resmi secara idempoten. |

Sesi berakhir setelah dua jam. Pemain hanya dapat mengakses sesi miliknya. Klien tidak pernah mengirim jumlah benar atau nilai poin sebagai sumber kebenaran.

## Format pendaftaran game
Setiap row `universe_games` menyimpan:
- `slug`: ID stabil, huruf kecil dan tanda hubung.
- `title`, `description`, `launch_path`, `icon`, `sort_order`, `is_active`.
- `points_per_correct`: poin resmi per jawaban benar.
- `question_pack`: array 1–20 soal; setiap soal memiliki `prompt`, `options` (2–6 pilihan), `answerIndex`, dan `explanation`.

Sesi menyimpan salinan bank soal saat mulai. Perubahan bank soal setelahnya tidak mengubah sesi yang sudah berjalan. Game baru tetap perlu membuat HTML/gameplay-nya sendiri, tetapi integrasi hasil menggunakan API pusat yang sama.

## Keamanan dan batas beban
- Kedua tabel RLS aktif, tanpa policy baca/tulis untuk `anon` atau `authenticated`; akses data dilakukan oleh Edge Function melalui service role.
- RPC penyelesaian hanya dapat dipanggil role `service_role`.
- Jawaban akhir divalidasi ulang dari snapshot server. Poin berasal dari `correct_count × points_per_correct`, bukan skor visual, koin, atau angka kiriman browser.
- Penyelesaian mengunci row sesi dan memakai `reference_key` unik `universe-game:<session-id>`; pengiriman ulang tidak menggandakan poin.
- Aksi check hanya membaca snapshot; tidak membuat satu row log/answer per pilihan. Satu sesi menghasilkan satu insert session dan satu penyelesaian/ledger.
- Game tambahan tidak dicampur ke klasemen hasil balapan Grisan Circuit. Poinnya masuk ke mode POIN UNIVERSE melalui ledger season aktif.

## Status implementasi
- [x] Registry database dan dua game awal terdaftar: Dikejar Macan, Charlie Sirkus 3D.
- [x] Sesi privat dan snapshot soal.
- [x] API generik `catalog/start/check/complete`.
- [x] Poin dihitung server-side dan masuk ledger season aktif.
- [x] Aksi admin `game-list/game-save` untuk pengelolaan katalog.
- [x] Ringkasan statistik season menghitung sesi game Universe.
- [ ] Hub Game dan Lounge masih menggunakan katalog frontend statis.
- [ ] HTML dua game belum memakai bridge API untuk memulai sesi, memeriksa jawaban, dan mengirim hasil.
- [ ] UI admin untuk tambah/edit/nonaktifkan game belum dibuat.
- [ ] Uji E2E pemain, pengiriman ulang, pergantian season, dan tampilan Hall of Fame menunggu integrasi frontend.

Jadi fondasi backend sudah dinamis, tetapi dua game belum boleh disebut terintegrasi penuh sampai bridge frontend dan E2E selesai.
