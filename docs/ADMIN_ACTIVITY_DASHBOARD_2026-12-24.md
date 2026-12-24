# Batch dashboard aktivitas admin — ringkasan ringan dan rekap sesuai tab — 24 Desember 2026

## Tujuan
Mengurangi pemindaian ledger saat pengelola membuka dashboard dan mencegah pemuatan rekap peserta/klasemen yang belum dibutuhkan, tanpa mengubah angka historis atau alur layar.

## Perubahan
- `activity-summary` kini memakai exact count untuk jumlah peserta, kelas, total attempt balapan, attempt selesai, dan event game Universe.
- Statistik pemain aktif 7 hari dihitung dari aktivitas 7 hari terakhir saja, dengan distinct player ID; semua jenis point event tetap dihitung sebagai aktivitas seperti perilaku sebelumnya.
- Aktivitas terbaru mengambil maksimal 40 attempt terbaru dan 40 event game terbaru, menggabungkan keduanya lalu mengambil 40 paling baru. Profil/kelas hanya diambil untuk pemain pada daftar terbaru tersebut.
- Rekap peserta, total poin seumur hidup, klasemen kelas dan sekolah dipindahkan ke aksi `activity-player-standings`. Aksi berat ini baru dipanggil ketika tab Peserta/Klasemen dibuka atau saat pengelola menyegarkan tab tersebut.
- Agregasi rekap dipindahkan ke helper murni `activity-dashboard.mjs`, dengan regression tests untuk total poin (termasuk adjustment negatif), sesi selesai, klasemen, urutan stabil, dan pemain aktif distinct.
- Riwayat/filter tetap memakai aksi `activity-history` yang terpisah.

## Kesetaraan data
- Total peserta dan kelas menggunakan exact count, bukan jumlah halaman.
- Total attempt tetap menghitung semua baris racing_attempts ditambah event point dengan activity_type `universe_game`.
- Sesi selesai tetap menghitung status completed dari racing_attempts ditambah semua event game Universe.
- Poin peserta tetap menjumlah seluruh player_point_events, termasuk adjustment positif/negatif; tidak ada perubahan formula atau aturan poin.
- Aktivitas terakhir tetap memperhitungkan semua point event dan waktu completed_at/created_at pada attempt.

## Batasan
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, tabel, aturan poin, atau dependency.
- Tidak ada write database tambahan.
- Misi Pulau tetap beku dan tidak disentuh.
- Browser visual dan E2E dengan sesi admin nyata tetap dicatat terpisah; CI bukan klaim uji E2E.

## Verifikasi batch
- PR #23 merged ke main; commit `a0e49691fbe42db7534190e18261eed07b2a2803`.
- PR CI #914 SUCCESS: Content Pack, seluruh game/protocol/regression tests (termasuk tiga test dashboard baru), validator, TypeScript, dan Production build.
- Supabase Functions CI #131 dan Main CI #132 SUCCESS; Deno check admin-player-management lulus. Main CI #915 SUCCESS.
- Supabase Edge Function `admin-player-management` ACTIVE versi 21; verifikasi bearer token dan role admin tetap berada di handler.
- Vercel Production READY: `dpl_X4BH38fGmEPmJBnrZo4tABjqztWs`, source commit cocok dengan main, alias `https://mini-universe.vercel.app` aktif (`aliasError: null`). Smoke check login HTTP 200; halaman admin tanpa sesi menampilkan halaman login.
- Code Archive #1376 SUCCESS: run `51604609287`, artifact `17774804161`, 594,354 bytes, SHA-256 `bf4b80168e2c2df92e59bcd5882090130bbff423146d469cf66bcf64448c7fd0`, source commit `a0e49691fbe42db7534190e18261eed07b2a2803`, retensi sampai 24 Maret 2027.
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, dependency, atau write database. Misi Pulau tidak disentuh. Uji visual browser dan E2E dengan sesi admin nyata tetap pending.
