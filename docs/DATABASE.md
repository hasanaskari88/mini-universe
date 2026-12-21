# Database Grisan Universe

## Proyek aktif
- Nama: `grisan-universe`
- Project ref: `zkafqrtlobkelyaprncx`
- Organisasi: `Heins14`
- Region: `ap-southeast-1` (Singapore)
- Status terakhir diverifikasi: `ACTIVE_HEALTHY`
- PostgreSQL: 17.12
- URL API: `https://zkafqrtlobkelyaprncx.supabase.co`
- Biaya pembuatan yang dikutip saat provisioning: US$0/bulan pada paket organisasi Free. Pemakaian aktual tetap mengikuti kuota dan kebijakan paket Supabase.

Proyek ini khusus untuk Grisan Universe. Database CBT sumber tidak dipakai sebagai database aplikasi dan tidak boleh diubah oleh Grisan Universe.

## Migration yang sudah diterapkan
Migration `20261220132757_create_game_profiles`, dua migration penguncian hak tulis, dan `20261220140753_add_player_roles` berhasil diterapkan dan diverifikasi pada 20 Desember 2026.

Tabel `public.game_profiles`:
- `id`: UUID, primary key, foreign key ke `auth.users.id`, cascade delete.
- `username`: kode pemain unik, huruf kecil, 3–20 karakter, hanya huruf, angka, dan underscore.
- `display_name`: 1–40 karakter.
- `avatar_key`: default `explorer-01`.
- `role`: `player` atau `admin`, default `player`; role ditetapkan pengelola, bukan pemain.
- `created_at`, `updated_at`: timestamp.

RLS aktif. Policy SELECT mengizinkan pengguna terautentikasi membaca profil miliknya sendiri. INSERT dan DELETE tetap dicabut dari anon/authenticated. UPDATE hanya diberikan untuk kolom `display_name`, `avatar_key`, dan `updated_at`, dengan policy kepemilikan `auth.uid() = id`; username dan role tidak dapat diubah pemain. Anon tidak memiliki grant. Satu profil admin sudah dipasangkan dengan pengguna Auth internal yang telah ada; akun pemain belum dibuat.

## Migration source
File SQL yang disimpan di repository:
`supabase/migrations/20261220132757_create_game_profiles.sql`
`supabase/migrations/20261220140500_lock_profile_writes_to_admin.sql`
`supabase/migrations/20261220140600_revoke_anonymous_profile_access.sql`
`supabase/migrations/20261220140753_add_player_roles.sql`
`supabase/migrations/20261220143759_allow_safe_profile_edits.sql`

## Model login kode pemain

Supabase Auth password sign-in menerima email atau nomor telepon. Agar pemain tetap masuk dengan kode pemain tanpa email pribadi, aplikasi mengubah kode pemain menjadi identifier internal deterministik: `<kode>@players.grisan.invalid`. Domain `.invalid` adalah domain khusus yang tidak ditujukan untuk pengiriman email. Pemetaan dilakukan di server action; browser hanya mengirim kode pemain dan password. Password tetap diverifikasi oleh Supabase Auth dan tidak disimpan pada tabel profil.

- Pendaftaran mandiri ditutup setelah akun admin pertama tersedia; `/register` hanya menampilkan informasi penutupan.
- Akun pemain harus dibuat oleh admin/pengelola melalui proses provisioning yang terlindungi.
- Kode pemain pada `game_profiles.username` harus sama dengan bagian sebelum `@players.grisan.invalid`.
- Identifier internal harus ditandai confirmed saat provisioning karena tidak dapat menerima email.
- Pemulihan/reset password dilakukan oleh pengelola sampai panel admin tersedia.

### Provisioning manual awal (sementara)
1. Di Supabase Dashboard, buat Auth user dengan email internal `kodepemain@players.grisan.invalid` dan password awal yang diberikan secara aman kepada pemain; tandai email sebagai confirmed karena alamat internal tidak menerima email.
2. Salin UUID user dari Auth Users.
3. Jalankan insert profil melalui SQL Editor menggunakan UUID, kode pemain yang sama, nama tampilan, dan avatar. Hak tulis pemain melalui Data API sengaja dicabut; hanya pengelola berwenang yang membuat profil. Jangan memasukkan password ke SQL atau tabel.
4. Uji login dari halaman `/login`; pastikan profil tampil di `/profile`.

