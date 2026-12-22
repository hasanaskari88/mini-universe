# Catatan Perubahan

## 22 Desember 2026 — Integritas hasil Grisan Circuit
- Leaderboard menyatakan total lima soal sesuai gameplay.
- Finalisasi attempt dan reward ledger dilakukan atomik lewat RPC `complete_racing_attempt`.
- Constraint database membatasi ronde dan jawaban benar sampai lima.
- Migration berhasil diterapkan; Edge Function racing-game v9 dan leaderboard v6 aktif dengan JWT verification.
- Pengujian browser/dua akun tetap pending.

## 22 Desember 2026 — Fondasi room dan lounge
- Room persisten dengan create/join/list/current/get/ready/leave.
- Create/leave/host transfer atomik, unique membership per pemain.
- Trigger database mengirim event roster pada private topic; chat diverifikasi server-side, ephemeral dan tidak disimpan.
- Global Presence dihapus dari roster 3D room.
- Balapan tetap solo; multiplayer race belum tersedia.
