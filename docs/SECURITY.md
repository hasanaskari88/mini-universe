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
- Private channel memakai policy SELECT berdasarkan membership room. Policy INSERT client untuk Broadcast dihapus; event roster dikirim trigger database dan chat dikirim Edge Function dengan service role.
- Edge Function memverifikasi keanggotaan sebelum mengirim chat, memakai nama dari profil tepercaya, membatasi 120 karakter dan menolak tautan.
- Rate limit chat masih best-effort per instance Edge Function, bukan pembatas global; belum ada moderasi konten atau pelaporan.
- Pengaturan Realtime Allow public access wajib dipastikan nonaktif agar private channel benar-benar privat; pemeriksaan dashboard dan uji dua akun masih pending.

## Data permainan
Kunci jawaban dan reward hanya di Edge Function. Attempt privat, ledger append-only dan idempotent. Jangan menyimpan posisi kart setiap frame di PostgreSQL. CBT hanya melalui API baca khusus.

## Secret
Service-role key tidak boleh berada di browser/NEXT_PUBLIC atau repository. Jangan commit password, token, refresh token, secret, atau jawaban benar. Global Presence dihapus; identitas peserta room hanya dikirim ke anggota room yang terotorisasi.

## Terbuka
- Uji akses silang antar-room dengan dua akun nyata.
- Periksa setting Realtime private channel.
- Leaked Password Protection Auth tercatat nonaktif pada advisor sebelumnya; tinjau terpisah.


## Catatan pengamanan chat dan room — 22 Desember 2026
- Browser tidak lagi memiliki policy INSERT pada realtime.messages; pengiriman chat dilakukan melalui Edge Function.
- Server menentukan displayName berdasarkan profil, memeriksa membership room, menolak tautan, dan membatasi teks maksimal 120 karakter.
- Chat tidak disimpan di PostgreSQL. Rate limit hanya best-effort per instance Edge Function dan bukan pengganti moderasi atau pelaporan.
- Pastikan Realtime Allow public access nonaktif; private topic tidak boleh dapat diikuti secara publik.
