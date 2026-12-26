# Adapter soal aritmetika TKA untuk Grisan Circuit — 26 Desember 2026

## Tujuan batch
Menghubungkan Grisan Circuit ke cache soal TKA tanpa mengubah mekanik balapan, lima ronde, BOOST, sistem poin, atau alur penyimpanan attempt. Paket TKA hanya dipakai jika admin memasangkannya secara eksplisit dan isinya lolos filter aritmetika dasar.

## Temuan audit sumber
- Cache Grisan memuat 46 paket aktif dan 1.783 soal aktif dari TKA.
- Pemeriksaan read-only menemukan hanya tiga MCQ dalam paket berjudul Matematika dengan empat opsi numerik yang menyerupai operasi hitung; ketiganya menggunakan pecahan, bukan latihan perkalian/pembagian dasar bilangan 1–10 yang ditetapkan untuk Circuit.
- Karena tidak layak untuk tujuan permainan, paket-paket tersebut tidak otomatis dipakai. Bank Circuit yang sudah dikurasi admin tetap menjadi fallback dan sumber aktif saat belum ada paket TKA yang memenuhi syarat.
- Tidak ada perubahan database, isi cache, assignment paket, status aktif game, atau data siswa. Status is_active Grisan Circuit tidak diubah oleh batch ini.

## Implementasi
- Menambahkan normalizer khusus TKA yang hanya menerima MCQ dengan ekspresi aritmetika sederhana yang dapat diverifikasi: perkalian dua bilangan 1–10 atau pembagian bilangan bulat (bilangan dibagi 1–10), hasil maksimal 100.
- Wajib tepat empat opsi angka unik 0–100; opsi kunci harus cocok dengan hasil hitung sebenarnya. Pecahan, soal naratif yang tidak dapat diparse secara ketat, opsi nonangka, kunci salah, dan duplikasi ditolak.
- Admin dapat memakai mekanisme assignment paket TKA yang sudah tersedia untuk memasangkan paket ke grisan-circuit. Adapter membaca cache privat di server, tidak mengakses database TKA langsung.
- Paket TKA baru digunakan jika sedikitnya lima soal lolos. Jika tidak ada assignment, paket tidak aktif, query gagal, atau jumlah soal valid kurang dari lima, Circuit kembali memakai universe_games.question_pack.
- Kedua jalur solo dan room memakai loader yang sama. Snapshot soal dan kunci jawaban tetap berada di server (racing_attempts); respons publik hanya berisi prompt dan pilihan. Tidak ada kunci jawaban yang dikirim ke browser.
- Paket dibaca satu kali saat attempt/room dimulai; tidak ada request per jawaban atau polling tambahan.

## Pengujian regresi
- Menerima perkalian dan pembagian dasar yang hasilnya benar.
- Menolak pecahan, operand di luar rentang, hasil tidak bulat, hasil salah, opsi nonangka/duplikat, kunci salah, dan format soal yang tidak sesuai.
- Memastikan minimal lima soal valid, batas maksimum 20, dan pertanyaan tidak berulang dalam satu paket terpilih.
- Memastikan pipeline attempt Circuit tetap memilih lima soal unik dan tidak mengubah format snapshot.

## Batas rilis
Tidak ada migration, schema, RLS, Auth, secrets, dependency, deployment function, atau aktivasi game pada batch ini. CI PR dan Main harus lulus sebelum merge. Production deployment hanya dilakukan setelah gerbang kode lulus; verifikasi browser nyata dua akun/perangkat tetap dicatat terpisah dan tidak diklaim oleh unit test.
