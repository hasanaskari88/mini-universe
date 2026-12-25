# Batch: paket bawaan, balapan solo, dan bank soal ringkas — 25 Desember 2026

## Tujuan
Mempermudah admin mengembalikan game ke bank bawaan, memberi akses yang jelas ke Grisan Circuit solo, dan mengurangi scroll halaman Bank Soal di ponsel.

## Perubahan batch
- Action admin `reset-game-package` menghapus hanya baris override pada `universe_game_question_assignments` untuk game yang dipilih. Tidak menghapus paket, soal cache, riwayat sinkronisasi, atau bank bawaan `universe_games.question_pack`.
- UI menyediakan aksi **Kembali ke Bawaan** dan menampilkan status **Paket Khusus / Paket Bawaan**.
- Halaman Bank Soal membungkus editor bank Circuit dan pengaturan paket TKA dalam elemen accordion responsif yang tertutup secara default.
- Browser Lounge menampilkan pintasan **Balapan Solo** ke `/racing`. Ini memakai mode latihan mandiri Grisan Circuit yang sudah ada (termasuk AI lokal), tanpa membuat room. Room multiplayer tetap memakai aturan minimal dua peserta.
- Tidak ada perubahan pada mekanisme room, countdown multiplayer, race attempt, scoring, atau tabel soal.

## Batas integrasi paket
- Assignment paket tersimpan sebagai konfigurasi override. Engine gameplay belum mengonsumsi assignment tersebut; UI tetap menjelaskan bahwa integrasi sumber paket ke gameplay adalah tahap terpisah.
- Misi Pulau saat ini menggunakan 20 tantangan matematika lokal yang dibuat deterministik di client. Paket TKA belum dipakai oleh Misi Pulau.
- Paket TKA dapat diintegrasikan, tetapi perlu adapter yang membaca payload privat, memilih tipe soal yang kompatibel, mengirim pertanyaan tanpa kunci ke client, dan memvalidasi jawaban di server. Jangan mengirim answer key ke browser atau mengganti engine lokal sebelum alur server-side tersebut lulus tes. Pekerjaan itu dicatat sebagai batch lanjutan, bukan disamarkan sebagai fitur yang sudah aktif.

## Data dan keamanan
- Reset hanya menghapus override per game; cache paket TKA dan semua data sumber tetap utuh.
- Tidak ada migration/schema/RLS/RPC baru.
- Tidak ada per-frame database write, polling, atau dependency baru.
- Misi Pulau tidak diubah pada batch ini.

## Pengujian
- Regression tests memeriksa action reset menghapus tabel assignment saja, kontrol UI kembali ke bawaan, accordion admin, dan pintasan solo.
- PR CI harus menjalankan test:games, TypeScript, Content Pack validation, dan Production build.
- Supabase Functions CI harus memeriksa perubahan Edge Function.
- Production deploy hanya setelah kedua CI berhasil.
- Browser visual/admin dan tes perangkat nyata masih merupakan verifikasi terpisah; tidak boleh diklaim lulus dari tes kode saja.

## Status rilis
- Branch: `feat/default-pack-solo-and-mobile-bank`.
- PR, CI, merge, deploy, dan Code Archive: menunggu gerbang rilis.
