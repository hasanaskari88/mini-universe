# Arsitektur Grisan Universe
Diperbarui: 22 Desember 2026.

## Stack dan alur
Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
1. Login kode pemain/password.
2. /lounge: room list jika belum bergabung; waiting lounge 3D setelah create/join.
3. Roster, ready, kode undangan dan chat dibatasi room aktif.
4. Grisan Circuit tetap solo dengan rival AI lokal.
5. Edge Function membuat lima soal, memvalidasi jawaban dan reward server-side.

## Room
- UI: app/lounge/room.tsx.
- Server: supabase/functions/racing-lobby/index.ts.
- RPC create/join/leave menjaga transaksi dan locking; unique index membatasi satu membership per pemain.
- Trigger DB mengirim room_changed ke private topic; client mengambil roster ulang dari Edge Function.
- Query room/member/profile harus sukses untuk mengembalikan roster; kegagalan query menjadi error, bukan fallback parsial.
- Chat diverifikasi server-side dan ephemeral, tidak disimpan.

## Racing dan skor
- app/racing/page.tsx mengatur UI, kontrol, audio dan state lokal.
- app/components/three-racing-scene.tsx menggambar lintasan, kart, rival AI, koin dan lima gerbang.
- racing-game membuat lima soal dan memvalidasi jawaban.
- complete_racing_attempt mengunci attempt, menyelesaikan ronde kelima dan menulis reward ledger dalam satu transaksi.
- Leaderboard menggunakan total lima soal.

## Batas dan keamanan
Tidak ada start bersama, countdown, race session atau sinkronisasi kart lintas perangkat. Tombol balapan tetap SOLO. Jangan tulis posisi per frame ke PostgreSQL. Service role hanya digunakan di server; RPC finalisasi hanya dapat dieksekusi service_role.

Target 20–100 pemain adalah sasaran uji, bukan kapasitas terverifikasi. CI belum membuktikan browser E2E, private Realtime atau performa perangkat. Temuan audit dan checklist berada di CODE_AUDIT_2026-12-22.md dan TESTING.md.
