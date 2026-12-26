# Pemulihan jawaban Circuit saat respons jaringan tidak pasti — 26 Desember 2026

## Masalah yang ditemukan
Aksi `answer` menyimpan progres ke database sebelum respons dikirim kembali ke browser. Jika penyimpanan berhasil tetapi respons hilang/timeout, browser menganggap jawaban gagal dan tetap menampilkan soal lama. Ketika dicoba ulang, server menolak ronde yang sudah maju. Tanpa rekonsiliasi, pemain dapat tertahan pada satu soal meskipun jawaban sudah tercatat.

## Perbaikan batch
- Menambahkan aksi Edge Function `resume` yang hanya membaca attempt milik user terautentikasi yang sedang meminta pemulihan.
- Proyeksi pemulihan hanya mengirim status, ronde, jumlah benar, BOOST, poin hasil selesai, dan satu soal publik aktif. Field `answer`, `hint`, dan `remainingQuestions` tidak pernah dikirim.
- Jika jawaban sebelumnya sudah tersimpan, halaman Circuit berpindah ke ronde terbaru tanpa meminta pemain mengirim jawaban lama lagi.
- Jika jawaban terakhir sudah menyelesaikan attempt, halaman memulihkan status selesai dan poin yang telah dicatat. Tidak ada pemanggilan ulang RPC penyelesaian atau penambahan poin.
- Jika server belum menyimpan jawaban, attempt tetap pada ronde yang sama dan pesan gagal semula ditampilkan agar pemain dapat mencoba kembali.
- Pembacaan pemulihan hanya dilakukan setelah respons jawaban gagal/tidak pasti; tidak ada polling atau request tambahan pada jalur normal.

## Pengujian
- Unit test mencakup attempt aktif, selesai, gagal, validasi ronde/BOOST, perhitungan poin, dan penyaringan kunci/pembahasan.
- Regression test memeriksa pemilikan attempt pada aksi `resume`, tidak memblokir attempt berjalan saat Circuit nonaktif, dan rekonsiliasi browser untuk respons jawaban yang tidak pasti.
- CI akan menjalankan test recovery khusus, seluruh `test:games`, TypeScript, Production build, dan Deno check Edge Functions.

## Batas dan dampak
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, secret, dependency, data, atau konfigurasi game aktif.
- Circuit tetap nonaktif di Production sampai audit dan gerbang verifikasi berikutnya selesai.
- Tidak mengubah aturan balapan, lima soal, BOOST, poin, room, atau alur Misi Pulau.
- Uji browser dua akun/perangkat nyata masih pending dan tidak diklaim lulus.


## Rilis Batch pemulihan respons jawaban Circuit — 26 Desember 2026
- PR #65 merged ke `main`, commit `14db6548fcc2091f803eb6090fd57c0ea5e05085`.
- PR CI Mini Universe #51877672668 dan Supabase Functions #51877672744 SUCCESS; Main CI #51877779396 dan Supabase Functions #51877779439 SUCCESS. Test recovery, seluruh game/regression tests, Content Pack validation, TypeScript, Production build, dan Deno Edge Function checks lulus.
- Supabase Edge Function `racing-game` ACTIVE versi 21. File deploy `index.ts`, `question-bank.mjs`, dan `attempt-recovery.mjs` diverifikasi identik dengan `main`; `verify_jwt=false` dipertahankan seperti konfigurasi sebelumnya, dengan validasi session/user di handler.
- Vercel Production READY: `dpl_3jCWENCKirzUu57GvGmdYqLxRwhR`, commit sama, alias `https://mini-universe.vercel.app` aktif. Build Next.js, TypeScript, dan seluruh halaman statis sukses.
- Smoke Production: `/`, `/lounge`, `/racing`, `/login` HTTP 200. Lounge tetap menampilkan Circuit sebagai SEGERA HADIR tanpa tautan solo aktif. Runtime error scan 1 jam: tidak ditemukan error.
- Game flags diverifikasi read-only: `grisan-circuit=false`, `misi-pulau=true`. Tidak ada perubahan schema/migration/RPC/RLS/Auth/secret/dependency/data.
- Code Archive #51877779427 SUCCESS; artifact `17884546735`, 701.779 bytes, SHA-256 `ac62e94d0ddea2d1c177797e8e0730932804f3c8a221c575846ce5c5c8730ccc`, retensi sampai 26 Maret 2027.
- Batas: E2E browser dengan dua akun/perangkat dan simulasi respons jaringan hilang secara live belum dilakukan. Keduanya tetap pending dan tidak diklaim lulus.
- Detail: `docs/CIRCUIT_ANSWER_RECOVERY_2026-12-26.md`.
