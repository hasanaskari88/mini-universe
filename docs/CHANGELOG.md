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

## 22 Desember 2026 — visual karakter dan kart
- Avatar profil kini mengendalikan model karakter 3D di lounge, bukan hanya gambar profil.
- Empat avatar memiliki identitas visual/aksesori berbeda, dengan animasi idle dan gerak sederhana.
- Kart dan pembalap diberi detail geometri membulat, visor, lampu, dan aksen tambahan.
- Tidak menambah dependency, layanan eksternal, atau mengubah alur permainan.


## 22 Desember 2026 — arah hadap dan siklus jalan avatar
- Arah hadap karakter Lounge lokal kini mengikuti vektor gerak WASD/panah dengan transisi putaran halus.
- Gerak diagonal dinormalisasi agar kecepatannya konsisten.
- Siklus jalan menambahkan ayunan kaki berlawanan dengan lengan; saat diam karakter kembali ke idle.
- Sinkronisasi gerak avatar remote dan uji browser/perangkat masih belum tersedia.
