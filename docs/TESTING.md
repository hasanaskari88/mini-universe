# Strategi Pengujian

Diperbarui: 22 Desember 2026.

## Status
Baseline Grisan Circuit telah lulus TypeScript check dan production build pada run #322. Migration room telah diterapkan; tabel/RLS/grants/RPC diperiksa. Uji browser dua akun belum dilakukan.

## Lobby dan keamanan
- [x] Migration membuat `racing_rooms` dan `racing_room_players`.
- [x] RLS aktif dan akses langsung room ditolak.
- [x] Membership SELECT hanya milik akun sendiri.
- [x] RPC join mengunci baris room; EXECUTE hanya service_role.
- [x] Policy Realtime memeriksa membership.
- [ ] Uji dua akun: create, join kode, roster, ready/unready, host keluar dan host berpindah.
- [ ] Uji akun bukan anggota tidak dapat subscribe private room channel.
- [ ] Verifikasi pengaturan Realtime Allow public access di Dashboard.

## Gameplay
- [ ] Uji desktop/ponsel: start, pindah lajur, collision, koin, lima kuis, pause/resume, BOOST, finish, hasil, poin.
- [ ] Pastikan room tidak mengubah alur Racing solo.
- [ ] Uji WebGL dan frame rate pada ponsel.

## Multiplayer lanjutan
- [ ] Countdown start serentak dari server.
- [ ] Satu attempt server per pemain dan satu room race session.
- [ ] Broadcast posisi/event terbatas; bukan update database per frame.
- [ ] Disconnect/reconnect, host disconnect, dan room expiry.
- [ ] Load test 20–100 pemain lintas beberapa room.

Catat commit SHA, browser/perangkat, langkah, hasil aktual, dan bukti error tanpa data sensitif.
