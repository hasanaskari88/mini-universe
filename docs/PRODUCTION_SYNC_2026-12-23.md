# Rekonsiliasi Production — 23 Desember 2026

## Ringkasan
- Repository utama: `heins14/grisan-universe`, branch `main`.
- Source main yang diverifikasi: `1a558253a3851a8ec0fdfa69d3462c6f17a74303`.
- Production Vercel terakhir: **READY**, deployment `dpl_7akac8EcZhE8BmzagyELomDmDnS5`, source SHA sama dengan main di atas.
- Migration CI #4 sukses menjalankan seluruh migration dari database kosong pada Supabase lokal disposable. [Run #4](https://github.com/heins14/grisan-universe/actions/runs/51259719742).
- Main CI #457 dan Supabase Functions CI #32 sukses. Code Archive #6 sukses membuat HTML dari main.
- **Production database dan Edge Functions belum selaras dengan source main.** Jangan menganggap multiplayer room 15 pemain siap dipakai hanya karena Vercel READY.

## Perbandingan schema Production dan repository
| Bagian | Production saat diperiksa | Repository main |
|---|---|---|
| Riwayat migration | 18 versi, terakhir `20261222125801` | 22 file migration |
| Migration tertunda | 4 migration | `20261223010000`, `20261223023000`, `20261223030000`, `20261223040000` |
| Kapasitas room | default 8; constraint 2–8 | default 15; constraint 2–15 |
| `racing_attempts` | belum ada `room_id`, `attempt_type`, `grid_position`, `elapsed_ms` | keempat kolom tersedia setelah migration |
| Grid room | belum ada `grid_mode` | qualification / solo_best / random |
| Edge Functions | `admin-player-management` v5; `racing-lobby` v4; `racing-game` v10; `leaderboard` v6 | source terbaru sudah ada di main dan lolos Deno type-check |

## Data Production yang dipertahankan
- Satu room berstatus `waiting`, kapasitas tersimpan 8, satu anggota.
- Terdapat 15 attempt: 13 failed dan 2 completed.
- Tidak ada data Production yang diubah pada pemeriksaan ini.
- Migration kapasitas mengubah default/constraint untuk room baru; nilai room lama tetap 8. Migration attempt menambah kolom dan mempertahankan histori attempt lama.

## Urutan rilis yang aman
1. Migration CI lokal harus lulus — sudah lulus pada run #4.
2. Cocokkan kembali 18 versi migration Production dengan file repository sebelum perubahan live.
3. Terapkan empat migration pending memakai jalur Supabase CLI yang mempertahankan version timestamp repository. Jangan mengganti dengan SQL manual yang membuat migration history berbeda.
4. Verifikasi kolom, constraint, RPC, index, RLS/grants, serta room dan attempt lama tetap ada.
5. Deploy Edge Functions dari main dengan JWT verification tetap aktif.
6. Verifikasi fungsi dan kontrak room dari dua akun.
7. Baru lakukan satu Production deployment Vercel dari main dan uji alur Login → Lounge → Room → Circuit → hasil.

## Pengendalian deployment
- Git-triggered deployment untuk `main` dinonaktifkan sementara pada `vercel.json` agar commit dokumentasi/CI tidak otomatis menghabiskan kuota.
- Source of truth tetap `main`. Production hanya diperbarui secara eksplisit setelah migration dan Edge Functions selaras.
- Tidak ada preview deployment branch audit.
- Jangan mengubah atau menghapus room/attempt lama untuk mempercepat rilis.
