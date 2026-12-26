# Kompatibilitas format soal aritmetika Grisan Circuit — 26 Desember 2026

## Tujuan batch
Menutup ketidaksesuaian parser adapter TKA dengan format kalimat pada bank soal lokal Circuit, tanpa mengubah alur permainan atau database.

## Audit bank soal Production (read-only)
- `universe_games` untuk `grisan-circuit` masih nonaktif (`is_active=false`) dan memiliki 20 soal pada `question_pack`.
- Tidak ada assignment paket TKA ke Circuit.
- Audit SQL terhadap seluruh 20 soal lokal: 20/20 prompt aritmetika, 20/20 memiliki empat opsi angka unik dalam rentang 0–100, 20/20 indeks kunci valid, 20/20 kunci cocok dengan hasil hitung, 20 prompt unik; 0 baris invalid.
- Bentuk prompt lokal antara lain “Berapakah hasil 7 × 8?” dan “Berapakah hasil 54 ÷ 6?”. Parser TKA sebelumnya menerima “Hasil dari …” dan ekspresi langsung, tetapi melewatkan bentuk “Berapakah hasil …” tanpa kata “dari”.

## Perbaikan kode
- Parser TKA kini menerima “Berapakah hasil 7 × 8?”, “Hasil 9 × 9 adalah …”, bentuk “Hasil dari …”, dan ekspresi langsung “54 ÷ 6 = ?”.
- Filter tetap ketat: operasi perkalian dua operand 1–10 atau pembagian bilangan bulat dengan pembagi 1–10; tepat empat opsi angka unik 0–100; kunci sumber harus cocok dengan hasil hitung.
- Soal pecahan, soal naratif yang tidak dapat diparse, tipe non-MCQ, opsi rusak, dan kunci keliru tetap ditolak.
- Bank lokal 20 soal tetap menjadi sumber fallback; tidak perlu menambah data atau assignment.

## Pengujian
- Tes regresi menambahkan tiga variasi format prompt yang selaras dengan bank lokal.
- Pemeriksaan SQL read-only memvalidasi 20 soal Production beserta semua opsi dan kunci.
- PR CI wajib menjalankan `npm run test:games`, Content Pack tests/validation, TypeScript, Production build, serta Deno checks untuk Edge Functions.
- E2E browser/dua perangkat tetap terpisah dan tidak diklaim lulus oleh pengujian kode.

## Batas perubahan
Tidak ada SQL tulis, migration, schema, RLS, Auth, assignment paket, perubahan data, secrets, dependency, atau aktivasi game. Batch hanya menyentuh parser, regression test, dan dokumentasi. Deployment Edge Function dilakukan setelah seluruh CI lulus; status game tetap nonaktif.
