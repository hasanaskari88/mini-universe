## Status pengujian dan pekerjaan paralel — 24 Desember 2026

### Sudah dibuktikan secara otomatis
- [x] Clean migration reset seluruh migration pada Database Migration CI #15.
- [x] TypeScript check + production build pada Mini Universe CI #513 untuk commit penyatuan alur room.
- [x] Deno check Edge Functions pada Supabase Functions CI #38 untuk commit penyatuan alur room.
- [x] Code Archive #155 SUCCESS sebelum patch scoring terbaru.
- [ ] CI baru untuk commit `1dca88b` (menghapus cabang scoring legacy) dan arsip setelah patch harus diperiksa; jangan mengasumsikan sukses sebelum run muncul.

### Tetap menunggu perangkat/akun, bukan menghentikan pekerjaan
- [ ] Dua akun: create/join → semua SIAP → host mulai → countdown bersama.
- [ ] Lima soal, BOOST, finish, poin, leaderboard dan riwayat.
- [ ] Leave saat waiting/race, host transfer, join room lain, dan reconnect.
- [ ] Regresi HP/desktop, kontrol sentuh, visual dan kapasitas.

### Aturan
- CI/build/migration reset membuktikan validasi kode atau skema pada runner, bukan gameplay browser.
- Selama perangkat belum tersedia, lanjutkan audit statis jalur hasil, ledger, leaderboard, riwayat, leave dan dokumentasi.
- Jangan mengulang checklist qualification/solo-best lama di bagian historis dokumen ini; alur tersebut sudah dihapus dari runtime aktif.
- Tidak ada deploy Production atau Preview untuk batch audit ini.

Detail: [ROOM_FLOW_STATIC_AUDIT_2026-12-24](ROOM_FLOW_STATIC_AUDIT_2026-12-24.md).

# Strategi Pengujian