# Rekonsiliasi Migration GitHub dan Supabase — 22 Desember 2026

## Status
**Status: Batch 0 — rekonsiliasi migration selesai.**

Repository branch audit dan database live telah diselaraskan. Tidak ada migration historis yang diubah di database; file repository yang timestamp-nya keliru dipulihkan ke versi live yang benar. Migration perbaikan baru diterapkan secara forward-only.

## Versi yang sekarang harus cocok

| Migration | Versi live Supabase | File repository |
|---|---:|---|
| create_game_profiles | 20261220132757 | 20261220132757_create_game_profiles.sql |
| lock_profile_writes_to_admin | 20261220140427 | 20261220140427_lock_profile_writes_to_admin.sql |
| revoke_anonymous_profile_access | 20261220140436 | 20261220140436_revoke_anonymous_profile_access.sql |
| add_player_roles | 20261220140753 | 20261220140753_add_player_roles.sql |
| allow_safe_profile_edits | 20261220143759 | 20261220143759_allow_safe_profile_edits.sql |
| add_player_classes_and_points_history | 20261221003807 | 20261221003807_add_player_classes_and_points_history.sql |
| restrict_class_and_points_to_authenticated | 20261221004045 | 20261221004045_restrict_class_and_points_to_authenticated.sql |
| create_private_racing_attempts | 20261221051251 | 20261221051251_create_private_racing_attempts.sql |
| allow_failed_racing_attempts | 20261221084234 | 20261221084234_allow_failed_racing_attempts.sql |
| create_racing_rooms_and_lobby_membership | 20261222005827 | 20261222005827_create_racing_rooms_and_lobby_membership.sql |
| deny_direct_racing_room_access | 20261222005836 | 20261222005836_deny_direct_racing_room_access.sql |
| prevent_multiple_racing_room_memberships | 20261222035508 | 20261222035508_prevent_multiple_racing_room_memberships.sql |
| harden_room_lifecycle_and_server_broadcasts | 20261222041658 | 20261222041658_harden_room_lifecycle_and_server_broadcasts.sql |
| atomic_racing_completion_and_five_question_limits | 20261222053651 | 20261222053651_atomic_racing_completion_and_five_question_limits.sql |
| add_custom_player_avatar_config | 20261222074925 | 20261222074925_add_custom_player_avatar_config.sql |
| expand_avatar_studio_options | 20261222114054 | 20261222114054_expand_avatar_studio_options.sql |
| fix_avatar_defaults_and_game_profile_privileges | 20261222124702 | 20261222124702_fix_avatar_defaults_and_game_profile_privileges.sql |
| stabilize_racing_attempts_and_question_timing | 20261222125801 | 20261222125801_stabilize_racing_attempts_and_question_timing.sql |

Remote Supabase migration list setelah Batch 2 memuat 18 versi di atas; file lokal harus sama persis.

## Rekonsiliasi historis
- Lima migration dengan timestamp file lama dipulihkan ke timestamp live; isi SQL disalin dari statement migration live.
- Migration avatar awal dipulihkan sebagai versi live 20261222074925. File lokal 20261222130000 yang berbeda secara material dihapus karena bukan migration live dan menempatkan penambahan kolom setelah migration expand.
- Migration expand 20261222114054 dipertahankan karena cocok dengan SQL live.
- Migration 20261222124702 dibuat sebagai migration forward-only untuk memperbaiki default dan privilege. Versi ini dibuat oleh Supabase saat migration diterapkan; nama file repository mengikuti versi live yang dihasilkan.

## Perbaikan forward-only yang sudah diterapkan
File: `supabase/migrations/20261222124702_fix_avatar_defaults_and_game_profile_privileges.sql`

1. Default `game_profiles.avatar_config` kini memuat `genderStyle`, `outfitStyle`, dan `accessoryColor` beserta seluruh properti avatar dasar dengan nilai yang lolos constraint aktif.
2. Hak tabel `anon` dan `authenticated` dicabut, lalu `authenticated` diberi kembali SELECT.
3. Hak UPDATE hanya diberikan pada `display_name`, `avatar_key`, `avatar_config`, dan `updated_at`.
4. Hak REFERENCES tingkat kolom dicabut. RLS dan constraint avatar tetap aktif.

## Verifikasi live setelah migration
- Remote migration list memuat versi baru `20261222124702`.
- Default kolom sudah berisi tiga field wajib Avatar Studio dan diuji dengan UPDATE `SET avatar_config = DEFAULT` pada satu profil dalam transaksi yang di-rollback; constraint menerima nilai default tersebut tanpa mengubah data permanen.
- Constraint `game_profiles_avatar_config_valid` tervalidasi.
- `authenticated`: SELECT=true; INSERT/UPDATE tabel/DELETE/TRUNCATE/TRIGGER/REFERENCES=false.
- UPDATE per kolom: hanya display_name, avatar_key, updated_at, avatar_config yang true.
- Tiga profil yang sudah ada tetap lengkap (3/3).

## Yang masih harus diuji sebelum Batch 0 ditutup sepenuhnya
- [ ] Jalankan provisioning peserta baru melalui admin bulk-create dan pastikan profil tersimpan memakai default baru.
- [ ] Uji edit profil melalui browser untuk memastikan UPDATE kolom terbatas masih berfungsi.
- [x] Cocokkan daftar file migration repository dengan remote Supabase: 18 file lokal dan 18 versi remote, tidak ada yang hanya muncul di salah satu sisi. Pemeriksaan dilakukan melalui GitHub tree dan Supabase migration list; CLI lokal belum dijalankan.
- [ ] Uji instalasi database bersih dari seluruh migration dalam urutan nama file.

## Aturan
Jangan mengubah SQL migration historis yang sudah diterapkan. Perubahan schema berikutnya harus berupa migration additive/forward-only dan dicatat di DEVELOPMENT_LOG, DATABASE, SECURITY, serta dokumen pengujian.

## Migration Batch 2 — racing attempts dan question timing
File: `supabase/migrations/20261222125801_stabilize_racing_attempts_and_question_timing.sql`

- Menambahkan `question_started_at` agar penghitungan BOOST hanya mengukur waktu menjawab soal, bukan waktu berkendara menuju gerbang berikutnya.
- Menutup 8 attempt aktif lama sebagai `failed` (baris tetap disimpan, tidak dihapus).
- Membuat partial unique index agar satu pemain hanya memiliki satu attempt berstatus active.
- Setelah migration: 0 active, 13 failed, 2 completed. Semua 15 baris attempt tetap ada.
- Edge Function `racing-game` diperbarui dan aktif pada versi 10; setiap start menutup attempt aktif sebelumnya sebelum membuat attempt baru.
