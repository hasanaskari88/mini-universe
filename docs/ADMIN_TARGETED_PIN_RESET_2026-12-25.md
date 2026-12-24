# Optimasi pembacaan reset PIN terpilih — 25 Desember 2026

## Tujuan
Mengurangi beban pembacaan Supabase pada aksi pengelola tanpa mengubah alur pengelolaan akun, keamanan, dan pencatatan peserta.

## Perubahan
- Sebelumnya, aksi reset PIN untuk peserta terpilih (maksimal 100 akun) membaca seluruh baris `game_profiles` secara paginasi, lalu memfilter username di Edge Function.
- Sekarang, jika pengelola memilih peserta tertentu, query langsung memakai `.in("username", requestedUsernames)` sehingga hanya profil peserta yang diminta yang dibaca.
- Reset PIN seluruh peserta tetap memakai pembacaan paginasi penuh agar perilaku massal dan cakupannya tidak berubah.
- Pencarian konfigurasi PIN per peserta memakai `Map`, menghindari pencarian array berulang.
- Regression test mencakup daftar username terarah, deduplikasi, daftar kosong, dan penanda jalur reset penuh.

## Dampak dan batas perubahan
- Mengurangi jumlah baris profil yang dibaca untuk reset PIN terpilih; tidak mengubah jumlah operasi update password yang memang diperlukan.
- Tidak menambah tabel, indeks, migration, RPC, policy RLS, permission, autentikasi, dependency, atau alur UI.
- Tidak mengubah data poin, hasil game, ranking, atau mekanik permainan.
- Tidak menyentuh Misi Pulau yang sedang dibekukan.

## Verifikasi kode
- PR #27 merged ke `main`; runtime commit `e30bf5aabdba11c3eba705d7a2ea43cf1e73beaf`.
- PR Mini Universe CI #923 (run `51686058605`) SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- PR Supabase Functions CI #137 (run `51686058604`) SUCCESS: Deno type-check admin-player-management dan fungsi lainnya.
- Main CI #925 (run `51686148798`) SUCCESS.
- Main Supabase Functions CI #139 (run `51686148823`) SUCCESS.

## Deployment
- Supabase Production project `zkafqrtlobkelyaprncx`: Edge Function `admin-player-management` ACTIVE versi 22. `verify_jwt:false` tetap dipertahankan karena handler memvalidasi bearer token dan role admin sendiri.
- Tidak ada perubahan database/schema/migration/RPC/RLS/Auth.
- Vercel Production deployment `dpl_7A1PsouotHeq2eKy18mBADEK32k3` READY; source commit cocok dengan runtime main; alias `https://mini-universe.vercel.app` aktif, `aliasError:null`.
- Smoke check `/login`, root Lounge, dan `/admin` tanpa sesi mengembalikan HTTP 200; halaman admin tanpa sesi menampilkan login. Ini bukan uji aksi admin dengan sesi terautentikasi atau E2E browser.

## Arsip kode
- Code Archive #1393, run `51686148832`.
- Artifact `17808587296`, ukuran 601,839 bytes.
- SHA-256 `3acc555d172ea051cf4b3af38d3f6196ec7948eaf92c2060c93321bd27e5f6ad`.
- Source runtime commit `e30bf5aabdba11c3eba705d7a2ea43cf1e73beaf`.
- Retensi sampai 24 Maret 2027.

## Verifikasi nyata yang masih menunggu
- Pengujian reset PIN terpilih dan reset seluruh peserta melalui sesi admin nyata.
- Pengujian visual browser desktop/HP dan E2E akun nyata.
- CI, Deno check, build Production, status deployment READY, dan HTTP smoke check tidak dianggap sebagai pengganti E2E.
