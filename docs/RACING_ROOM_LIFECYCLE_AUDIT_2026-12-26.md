# Audit kontrak siklus room multiplayer — 26 Desember 2026

## Tujuan batch
Memeriksa kesiapan room, pergantian host, countdown/mulai sesi, sinkronisasi setelah Realtime reconnect, dan keluar room saat permainan berlangsung. Fokus hanya pada alur yang sudah ada; tidak mengubah aturan gameplay.

## Temuan audit
- Tombol SIAP memang hanya penanda status, bukan syarat mulai. Ini keputusan desain yang disengaja dan tercatat pada migration `20261224011037_make_room_ready_optional.sql`; start tetap memerlukan host sah dan minimal dua pemain untuk Circuit.
- `start_racing_room` mengunci room dan roster, memvalidasi bank soal seluruh pemain sebelum membuat attempt, menetapkan countdown bersama 5 detik, dan mengembalikan sesi yang sama pada retry/reconnect.
- Dugaan awal bahwa keluar saat balapan meninggalkan attempt aktif ternyata sudah ditangani oleh migration `20261223050000_allow_safe_room_exit_during_any_phase.sql`: attempt aktif pemain diubah menjadi `failed` sebelum membership dihapus. Bila host keluar, anggota tertua dipromosikan; bila semua attempt balapan tidak aktif, room ditutup sebagai `finished`.
- Trigger database mengirim invalidation `room_changed` pada perubahan membership dan host/status. Lounge memuat ulang snapshot otoritatif setelah subscribe/reconnect.
- Posisi kart memakai Broadcast berkala; setelah reconnect, update berikutnya dari pemain yang masih aktif mengisi ulang posisi peer. Data peer yang kedaluwarsa dibersihkan oleh client.

## Perubahan batch
Tidak ditemukan cacat runtime yang memerlukan perubahan kode atau database pada cakupan ini. Untuk mencegah regresi, ditambahkan `scripts/racing-room-lifecycle.test.mjs` dan diikutkan dalam `npm run test:games`.

Regression tests mengunci kontrak:
1. Attempt aktif ditutup sebagai failed sebelum pemain keluar dari room.
2. Host berganti ke anggota tertua atau room kosong dihapus.
3. Room selesai setelah seluruh attempt balapan tidak lagi aktif.
4. Start idempotent dan status SIAP tidak menjadi gate.
5. Broadcast room_changed memicu snapshot ulang; presence disegarkan saat sync.
6. Posisi kart kembali tersinkron lewat broadcast berkala setelah channel pulih.

## Dampak dan batas
- Hanya penambahan test dan dokumentasi; tidak ada runtime code, schema/migration, RPC, RLS, Auth, secret, dependency, atau data yang diubah.
- Tidak memerlukan deployment Vercel atau redeploy Edge Function.
- Grisan Circuit tetap nonaktif di Production.
- Tes ini memverifikasi kontrak kode/migration secara statis; bukan pengganti eksekusi PostgreSQL integration test atau E2E browser dua perangkat. Keduanya tetap dicatat pending.


## Rilis audit siklus room multiplayer — 26 Desember 2026
- PR #67 merged, commit `e001601dc17bf58a04d24b1188a8be7741ca5951`; audit/test batch hanya menambah regression tests dan dokumentasi.
- PR CI #51886704477 SUCCESS dan Main CI #51886803788 SUCCESS: Content Pack tests, seluruh `test:games` (termasuk enam kontrak room lifecycle), Content Pack validation, TypeScript, dan Production build lulus.
- Code Archive #51886803801 SUCCESS; artifact `17886919521`, 705.099 bytes, SHA-256 `7c094c171b4a3090554668b32021bae980b4d931f9eac20bb88e836caded6a84`, retensi sampai 26 Maret 2027.
- Tidak ada runtime code, Edge Function, schema, migration, RPC, RLS, Auth, secret, dependency, atau data yang diubah. Karena itu tidak diperlukan Vercel Production deploy atau Supabase redeploy; website live tetap pada deployment sebelumnya.
- Audit read-only mengonfirmasi `grisan-circuit=false` dan `misi-pulau=true`. Circuit tetap nonaktif.
- PostgreSQL integration test dan E2E dua akun/perangkat belum dilakukan; tidak diklaim lulus. Regression tests ini memverifikasi kontrak migration/source secara statis.
- Detail: `docs/RACING_ROOM_LIFECYCLE_AUDIT_2026-12-26.md`.
