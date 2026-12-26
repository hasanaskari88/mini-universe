# Batch #105 — Validasi attempt sebelum aktivasi room Circuit

## Temuan audit
Handler `activate_room` sudah memeriksa keanggotaan dan status room. Namun, ketika room sudah berstatus `racing`, handler langsung menjawab `activated: true`. Ia tidak memeriksa apakah attempt race milik pemain yang memanggil masih berstatus `active`.

Dalam kondisi sesi paralel (misalnya attempt ditutup dari tab/perangkat lain sementara keanggotaan room masih ada), browser dapat menganggap aktivasi berhasil dan memulai permainan lokal walaupun server sudah menutup attempt tersebut. Jawaban berikutnya akan ditolak server, sehingga pengalaman pemain menjadi tidak sinkron.

## Perbaikan
- Sebelum jalur sukses idempoten maupun conditional update `starting → racing`, handler mengambil status attempt dengan tiga batasan: `room_id`, ID pengguna hasil autentikasi, dan `attempt_type = race`.
- Error lookup dikembalikan sebagai HTTP 500 agar kegagalan pemeriksaan tidak dianggap sukses.
- Attempt tidak ditemukan atau bukan `active` dikembalikan sebagai HTTP 409; browser tidak memulai permainan.
- Regression test memastikan lookup terikat ke pemain/room yang benar dan guard ditempatkan sebelum kedua jalur aktivasi.
- Tidak mengubah alur countdown, lima soal, BOOST, hasil, sistem poin, UI, database, migration, RPC, Auth, atau RLS.

## Pengujian dan deployment
- Menunggu PR CI dan Main CI: room/game regressions, Content Pack tests/validation, TypeScript, Production build, dan Supabase Functions Deno checks.
- Jika seluruh gate lulus, deploy hanya Edge Function `racing-game` ke Supabase Production, lalu verifikasi source/version aktif. Tidak ada Vercel deploy karena frontend tidak berubah.
- Audit SQL Production saat batch ini menemukan tidak ada room aktif/finished yang tertinggal dalam agregasi status; query menghasilkan nol baris karena tidak ada room saat pemeriksaan.
- E2E dua akun/perangkat, uji sesi paralel secara live, dan visual QA tetap pending; tidak diklaim lulus.

## Batasan yang dipertahankan
Game tetap menggunakan start bersama dan attempt/hasil individual per pemain. Tidak ditambahkan sinkronisasi posisi server-side, polling per soal, tabel baru, atau beban Supabase yang tidak diperlukan.
