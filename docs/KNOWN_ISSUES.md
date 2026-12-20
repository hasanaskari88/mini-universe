# Masalah dan Pertanyaan Terbuka

Daftar ini memuat hal yang perlu diselesaikan. Isu tidak dianggap selesai sebelum diverifikasi.

## Audit CBT
- [ ] Periksa struktur JSON `correct_answers` per jenis soal.
- [ ] Telusuri 30 soal matriks yang belum memiliki `correct_val`.
- [ ] Telusuri makna `correct_option` untuk essay dan maze.
- [ ] Periksa kode sumber evaluator jawaban tiap jenis soal.
- [ ] Tentukan API baca aman dan siapa yang mengelolanya.
- [ ] Audit RLS dan akses data sensitif CBT tanpa menampilkan secret.

## Fondasi Mini Universe
- [ ] Tentukan MVP game pertama.
- [ ] Buat aplikasi Next.js dan periksa build.
- [ ] Buat proyek Supabase terpisah setelah biaya/kuota diverifikasi.
- [ ] Desain ERD final dan migration awal.
- [ ] Definisikan autentikasi dan peran admin/pemain.

## Operasional
- [x] **Koneksi GitHub–Vercel:** repository `hasanaskari88/mini-universe` berhasil dihubungkan setelah pengguna memberi akses repository ke Vercel.
- [ ] **Verifikasi Preview:** deployment dari branch `preview/initial` telah dibuat dan teridentifikasi sebagai target Preview, tetapi status terakhir masih `BUILDING`. Periksa hingga `READY` dan uji URL sebelum menandai selesai.
- [ ] Tentukan kebutuhan domain dan hosting.
- [ ] Tentukan kebijakan privasi, moderasi, retensi, dan perlindungan pengguna anak.
- [ ] Susun strategi backup dan pemulihan.

Lihat [Arsip Induk](PROJECT_MASTER.md) untuk konteks dan [Roadmap](ROADMAP.md) untuk urutan kerja.
