# Batch Admin Activity History — 24 Desember 2026

## Tujuan

Mengurangi pembacaan ulang dan pemrosesan riwayat saat pengelola mengganti filter atau halaman, tanpa mengubah alur tampilan, sumber poin, atau penyimpanan hasil pemain.

## Perubahan

1. Ringkasan dashboard dan riwayat halaman kini diminta melalui aksi Edge Function terpisah:
   - `activity-summary` untuk statistik peserta, poin, klasemen, dan aktivitas terbaru.
   - `activity-history` untuk riwayat yang sedang diminta.
2. Aksi riwayat menerapkan filter status, jenis permainan, dan peserta/kelas sebelum mengambil baris riwayat.
3. Untuk urutan terbaru/terlama, query riwayat mengambil kandidat yang dibutuhkan untuk halaman aktif, memakai exact count, dan membaca dalam potongan maksimal 1.000 baris agar tidak bergantung pada batas maksimum respons PostgREST.
4. Urutan “Benar terbanyak” mempertahankan hasil yang akurat dengan membaca seluruh baris yang cocok pada mode sort tersebut; ini memang lebih berat daripada urutan waktu.
5. Mapping riwayat game santai kini mengambil jumlah jawaban benar dari grup regex yang benar. Sebelumnya yang terbaca adalah angka skor, sehingga kolom “Benar” dan sort skor dapat salah.
6. Pagination dibatasi sampai halaman 1.000 agar ukuran query tetap terkontrol.

## Pengujian kode

Regression tests baru `scripts/admin-activity-history.test.mjs` mencakup:
- parsing skor dan jumlah benar yang terpisah;
- fallback teks alasan legacy;
- formula poin riwayat balapan;
- sorting campuran dengan timestamp sama;
- pagination dan batas halaman.

Test baru dimasukkan ke `test:games` dan tersedia sebagai `test:admin-activity-history`. Workflow Supabase Functions CI juga menjalankan `deno check` pada Edge Function pengelola.

## Batasan yang dipertahankan

- Tidak ada perubahan schema, migration, RPC, RLS, Auth, database, atau tabel ledger.
- Tidak ada penulisan database tambahan saat membuka filter/halaman.
- Sumber data poin dan riwayat tetap tabel yang sama.
- UI dan alur pengelola tetap sama.
- Misi Pulau tidak disentuh.

## Verifikasi

- Regression tests lokal: 5/5 lulus.
- PR CI dan Main CI lulus, termasuk Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- Supabase Functions CI lulus; Edge Function pengelola aktif versi 19.
- Vercel Production READY; smoke check login HTTP 200.
- Browser visual/E2E dengan sesi admin dan verifikasi interaksi filter/pagination secara manual belum dilakukan dan tidak diklaim lulus.
- Tidak ada perubahan database/schema/RLS/Auth/RPC; Misi Pulau tidak disentuh.

## Hasil CI, deployment, dan arsip

- PR #20 merged ke `main`; merge commit `6bf6ac4beb49394c6b2be322e20ca74d3eca0b5e`.
- PR CI sukses: Mini Universe CI run `51597004739`; Supabase Functions CI run `51597004774`.
- Main CI #905 sukses (run `51597174632`): Content Pack tests, game/protocol/regression tests, validator, TypeScript check, dan Production build.
- Supabase Functions CI #122 sukses (run `51597174569`): Deno check Edge Function admin dan fungsi lain.
- Supabase Edge Function `admin-player-management` aktif versi 19; helper `activity-history.mjs` ikut terpasang. Verifikasi bearer token dan role admin di dalam fungsi tetap dipertahankan.
- Vercel Production READY: deployment `dpl_GgYXSWLqUb97hCdEvPkep2ZYePQv`, source commit sama dengan `main`; domain `https://mini-universe.vercel.app` telah terpetakan ke deployment ini dan `aliasError: null`.
- Smoke check halaman login: HTTP 200. Pemeriksaan log runtime 30 menit tidak menemukan log error/fatal yang cocok. Ini bukan pengganti uji alur admin dengan sesi pengguna.
- Code Archive #1361 SUCCESS: run `51597174555`, artifact `17772207372`, 588,081 bytes, SHA-256 `f72c1e98aeb71f8164ea52f8e49417741a8c64e9c94bac119d3af4973a44a4a9`; source commit `6bf6ac4beb49394c6b2be322e20ca74d3eca0b5e`; retensi sampai 24 Maret 2027.
- Regression tests lokal: 5/5 lulus. Browser visual/E2E dengan akun pengelola tetap belum dilakukan dan tidak diklaim lulus.
- Tidak ada migration, schema, RPC, RLS, Auth, atau perubahan tabel/database. Misi Pulau tidak disentuh.
