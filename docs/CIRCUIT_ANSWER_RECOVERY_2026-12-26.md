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
