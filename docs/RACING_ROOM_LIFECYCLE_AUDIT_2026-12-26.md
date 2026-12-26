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
