# Status arsitektur terkini — 23 Desember 2026

Grisan Universe saat ini menggunakan alur room bersama yang dirilis: Login → Lounge/room → semua pemain siap → host mulai → posisi start acak otomatis → Grisan Circuit lima soal dari server → BOOST → finish/hasil → leaderboard/riwayat. Status rilis dan gerbang uji terperinci berada di [Arsip Induk](PROJECT_MASTER.md) dan [Roadmap](ROADMAP.md).

### Sinkronisasi Lounge / Waiting Room
- Database Production sudah memiliki trigger untuk mengirim private Broadcast `room_changed` pada perubahan membership/ready dan perubahan host/status room.
- Browser memperlakukan event hanya sebagai sinyal invalidasi; snapshot resmi dibaca ulang melalui `racing-lobby?action=get`.
- Policy private channel tetap membatasi subscriber ke anggota room; jangan mengubahnya menjadi public.
- Dua log `Unauthorized` ditemukan dalam jendela pemeriksaan 24 jam. Penyebab belum diketahui; session/token timing, urutan subscribe, membership dan cleanup channel masih perlu diperiksa.
- Event beruntun dapat memicu beberapa request snapshot. Rencana perbaikan frontend: maksimal satu request aktif dan satu susulan; pertahankan snapshot terakhir saat error.
- Tidak ada polling berkala, broadcast duplikat, provider eksternal, tabel, migration, atau Edge Function baru yang dibutuhkan saat ini.
- Daftar room tetap memakai refresh manual. Uji dua akun/perangkat dan pengukuran sebelum rilis wajib dilakukan.

Rujukan: [Audit sinkronisasi Lounge](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md), [ADR-031](DECISIONS.md), [Known Issues](KNOWN_ISSUES.md), [Testing](TESTING.md).

---

# Arsitektur Grisan Universe
Diperbarui: 22 Desember 2026.

## Stack dan alur
Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
1. Login kode pemain/password.
2. /lounge: room list jika belum bergabung; waiting lounge 3D setelah create/join.
3. Roster, ready, kode undangan dan chat dibatasi room aktif.
4. Grisan Circuit tetap solo dengan rival AI lokal.
5. Edge Function membuat lima soal, memvalidasi jawaban dan reward server-side.

## Room
- UI: app/lounge/room.tsx.
- Server: supabase/functions/racing-lobby/index.ts.
- RPC create/join/leave menjaga transaksi dan locking; unique index membatasi satu membership per pemain.
- Trigger DB mengirim room_changed ke private topic; client mengambil roster ulang dari Edge Function.
- Query room/member/profile harus sukses untuk mengembalikan roster; kegagalan query menjadi error, bukan fallback parsial.
- Chat diverifikasi server-side dan ephemeral, tidak disimpan.

## Racing dan skor
- app/racing/page.tsx mengatur UI, kontrol, audio dan state lokal.
- app/components/three-racing-scene.tsx menggambar lintasan, kart, rival AI, koin dan lima gerbang.
- racing-game membuat lima soal dan memvalidasi jawaban.
- complete_racing_attempt mengunci attempt, menyelesaikan ronde kelima dan menulis reward ledger dalam satu transaksi.
- Leaderboard menggunakan total lima soal.

## Batas dan keamanan
Tidak ada start bersama, countdown, race session atau sinkronisasi kart lintas perangkat. Tombol balapan tetap SOLO. Jangan tulis posisi per frame ke PostgreSQL. Service role hanya digunakan di server; RPC finalisasi hanya dapat dieksekusi service_role.

Target 20–100 pemain adalah sasaran uji, bukan kapasitas terverifikasi. CI belum membuktikan browser E2E, private Realtime atau performa perangkat. Temuan audit dan checklist berada di CODE_AUDIT_2026-12-22.md dan TESTING.md.

## Identitas visual avatar 3D
- `avatar_key` dari `game_profiles` dipakai langsung oleh model karakter lounge lokal dan roster pemain room.
- Empat gaya (Petualang, Komet, Penjaga Hutan, Bintang) memiliki palet, aksesori, wajah, dan model 3D berbeda; gambar DiceBear tetap hanya foto profil pada UI akun.
- Karakter lounge memiliki pose idle dan ayunan tangan sederhana saat bergerak. Tidak ada aset model eksternal atau layanan tambahan.
- Kart dan pembalap diberi detail rounded bodywork, visor, lampu, dan aksesori geometri Three.js agar tampilan lebih seperti mainan kart.


