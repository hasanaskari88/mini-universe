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
- [ ] Buat proyek Supabase terpisah setelah biaya/kuota diverifikasi.
- [ ] Desain ERD final dan migration awal.
- [ ] Definisikan autentikasi dan peran admin/pemain.
- [x] CI dan deployment Preview untuk animasi CSS terbaru: GitHub Actions run #40 sukses; deployment berstatus READY.
- [ ] Periksa tampilan animasi terbaru secara visual pada desktop dan ponsel melalui browser.
- [ ] Lakukan pemeriksaan visual manual Preview pada desktop dan perangkat mobile.

## Operasional
- [x] **Koneksi GitHub–Vercel:** repository `hasanaskari88/mini-universe` berhasil dihubungkan setelah pengguna memberi akses repository ke Vercel.
- [x] **Deployment Preview awal:** deployment dari branch `preview/initial` berstatus `READY`; URL mengembalikan HTTP 200 dan memuat konten beranda yang diharapkan.
- [x] **Pencegahan deployment otomatis dari main:** `vercel.json` menetapkan `git.deploymentEnabled.main = false`. Pemeriksaan riwayat tidak menemukan deployment baru untuk commit konfigurasi tersebut.
- [x] **Perlindungan akses:** Vercel SSO Protection diatur untuk semua target; status proyek `live: false`.
- [ ] **Riwayat Production:** tiga deployment yang sebelumnya dipicu otomatis telah mencapai status READY dan masih tercatat di riwayat Vercel. Akses kini dilindungi SSO untuk semua target; jangan promosikan atau buka akses publik. Tinjau penghapusan/penonaktifan artefak tersebut secara manual bila diperlukan.
- [ ] Lakukan pemeriksaan visual manual Preview pada desktop dan perangkat mobile.
- [ ] Tentukan kebutuhan domain dan hosting setelah persetujuan peluncuran.
- [ ] Tentukan kebijakan privasi, moderasi, retensi, dan perlindungan pengguna anak.
- [ ] Susun strategi backup dan pemulihan.

Lihat [Arsip Induk](PROJECT_MASTER.md) untuk konteks dan [Roadmap](ROADMAP.md) untuk urutan kerja.

- [x] **Koneksi GitHub–Vercel:** repository `hasanaskari88/mini-universe` berhasil dihubungkan setelah pengguna memberi akses repository ke Vercel.
- [x] **Deployment Preview awal:** deployment dari branch `preview/initial` berstatus `READY`; URL mengembalikan HTTP 200 dan memuat konten beranda yang diharapkan.
- [ ] Tentukan kebutuhan domain dan hosting.
- [ ] Tentukan kebijakan privasi, moderasi, retensi, dan perlindungan pengguna anak.
- [ ] Susun strategi backup dan pemulihan.

Lihat [Arsip Induk](PROJECT_MASTER.md) untuk konteks dan [Roadmap](ROADMAP.md) untuk urutan kerja.
