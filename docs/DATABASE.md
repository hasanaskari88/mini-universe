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
