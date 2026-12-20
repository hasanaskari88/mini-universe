# Baseline Keamanan

## Status
Aturan desain awal; implementasi dan audit keamanan belum dilakukan.

## Data dan akses
- Database Mini Universe terpisah dari CBT.
- Gunakan RLS dan pemeriksaan otorisasi server-side.
- Service-role key hanya di server dan tidak pernah menggunakan prefix variabel publik.
- Jangan meminta, menyimpan, atau mencatat password CBT.
- Jangan menyalin token rahasia CBT/Google Drive.
- Jangan mengekspos kunci jawaban, skor internal, atau data pemain lain ke klien.
- Gunakan validasi input, rate limiting, dan batas ukuran payload.

## Skor dan ekonomi permainan
- XP, koin, inventory, dan reward dihitung serta diubah melalui server.
- Catat transaksi ekonomi secara audit-able.
- Cegah replay request dan pemberian reward ganda dengan idempotency/constraint yang sesuai.
- Jangan percaya nilai skor atau jumlah koin dari browser.

## Integrasi CBT
- API dengan hak baca minimum.
- Sinkronisasi terjadwal/terkendali, batas waktu, retry terbatas dengan backoff.
- Ambil hanya field yang dibutuhkan.
- Simpan log sinkronisasi tanpa secret.

## Akun anak dan interaksi sosial
Rancang privasi dan moderasi secara konservatif. Batasi data profil publik, sediakan mekanisme pelaporan dan moderasi, dan evaluasi kebutuhan persetujuan wali serta ketentuan hukum yang berlaku sebelum peluncuran.

## Sebelum rilis
Lakukan review RLS, secret scanning, dependency audit, uji otorisasi, dan pemeriksaan log.
