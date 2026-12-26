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
- PR #105 merged ke `main`, commit `d34f5ad8936aa31f8e9b7d41535b05c81f2d6d27`.
- PR CI: Mini Universe #51919281675 SUCCESS dan Supabase Functions #51919281734 SUCCESS. Main CI: Mini Universe #51919378193 SUCCESS dan Supabase Functions #51919378129 SUCCESS.
- Main CI menjalankan 251 game/room/regression tests: 251 lulus, 0 gagal; Content Pack tests/validation, TypeScript, Production build, dan seluruh Supabase Edge Function Deno/type checks juga lulus.
- Supabase Production `racing-game` ACTIVE v26. Source pascadeploy diverifikasi memuat lookup attempt terikat ke room/pemain dan guard status `active`. Bundle SHA-256 `2e5a83eed2d5e6f34c9f75d5c7b33fb063b91a1c68ee0b4b413f743a50660a37`.
- Code Archive otomatis untuk merge commit: run #51919378177 SUCCESS, artifact `17900149946`, 768.107 byte, SHA-256 `487e42fc59793afe34b4afd6dcd5a36320d3539e2aaa7a55c467b34c3040eb9e`, retensi sampai 26 Maret 2027. Arsip final setelah pembaruan catatan batch ini akan dibuat pada commit dokumentasi berikutnya.
- Tidak ada Vercel deployment, perubahan frontend, schema/migration/RPC, Auth/RLS, atau data. E2E dua akun/perangkat dan uji sesi paralel nyata tetap pending; tidak diklaim lulus.

## Batasan yang dipertahankan
Game tetap menggunakan start bersama dan attempt/hasil individual per pemain. Tidak ditambahkan sinkronisasi posisi server-side, polling per soal, tabel baru, atau beban Supabase yang tidak diperlukan.
