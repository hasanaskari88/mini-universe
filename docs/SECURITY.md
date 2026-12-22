# Keamanan Grisan Universe

Diperbarui: 22 Desember 2026.

## Autentikasi
- Login kode pemain + password melalui Supabase Auth.
- Role player/admin diperiksa di server dari profil tepercaya.
- Fungsi sensitif memvalidasi JWT; jangan gunakan user_metadata untuk otorisasi.

## Room dan Realtime
- `racing_rooms` dan `racing_room_players` memakai RLS.
- Browser tidak memiliki akses langsung untuk membaca/mengubah tabel room; mutasi melalui Edge Function.
- Membership SELECT dibatasi ke `auth.uid()` sendiri.
- RPC join memakai row lock; EXECUTE hanya untuk service_role.
- Private channel memiliki policy SELECT/INSERT berdasarkan keanggotaan room. Broadcast hanya sinyal refresh.
- Pengaturan Realtime **Allow public access** perlu diperiksa di Dashboard untuk memastikan enforcement private channel; uji dua akun browser belum dilakukan.

## Data permainan
Kunci jawaban dan reward hanya di Edge Function. Attempt privat, ledger append-only dan idempotent. Jangan menyimpan posisi kart setiap frame di PostgreSQL. CBT hanya melalui API baca khusus.

## Secret
Service-role key tidak boleh berada di browser/NEXT_PUBLIC atau repository. Jangan commit password, token, refresh token, secret, atau jawaban benar. Presence hanya memuat nama tampilan dan avatar.

## Terbuka
- Uji akses silang antar-room dengan dua akun nyata.
- Periksa setting Realtime private channel.
- Leaked Password Protection Auth tercatat nonaktif pada advisor sebelumnya; tinjau terpisah.
