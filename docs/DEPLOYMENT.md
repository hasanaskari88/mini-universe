# Deployment Grisan Universe

Diperbarui: 22 Desember 2026.

## Target
- GitHub: `heins14/grisan-universe`, branch `main`.
- Vercel project: `prj_hq9ApEPnMmDvI8kdHw3ruCLTXGSG`.
- Supabase: `zkafqrtlobkelyaprncx`, region Singapore.

## Baseline Production sebelum batch lobby
- Commit: `01fc6139e7c8733b7ea871f24c70eaae1490e8b9`.
- Deployment: `dpl_DomnmNfngxcoMhyyrcfkEdVGen4p`, status READY.
- Alias utama: `grisan-universe-heins14-6684.vercel.app`.
- GitHub Actions run #322: TypeScript check dan production build SUCCESS.
- Supabase `racing-game` versi 8 ACTIVE.

## Prosedur rilis
1. Siapkan kode, migration, Edge Function, types, dan dokumentasi dalam satu batch.
2. Terapkan migration additive dan verifikasi tabel, RLS, grants, RPC, dan advisor.
3. Deploy Edge Function dengan JWT verification.
4. Commit sekali ke `main`; push memicu satu Vercel Production deployment.
5. Periksa GitHub Actions sampai selesai dan cocokkan source SHA Vercel dengan commit.
6. Catat hasil serta tes yang belum dilakukan pada Issue #2.

## Kuota
Project berada pada Vercel Hobby. Audit terakhir sebelum batch lobby menunjukkan 67 deployment dalam jendela 24 jam yang diminta. Jangan membuat commit kecil, preview, atau deployment manual. Rilis batch berikutnya harus satu deployment yang memang diperlukan.

## Batas verifikasi
Status READY hanya membuktikan build/deploy Vercel. Uji browser desktop/ponsel, dua sesi pemain, dan gameplay end-to-end harus dicatat terpisah.


## Rilis fondasi room — 22 Desember 2026
- Commit kode terakhir: 80c94074579c0dd6781ba501984cabf48c08e208.
- GitHub Actions run #331: SUCCESS (TypeScript check + production build).
- Vercel Production: dpl_BoWe8n68LDsQrHxsXJpe5inwxRM6, READY; alias utama grisan-universe-heins14-6684.vercel.app.
- Supabase migration: 20261222041658_harden_room_lifecycle_and_server_broadcasts, applied and verified.
- Supabase Edge Function racing-lobby: version 2 ACTIVE, verify_jwt=true.
- Deployment READY bukan bukti end-to-end. Uji dua akun, perangkat mobile, Realtime private setting, dan chat dua arah tetap pending.
- Commit b62edca sempat gagal build karena referensi messageId; perbaikannya masuk pada 80c940 dan build final berhasil.
