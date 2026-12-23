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


## Audit keamanan live — 22 Desember 2026
- Empat Edge Functions aktif dan verify_jwt=true: admin-player-management v5, racing-game v9, racing-lobby v4, leaderboard v6.
- RLS aktif pada tabel aplikasi yang diperiksa. racing_attempts tanpa policy adalah desain server-only; privilege anon/authenticated tidak ada. RPC sensitif hanya EXECUTE oleh service_role.
- Effective privileges menunjukkan authenticated masih memiliki TRUNCATE, TRIGGER, REFERENCES pada game_profiles; cabut privilege berlebih dan regrant minimum pada migration forward-only.
- Default avatar_config tidak memenuhi constraint terbaru dan dapat menghalangi provisioning akun baru melalui admin function.
- Realtime SELECT policy membatasi anggota room; policy INSERT client tidak ada. Dashboard setting Allow public access belum diverifikasi.
- Supabase Issues memberi warning Leaked Password Protection nonaktif. Tinjau aktivasi melalui Auth settings dengan mempertimbangkan format PIN numerik siswa.
- Chat menolak link dan dibatasi 120 karakter, tetapi rate limit hanya best-effort per Edge Function instance; belum ada moderasi/pelaporan.

## Hasil penguatan privilege game_profiles — 22 Desember 2026
- [x] Migration forward-only `20261222124702_fix_avatar_defaults_and_game_profile_privileges` menghapus privilege tabel berlebih untuk anon/authenticated.
- [x] Authenticated hanya memperoleh SELECT tabel dan UPDATE kolom display_name, avatar_key, avatar_config, updated_at.
- [x] Verifikasi effective privilege: INSERT, table UPDATE, DELETE, TRUNCATE, TRIGGER, REFERENCES tidak tersedia untuk authenticated.
- [x] Constraint avatar tervalidasi dan default baru mencakup genderStyle/outfitStyle/accessoryColor.
- [ ] Uji provisioning akun baru dan edit profil dari browser masih pending.