## Gerak karakter Lounge — 22 Desember 2026
- Avatar lokal memakai vektor input WASD/panah sebagai arah gerak dan arah hadap.
- Vektor diagonal dinormalisasi agar kecepatannya konsisten; rotasi karakter menuju arah gerak secara halus.
- Animasi jalan mengayunkan lengan dan kaki bergantian; saat diam kembali ke pose idle.
- Avatar roster remote belum menerima transform/posisi gerak live; mereka tetap idle. Jangan menyimpan koordinat setiap frame ke PostgreSQL.
- Pemeriksaan visual browser dan ponsel masih pending.


## Kustomisasi avatar — 22 Desember 2026
- `game_profiles.avatar_config` menyimpan warna kulit/rambut/mata, gaya rambut, warna baju/celana/sepatu, dan aksesori sebagai JSONB dengan allowlist constraint.
- Profil menyimpan pilihan melalui server action; kolom yang boleh diperbarui pemain dibatasi pada `display_name`, `avatar_key`, `avatar_config`, `updated_at`.
- `racing-lobby` mengirim konfigurasi profil pada roster. `ThreeWorldScene` membangun avatar lokal dan remote dengan pilihan yang sama.
- Akun lama memakai konfigurasi default dan `avatar_key` sebagai fallback. Tidak ada foto/selfie atau aset eksternal.


## Pratinjau editor avatar Profil — 22 Desember 2026
- `app/components/avatar-customizer.tsx` menampilkan pratinjau Three.js langsung dan kontrol pilihan yang sama dengan konfigurasi tersimpan.
- Perubahan lokal belum tersimpan sampai form server action dikirim. Tombol Acak/Atur ulang tidak mengubah database.
- Pratinjau menggunakan renderer terpisah yang ringan; konfigurasi yang sama dipakai oleh renderer Lounge dan roster.


## Audit menyeluruh — pembaruan 22 Desember 2026
Alur produk tetap Login → Lounge/room → Grisan Circuit solo → lima soal → BOOST → finish/hasil → leaderboard. Room/ready bukan multiplayer race. Temuan audit dan batch: [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md).

- Avatar builder dipakai bersama, tetapi thumbnail DiceBear pada roster/header hanya membaca avatar_key dan tidak merepresentasikan avatar_config. Editor belum bertab; model belum voxel; outfit belum utuh.
- Scene racing memakai obstacle periodik 25 unit dan gate 216 unit; jarak obstacle berikutnya setelah gate bervariasi 4–22 unit. Rancang segmen eksplisit gate → zona aman → obstacle.
- HUD CSS berada di bawah overlay kuis yang menggelapkan layar; skor lokal berbeda dari reward server. BOOST timing dihitung dari attempt.updated_at, bukan waktu soal dibuka.
- Attempt start belum membatasi satu active attempt per pemain; database live menunjukkan 8 active attempt pada satu akun.
- Room snapshot fetch error saat ini mengosongkan room state; pertahankan snapshot terakhir pada error sementara.
- Audit statis belum menjadi browser E2E. Perangkat, dua akun, Realtime isolation, dan gameplay masih harus diuji.

## Target arsitektur pengembangan berikutnya — room, starting grid, dan akun

### Room dan race session
Implementasi sekarang hanya menyimpan `max_players`, membership, dan `is_ready`; `is_ready` belum memiliki transisi ke race. `racing-lobby` adalah pemilik operasi room, sedangkan `app/lounge/room.tsx` menampilkan browser/roster. Pengembangan 15 pemain harus menyelaraskan validasi UI, Edge Function, constraint/RPC database, dan payload Realtime. Jangan hanya menaikkan batas tampilan.

Race bersama membutuhkan entitas sesi yang jelas (room → start intent → countdown timestamp → participant snapshot → per-player attempt/result). Host start harus divalidasi server-side dan idempotent. Minimal dua peserta siap/terkonfirmasi menjadi syarat awal. Status pemain yang belum siap harus didefinisikan sebelum sesi dimulai. Starting grid dihitung dari satu free qualification run yang dicatat terpisah dari reward race; performa terbaik mendapat grid pertama, lalu urutan berikutnya. Random hanya menjadi fallback yang transparan bila kualifikasi tidak tersedia/seri, bukan menggantikan hasil terbaik. Sinkronisasi posisi cukup memakai Realtime Broadcast pada frekuensi terukur; jangan menulis transform per frame ke PostgreSQL.

Lintasan diperpanjang sebagai desain segmentasi: jarak start, gate soal, zona pemulihan/aman, obstacle, checkpoint, dan finish ditetapkan bersama. Pertahankan alur lima soal/BOOST bila tidak ada keputusan produk baru yang mengubahnya.

