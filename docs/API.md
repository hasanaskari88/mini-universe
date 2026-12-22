# API dan Edge Functions

Diperbarui: 22 Desember 2026. Fungsi memerlukan JWT Supabase valid; browser memakai `supabase.functions.invoke`. Service-role key hanya di server.

## `racing-lobby`
| Action | Input | Output |
|---|---|---|
| `list` | action | Maksimal 12 room waiting |
| `current` | action | Room aktif pemain atau null |
| `create` | action, optional grade | Room baru, kode enam karakter |
| `join` | action, roomCode | Room setelah validasi kapasitas/keanggotaan |
| `get` | action, roomId | Roster; anggota saja |
| `ready` | action, roomId, isReady | Roster terbaru |
| `leave` | action, roomId | Keluar; host dialihkan jika perlu |

Room response hanya berisi id, kode, host, grade, kapasitas, status, masa berlaku, serta nama tampilan/avatar/status anggota. Tidak ada password, token, atau jawaban benar.

Topic Realtime privat: `racing-room:<room-uuid>`. Event `room_changed` hanya meminta klien memuat ulang roster. Jangan kirim soal, reward, token, atau data pribadi melalui Broadcast.

**Batas:** belum ada action start, countdown, atau race-state multiplayer. Ready hanya status lobby.

## Fungsi lain
- `racing-game`: start/answer/fail; kunci jawaban dan reward tetap server-side.
- `admin-player-management`: provisioning akun dan pengelolaan pemain/kelas.
- `leaderboard`: agregasi poin sesuai scope.
