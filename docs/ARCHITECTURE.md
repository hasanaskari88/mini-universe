# Arsitektur Grisan Universe

Diperbarui: 22 Desember 2026

## Status aktif
Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime. Repository aktif `heins14/grisan-universe`, branch `main`.

## Alur
1. Pemain login dengan kode pemain dan password.
2. Pemain masuk `/lounge`, waiting room 3D dengan Presence pemain online.
3. Panel Room membuat room, membagikan kode, bergabung, menampilkan roster, dan mengubah status siap.
4. Pemain dapat masuk ke Grisan Circuit solo; dua kart lain masih AI lokal.
5. Edge Function Racing membuat soal, memvalidasi jawaban, menghitung reward, dan mencatat ledger.

## Fondasi lobby
- `app/lounge/room.tsx`: Presence, panel room, kode undangan, roster, ready/unready, leave, daftar room.
- `supabase/functions/racing-lobby/index.ts`: JWT dan aksi `list/current/create/join/get/ready/leave`.
- `racing_rooms`: metadata room, host, kode, kapasitas, status, expiry.
- `racing_room_players`: anggota dan status siap.
- `join_racing_room`: join dengan row lock; hanya service_role dapat mengeksekusi.
- Topic privat `racing-room:<uuid>`; trigger database mengirim event `room_changed`, lalu klien memuat ulang roster melalui Edge Function. Browser tidak mengirim event roster.

## Batas multiplayer
Room/ready belum memiliki start bersama, countdown, race session, atau sinkronisasi posisi kart lintas perangkat. Tahap berikutnya: hubungkan room ke attempt server per pemain, sinkronkan start/event melalui Broadcast dengan rate rendah, dan tangani reconnect. Jangan menulis koordinat per frame ke PostgreSQL.

## Keamanan dan biaya
Tabel room tidak dapat dimutasi langsung oleh browser. Presence hanya untuk online status. Daftar room diperbarui saat panel dibuka atau tombol refresh ditekan; tidak ada polling otomatis. CBT hanya boleh diakses melalui API baca khusus.

Target 20–100 pemain adalah sasaran uji, bukan kapasitas yang telah dibuktikan. CI Next.js tidak membuktikan fungsi Deno atau browser E2E.


## Penguatan konsistensi keanggotaan room — 22 Desember 2026
- Satu akun pemain hanya boleh memiliki satu membership room pada satu waktu.
- Unique index `racing_room_players_one_room_per_player_idx` pada `player_id` menjadi pengaman database; RPC `join_racing_room` mengambil advisory transaction lock per pemain sebelum memeriksa membership dan menambahkan anggota.
- Ini menutup kondisi dua permintaan join serentak ke room berbeda yang sebelumnya dapat lolos dari pemeriksaan per-room.
- Perubahan tidak mengubah alur solo, attempt, reward, atau channel Realtime. Multiplayer race masih belum tersedia.


## Alur room-first dan lounge sosial — 22 Desember 2026
1. Setelah login, /lounge memeriksa membership aktif. Jika belum bergabung, pemain melihat daftar room, tombol buat room, dan input kode undangan.
2. Setelah create/join, pemain masuk ke lounge 3D room. Roster, kode room, ready/unready, dan keluar room tampil langsung.
3. Avatar profil memakai empat gaya DiceBear melalui URL SVG tanpa unduh/upload; key lama di game_profiles.avatar_key dipertahankan.
4. Chat room dikirim sebagai Realtime Broadcast pada private topic room; pesan tidak disimpan ke PostgreSQL dan tidak ada pesan pribadi.
5. Ikon speaker menandai pesan yang juga tampil sebagai pengumuman mengambang. Ini fitur presentasi awal, bukan pengumuman server-authoritative.
6. Tombol balapan tetap diberi label SOLO sampai start bersama dan race session tersedia.


## Penguatan fondasi room — 22 Desember 2026
- Create room dan membership host dibuat dalam satu transaksi lewat RPC create_racing_room.
- Leave, pemilihan host pengganti, dan penghapusan room kosong menjadi satu transaksi lewat RPC leave_racing_room; advisory lock per pemain dan row lock room menjaga urutan operasi terhadap join.
- Trigger pada perubahan membership dan host mengirim room_changed melalui realtime.send pada private topic. Roster tetap diambil ulang dari Edge Function sebagai sumber kebenaran.
- Cleanup room waiting yang kedaluwarsa dilakukan saat list/current/create/join/get/ready/leave dipanggil; belum memakai cron.
- Global Presence dihapus. Scene 3D hanya menerima anggota room yang sama selain pemain lokal; avatar lokal tetap dikendalikan perangkat sendiri.
- Chat dikirim melalui action chat di Edge Function. Server memverifikasi membership, mengambil nama dari profil, membersihkan teks, membatasi panjang dan tautan, lalu mengirim Broadcast privat. Pesan dan riwayat chat tidak disimpan.
- Policy INSERT Broadcast untuk browser dihapus; browser hanya dapat menerima pesan pada room yang diikuti. Rate limit chat saat ini best-effort per instance Edge Function, bukan batas global.
- Fondasi ini belum membuat gerak avatar tersinkron atau balapan kart multiplayer.
