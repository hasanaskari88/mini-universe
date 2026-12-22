# Masalah dan Pekerjaan Terbuka

Diperbarui: 22 Desember 2026.

## Status terkini
- [x] Lounge room dan scene avatar 3D tersedia; global Presence sudah dihapus, scene memakai roster room aktif.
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


## Room-first lounge dan fitur sosial
- [x] Daftar room menjadi tampilan pertama jika pemain belum memiliki room aktif.
- [x] Lounge room menampilkan roster dan status siap.
- [x] Avatar DiceBear ditampilkan di profil, daftar room, dan roster.
- [x] Chat sementara melalui private Broadcast, tanpa tabel pesan.
- [x] Pesan speaker ditampilkan sebagai pengumuman berjalan.
- [ ] Uji dua akun browser: room list, chat dua arah, ticker, leave, dan join room lain.
- [ ] Chat belum memiliki moderasi server-side, pelaporan, atau pembatasan laju yang kuat; filter tautan di browser bukan perlindungan lengkap.
- [ ] DiceBear hosted API adalah layanan eksternal; evaluasi privasi/ketersediaan dan lisensi gaya sebelum penggunaan komersial atau skala lebih luas.
- [ ] Avatar 3D di scene masih berupa model low-poly sederhana; gaya DiceBear tampil pada UI roster/profil, belum mengubah model 3D penuh.


## Audit kode sebelum pengujian — 22 Desember 2026
- [ ] Samakan total soal leaderboard racing (saat ini 8) dengan gameplay aktif (5).
- [ ] Amankan finalisasi attempt dan pencatatan ledger poin agar satu kegagalan tidak meninggalkan attempt completed tanpa hadiah.
- [ ] Rapikan constraint racing_attempts yang masih mengizinkan 8 jawaban/9 ronde.
- [ ] Evaluasi error handling query roster agar kegagalan query tidak tampil sebagai roster parsial.
- [ ] Tambahkan pengujian unit/integrasi/browser setelah pengujian manual awal; CI saat ini hanya typecheck dan production build.
- Rincian dan urutan perbaikan: [CODE_AUDIT_2026-12-22.md](./CODE_AUDIT_2026-12-22.md).

## Audit fondasi room — 22 Desember 2026
- [x] Scene 3D sebelumnya menggunakan global Presence sehingga avatar antar-room dapat tercampur; kini roster scene dibatasi ke anggota room aktif dan pemain lokal tidak digandakan.
- [x] Roster tidak lagi mengandalkan Broadcast yang dikirim browser; trigger database menjadi sumber event perubahan.
- [x] Create/leave/host transfer sekarang transaksi atomik melalui RPC.
- [x] Browser tidak lagi memiliki policy INSERT Broadcast.
- [x] Chat dikirim melalui Edge Function dengan identitas pengirim dari database; isi chat tetap ephemeral dan tidak disimpan.
- [x] Cleanup room waiting expired dipanggil pada action lobby.
- [ ] Pengaturan Realtime Allow public access belum dapat diverifikasi melalui tool; harus nonaktif agar private channel enforced.
- [ ] Rate limit chat masih per instance Edge Function (best-effort), bukan global; belum ada moderasi isi atau pelaporan.
- [ ] Uji dua akun nyata dan isolasi room masih pending; CI/build bukan bukti end-to-end.
