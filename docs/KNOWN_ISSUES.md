# Masalah dan Pekerjaan Terbuka

Diperbarui: 22 Desember 2026.

## Status terkini
- [x] Lounge Presence dan scene avatar 3D tersedia.
- [x] Room persisten: create/join/list/current/get/ready/leave.
- [x] Host dialihkan saat keluar; room kosong dihapus.
- [x] Kapasitas join dilindungi row lock.
- [x] Browser tidak memiliki akses langsung untuk memutasi tabel room.
- [x] Private Realtime policy memeriksa keanggotaan room.
- [ ] Uji dua akun nyata untuk join/ready/leave dan roster.
- [ ] Periksa pengaturan Realtime Allow public access dan uji channel privat.
- [ ] Start serentak dan sinkronisasi posisi kart lintas perangkat belum dibangun.
- [ ] Racing masih solo dengan dua rival AI lokal.
- [ ] Uji visual/performa desktop dan ponsel.
- [ ] Target 20–100 pemain belum diuji.
- [ ] Integrasi bank soal CBT read-only belum aktif.
- [ ] Leaked Password Protection Auth tercatat nonaktif pada advisor sebelumnya; tinjau terpisah.

## Catatan
Room expired setelah 60 menit; cleanup berjalan saat list/current/create dipanggil, belum memakai cron. Daftar room tidak polling otomatis. Broadcast hanya sinyal refresh; roster diambil ulang dari Edge Function. Private channel belum diuji lintas dua akun browser.

- [ ] Uji tombol Efek ON/OFF dan Musik ON/OFF di browser desktop dan ponsel; pastikan preferensi tersimpan, musik berhenti saat pause/kuis/finish, dan tidak ada audio otomatis sebelum interaksi pemain.

- [ ] Uji tombol BOOST manual: soal terbuka, simulasi pause, charge bertambah hanya sesuai hasil server, lalu balapan berlanjut.
- [ ] Uji AI menghindar, penalti tabrakan, dan tidak teleport/menjauh secara tidak wajar.
- [ ] Uji HUD/audio/BOOST/kontrol di desktop dan ponsel.
- [ ] Room belum menjadi balapan online: countdown, kart Broadcast, reconnect, dan hasil race belum tersedia.


## Room dan multiplayer
- [x] Mencegah satu pemain memiliki membership di beberapa room secara bersamaan (unique index + advisory lock).
- [ ] Uji join serentak dari dua sesi/perangkat untuk akun yang sama dan pastikan hanya satu yang berhasil.
- [ ] Multiplayer race tetap belum tersedia: countdown bersama, race session, sinkronisasi kart, finish lintas perangkat, dan reconnect.
- [ ] Advisor Supabase menandai RLS tanpa policy pada `racing_attempts` (akses tertutup) dan leaked-password protection Auth belum aktif; evaluasi terpisah sebelum mengubah kebijakan.


## Kontrol dan rival — perlu verifikasi perangkat
- [x] Tombol steering sentuh diperbesar dan swipe dibuat lebih toleran.
- [x] Posisi awal rival dipindah ke belakang pemain.
- [x] Kontak pemain–rival kini terdeteksi dan memberi penalti dengan cooldown.
- [ ] Verifikasi visual posisi rival pada berbagai rasio layar; pastikan rival terlihat dari awal tanpa menutupi kart pemain.
- [ ] Uji benturan AI dengan rintangan dan pemain pada HP nyata; tuning jarak, kecepatan mengejar, dan cooldown bila perlu.
