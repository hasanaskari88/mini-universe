# Batch #104 — Guard aktivasi room Circuit terhadap perubahan status bersamaan

## Temuan
Handler `activate_room` membaca room pada status `starting`, lalu melakukan conditional update `starting → racing`. Bila pemain lain menyelesaikan/meninggalkan room sehingga status berubah menjadi `finished` di antara dua operasi tersebut, update mengubah nol baris. Handler sebelumnya hanya memeriksa error SQL, lalu tetap menjawab `activated: true`. Hal ini dapat membuat browser memulai balapan lokal walaupun status room di server sudah berubah.

## Perbaikan
- Setelah conditional update, handler sekarang memeriksa bahwa satu baris benar-benar berubah.
- Jika tidak ada baris yang berubah, handler mengembalikan HTTP 409 dengan pesan bahwa room sudah berubah/selesai; klien tidak akan menganggap aktivasi berhasil.
- Regression test mengunci urutan dan hasil cabang sukses/gagal.
- Tidak mengubah alur game, aturan countdown, schema/migration/RPC, Auth/RLS, sistem poin, atau frontend.

## Verifikasi dan rilis
- PR dan Main CI wajib lulus: game/room regressions, Content Pack tests/validation, TypeScript, Production build, dan Supabase Functions Deno checks.
- Deploy hanya Supabase Edge Function `racing-game` setelah CI lulus; verifikasi source Production pascadeploy.
- Tidak perlu Vercel deploy karena frontend tidak berubah.
- E2E dua akun/perangkat dan simulasi balapan berakhir tepat saat aktivasi tetap pending dan tidak diklaim lulus.


## Hasil akhir batch
- PR #104 merged ke `main`: commit `ca10b3cab218089fe11c7f133dcd5c41cc3243b2`; PR Mini Universe CI #51918617054 SUCCESS dan Supabase Functions CI #51918617038 SUCCESS. Main Mini Universe CI #51918705949 SUCCESS dan Supabase Functions CI #51918705922 SUCCESS.
- Main CI meliputi 237 game/room regression tests (semua lulus), Content Pack tests/validation, TypeScript, Production build, serta Deno checks untuk Edge Functions.
- Supabase Production Edge Function `racing-game` ACTIVE v25. Source pascadeploy diverifikasi memuat pemeriksaan `!updated` dan mengembalikan 409. Bundle SHA-256 `3a0f710d9d0a9fc3d95faf4b1e1c10378dea70a54134e2f6e0210d74710bbbf1`.
- Code Archive awal untuk commit merge: run #51918705901 SUCCESS, artifact `17899464750`, 765.007 byte, SHA-256 `64eb54c301a1893f178c473fca7e3d581ec68d2ac50ddd22887dd41891d74025`, retensi sampai 26 Maret 2027. Arsip final dokumentasi setelah deployment akan dibuat pada commit berikutnya.
- Tidak ada perubahan schema/migration/RPC/Auth/RLS/data, frontend, atau gameplay. Tidak ada Vercel deploy. E2E dua akun/perangkat dan simulasi race condition secara live tetap pending; tidak diklaim lulus.
