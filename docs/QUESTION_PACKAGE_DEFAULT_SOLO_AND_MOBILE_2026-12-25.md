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

## Hasil rilis — 25 Desember 2026
- PR #36 merged ke main pada commit `bcbc9ceee275ffbb6155232272588b6e1ebbffe4`.
- PR Mini Universe CI #940 dan Supabase Functions CI #148 lulus; Main CI #941 dan Supabase Functions CI #149 lulus. Regression tests, Content Pack validation, TypeScript, Production build, dan Deno type checks berhasil.
- Supabase Edge Function `admin-player-management` aktif versi 27; `verify_jwt=false` tetap seperti konfigurasi sebelumnya.
- Vercel Production READY: `dpl_2hsiwLH4TfP8CiJYYLtsEYYV9CdD`, source commit `bcbc9ceee275ffbb6155232272588b6e1ebbffe4`, alias `mini-universe.vercel.app` aktif dan `aliasError=null`.
- Code Archive #1448 SUCCESS: run `51742672495`, artifact `17830759640`, 634,816 bytes, SHA-256 `1e0d14f035af115cb00292ceb10b05fb6c372acf5717e1686d03603bc14218c2`, retensi sampai 25 Maret 2027.
- HTTP smoke check admin dengan sesi admin dan pengujian perangkat nyata belum dilakukan; browser E2E tetap menunggu verifikasi.
