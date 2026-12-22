# Rekonsiliasi Migration GitHub dan Supabase — 22 Desember 2026

## Mengapa dokumen ini diperlukan
Daftar migration live Supabase tidak sepenuhnya cocok dengan timestamp nama file di repository. Supabase memakai versi timestamp sebagai identitas migration; nama file yang bergeser dapat membuat repository dan database terlihat memiliki riwayat berbeda. **Jangan jalankan `supabase db push` sebelum rekonsiliasi ini selesai.**

## Pemetaan yang ditemukan

| Nama | Versi live Supabase | File saat ini di repository |
|---|---:|---:|
| lock_profile_writes_to_admin | 20261220140427 | 20261220140500_lock_profile_writes_to_admin.sql |
| revoke_anonymous_profile_access | 20261220140436 | 20261220140600_revoke_anonymous_profile_access.sql |
| create_private_racing_attempts | 20261221051251 | 20261221012000_create_private_racing_attempts.sql |
| prevent_multiple_racing_room_memberships | 20261222035508 | 20261222105500_prevent_multiple_racing_room_memberships.sql |
| atomic_racing_completion_and_five_question_limits | 20261222053651 | 20261222122000_atomic_racing_completion_and_five_question_limits.sql |
| add_custom_player_avatar_config | 20261222074925 | 20261222130000_add_custom_player_avatar_config.sql |

Migration lain yang diperiksa memiliki versi sama antara live dan repository, termasuk `20261222114054_expand_avatar_studio_options`.

## Risiko urutan avatar
Database live mencatat:
1. `20261222074925_add_custom_player_avatar_config`
2. `20261222114054_expand_avatar_studio_options`

Repository saat ini menamai migration penambahan kolom sebagai `20261222130000_add_custom_player_avatar_config.sql`, sehingga urutan nama lokal meletakkan migration perluasan opsi (11:40) sebelum migration penambahan kolom (13:00). Ini tidak aman untuk instalasi database baru.

## Prosedur rekonsiliasi
1. Ambil `statements` dari `supabase_migrations.schema_migrations` live untuk setiap versi pada tabel di atas.
2. Bandingkan isi statement satu per satu dengan SQL file repository; jangan hanya mengandalkan nama migration.
3. Jika isi identik, pulihkan nama file repository ke timestamp live yang tepat dan pastikan tidak ada dua file dengan versi sama.
4. Jika isi berbeda, jangan menimpa migration historis. Catat perbedaan dan buat migration forward-only baru untuk menyelaraskan schema.
5. Jalankan pemeriksaan migration status lokal vs live; pastikan tidak ada migration lama yang akan dieksekusi ulang.
6. Baru setelah cocok, tambahkan migration forward-only untuk:
   - memperbarui default `game_profiles.avatar_config` agar memiliki semua field yang diwajibkan constraint saat ini;
   - mencabut privilege tabel `TRUNCATE`, `TRIGGER`, `REFERENCES` yang tidak diperlukan dari `authenticated`/anon, lalu memberi ulang SELECT dan UPDATE kolom aman sesuai kebutuhan;
   - menambah index FK `racing_rooms.host_player_id` bila tetap sesuai hasil pemeriksaan query plan.

## Temuan live tambahan
- Default `avatar_config` saat ini masih JSON versi lama tanpa `genderStyle`, `outfitStyle`, dan `accessoryColor`.
- Constraint aktif mewajibkan ketiga field tersebut.
- Edge Function admin membuat profil baru tanpa mengirim `avatar_config`; insert akan memakai default kolom. Ini berisiko gagal sampai default diperbaiki.
- Tiga profil aktif yang ada saat ini lengkap; itu tidak membuktikan provisioning akun baru berfungsi.

## Aturan
Jangan mengubah atau menghapus migration historis yang sudah diterapkan. Gunakan migration additive/forward-only untuk perubahan schema baru. Simpan hasil pemeriksaan migration status dan SQL schema setelah perbaikan.


## Hasil perbandingan isi SQL (bukan hanya nama)
Pemeriksaan statement live vs file repository telah dilakukan untuk keenam migration yang timestamp-nya berbeda:
- `lock_profile_writes_to_admin`: isi SQL cocok.
- `revoke_anonymous_profile_access`: statement SQL cocok; file repository hanya menambah komentar.
- `create_private_racing_attempts`: statement SQL cocok; file repository hanya menambah komentar.
- `prevent_multiple_racing_room_memberships`: isi SQL cocok setelah mengabaikan komentar/format.
- `atomic_racing_completion_and_five_question_limits`: isi logika SQL cocok; perbedaan hanya format/whitespace.
- `add_custom_player_avatar_config`: **berbeda secara material**. SQL live versi 20261222074925 membuat default lama, drop constraint jika ada, menambah constraint lama, lalu memberi grant UPDATE kolom aman. File repository 20261222130000 tidak memiliki drop constraint, memperluas beberapa allowlist, dan menambahkan UPDATE data berdasarkan avatar_key. File repository juga bernomor setelah migration perluasan 11:40, sehingga bila dijalankan pada urutan lokal ia berisiko gagal karena constraint sudah ada; UPDATE yang ditambahkan juga tidak mengisi tiga field wajib baru.

## Tindakan rekonsiliasi yang tepat
1. Pulihkan file migration avatar awal ke SQL yang benar-benar tercatat live dan versi `20261222074925`; jangan mempertahankan file 13:00 sebagai migration baru.
2. Pastikan migration `20261222114054_expand_avatar_studio_options` tetap berada sesudahnya dan cocok dengan statement live.
3. Pertahankan migration forward-only baru setelah 11:40 untuk memperbarui **default kolom** avatar_config; jangan menulis ulang migration 11:40 yang sudah diterapkan.
4. Untuk lima file lain yang isi SQL-nya cocok, pulihkan nama versi live yang tepat setelah memastikan tidak ada duplikasi file.
5. Periksa `supabase migration list` lokal/remote setelah rekonsiliasi; jangan gunakan db push sebelum versi lokal dan remote cocok.
