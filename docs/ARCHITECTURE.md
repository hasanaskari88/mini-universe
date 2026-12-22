# Arsitektur Grisan Universe

Diperbarui: 22 Desember 2026.

## Status aktif
Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime. Repository aktif `heins14/grisan-universe`, branch `main`.

## Alur
1. Pemain login dengan kode pemain dan password.
2. Pemain masuk `/lounge`. Jika belum memiliki room, halaman menampilkan daftar room, tombol buat room, dan input kode.
3. Setelah membuat/bergabung, pemain berada di waiting lounge 3D. Roster, status siap, kode undangan, dan chat dibatasi pada room aktif.
4. Pemain dapat masuk ke Grisan Circuit solo; dua kart lain adalah AI lokal.
5. Edge Function Racing membuat soal, memvalidasi jawaban, menghitung reward, dan mencatat ledger poin.

## Fondasi lobby
- `app/lounge/room.tsx`: UI room list, create/join, roster, ready/unready, leave, private room subscription, dan chat.
- `supabase/functions/racing-lobby/index.ts`: verifikasi JWT dan aksi `list/current/create/join/get/ready/leave/chat`.
- `racing_rooms`: metadata room, host, kode, kapasitas, status, expiry.
- `racing_room_players`: anggota dan status siap.
- RPC `create_racing_room`, `join_racing_room`, dan `leave_racing_room`: transaksi/locking server untuk lifecycle membership.
- Unique index `racing_room_players_one_room_per_player_idx`: satu pemain hanya dapat memiliki satu membership.
- Topic privat `racing-room:<uuid>`: trigger database mengirim event `room_changed`; klien mengambil ulang roster melalui Edge Function. Browser tidak mengirim event roster.
- Chat dikirim server setelah verifikasi membership dan identitas profil. Pesan ephemeral, tidak disimpan.

## Grisan Circuit
- `app/racing/page.tsx` mengatur UI, kontrol, audio, soal dan status lokal permainan.
- `app/components/three-racing-scene.tsx` menggambar sirkuit, pemain, rival AI, rintangan, koin dan lima gerbang kuis.
- `supabase/functions/racing-game/index.ts` membuat lima soal per attempt dan memvalidasi jawaban serta reward di server.
- Leaderboard membaca attempt dan ledger melalui Edge Function.
- Catatan audit: leaderboard racing saat ini masih mengirim `totalQuestions: 8`, sedangkan attempt aktif lima ronde. Perlu disamakan.

## Batas multiplayer
Room/ready belum memiliki start bersama, countdown, race session, atau sinkronisasi posisi kart lintas perangkat. Tombol balapan secara eksplisit tetap SOLO. Jangan menulis koordinat per frame ke PostgreSQL. Tahap berikutnya baru dipertimbangkan setelah room dan gameplay solo lulus uji manual.

## Keamanan dan biaya
Tabel room dan attempt tidak dapat dimutasi langsung oleh browser. Edge Functions memverifikasi JWT dan menggunakan service role hanya di server. Daftar room diperbarui saat panel dibuka atau tombol refresh ditekan; tidak ada polling otomatis. CBT hanya boleh diakses melalui API baca khusus.

Target 20–100 pemain adalah sasaran uji, bukan kapasitas yang telah dibuktikan. CI menjalankan TypeScript check dan Next production build, tetapi belum membuktikan fungsi Deno, SQL transaction, private Realtime, atau browser E2E.

## Audit sebelum pengujian — 22 Desember 2026
Temuan dan urutan perbaikan rinci dicatat di [CODE_AUDIT_2026-12-22.md](./CODE_AUDIT_2026-12-22.md). Temuan utama:
- Angka total soal leaderboard tidak sesuai dengan lima ronde gameplay.
- Finalisasi attempt dan penambahan ledger poin bukan satu transaksi; kegagalan ledger setelah attempt completed dapat meninggalkan hasil tanpa poin.
- Constraint attempt masih mengizinkan jumlah ronde/jawaban lebih tinggi dari gameplay aktif.
- Beberapa query roster mengabaikan error dan berpotensi menampilkan data parsial.
- Belum ada unit/integration/browser E2E test yang terlihat; CI hanya typecheck/build.
