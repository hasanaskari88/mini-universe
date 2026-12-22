# Log Pengembangan — 22 Desember 2026

## Penyelesaian temuan audit kode
- Leaderboard racing disamakan menjadi lima soal.
- RPC complete_racing_attempt mengunci attempt, memvalidasi status/pemilik/ronde, memperbarui attempt dan menulis reward dalam satu transaksi.
- Constraint ronde dan jawaban benar disamakan dengan lima ronde.
- Racing-lobby v3 meneruskan error query room/member/profile agar kegagalan layanan tidak terlihat sebagai roster parsial.
- Migration hasil racing berhasil diterapkan. Edge Functions racing-game v9, leaderboard v6 dan racing-lobby v3 aktif dengan JWT verification.
- Belum ada uji browser lima soal, leaderboard, dua akun atau perangkat nyata.

## Batas yang dipertahankan
Room belum menjadi multiplayer race. Tidak ada penyimpanan chat. Pengujian dua akun, private Realtime, desktop dan ponsel masih harus dilakukan.
