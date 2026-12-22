# Rekonsiliasi Status Repository, CI, dan Production — 22 Desember 2026

## Snapshot sumber
- Repository: `heins14/grisan-universe`.
- Branch: `main`.
- HEAD: `ecde0f2347fe99da21ea7fcf2d68db0295f543d4` — `docs(project): reconcile current avatar editor release status`.
- Parent: `c469e3d22468895e89c10d3783a8cc4eb9282c82`.
- Working tree GitHub: source dan dokumentasi berada pada commit yang sama; commit HEAD ini dokumentasi saja.

## CI
- GitHub Actions #348 untuk `c469e3d`: **SUCCESS**.
- Pemeriksaan: `npm run typecheck` dan `npm run build`.
- Commit `ecde0f2` sesudahnya hanya mengubah dokumentasi; workflow mengabaikan `docs/**` dan README sehingga tidak ada run source terpisah untuk HEAD.
- CI tidak membuktikan uji browser, dua akun, Deno Edge Functions, SQL migration, mobile, atau load test.
- Tree tidak memiliki `package-lock.json`; workflow masih memakai `npm install`.

## Deployment
- Vercel project: `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`.
- Production READY terakhir yang tercatat: `dpl_FyKmppx4qTVHMmxDLhaszuEjjm5p`, source commit `9d500eca85778824dc6c3105124a4dd3eae3b6f1`.
- Commit itu memuat editor avatar dan CSS, tetapi **belum** memuat fallback WebGL pada `c469e3d` maupun arsip `ecde0f2`.
- Percobaan deployment manual untuk source lebih baru sebelumnya ditolak HTTP 402 karena batas penggunaan Vercel. Ini bukan kegagalan source build.
- Jangan mengklaim fallback WebGL sudah live sampai deployment READY dengan SHA yang sesuai telah diperiksa.

## Alur produk yang dipertahankan
Login → Lounge/room → Grisan Circuit solo dengan rival AI → lima soal server → BOOST → finish/hasil → leaderboard.
Room/ready bukan multiplayer race. CBT read-only belum terintegrasi. Target 20–100 pemain belum diuji.

## Status modul
- Login/profile/admin: implementasi tersedia; browser dan role test belum selesai.
- Avatar editor: implementasi tersedia; preview WebGL fallback ada; simpan/muat ulang dan kecocokan visual preview/Lounge belum diuji.
- Room/lobby/chat: server-side flow tersedia; dua akun, private Realtime, dan chat belum diuji end-to-end.
- Racing: lima soal, BOOST, AI lokal, dan atomic completion ada di kode; gameplay penuh belum diuji browser.
- Leaderboard: query dan total lima soal diselaraskan; hasil aktual belum diverifikasi lewat sesi nyata.

## Temuan audit statis
1. Preview avatar dan Lounge menggunakan pembentuk geometri berbeda; konfigurasi inti serupa tetapi tampilan belum dijamin identik.
2. Preset `avatar_key` dan kontrol konfigurasi belum sepenuhnya satu state visual; preset memengaruhi aksen/fallback sedangkan JSONB mengatur sebagian besar tampilan.
3. CI tidak reproducible sepenuhnya tanpa lockfile dan belum menguji Edge Functions/migrations/E2E.
4. Error refresh room perlu diuji agar kegagalan layanan tidak disalahartikan sebagai daftar room kosong.
5. Realtime public access dan Leaked Password Protection perlu verifikasi dashboard.

## Urutan kerja berikutnya
1. Putuskan apakah penyatuan renderer avatar/preset perlu diperbaiki sekarang atau cukup dicatat sebagai batas.
2. Jangan mulai multiplayer kart/CBT integration sebelum uji fondasi.
3. Lakukan satu batch final docs/source dan satu Production deployment saat kuota tersedia.
4. Cocokkan SHA Production, lalu uji checklist manual pada `TESTING.md`.
5. Perbarui arsip dengan hasil faktual, bukan asumsi.