Contoh SQL untuk profil (ganti nilai contoh dengan data yang benar):
```sql
insert into public.game_profiles (id, username, display_name)
values ('00000000-0000-0000-0000-000000000000', 'pemain_01', 'Pemain 01');
```

## Prinsip desain berikutnya
- Progres, XP, koin, inventori, dan reward tidak boleh dapat diubah langsung oleh pemain melalui browser.
- Perubahan ekonomi permainan harus melalui proses server dan transaksi yang dapat diaudit.
- Tabel yang diekspos melalui Data API wajib memakai RLS dan grant minimum.
- Data bank soal disinkronkan dari API CBT baca-saja ke cache Grisan Universe.
- Kunci jawaban tetap berada di server dan tidak dikirim ke browser.
- Jangan menyimpan password atau token rahasia CBT.

## Belum dikerjakan
- Tabel progres, wallet, inventory, quest, match, dan cache soal.
- Panel provisioning akun pemain dan alur reset password yang aman.
- Backup/restore dan kebijakan retensi.
- Uji akses lintas pengguna dan review RLS lanjutan.
- Pengujian login nyata admin, provisioning akun pemain, dan reset password terkelola.
- Panel admin dan peran admin/pemain.

Lihat [Panduan Pengelola Pertama](ADMIN_BOOTSTRAP.md), [Arsip Induk](PROJECT_MASTER.md), [Keamanan](SECURITY.md), dan [Keputusan](DECISIONS.md).


## Kelas, sekolah, dan riwayat poin — 21 Desember 2026
Migration `20261221003807_add_player_classes_and_points_history` dan `20261221004045_restrict_class_and_points_to_authenticated` telah diterapkan dan diverifikasi.

### `public.game_classes`
- Menyimpan `school_name` dan `name` kelas; pasangan keduanya unik.
- `game_profiles.class_id` menghubungkan setiap pemain dengan satu kelas. Penghapusan kelas akan mengosongkan penempatan, bukan menghapus akun.
- Semua pengguna terautentikasi boleh membaca nama sekolah/kelas; hanya Edge Function admin yang boleh menambah kelas atau mengubah penempatan.
- Struktur mendukung peringkat kelas, global, dan pengelompokan sekolah di tahap berikutnya.

### `public.player_point_events`
- Menyimpan setiap perubahan poin secara append-only: `player_id`, `points_delta`, `activity_type`, `reason`, `reference_key`, dan `created_at`.
- Pemain hanya dapat membaca riwayat miliknya sendiri. Browser tidak mendapat hak INSERT/UPDATE/DELETE.
- Hanya logika server/game yang akan menambahkan event poin. `reference_key` unik opsional untuk mencegah reward tercatat ganda.
- Total poin dihitung dari seluruh event; profil menampilkan total dan riwayat. Saat ini nilainya 0 sampai permainan pertama memberi reward.

### Catatan PIN pemain
Akun pemain baru dan reset memakai PIN numerik acak 8 digit yang mudah dibacakan dan dicetak. Ini kompromi kemudahan untuk media belajar; akun tetap individual agar rekam jejak tidak bercampur. Password admin tidak diubah.


Migration tambahan: `supabase/migrations/20261221004045_restrict_class_and_points_to_authenticated.sql` mencabut semua privilege tabel kelas/ledger dari `anon` dan memberi `SELECT` hanya kepada `authenticated`. Pemeriksaan `information_schema.role_table_grants` mengonfirmasi tidak ada grant untuk `anon`; policy RLS membatasi riwayat poin pada pemiliknya.

 
## Racing attempts — status tambahan 21 Desember 2026
Status `racing_attempts.status` kini menerima `active`, `completed`, dan `failed`. Attempt yang gagal karena tiga tabrakan disimpan sebagai `failed`, tidak memperoleh reward, dan tidak dimasukkan ke leaderboard. Migrasi: `20261221084234_allow_failed_racing_attempts.sql`.
