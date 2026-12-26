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

## Hasil verifikasi dan rilis batch — 26 Desember 2026
- PR #60 merged ke main pada commit `4f885f55adfdd062172ae30fbfe05f06a1c12412`.
- PR CI: Mini Universe #51871437686 SUCCESS dan Supabase Functions #51871437699 SUCCESS. Main CI: Mini Universe #51871546680 SUCCESS dan Supabase Functions #51871546727 SUCCESS.
- Tes game/regression, Content Pack tests/validation, TypeScript, Production build, dan seluruh Deno checks Edge Functions lulus pada PR dan main.
- Code Archive run #51871546665 SUCCESS, artifact `17881641992`, ukuran 692.907 byte, SHA-256 `19f4a00f7cdd0b74c5b50c55a1183ecf8d9898ca164214e487fedf07bd67acbc`, retensi sampai 26 Maret 2027.
- Supabase Edge Function `racing-game` diperbarui ke versi 19, status ACTIVE. Source helper yang terpasang diverifikasi memuat parser baru. SHA deployment: `d6243a75eb19a7b62c6c76cf791c149c3d10c0977357d1e669ea36cfa54ccbc2`.
- Tidak ada Vercel deployment karena frontend tidak berubah. Tidak ada perubahan DB, assignment, schema, RLS, Auth, secrets, dependency, atau status game.
- Game tetap `is_active=false` dan belum ada assignment TKA. Bank lokal 20 soal tetap menjadi fallback yang telah diaudit. E2E browser dan dua perangkat masih pending; tidak diklaim lulus.
