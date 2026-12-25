# Integrasi paket TKA ke Misi Pulau — 25 Desember 2026

## Tujuan
Menggunakan paket soal yang dipilih admin di Misi Pulau tanpa mengubah inti petualangan: 20 pos, jelajah bebas, checkpoint, exit, skor, serta mode solo dan room.

## Alur
- Admin memilih paket pada **Bank Soal Universe → Pengaturan Paket → Misi Pulau**. Mengosongkan assignment / memilih kembali ke bawaan membuat Misi Pulau memakai 20 soal matematika lokal seperti sebelumnya.
- Saat run dibuat atau dipulihkan, client memanggil Edge Function `universe-games` action `misi-pulau-question-pack` dengan run ID. Server membaca assignment game `misi-pulau`, mengambil hanya soal aktif bertipe `multiple_choice`, lalu memilih maksimal 20 soal secara deterministik berdasarkan run ID. Pemain dalam room yang sama menerima urutan yang sama.
- Adapter memasang soal pilihan ganda pada pos yang sudah ada. Jika paket memiliki kurang dari 20 soal pilihan ganda yang valid, sisa pos tetap memakai soal matematika bawaan agar panjang run, checkpoint, dan sistem skor tidak berubah.
- UI menampilkan pilihan A–F sebagai tombol yang ramah sentuh. Soal matematika bawaan tetap memakai input angka.
- Jawaban soal TKA dikirim ke action `misi-pulau-answer`. Server memverifikasi assignment masih aktif, paket, ID soal, dan indeks pilihan; hanya boolean benar/salah yang dikembalikan ke browser.

## Keamanan dan privasi kunci
- Payload publik hanya memuat ID soal sumber, teks pertanyaan, dan teks opsi.
- `correct_option` dan pembahasan tidak dikirim ke client. Server mengambil payload privat dari cache service-role dan membandingkan pilihan di server.
- Tidak ada secret baru, migration, perubahan RLS, atau akses langsung client ke tabel cache privat.
- Jika tidak ada assignment, paket tidak memiliki soal pilihan ganda valid, atau sumber tidak tersedia, run tetap dapat memakai soal bawaan dan UI memberi pemberitahuan. Jika assignment berubah saat permainan berlangsung, server menolak pemeriksaan dan meminta pemain memuat ulang.

## Batas tahap ini
- Baru mendukung `multiple_choice` dengan 2–6 opsi dan kunci huruf A–F. Complex multiple choice, true/false matrix, essay, flashcard, dan maze tidak dipaksakan ke bentuk pilihan tunggal.
- Paket lain tidak otomatis terhubung ke engine game lain.
- Paket yang kurang dari 20 soal pilihan ganda dicampur dengan soal bawaan untuk mempertahankan 20 checkpoint.

## Pengujian kode
- Unit test adapter: validasi bentuk soal, batas opsi, kunci, determinisme urutan, batas 20, dan penolakan format tidak didukung.
- Test keamanan payload: memastikan data yang dikirim ke browser tidak mengandung kunci atau pembahasan.
- Test gameplay: memastikan TKA tidak dapat dinilai oleh client tanpa boolean hasil server, checkpoint tetap 20, dan finish tetap memerlukan seluruh pos.
- Test integrasi statis: action server terikat pada assignment `misi-pulau` dan ID soal di paket aktif.
- PR CI harus menjalankan `test:games`, TypeScript, Content Pack validation, Production build, dan Supabase Functions Deno checks.

## Hasil rilis — 25 Desember 2026
- PR #37 merged ke `main` pada commit kode `93115ecb5a691d16c589dbe32d179af631f7e9b4`.
- PR Mini Universe CI #944 dan Supabase Functions CI #152 lulus; Main CI #945 dan Supabase Functions CI #153 lulus. `test:games`, Content Pack validation, TypeScript, Production build, adapter/security tests, dan Deno typecheck `universe-games` berhasil.
- Supabase Edge Function `universe-games` aktif versi 5, `verify_jwt=true` dipertahankan.
- Vercel Production READY: deployment `dpl_D2Z3RNV8phkVBzANBz3xEL4xc2ND`, source commit `8a2e94d7cdab0feadd104e30c405b42fcf7113ed`, alias `https://mini-universe.vercel.app` aktif (`aliasError=null`).
- Code Archive #1461 SUCCESS: run `51744536592`, artifact `17832915031`, 642,229 bytes, SHA-256 `6fd3e634fcf7aeded3738fa4b7d0d62fc4a4a94c1e872935a370df752c8cb65e`, retensi sampai 25 Maret 2027.
- Smoke test HTTP dari alat browser tidak berhasil menjangkau domain; karena itu halaman admin, pengambilan paket nyata, dan jawaban dua perangkat belum diklaim lulus. Tes kode dan build lulus.
