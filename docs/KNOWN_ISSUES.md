# Masalah dan Pertanyaan Terbuka

Daftar ini memuat hal yang perlu diselesaikan. Isu tidak dianggap selesai sebelum diverifikasi.

## Fondasi dan deployment
- [x] GitHub Actions run #54 untuk commit konsolidasi sukses.
- [x] Deployment Vercel Production berstatus READY; SSO Protection aktif untuk semua target.
- [ ] Periksa tampilan homepage dan pemilih tema secara visual pada desktop dan ponsel.
- [ ] Tentukan kebutuhan domain khusus setelah persetujuan peluncuran publik.
- [x] Mengatur Ignored Build Step agar perubahan docs/** dan README.md tidak memicu deployment Vercel; CI GitHub Actions tetap berjalan. Verifikasi skip pertama masih perlu dilakukan.
- [ ] Susun strategi backup dan pemulihan sebelum database digunakan.

## Akun, data, dan keamanan
- [ ] Verifikasi kuota/biaya Supabase sebelum membuat proyek terpisah.
- [ ] Desain ERD final dan migration awal.
- [ ] Definisikan autentikasi dan peran admin/pemain.
- [ ] Tentukan kebijakan privasi, moderasi, retensi, dan perlindungan pengguna anak.

## Audit dan integrasi CBT
- [ ] Periksa struktur JSON correct_answers per jenis soal.
- [ ] Telusuri soal matriks yang belum memiliki correct_val.
- [ ] Telusuri makna correct_option untuk essay dan maze.
- [ ] Periksa kode sumber evaluator jawaban tiap jenis soal.
- [ ] Tentukan API baca aman dan siapa yang mengelolanya.
- [ ] Audit RLS dan akses data sensitif CBT tanpa menampilkan secret.

## Catatan yang sudah diselesaikan
- [x] Repository Grisan Universe terpisah dari CBT sumber.
- [x] Koneksi GitHub–Vercel untuk repository Grisan Universe.
- [x] Fondasi Next.js dan GitHub Actions.
- [x] Homepage Grisan Universe, empat tema, dan animasi CSS ringan telah disiapkan untuk main.
- [x] Strategi Production-first disetujui; Preview deployment dinonaktifkan.
- [x] Vercel SSO Protection tetap aktif untuk semua target.

Lihat Arsip Induk, Keputusan, dan Deployment untuk konteks lengkap.