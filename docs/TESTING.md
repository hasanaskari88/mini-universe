## Status pengujian dan pekerjaan paralel — 24 Desember 2026

### Sudah dibuktikan secara otomatis
- [x] Clean migration reset seluruh migration pada Database Migration CI #15.
- [x] TypeScript check + production build pada Mini Universe CI #513 untuk commit penyatuan alur room.
- [x] Deno check Edge Functions pada Supabase Functions CI #38 untuk commit penyatuan alur room.
- [x] Code Archive #155 SUCCESS sebelum patch scoring terbaru.
- [ ] CI baru untuk commit scoring/leaderboard/tie-break dan arsip sesudah patch harus diperiksa; jangan mengasumsikan sukses sebelum run muncul.
- [x] Review source memastikan hasil room dan leaderboard global memakai urutan tie-break sama, dengan elapsed_ms server.
- [x] Review trigger Production memastikan start room sudah mengirim room_changed; broadcast manual duplikat dihapus dari source.
- [x] Database Migration CI #16 SUCCESS untuk patch cleanup qualification yatim.
- [x] Main CI #523 SUCCESS untuk bootstrap JWT channel kart.
- [ ] E2E dua akun harus memeriksa kart remote muncul dan bergerak.
- [x] Pemeriksaan read-only Production: 26 migration; Edge Functions `racing-lobby v6`, `racing-game v12`, `leaderboard v8`, `admin-player-management v9` ACTIVE/JWT true.
- [x] Pemeriksaan definisi RPC Production menunjukkan start room masih memakai qualification/solo-best; source migration penyatuan room belum diterapkan ke live.
- [ ] Sebelum rilis, validasi parity satu paket: clean migration reset, Deno check, TypeScript/build, review RPC + Edge Functions + UI source. Jangan deploy hanya sebagian.

### Tetap menunggu perangkat/akun, bukan menghentikan pekerjaan
- [x] Review source menemukan dan memperbaiki redirect loop pemain yang selesai lebih awal; CI diperlukan dan E2E tetap pending.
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