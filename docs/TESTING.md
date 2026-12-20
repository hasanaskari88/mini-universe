# Strategi Pengujian

## Status
Belum ada test suite atau pipeline CI yang dibuat.

## Tahapan pengujian
1. Unit test untuk fungsi domain, validasi jawaban, skor, dan reward.
2. Integration test untuk database, RLS, autentikasi, dan API.
3. End-to-end test untuk alur login, lobby, game, jawaban, dan hasil.
4. Security test untuk akses lintas akun, manipulasi payload, dan kebocoran kunci.
5. Load test untuk target 20–100 pemain bersamaan sebelum menyatakan kapasitas.

## Kriteria minimum fitur
- Alur utama berhasil.
- Input tidak valid ditolak.
- Pemain tidak dapat membaca data privat pemain lain.
- Reward tidak dapat dimanipulasi melalui browser.
- Error ditangani tanpa polling atau retry tanpa batas.
- Perubahan terdokumentasi.

## Pelaporan
Catat lingkungan, langkah reproduksi, hasil yang diharapkan, hasil aktual, dan bukti kegagalan tanpa membocorkan data sensitif.
