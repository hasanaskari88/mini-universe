# Batch #44 — ketahanan penyimpanan hasil per petualangan Misi Pulau

Tanggal: 25 Desember 2026

## Tujuan
Memastikan setiap hasil solo Misi Pulau tersimpan untuk run yang benar, termasuk ketika permintaan simpan run sebelumnya masih berlangsung saat run baru sudah selesai.

## Temuan
Callback `saveResult` memakai satu lock in-flight. Jika run A sedang menunggu RPC, lalu run B selesai, pemanggilan B akan berhenti karena lock aktif. Sebelumnya tidak ada antrean untuk mencoba kembali B setelah A selesai. Respons gagal A juga dapat menampilkan pesan error pada layar B.

## Perbaikan
- Menambah helper murni `shouldQueueMissionResultSave` untuk mendeteksi run terbaru yang sudah menang, berbeda dari run yang sedang disimpan dan belum tersimpan.
- Setelah RPC run lama selesai, callback memeriksa apakah ada run baru yang sudah menang dan menjadwalkan satu penyimpanan berikutnya.
- Error hanya ditampilkan jika run yang gagal masih merupakan run aktif; respons lama tidak mengotori UI run baru.
- Respons sukses tetap hanya mengubah indikator UI jika matchId masih sama.
- RPC tetap idempotent dengan `p_run_id` yang sama. Tidak ada retry loop tanpa batas: kegagalan run aktif tetap menampilkan kontrol COBA SIMPAN LAGI.

## Pengujian regresi
- Helper diuji untuk run baru yang menunggu, run sama, run yang sudah tersimpan, status belum menang, dan input null.
- Test source memastikan error stale ditahan dan pending run dikuras setelah lock dibuka.
- Seluruh `npm run test:games`, Content Pack tests/validation, TypeScript, Production build, serta Supabase Functions CI wajib lulus.

## Batas perubahan
- Hanya jalur penyimpanan hasil solo di browser dan helper/test terkait.
- Tidak mengubah mode room, rumus poin, aturan finish, checkpoint, jumlah RPC normal, payload RPC, database, migration, RLS, Auth, Edge Function, Realtime, atau dependency.
- Tidak ada perubahan bank soal TKA/SSO.

## Rilis
Menunggu PR CI dan Main CI. Production deployment hanya dilakukan setelah seluruh gerbang CI lulus. Browser E2E dan dua akun/perangkat tetap dicatat terpisah; tidak diklaim lulus oleh unit/regression tests.
