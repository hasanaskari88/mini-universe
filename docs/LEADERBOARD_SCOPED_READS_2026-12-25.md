# Optimasi Hall of Fame per kelas dan sekolah — 25 Desember 2026

## Tujuan
Mengurangi pembacaan data yang tidak relevan ketika pemain memilih lingkup klasemen kelas atau sekolah, tanpa mengubah hasil ranking atau aturan permainan.

## Perubahan
- Global: perilaku tetap membaca semua profil pemain dan seluruh data season aktif yang dibutuhkan. Ranking global, poin total, dan posisi pribadi tetap akurat.
- Kelas: server mengambil kelas akun yang sedang login terlebih dahulu, lalu hanya membaca profil pemain pada kelas itu.
- Sekolah: server mengambil kelas milik akun untuk mengetahui sekolahnya, mengambil kelas-kelas pada sekolah tersebut, lalu hanya membaca profil pemain pada kelas-kelas itu.
- player_point_events, racing_attempts, dan misi_pulau_records pada scope kelas/sekolah difilter berdasarkan ID peserta yang relevan.
- ID peserta diproses dalam kelompok 100 untuk menjaga ukuran query; halaman hasil tetap dibaca per 1.000 baris sehingga tidak terkena batas respons PostgREST.
- Aturan agregasi poin, best racing result, best time Misi Pulau, tie-break, myRank/myPoints, dan top 7 Lounge tidak berubah.
- Helper supabase/functions/leaderboard/leaderboard-query.mjs dan regression tests scripts/leaderboard-query.test.mjs ditambahkan ke suite test:games.

## Batas perubahan
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, data poin, dependency, UI, atau alur gameplay.
- Fungsi leaderboard hanya memfilter pembacaan sesuai lingkup klasemen yang dipilih.
- Misi Pulau tetap dibekukan; tidak mengubah gameplay atau aturan pencatatan hasilnya.

## CI, deploy, dan arsip
- PR #25 merged; runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10.
- PR Mini Universe CI #920 (run 51680871430) SUCCESS: Content Pack tests, 117 game/protocol/regression tests termasuk tes leaderboard baru, validator, TypeScript, Production build.
- PR Supabase Functions CI #134 (run 51680871451) SUCCESS; Deno type-check seluruh Edge Functions termasuk leaderboard.
- Main Mini Universe CI #921 (run 51681013505) SUCCESS.
- Main Supabase Functions CI #135 (run 51681013436) SUCCESS.
- Supabase Production Edge Function leaderboard ACTIVE versi 12, verify_jwt=true; deploy hanya mengubah fungsi tersebut, tanpa migration/schema.
- Vercel Production READY: deployment dpl_J5bHgxfCW5zcVABpz6XMy1uP8UYr, source commit cocok dengan runtime main; alias https://mini-universe.vercel.app aktif, aliasError null.
- Smoke check /login HTTP 200 dan root memuat konten Lounge. Ini bukan pengujian ranking dengan akun terautentikasi.
- Code Archive #1387 SUCCESS: run 51681013440, artifact 17806722296, 599,710 bytes, SHA-256 6e433c0aa3a675f734825e95e4f058d4840dbe6b55b1eb2149d0a3db72c8f57a, source runtime commit 7bbfb52539f2b71dee55989214669d0056bf2a10, retensi sampai 24 Maret 2027.

## Verifikasi yang masih menunggu
- Ranking global/kelas/sekolah dibandingkan dengan akun nyata yang memiliki data lintas kelas/sekolah.
- Tampilan visual dan perubahan lingkup pada browser nyata, termasuk akun tanpa kelas.
- E2E terautentikasi belum dilakukan; CI, type-check, build, dan HTTP smoke check bukan bukti E2E.