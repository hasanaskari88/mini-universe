# Deployment Grisan Universe

Diperbarui: 23 Desember 2026.

## Status integrasi terbaru — main
- Main HEAD: `1a558253a3851a8ec0fdfa69d3462c6f17a74303`.
- Production Vercel READY: `dpl_7akac8EcZhE8BmzagyELomDmDnS5`, source SHA cocok dengan main.
- Main CI #457, Supabase Functions CI #32, Database Migration CI #4, dan Code Archive #6 SUCCESS.
- Production DB belum sinkron: 18 migration live, empat migration baru pending, kapasitas room masih 8, Edge Functions belum pada source terbaru.
- Git auto-deploy main dijeda melalui `vercel.json`; setelah backend siap, buat satu Production deployment eksplisit dari main.
- Detail: [PRODUCTION_SYNC_2026-12-23](PRODUCTION_SYNC_2026-12-23.md).
- PR #3 sudah digabung; merge commit `426e57d380097ebec8f82a88cb04b343ab9f74c1`.
- Main CI #453 SUCCESS untuk typecheck dan production build; Supabase Functions CI #31 SUCCESS untuk Deno type-check.
- Code Archive HTML berhasil dibuat dari main pada workflow run #5.
- Migration CI sekarang diarahkan ke push `main` (sebelumnya hanya push branch audit). Hasil run main masih harus diperiksa.
- **Belum ada deployment Production untuk paket multiplayer terbaru.** Database Production belum menerima migration room/grid terbaru dan Edge Functions Production belum dipastikan selaras.
- Jangan menjalankan migration Production atau deploy Edge Functions sampai migration CI main lulus dan schema live/migration history diverifikasi.


## Target
- GitHub: `heins14/grisan-universe`, branch `main`.
- Vercel project: `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`.
- Supabase: `zkafqrtlobkelyaprncx`, region Singapore.

## Baseline sebelum batch lobby
- Commit: `01fc6139e7c8733b7ea871f24c70eaae1490e8b9`.
- Deployment: `dpl_DomnmNfngxcoMhyyrcfkEdVGen4p`, status READY.
- GitHub Actions run #322: TypeScript check dan production build SUCCESS.
- Supabase `racing-game` versi 8 ACTIVE.

## Rilis fondasi room — 22 Desember 2026
- Commit kode: `80c94074579c0dd6781ba501984cabf48c08e208`.
- GitHub Actions run #331: SUCCESS.
- Supabase migration `20261222041658_harden_room_lifecycle_and_server_broadcasts` diterapkan.
- Supabase Edge Function `racing-lobby` v2 ACTIVE; kemudian v3 memperbaiki propagasi error query.
- Uji dua akun, perangkat mobile, private Realtime setting, dan chat dua arah tetap pending.

## Rilis integritas racing dan visual — 22 Desember 2026
- Source commit `ef70cc35f7ec45c5f1e2c4261ad984650a94cf20`: GitHub Actions #339 SUCCESS.
- Commit dokumentasi terakhir `3b1954ec08937d55c7eacfd0b0e0e7efc1535b65`.
- Vercel Production deployment `dpl_FpY5Jef1BPWHup5bewTfYyh5uWym`: **READY**.
- Alias: `grisan-universe-heins14-6684.vercel.app`, `grisan-universe-git-main-heins14-6684.vercel.app`, dan `mini-universe.vercel.app`.
- Source SHA deployment cocok dengan commit dokumentasi terakhir.
- Perubahan mencakup finalisasi attempt/reward atomik, penyamaan lima soal, perbaikan error room query, karakter 3D lounge berdasar avatar_key, dan detail kart/pembalap.
- Run #339 menguji source commit sebelum commit docs terakhir; tidak ada workflow push terpisah untuk commit docs terakhir. Docs-only change tidak mengubah source TypeScript, tetapi jangan menyebut commit terakhir punya CI run sendiri.

## Prosedur rilis
1. Semua perubahan dikembangkan dan diarsipkan langsung di `main`.
2. Jalankan CI aplikasi, Edge Functions, dan seluruh migration lokal.
3. Cocokkan migration history Production; terapkan migration melalui jalur yang mempertahankan timestamp versi.
4. Verifikasi schema, data lama, RLS/grants, RPC, dan index.
5. Deploy Edge Functions dari main dengan JWT verification aktif.
6. Lakukan satu Production deployment eksplisit dari main setelah backend selaras.
7. Cocokkan source SHA dan jalankan uji browser; catat hasil serta tes yang belum dilakukan.


## Kuota
Project berada pada Vercel Hobby. Hindari commit kecil, preview, atau deployment manual. Rilis berikutnya harus satu deployment yang memang diperlukan.

## Batas verifikasi
Status READY hanya membuktikan build/deploy Vercel. CI membuktikan pemeriksaan yang ada di workflow. Uji browser desktop/ponsel, dua sesi pemain, gameplay end-to-end, private Realtime isolation, dan frame rate harus dicatat terpisah.


