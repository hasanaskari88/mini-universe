# Rekonsiliasi Production — 23 Desember 2026

## Status terbaru

- Repository sumber: `heins14/grisan-universe`, branch `main`.
- Empat migration tertunda telah diterapkan ke Supabase Production secara atomik dari isi file migration di `main`.
- Riwayat Supabase sekarang **22/22 migration**, versi terakhir `20261223040000`; empat timestamp asli repository tercatat persis.
- Edge Functions dari `main` telah dipasang dan aktif dengan JWT verification tetap aktif:
  - `admin-player-management` v6
  - `leaderboard` v7
  - `racing-game` v11
  - `racing-lobby` v5
- Verifikasi schema lulus: `racing_rooms.max_players` memiliki constraint 2–15; `grid_mode` tersedia; `racing_attempts` memiliki `room_id`, `attempt_type`, `grid_position`, dan `elapsed_ms`.
- RPC `create_racing_room`, `set_racing_room_grid_mode`, `start_racing_room`, `complete_racing_attempt`, `fail_racing_attempt`, dan `leave_racing_room` terdeteksi dengan signature yang diharapkan.

## Pemeriksaan keamanan room dan Realtime — 23 Desember 2026

Pemeriksaan SQL read-only pada Production mengonfirmasi:
- RLS aktif pada `racing_rooms`, `racing_room_players`, `racing_attempts`, dan `game_profiles`.
- Kebijakan SELECT pada `realtime.messages` memakai role `authenticated` dan memeriksa membership ke room yang sesuai dengan topic `racing-room:<room_id>`.
- Publication `supabase_realtime` tidak mempublikasikan seluruh tabel (`puballtables=false`).
- Pemeriksaan ini tidak membuktikan dua browser benar-benar dapat join, menerima event, dan terisolasi; E2E dua akun tetap wajib.

## Pelestarian data

- Room lama `DAP5R5` tetap ada, status `waiting`, kapasitas tersimpan 8, satu anggota.
- Seluruh 15 attempt lama tetap ada: 2 `completed` dan 13 `failed`.
- Migration tidak menghapus atau mengubah histori attempt lama. Kapasitas room lama tetap 8; default room baru adalah 15.

## Jalur deployment dan temuan otomatisasi

- Workflow GitHub Actions Production Migration memang tersedia, tetapi pemeriksaan run membuktikan secret repository `SUPABASE_ACCESS_TOKEN` belum tersedia. Karena itu workflow tersebut gagal sebelum menjalankan dry-run dan tidak mengubah database.
- Untuk tidak berhenti di situ, sinkronisasi dilakukan melalui koneksi Supabase langsung dengan satu transaksi SQL: isi empat file migration diterapkan dan versi asli dimasukkan ke `supabase_migrations.schema_migrations` dalam transaksi yang sama.
- Workflow GitHub dikembalikan menjadi manual agar tidak menghasilkan kegagalan otomatis saat migration berikutnya berubah. Untuk penggunaan CLI otomatis di masa depan, repository perlu diberi secret Supabase yang diperlukan.
- Tidak ada perubahan deployment Vercel pada tahap ini. Source aplikasi yang sudah live sama dengan source aplikasi di `main`; commit sesudahnya hanya menyentuh workflow, dokumentasi, dan metadata arsip. Deployment Production baru dilakukan jika ada perubahan aplikasi yang memang perlu dirilis.

## Yang masih harus diuji

- CI lokal telah memvalidasi seluruh 22 migration pada database disposable.
- Schema, migration history, RPC, Edge Function deployment, dan pelestarian data Production telah diverifikasi.
- Pengujian end-to-end dua pemain (dua sesi login/perangkat), countdown bersama, jawaban/BOOST, reconnect, dan hasil akhir belum dapat diklaim lulus dari pemeriksaan server saja. Itu adalah gerbang uji fungsional terakhir sebelum menyatakan multiplayer siap digunakan.

## Pengendalian deployment

- Branch kerja tunggal adalah `main`; branch audit tidak dilanjutkan.
- Git-triggered Vercel deployment tetap dinonaktifkan melalui `vercel.json` agar commit dokumentasi/arsip tidak menghabiskan kuota.
- Code Archive #14 SUCCESS dari source commit `5503dc541e165ca788276289353c155717bc84e6`: [artefak arsip](https://github.com/heins14/grisan-universe/actions/runs/51273841426). Perubahan dokumentasi berikutnya akan menghasilkan arsip berikutnya.