### Admin, PIN, dan kesinambungan riwayat
Reset PIN dan cetak kartu harus mendukung batch banyak peserta. PIN custom adalah kredensial baru, bukan kolom teks yang dapat dibaca kembali; gunakan alur Auth yang aman, tampilkan hanya saat penerbitan/reset, dan sediakan reprint terbatas dari batch penerbitan yang masih aman atau lakukan reset baru. Reset tidak boleh membuat identitas Auth baru; `game_profiles.id` dan foreign key riwayat harus tetap sama.

Nickname random adalah display name/alias, bukan primary identity. Satu akun stabil dapat mengganti nickname tanpa memecah poin, attempt, kelas, atau leaderboard. Hindari membuat akun sementara setiap sesi bila pengguna ingin track record berkelanjutan.

## Avatar rendering setelah Batch 1
- `avatar-model.ts` menjadi satu-satunya builder geometri 3D untuk preview editor dan scene Lounge.
- `avatar-thumbnail.tsx` membuat portrait SVG lokal dengan warna dan pilihan avatar yang sama untuk UI kecil (header, room card, roster), agar tidak membuat 15 renderer Three.js kecil.
- Avatar remote di Lounge tetap dibangun sebagai model 3D; data konfigurasi berasal dari profil server, bukan payload yang dipercaya dari klien.
- Nilai legacy hairStyle spiky tetap diterima pada data lama, tetapi tidak lagi ditawarkan dan dirender sebagai rambut pendek kotak.

### Batas render Lounge yang perlu diselaraskan dengan kapasitas 15
Saat ini `three-world-scene.tsx` hanya menampilkan `current.slice(0, 12)` avatar remote. Ketika target room menjadi 15, roster server dapat berisi lebih banyak peserta daripada karakter yang terlihat. Batch 3A harus meninjau batas render, layout melingkar, jarak kamera, ukuran avatar, dan budget frame bersama-sama. Jangan sekadar mengubah angka slice.

## Racing attempt lifecycle setelah Batch 2
- `racing_attempts.question_started_at` mencatat waktu server saat soal saat ini dibuat/dibuka. BOOST gain dihitung dari timestamp ini; `updated_at` tetap untuk audit perubahan attempt, bukan timer jawaban.
- Partial unique index `racing_attempts_one_active_per_player_idx` memastikan hanya satu attempt berstatus active per pemain.
- Action start di Edge Function menandai attempt active sebelumnya sebagai failed sebelum insert attempt baru. Riwayat tidak dihapus.
- Gate dan obstacle menggunakan period 250 unit yang sama. Obstacle pertama setelah gate diposisikan sekitar 28 unit di depan agar pemain punya waktu pulih setelah menjawab.
- HUD membedakan nilai lokal sementara (KOIN SESI, SKOR SESI) dari poin akun yang dicatat setelah lima soal selesai.
- Edge Function `racing-game` v10 live; `verify_jwt=true`.


## Multiplayer room race — source audit 23 Desember 2026
Room lifecycle tetap di `racing_rooms` dan membership di `racing_room_players`. Grid mode disimpan pada room. Start host menggunakan satu RPC transaksi untuk membuat semua race attempts di ledger `racing_attempts` dan menetapkan timestamp countdown bersama. Client tidak membuat attempt per pemain secara independen.

Satu `ThreeRacingScene` menangani solo dan room. Dalam room, rival AI disembunyikan dan kart anggota lain dirender dari private Realtime Broadcast. Broadcast sekitar 4 Hz/pemain hanya untuk gerak visual; jawaban, BOOST, durasi, hasil, reward, dan status room tetap divalidasi server. Tidak ada posisi per-frame ke PostgreSQL dan tidak ada polling DB untuk gerak/countdown.

Transport belum dinilai pada beban 15 peserta. Pertahankan Supabase Realtime sampai hasil uji menunjukkan perlu alternatif khusus.


### Lounge snapshot refresh — implementasi frontend 23 Desember 2026
Invalidasi private `room_changed` kini melewati debounce 120 ms. Frontend menjaga satu snapshot request aktif dan satu trailing refresh jika ada invalidasi saat request berjalan. Snapshot terakhir dipertahankan pada error; response/error dari room yang sudah tidak aktif diabaikan. Timer dibersihkan saat room berubah/unmount. Ini hanya optimasi konsumsi snapshot; jalur trigger, private topic, membership policy, dan server snapshot tidak berubah. Akar dua log Unauthorized tetap belum diketahui dan harus ditelusuri terpisah.
