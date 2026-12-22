# Catatan Perubahan

## 22 Desember 2026 — Fondasi lobby multiplayer
- Tabel `racing_rooms` dan `racing_room_players` dengan RLS.
- RPC join ber-row-lock; EXECUTE hanya service_role.
- Policy private Realtime berbasis membership.
- Edge Function `racing-lobby`: list/current/create/join/get/ready/leave.
- Panel Lounge: buat room, kode undangan, daftar room, join, roster, ready, leave.
- Tipe database, dua migration, dan dokumentasi lobby disinkronkan.
- Multiplayer kart lintas perangkat belum aktif; Racing tetap solo sampai start serentak dan sinkronisasi race state dibangun.

## 22 Desember 2026 — Perbaikan Grisan Circuit
- Lintasan diperpanjang, pengurangan nyawa diperbaiki, timer BOOST distabilkan, generator soal diseragamkan.
- CI run #322 TypeScript dan production build SUCCESS; baseline Production READY.
