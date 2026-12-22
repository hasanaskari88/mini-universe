# Catatan Perubahan

## 22 Desember 2026 — Fondasi lobby multiplayer
- Tabel `racing_rooms` dan `racing_room_players` dengan RLS.
- RPC join ber-row-lock; EXECUTE hanya service_role.
- Policy private Realtime berbasis membership.
- Edge Function `racing-lobby`: list/current/create/join/get/ready/leave.
- Panel Lounge: buat room, kode undangan, daftar room, join, roster, ready, leave.
- Tipe database, dua migration, dan dokumentasi lobby disinkronkan.
- Multiplayer kart lintas perangkat belum aktif; Racing tetap solo sampai start serentak dan sinkronisasi race state dibangun.

## 22 Desember 2026 — Perbaikan Grisan Circuit
- Lintasan diperpanjang, pengurangan nyawa diperbaiki, timer BOOST distabilkan, generator soal diseragamkan.
- CI run #322 TypeScript dan production build SUCCESS; baseline Production READY.


## 22 Desember 2026 — Audio Grisan Circuit
- Menambahkan efek suara sintetis untuk koin, benturan, gerbang, BOOST, jawaban, mulai, dan finish.
- Menambahkan musik latar chiptune ringan yang dibuat melalui Web Audio API.
- Kontrol efek dan musik terpisah; preferensi tersimpan di browser pemain.
- Musik berhenti saat jeda/kuis dan saat balapan berakhir; tidak ada aset audio eksternal atau dependensi baru.


## 22 Desember 2026 — Gameplay Grisan Circuit
- Menambahkan tombol BOOST manual untuk membuka soal selama balapan.
- Memperbaiki rival AI: tanpa teleport, menghindari rintangan, dan menerima penalti ketika gagal.
- Memisahkan lapisan HUD/audio/BOOST/kontrol agar tidak saling bertumpuk.
- Tetap memakai lima soal dan validasi server yang ada; tanpa perubahan database atau Edge Function.


## 22 Desember 2026 — Penguatan room
- Mencegah satu pemain masuk ke dua room secara bersamaan melalui unique index dan advisory lock pada RPC join.
- Tidak mengubah gameplay solo, sistem soal, reward, atau CBT sumber.


## 22 Desember 2026 — Kontrol HP dan AI rival
- Memperbesar tombol steering untuk layar sentuh dan memperhalus swipe kiri/kanan.
- Memulai rival di belakang pemain dan membuat mereka mengejar.
- Menambahkan benturan pemain dengan rival, penalti nyawa dengan cooldown, serta efek knockback rival.


## 22 Desember 2026 — Room-first lounge, avatar, dan chat
- Mengubah halaman awal lounge: pemain tanpa room langsung melihat daftar room tersedia.
- Setelah create/join, pemain masuk ke lounge room dengan roster, kode undangan, status siap, dan tombol keluar.
- Mengintegrasikan empat gaya avatar SVG DiceBear melalui URL; tidak ada unduhan atau upload gambar.
- Menambahkan chat sementara lewat private Realtime Broadcast dan ticker pengumuman melalui ikon speaker.
- Tidak menambah tabel, migration, paket npm, atau mengubah alur balapan solo, soal, attempt, dan reward.


## 22 Desember 2026 — Penguatan fondasi room
- Create room dan membership host dijadikan satu transaksi RPC.
- Leave, transfer host, dan penghapusan room kosong dijadikan satu transaksi RPC dengan penguncian konsisten.
- Trigger database mengirim pembaruan roster melalui private Broadcast; tidak lagi bergantung pada event yang dikirim klien.
- Global Presence dihapus; avatar 3D di Lounge hanya mewakili anggota room yang sama.
- Chat dipindahkan ke Edge Function: server memverifikasi membership dan nama pengirim, membatasi teks, serta mengirim Broadcast sementara tanpa menyimpan pesan.
- Policy INSERT Broadcast client dihapus.
- Tidak ada tabel baru atau dependensi npm; migration baru menambah dua RPC dan trigger.
