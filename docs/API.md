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
| `leave` | action, roomId | Keluar melalui RPC atomik; host dialihkan atau room kosong dihapus |
| `chat` | action, roomId, text, announcement | Validasi anggota dan Broadcast pesan sementara; tanpa penyimpanan |

Room response hanya berisi id, kode, host, grade, kapasitas, status, masa berlaku, serta nama tampilan/avatar/status anggota. Tidak ada password, token, atau jawaban benar.

Topic Realtime privat: `racing-room:<room-uuid>`. Trigger database mengirim `room_changed`; klien memuat ulang roster dari Edge Function. Chat action memverifikasi membership dan mengirim nama tepercaya + teks maksimal 120 karakter melalui Broadcast. Pesan tidak diarsipkan. Client tidak punya policy INSERT Broadcast. Jangan kirim soal, reward, token, atau data pribadi melalui Broadcast.

**Batas:** belum ada action start, countdown, atau race-state multiplayer. Ready hanya status lobby.

## Fungsi lain
- `racing-game`: start/answer/fail; kunci jawaban dan reward tetap server-side.
- `admin-player-management`: provisioning akun dan pengelolaan pemain/kelas.
- `leaderboard`: agregasi poin sesuai scope.
