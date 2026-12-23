# Database Grisan Universe

Diperbarui: 22 Desember 2026. Supabase project `zkafqrtlobkelyaprncx`, region `ap-southeast-1`, PostgreSQL 17.

## Tabel aktif
| Tabel | Fungsi | Akses |
|---|---|---|
| `game_profiles` | Profil, role, kelas, avatar | RLS; profil sendiri |
| `game_classes` | Kelas/sekolah | RLS |
| `player_point_events` | Ledger poin append-only | Ditulis server |
| `racing_attempts` | Soal privat, ronde, BOOST, status | Tidak dapat dibaca browser |
| `racing_rooms` | Kode, host, kapasitas, status, expiry | Ditolak untuk akses langsung |
| `racing_room_players` | Anggota dan ready | SELECT hanya membership sendiri |

## Migrasi lobby
- `20261222005827_create_racing_rooms_and_lobby_membership`: tabel room/anggota, index, RLS, RPC join row-lock, dan policy Realtime.
- `20261222005836_deny_direct_racing_room_access`: deny policy untuk akses langsung tabel room.
- `join_racing_room(uuid,uuid)`: SECURITY DEFINER, search_path dikunci, EXECUTE hanya service_role.

## Alur room
1. `racing-lobby` memvalidasi JWT dan profil.
2. Create membuat kode enam karakter dan memasukkan host.
3. Join memanggil RPC yang mengunci baris room, memeriksa status, expiry, membership ganda, dan kapasitas.
4. Ready/leave dilakukan Edge Function.
5. Private channel mengirim sinyal `room_changed`; klien mengambil ulang roster dari Edge Function.

## Kapasitas dan retensi
- Maksimal 8 pemain per room untuk fondasi awal.
- Room waiting kedaluwarsa setelah 60 menit.
- Cleanup dilakukan saat list/current/create; belum ada cron.
- Tidak ada koordinat gerakan yang disimpan ke PostgreSQL.
- Browser tidak memiliki hak INSERT/UPDATE/DELETE untuk tabel room; service role hanya di Edge Function.


## Perubahan room-first — 22 Desember 2026
- Tidak ada tabel atau migration baru.
- game_profiles.avatar_key tetap memakai empat key kompatibel; UI memetakannya ke gaya DiceBear.
- Chat/pengumuman bersifat sementara melalui private Realtime Broadcast, tidak disimpan dan tidak dapat dibaca setelah keluar/reload.
- Daftar room tetap mengambil data melalui Edge Function racing-lobby; tidak ada akses tulis langsung dari browser.


## Penguatan lifecycle dan Broadcast room — 22 Desember 2026
Migration 20261222041658_harden_room_lifecycle_and_server_broadcasts:
- create_racing_room membuat row room dan membership host secara atomik; kode room collision dapat dicoba ulang tanpa meninggalkan room yatim.
- leave_racing_room mengunci pemain dan room, menghapus membership, mengalihkan host ke anggota tertua, atau menghapus room kosong dalam satu transaksi.
- Trigger pada racing_room_players (insert/update/delete) dan perubahan host mengirim room_changed melalui realtime.send private topic. Klien hanya meminta snapshot baru melalui Edge Function.
- Policy INSERT untuk klien pada realtime.messages dihapus. Client tidak dapat mengirim payload Broadcast palsu; chat dikirim oleh Edge Function.
- Tidak ada tabel pesan/chat. Broadcast chat memakai jalur HTTP Realtime dan isi chat tidak disimpan.
- Cleanup room waiting kedaluwarsa dilakukan secara opportunistic saat action lobby; belum memakai cron.


