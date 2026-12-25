# Batch optimasi Misi Pulau: evaluasi jawaban lokal — 25 Desember 2026

## Tujuan
Mengutamakan permainan yang cepat dan pembelajaran berulang dengan mengurangi ketergantungan interaksi terhadap Supabase. Untuk Misi Pulau, kunci jawaban memang boleh diketahui pemain karena mode ini adalah kegiatan belajar/latihan, bukan ujian rahasia.

## Perubahan alur
- Saat run dimulai, client tetap meminta satu paket soal dari Edge Function universe-games melalui action misi-pulau-question-pack.
- Respons paket sekarang membawa teks soal, opsi, indeks jawaban benar, dan pembahasan untuk maksimal 20 soal pilihan ganda yang valid. Data disaring dan dibatasi di server sebelum dikirim ke pemain yang sudah login.
- Setelah paket diterima, penilaian jawaban berlangsung sepenuhnya di perangkat. Tidak ada pemanggilan Edge Function ketika pemain memilih opsi, baik di mode solo maupun room.
- Jawaban salah langsung menampilkan huruf kunci dan pembahasan, tetapi pemain tetap dapat mencoba lagi untuk membuka checkpoint. Jawaban benar menampilkan pembahasan dan melanjutkan petualangan.
- Action misi-pulau-answer dan query database per jawaban dihapus. Fungsi Edge tidak lagi menjadi perantara setiap interaksi.

## Dampak beban Supabase
- Satu permintaan paket per run menggantikan satu permintaan per jawaban.
- Tidak ada query assignment/paket/soal saat pemain memilih jawaban.
- Pencatatan checkpoint dan hasil akhir yang sudah ada tetap dipertahankan; batch ini tidak mengubah kebijakan pencatatan, tabel, RPC, RLS, Auth, atau struktur database.
- Jika paket tidak tersedia, Misi Pulau tetap memakai soal matematika bawaan seperti sebelumnya.
- Room tetap memakai run ID yang sama sehingga pemilihan soal konsisten untuk seluruh anggota room.

## Batas keamanan yang disengaja
- Kunci dan pembahasan soal paket yang dipakai Misi Pulau dapat dilihat oleh pemain dari data jaringan/perangkat. Ini disengaja dan sesuai tujuan latihan berulang.
- Jangan memakai jalur ini untuk ujian resmi, penilaian yang mengharuskan kunci tetap rahasia, atau mode kompetisi berintegritas tinggi. Jika kebutuhan itu muncul, buat mode server-validated terpisah, bukan mengaktifkan validasi server untuk semua permainan.
- Tabel/cache sumber tetap tidak dibuka langsung ke browser; client hanya menerima paket terpilih melalui Edge Function yang memeriksa sesi dan assignment aktif.

## Pengujian kode
- Validasi normalisasi soal, tipe pilihan ganda, UUID, opsi, kunci yang cocok, dan batas panjang.
- Pemilihan paket deterministik, maksimal 20 soal, dan melewati data tidak valid.
- Kontrak payload memuat indeks jawaban dan pembahasan, tanpa membocorkan field mentah correct_option/answerKey.
- Adapter menolak indeks kunci di luar opsi dan pembahasan yang tidak valid.
- Uji jawaban benar/salah lokal, retry setelah jawaban salah, pembahasan, jumlah checkpoint tetap 20, dan syarat finish.
- Uji statis memastikan solo dan room tidak memanggil action misi-pulau-answer.

## Rilis dan verifikasi
- Dikerjakan pada branch feat/misi-pulau-client-side-answer-keys.
- Menunggu CI branch (test game, TypeScript, Content Pack validation, Production build, Deno check) sebelum merge.
- Tidak ada deploy Production pada tahap perubahan branch ini. Uji browser/perangkat nyata tetap dicatat terpisah dan tidak boleh diklaim lulus tanpa hasil langsung.