## Rekonsiliasi avatar editor — 22 Desember 2026
- HEAD repository: `ecde0f2347fe99da21ea7fcf2d68db0295f543d4`; CI #348 SUCCESS untuk source commit `c469e3d22468895e89c10d3783a8cc4eb9282c82`.
- Editor avatar 3D dan CSS telah termasuk dalam Production READY `dpl_FyKmppx4qTVHMmxDLhaszuEjjm5p` pada source `9d500ec`.
- Fallback WebGL `c469e3d` dan docs reconciliation `ecde0f2` belum ada pada deployment READY tersebut.
- Percobaan deployment source lebih baru ditolak dengan HTTP 402 (batas penggunaan deployment). Tunggu slot Vercel tersedia; jangan membuat deployment manual berulang.
- Sebelum menandai rilis selesai, periksa deployment READY dan cocokkan source SHA dengan commit `main`. Setelah itu lakukan uji browser editor avatar dan alur utama.


## Hasil deployment setelah rekonsiliasi arsip — 22 Desember 2026
- Vercel Production deployment: `dpl_CwEzQg4MDnHjFABDmnTu5zQErNUn` — **READY**.
- Source SHA: `c96e168f2a7c400e44deb1b3d85db894d2872189`, branch `main`.
- Alias aktif: `https://grisan-universe-heins14-6684.vercel.app`, `https://mini-universe.vercel.app`.
- Deployment ini memuat fallback WebGL editor avatar dan dokumen audit/reconciliation yang telah disatukan.
- Ini membuktikan build/deployment berhasil, bukan uji browser atau fitur end-to-end. Lanjutkan checklist manual pada `TESTING.md`.


## Rekonsiliasi audit — 22 Desember 2026
- Audit source branch main pada HEAD `a883cd6be100938ccd6450005dc7a308eb6add11`; audit report dan migration map ada pada docs.
- CI #354 SUCCESS untuk source code commit `c27d0374775fc30b9ad905d602521ab1e5dea04d`; pemeriksaan hanya typecheck dan production build. Docs-only commits tidak memicu workflow karena paths-ignore.
- Tidak ada package-lock.json; workflow memakai npm install. Edge Function Deno checks, migration checks dan browser E2E belum ada.
- Sebelum deploy berikutnya, selesaikan migration reconciliation dan database default/privilege batch. Jangan menjalankan db push sebelum file versions cocok dengan migration history live.
- Branch audit `audit/comprehensive-2026-12-22` menyimpan dokumentasi audit; branch ini tidak dimaksudkan untuk Production deploy. Gabungkan perubahan kode dan dokumen dalam satu release setelah seluruh checklist lolos.
- Production READY/CI success tidak membuktikan avatar, HUD, room, dan racing sudah diuji browser.
\n\n## Batch 0 database-only — 22 Desember 2026\n- Migration forward-only `20261222124702_fix_avatar_defaults_and_game_profile_privileges` telah diterapkan ke Supabase live dan diverifikasi.\n- Rekonsiliasi 17 nama/versi migration disimpan pada branch `audit/comprehensive-2026-12-22`; tidak ada kode aplikasi yang diubah atau deployment Vercel baru pada batch ini.\n- Jangan menganggap perubahan database ini sebagai rilis UI; uji provisioning admin dan edit profil browser tetap diperlukan. Gabungkan branch audit bersama batch aplikasi berikutnya agar tidak memicu deployment kecil berulang.

## Batch 1 Avatar Studio — belum dirilis
- Perubahan kode Avatar Studio dan thumbnail ada di branch `audit/comprehensive-2026-12-22`.
- Belum menjalankan CI/build/browser test; tidak ada deployment Vercel dari Batch 0 atau Batch 1.
- Jangan merge/deploy hanya untuk fitur avatar ini sebelum pemeriksaan typecheck/build, visual, simpan/muat ulang, dua akun, dan desktop/ponsel dilakukan. Gabungkan dengan Batch 2/3 dalam satu rilis jika tidak ada kebutuhan hotfix.

## Pemeriksaan Batch 1 — 22 Desember 2026
- GitHub Actions #355 SUCCESS (TypeScript check + production build) pada branch audit.
- Vercel list deployments untuk branch audit mengembalikan 0 record; tidak ada preview atau production deployment yang terbuat.
- Rilis tetap ditahan sampai inspeksi browser dan integrasi batch berikutnya selesai.

## Batch 2 — Supabase Edge Function
- Migration `20261222125801_stabilize_racing_attempts_and_question_timing` telah diterapkan.
- Edge Function `racing-game` v10 telah di-deploy ke Supabase dengan JWT verification tetap aktif.
- Perubahan UI/scene dan dokumentasi ada di branch audit; belum ada deployment Vercel untuk branch audit.

## CI Batch 2
- GitHub Actions #362 SUCCESS untuk TypeScript check dan production build.
- Supabase Edge Function racing-game v10 sudah aktif dengan verify_jwt=true.
- Vercel branch audit tetap 0 deployment; tidak ada preview maupun production deploy.

## Verifikasi akhir Batch 2
- GitHub Actions #363 SUCCESS untuk TypeScript check dan production build.
- Vercel branch audit tetap 0 deployment; Production alias tidak diubah.
