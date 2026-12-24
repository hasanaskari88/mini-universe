# Audit Rekonsiliasi Supabase Production — 24 Desember 2026

## Tujuan dan batas

Audit baca-saja untuk memastikan urutan rilis Grisan Universe tidak merusak skema yang sudah berjalan. Tidak ada SQL tulis, migration apply, Edge Function deploy, atau Vercel deploy dalam audit ini.

Project: `zkafqrtlobkelyaprncx` — status `ACTIVE_HEALTHY`, PostgreSQL 17.12, region `ap-southeast-1`.

## Temuan Production yang terverifikasi

### 1. Migration ledger

Production melaporkan 26 versi migration, dengan versi terakhir yang tercatat:

- `20261223124703` — `universe_question_sync_cache`
- `20261223125137` — `universe_game_question_assignments`

Di folder `supabase/migrations` pada branch `main`, file yang berkaitan memakai versi berbeda:

- `20261223130000_universe_question_sync_cache.sql`
- `20261223140100_universe_game_question_assignments.sql`

Objek skema yang terkait sudah ditemukan di Production: `universe_question_packages`, `universe_questions`, `universe_question_sync_runs`, `universe_game_question_assignments`, dan fungsi `sync_universe_question_snapshot`.

**Keputusan:** jangan menganggap dua file source tersebut belum diterapkan hanya karena nomor versinya berbeda. Jangan menjalankan migration up tanpa rekonsiliasi ledger dan isi SQL. Objek sudah ada; cocokkan definisi, privilege, RLS, dan isi migration historis sebelum memilih strategi penyelarasan.

### 2. Migration source yang belum tercatat / belum tersedia di Production

Perbandingan ledger dan objek aktual menunjukkan gap berikut:

| Source migration | Bukti Production | Dampak |
|---|---|---|
| `20261223140000_unify_room_gameplay_without_qualification.sql` | `start_racing_room` masih memiliki `ready_count`, syarat semua pemain SIAP, `qualified_count`, dan cabang qualification/solo-best | Alur room Production belum sama dengan alur source |
| `20261224100000_add_admin_room_management.sql` | `racing_room_admin_events` dan `force_close_racing_room` belum ditemukan | Konsol force-close room belum dapat bekerja di Production |
| `20261224120000_make_room_ready_optional.sql` | definisi `start_racing_room` Production masih memiliki gate SIAP | SIAP belum opsional di Production |
| `20261224130000_add_room_presence_tracking_policy.sql` | policy INSERT Presence belum ditemukan pada `realtime.messages` | Badge online berbasis Presence belum dapat dipastikan bekerja di Production |

Migration source yang terkait fondasi question cache/assignment sudah memiliki objek Production, tetapi nomor versinya berbeda seperti dijelaskan di atas. Daftar migration dan definisi fungsi diperiksa dengan query baca-saja pada 24 Desember 2026.

### 3. Edge Functions Production

Fungsi aktif yang terbaca:

- `racing-lobby` v6
- `racing-game` v12
- `leaderboard` v8
- `admin-player-management` v9

Versi aktif ini belum membuktikan bahwa seluruh perilaku source terbaru sudah terpasang. Khususnya, admin room-list/force-close harus dirilis bersama migration admin-room; jangan mengaktifkan UI seolah backend Production sudah mendukungnya.

## Urutan rilis aman yang direkomendasikan

1. **Rekonsiliasi migration history** untuk dua migration question-cache/assignment yang nomor versinya berbeda. Cocokkan definisi objek, grants, RLS, fungsi, dan isi SQL historis; jangan membuat duplikasi versi secara membabi buta.
2. Siapkan urutan migration yang benar-benar belum ada: gameplay room tanpa qualification, admin room management, SIAP opsional, lalu policy Presence. Periksa dependensi dan hasil clean-reset CI sebelum perubahan Production.
3. Terapkan migration database sebagai satu batch terkontrol setelah gerbang rilis disetujui.
4. Deploy Edge Functions yang sesuai source setelah database siap: `racing-lobby`, `racing-game`, `leaderboard`, dan `admin-player-management` sesuai perubahan yang diperlukan.
5. Deploy UI Vercel Production setelah kontrak database/function siap. Jangan membuat Preview deployment.
6. Verifikasi dua akun/perangkat: room join/leave, SIAP opsional, start bersama, lima soal/BOOST/finish, online presence, admin force close, riwayat/ledger tetap utuh, serta visual desktop/mobile.

## Yang tidak boleh dilakukan

- Jangan apply migration atau deploy fungsi/UI secara parsial.
- Jangan menghapus attempt, ledger poin, atau histori room.
- Jangan menganggap CI clean-reset sebagai bukti Production telah diperbarui.
- Jangan menganggap tabel yang sudah ada berarti nomor migration ledger sudah sinkron.
- Jangan klaim Presence, force-close admin, atau alur room baru aktif di website sebelum verifikasi nyata.

## Status akhir

- [x] Production project sehat saat pemeriksaan.
- [x] Migration ledger dibaca.
- [x] Definisi `start_racing_room` Production diperiksa dan terbukti masih memakai gate lama.
- [x] Objek question cache/assignment dan ketidaksamaan nomor versi teridentifikasi.
- [x] Ketiadaan tabel/event admin room, fungsi force-close, dan policy INSERT Presence dikonfirmasi.
- [ ] Rekonsiliasi migration history.
- [ ] Persetujuan gerbang rilis.
- [ ] Apply migration, deploy Edge Functions, dan deploy Vercel Production secara terkoordinasi.
- [ ] E2E dua akun/perangkat dan visual desktop/mobile.

Audit ini menjadi dasar persiapan rilis berikutnya; tidak mengubah alur produk atau menambah layanan baru.


## Koreksi rekonsiliasi migration question-cache — 24 Desember 2026
- Pemeriksaan membandingkan `statements` yang tersimpan pada `supabase_migrations.schema_migrations` Production dengan isi file source. Kedua migration cocok byte-for-byte (`exactMatch=true`), termasuk seluruh SQL dan privilege.
- Karena itu, ketidaksamaan sebelumnya hanya pada timestamp/nama file, bukan isi migration. Dua file source telah diganti nama tanpa mengubah SQL agar cocok dengan ledger Production: `20261223124703_universe_question_sync_cache.sql` dan `20261223125137_universe_game_question_assignments.sql`.
- Kedua migration tersebut bukan gap dan tidak perlu dijalankan ulang. Setelah penyelarasan nama, gap migration aktual yang tersisa adalah `20261223140000_unify_room_gameplay_without_qualification.sql`, `20261224100000_add_admin_room_management.sql`, `20261224120000_make_room_ready_optional.sql`, dan `20261224130000_add_room_presence_tracking_policy.sql`.
- Production tidak diubah. Database Migration CI `51476736155`, Mini Universe CI `51476736211`, dan Code Archive `51476736057` dipicu untuk commit penyelarasan; hasil masih menunggu.
