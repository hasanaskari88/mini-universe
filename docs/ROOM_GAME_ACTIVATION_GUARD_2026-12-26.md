# Penguncian aktivasi game room — 26 Desember 2026

## Temuan audit
- Snapshot Production `universe_games`: `misi-pulau` aktif, `grisan-circuit` nonaktif.
- Katalog room frontend dan allowlist Edge Function sebelumnya masih menandai Circuit sebagai selectable. Beberapa action Edge Function juga belum memeriksa `universe_games.is_active`, sehingga UI/database status dan backend launch guard tidak konsisten.
- RPC `create_racing_room` dan `join_racing_room` hanya dapat dieksekusi oleh `service_role`; anon dan authenticated tidak memiliki EXECUTE. Karena itu guard dipasang pada Edge Function tepercaya, tanpa mengubah grant/RPC.

## Perbaikan
- `racing-game` kini memeriksa `grisan-circuit.is_active` sebelum start solo dan start room. Query error ditolak dengan 503; status nonaktif ditolak dengan 409.
- Action `activate_room`, `answer`, dan `fail` sengaja tidak memeriksa flag aktif: countdown/attempt yang sudah dibuat sebelum game dinonaktifkan tetap dapat berjalan, diselesaikan, atau ditutup agar riwayatnya tidak tertinggal.
- `racing-lobby` memeriksa status aktif sebelum create room, join room, dan start Misi Pulau. Misi Pulau tetap bisa digunakan karena status Production-nya aktif.
- Daftar room menyaring slug yang tidak selectable. Circuit dinonaktifkan di katalog room; pilihan awal otomatis memakai game aktif pertama (Misi Pulau). Tautan BALAPAN SOLO juga berubah menjadi label non-link “SEGERA HADIR” saat Circuit nonaktif.
- Allowlist Edge Function dan katalog statis tetap diuji agar tidak berbeda.

## Pengujian
- Regression tests memeriksa semua jalur start/activate, fail-closed behavior, tetap mengizinkan answer/finish attempt yang sudah berjalan, create/join/start Misi Pulau, penyaringan room, serta default pilihan game aktif.
- `npm run test:games`, Content Pack tests/validation, TypeScript, Production build, dan Supabase Functions Deno checks wajib lulus pada PR dan main.
- E2E browser dan dua perangkat tetap terpisah; tidak diklaim lulus oleh tes kode.

## Batas
Tidak ada migration, SQL tulis, perubahan schema/RLS/Auth/grants/RPC, perubahan data game, secrets, dependency, atau penghapusan riwayat. Circuit tetap nonaktif sampai siap dan diaktifkan secara terencana; Misi Pulau tidak dinonaktifkan. Perubahan frontend membutuhkan Vercel Production deployment setelah CI lulus.
