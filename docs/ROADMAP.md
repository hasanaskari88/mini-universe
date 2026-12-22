# Roadmap Grisan Universe

Diperbarui: 22 Desember 2026.

## Fokus aktif
- [x] Lounge fullscreen 3D dengan Presence pemain online.
- [x] Grisan Circuit solo: kart, rival AI lokal, lima soal server, BOOST, pause, finish, ledger.
- [x] Database room dan membership dengan RLS.
- [x] Kode undangan, create/join/list/current, roster, ready/unready, leave, transfer host.
- [x] Private Realtime channel untuk sinyal perubahan roster.
- [ ] Uji dua akun nyata: join/ready/leave dan private channel.
- [ ] Validasi CI/Production batch lobby.
- [ ] Uji visual desktop/ponsel.

## Tahap multiplayer berikutnya
1. Tambahkan status start room dan countdown server.
2. Hubungkan room_id ke attempt server masing-masing pemain.
3. Sinkronkan event/posisi kart via Broadcast dengan frekuensi terbatas.
4. Tangani reconnect, host keluar, pemain terlambat, dan room kedaluwarsa.
5. Uji beban 20–100 pemain sebelum menyatakan kapasitas.

## Batas
Room/ready belum berarti multiplayer race; rival masih AI lokal. Tidak ada update posisi per frame ke PostgreSQL. CBT read-only belum terintegrasi. Selesaikan dan uji satu tahap sebelum memperluas fitur.
