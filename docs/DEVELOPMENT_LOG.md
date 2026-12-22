# Log Pengembangan — 22 Desember 2026

## Audit dan penyelesaian integritas hasil Racing
- Audit menemukan leaderboard menyebut delapan soal, sementara gameplay lima ronde.
- Audit menemukan attempt ditandai completed sebelum reward ledger ditulis, sehingga kegagalan insert dapat meninggalkan hasil tanpa poin.
- Leaderboard diperbaiki menjadi lima soal.
- RPC `complete_racing_attempt` mengunci row attempt, memvalidasi status/pemilik/ronde, memperbarui attempt dan menulis reward dalam satu transaksi.
- Unique reference key tetap mencegah reward ganda.
- Constraint ronde dan jawaban benar diperketat menjadi lima. Pemeriksaan sebelum migration: 12 attempt, tidak ada data di luar batas.
- Migration berhasil diterapkan ke Supabase. Edge Function racing-game v9 dan leaderboard v6 aktif dengan JWT verification.
- Belum ada uji browser lima soal, leaderboard atau jawaban final bersamaan.

## Batas yang dipertahankan
Room belum menjadi multiplayer race. Tidak ada penyimpanan chat. Pengujian dua akun, private Realtime, desktop dan ponsel masih harus dilakukan.
