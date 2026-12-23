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


## Room race — source audit 23 Desember 2026
- `racing-lobby` action `create` menerima `gridMode`: `qualification | solo_best | random`.
- `racing-lobby` action `grid_mode` hanya untuk host saat room waiting; server mengubah mode dan reset ready secara atomik.
- `racing-lobby` action `get` mengembalikan `gridMode`, `startedAt`, status kualifikasi, ketersediaan hasil solo-best, dan `raceResults` dari attempt yang sama.
- `racing-game` action `start_room` hanya dapat dimulai host; server membuat semua attempt race sekaligus melalui RPC dan mengembalikan attempt milik pemanggil.
- `racing-game` action `activate_room` mengaktifkan status racing setelah `started_at` tercapai; idempotent untuk anggota room yang sama.
- `answer` dan `fail` tetap memakai attempt yang ada. Fail menggunakan RPC atomik untuk status/durasi. Qualification tidak menghasilkan poin; race/practice memakai reward ledger yang sama.
- Kart movement menggunakan private Supabase Realtime Broadcast event `kart_position` (lane/progress/gridPosition/boost), bukan REST/DB write per frame.

Source audit only. Production belum memiliki migration yang diperlukan dan belum menerima deploy Edge Function.


### Room departure behavior — 23 Desember 2026
- `racing-lobby` action `leave` tetap memakai RPC `leave_racing_room` yang sama. Saat sesi starting/racing, attempt race pemain yang keluar ditandai failed dengan elapsed dari start room bersama; standings tetap menyimpan pemain tersebut.
- Jika seluruh race attempts sudah completed/failed, room berubah menjadi finished, termasuk ketika attempt terakhir menjadi failed karena pemain keluar.
