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
- PR #21 dan koreksi PR #22 merged ke main; final source commit `b30a6803d02d43a177d57810568901161c16dd15`.
- PR CI #906 dan #908 SUCCESS; Main CI #907 dan #909 SUCCESS: Content Pack tests, seluruh game/protocol/regression tests (termasuk test baru), validator, TypeScript, dan Production build.
- Supabase Functions CI #124 dan #126 SUCCESS. Edge Function `admin-player-management` ACTIVE versi 20 dengan `verify_jwt:false` yang tetap melakukan validasi bearer token dan role admin di dalam handler.
- Vercel Production READY: `dpl_2w6WZwcG6jJHVrEhqaRnUig3DtUu`; source commit final cocok; alias `https://mini-universe.vercel.app` aktif. Smoke check login HTTP 200; route admin tanpa sesi diarahkan ke login.
- Code Archive #1370 SUCCESS: run `51599929770`, artifact `17773467750`, 591,290 bytes, SHA-256 `14db6eaa629e53aab104dbbda81d250eaa3a1c9ead02857958ba6fae866bbda2`, retensi sampai 24 Maret 2027.
- Tidak ada schema, migration, RPC, RLS, Auth, dependency, atau write database baru. Misi Pulau tidak disentuh. Uji visual browser, interaksi dengan sesi admin nyata, dan E2E dua akun/perangkat masih pending dan tidak diklaim lulus.
