# Batch optimasi daftar pemain dan ringkasan season — 24 Desember 2026

## Tujuan
Membatasi pembacaan ledger yang tidak diperlukan saat pengelola membuka daftar peserta atau riwayat season, tanpa mengubah aturan poin, sumber data, dan alur pengelolaan.

## Perubahan
- Daftar pemain menggunakan pagination server-side 50 peserta per halaman dengan jumlah total yang akurat.
- Pencarian nama/kode dilakukan di server sebelum pagination; UI menyediakan tombol Cari, Reset, serta navigasi halaman.
- Total poin dihitung hanya dari player_point_events milik ID pemain yang tampil pada halaman aktif, bukan seluruh ledger.
- Ringkasan season tetap menampilkan 30 season terbaru, tetapi query ledger poin dan attempt dibatasi pada season_id yang sedang ditampilkan. Baris tanpa season dan season yang lebih lama tidak ikut dibaca.
- Agregasi poin, jumlah event, pemain unik, dan game dipindah ke helper murni agar dapat diuji tanpa koneksi database.

## Pengujian otomatis
- scripts/admin-player-list.test.mjs menguji batas halaman, agregasi poin per pemain, pengabaian data di luar halaman, dan ringkasan season dengan pemain unik.
- Test baru ditambahkan ke npm run test:games dan tersedia sebagai npm run test:admin-player-list.
- CI PR dan Main CI harus menjalankan Content Pack tests, seluruh game/protocol/regression tests, validator, TypeScript, dan Production build.
- Supabase Functions CI harus menjalankan Deno check untuk Edge Function dan helper .mjs.

## Batasan
- Tidak mengubah schema, migration, RPC, RLS, Auth, tabel, aturan poin, atau format hasil.
- Tidak menambah write database atau dependency.
- Reset PIN massal tetap berlaku untuk seluruh peserta, bukan hanya halaman yang sedang terlihat.
- Misi Pulau tetap beku dan tidak disentuh.
- Uji visual browser, pencarian/pagination dengan sesi admin nyata, serta E2E dua akun/perangkat tetap dicatat terpisah dari CI.

## Status rilis
- Batch disiapkan pada branch perf/admin-player-season-ledger; belum dianggap selesai sampai PR, CI, deployment Production (jika runtime berubah), dan arsip berhasil diverifikasi.
