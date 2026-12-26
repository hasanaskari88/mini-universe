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

## Hasil rilis dan verifikasi — 26 Desember 2026
- Batch penguncian status game digabung melalui PR #62, commit `970044f3290b0527218ac9aa056af616376a7b57`. PR CI #51872417276 dan #51872417318 SUCCESS; Main CI #51872529943 dan #51872530014 SUCCESS.
- Batch penyempurnaan label solo digabung melalui PR #63, commit `8d451f02b0331013faead890f0db622a0e2e41a8`. PR CI #51872953626 dan Main CI #51873034202 SUCCESS: game regressions, Content Pack tests/validation, TypeScript, dan Production build lulus.
- Supabase Edge Functions `racing-game` ACTIVE versi 20 dan `racing-lobby` ACTIVE versi 11. Source kedua fungsi dan shared helper diverifikasi sama dengan `main`; `verify_jwt=false` dipertahankan sesuai konfigurasi lama, sementara handler tetap memvalidasi sesi dan profil.
- Vercel Production deployment `dpl_EkCUymsjyrwAHf44BKv8vtwRRGH7` READY pada commit `8d451f02b0331013faead890f0db622a0e2e41a8`; alias `https://mini-universe.vercel.app` aktif.
- Smoke checks: homepage, `/lounge`, `/racing`, dan `/login` HTTP 200. HTML `/lounge` menampilkan Misi Pulau sebagai pilihan aktif, Circuit `SEGERA HADIR`, serta label BALAPAN SOLO `SEGERA HADIR` tanpa link `/racing`.
- Runtime error scan 1 jam: tidak ada runtime errors.
- Code Archive terbaru run #51873034269, artifact `17883060114`, ukuran 697.445 byte, SHA-256 `a36750584e8749d65a58759b59500ca04b5cdccbe2f9effb1d2d1c617299aba1`, retensi sampai 26 Maret 2027.
- Tidak ada Vercel redeploy untuk perubahan Edge Function sebelumnya selain deployment frontend yang dicatat; tidak ada DB/schema/RLS/Auth/grants/RPC/data/secret/dependency changes. Circuit tetap `is_active=false`; Misi Pulau tetap aktif.
- Batas verifikasi: belum menjalankan browser E2E login sebagai pemain, create/join room dengan dua akun, atau race dua perangkat. Smoke checks dan CI bukan pengganti E2E tersebut.