## Audit schema live — 22 Desember 2026
- Live DB ACTIVE_HEALTHY; 3 game_profiles, 2 game_classes, 2 player_point_events, 15 racing_attempts (8 active, 5 failed, 2 completed), 1 room waiting dan 2 membership.
- Tiga profil yang ada memiliki genderStyle/outfitStyle/accessoryColor, tetapi default kolom avatar_config masih tidak memuat ketiga field tersebut.
- Constraint avatar_config mewajibkan ketiga field; admin-player-management bulk-create tidak menyertakan avatar_config. Perbaiki default sebelum provisioning akun baru.
- Role authenticated masih memiliki privilege table TRUNCATE, TRIGGER, REFERENCES pada game_profiles. Revoke seluruh privilege yang tidak diperlukan lalu grant SELECT dan UPDATE kolom aman saja.
- Enam versi migration file repository berbeda dari versi live; pemetaan dan langkah rekonsiliasi ada di MIGRATION_RECONCILIATION_2026-12-22.md. Jangan jalankan db push sebelum cocok.
- RLS aktif pada tabel; racing_attempts tanpa policy adalah server-only dan hak akses hanya service_role. RPC sensitif terverifikasi hanya dapat dieksekusi service_role.
- Index FK racing_rooms.host_player_id belum ada menurut Supabase Issues; tinjau penambahan index. Jangan menghapus index unused sebelum pengukuran.

## Batch 0 — hasil rekonsiliasi dan penguatan profil (22 Desember 2026)
- Repository migration dipulihkan agar 17 nama file dan versinya mengikuti migration history Supabase live. Lihat `MIGRATION_RECONCILIATION_2026-12-22.md`.
- Migration forward-only live `20261222124702_fix_avatar_defaults_and_game_profile_privileges` memperbarui default `avatar_config` dengan tiga field yang diwajibkan constraint.
- Migration yang sama mencabut privilege tabel anon/authenticated dan memberikan kembali hanya SELECT serta UPDATE kolom aman bagi authenticated.
- Verifikasi live: constraint avatar tervalidasi; 3/3 profil tetap lengkap; authenticated dapat SELECT tetapi tidak dapat INSERT, table UPDATE, DELETE, TRUNCATE, TRIGGER, atau REFERENCES. UPDATE kolom hanya display_name, avatar_key, avatar_config, updated_at.
- Belum dilakukan provisioning akun baru melalui Edge Function atau browser; itu menjadi uji penerimaan berikutnya.


## Room grid dan race attempts — migration source 23 Desember 2026
Migration baru `20261223040000_unify_room_grid_and_atomic_start.sql` menambahkan:
- `racing_rooms.grid_mode`: `qualification | solo_best | random`.
- RPC `set_racing_room_grid_mode(room, host, mode)`: lock room, cek host/status, update mode dan reset seluruh `is_ready=false` dalam satu transaksi.
- RPC `start_racing_room(room, host, questions)`: idempotent; validasi roster, minimum 2, semua ready, eligibility mode, dan konflik attempt aktif; hitung/persist grid; buat attempt race seluruh pemain; atur `started_at` dan `question_started_at` bersama agar timer soal mulai tepat setelah countdown.
- RPC `fail_racing_attempt(attempt, player, failed_at)`: menandai attempt failed dan menghitung elapsed time secara atomik; untuk race, durasi memakai timestamp start room bersama. `complete_racing_attempt` memakai aturan durasi yang sama.
- `complete_racing_attempt` reward gating: qualification hanya placement dan tidak memberi poin tambahan; practice/race tetap melalui `player_point_events`.

Tidak ada tabel qualification/results baru. `racing_attempts` tetap menjadi sumber practice, qualification, race, durasi, grid, dan hasil. Migration belum diuji atau diterapkan di Production; tinjau dan uji pada database non-production sebelum rilis.


### Validasi concurrency dan leave — 23 Desember 2026
- `start_racing_room` mengunci seluruh row `racing_room_players` sebelum menghitung ready count, sehingga ready/leave tidak dapat berubah di tengah start transaction.
- `leave_racing_room` pada status starting/racing menandai attempt race aktif milik pemain yang keluar sebagai failed, mencatat elapsed dari `started_at`, dan menandai room finished bila seluruh attempt sudah terminal. Baris attempt dipertahankan untuk riwayat/standings.
- Fungsi RPC yang dibuat/diubah dalam migration ini menggunakan `search_path = ''`, relasi schema-qualified, dan execute hanya untuk `service_role`.
- Migration belum diuji di database non-production. Satu-satunya project yang tersedia adalah Production; development branch berbiaya US$0.01344/jam dan belum dibuat.
