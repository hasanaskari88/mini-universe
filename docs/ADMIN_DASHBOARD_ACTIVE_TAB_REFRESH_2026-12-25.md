# Penyegaran dashboard admin sesuai tab aktif — 25 Desember 2026

## Ringkasan
- PR #30 merged ke `main`; runtime commit `4a3f01b84772f125ac1ab5088ad5eb68545c38f7`.
- Dashboard awal hanya meminta `activity-summary`; riwayat tidak dimuat sampai tab Riwayat dibuka.
- Tombol Segarkan kini meminta data sesuai tab aktif:
  - Ringkasan: `activity-summary`.
  - Peserta/Klasemen: `activity-player-standings`.
  - Riwayat: `activity-history` dengan filter dan halaman aktif.
  - Season: `season-list`.
- Endpoint dan struktur data yang sudah ada dipakai kembali; tidak ada perubahan hasil, aturan poin, ranking, atau alur tampilan.

## Pengujian
- PR CI #928 SUCCESS: Content Pack tests, game/protocol/regression suite (termasuk `admin-activity-refresh`), validator, TypeScript, dan Production build.
- Main CI #929 SUCCESS dengan langkah pemeriksaan yang sama.
- Regression test memastikan permintaan awal hanya summary, tombol refresh mengikuti tab aktif, dan riwayat tetap menggunakan action terpisah.

## Production
- Vercel Production deployment `dpl_HjtZNKz35F73VbXDkMPXrD5txrNK` READY.
- Source commit cocok dengan `4a3f01b84772f125ac1ab5088ad5eb68545c38f7`; alias `https://mini-universe.vercel.app` aktif; `aliasError:null`.
- Smoke check `/login`, root, dan `/admin/activity` HTTP 200. Admin tanpa sesi tetap diarahkan ke login; bukan uji admin terautentikasi atau visual browser.
- Tidak ada perubahan Supabase Edge Function, schema, migration, RPC, RLS, Auth, tabel, dependency, atau penulisan database. Tidak diperlukan deployment Supabase.

## Arsip source
- Code Archive #1405 SUCCESS: run `51689244116`, artifact `17810391297`, ukuran 605,369 bytes.
- SHA-256 `d55f59c45fd30f8b7e30c50256c8e3ad68eaa80d4ed585d1f36117c8fa80f11e`.
- Source commit `4a3f01b84772f125ac1ab5088ad5eb68545c38f7`; retensi sampai 24 Maret 2027.

## Batas verifikasi
- Uji visual browser dan interaksi admin dengan sesi nyata belum dilakukan dan tidak diklaim lulus.
- Misi Pulau tetap dibekukan/tidak disentuh.
