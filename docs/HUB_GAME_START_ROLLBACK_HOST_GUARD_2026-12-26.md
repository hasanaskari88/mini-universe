# Batch #103 — Pengaman rollback start Hub Game (26 Desember 2026)

## Temuan
Audit lanjutan setelah Batch #102 menemukan ketidakkonsistenan pada jalur kegagalan broadcast `game_start` untuk Hub Game. Update awal sudah mengunci `room_id`, status `waiting`, dan `host_player_id`, tetapi rollback setelah broadcast gagal hanya mengunci `room_id`, status `starting`, dan `active_match_id`. Jika host berpindah selama proses pengiriman, respons gagal dari host lama masih dapat mengembalikan room ke `waiting`.

## Perbaikan
- Rollback Hub Game kini juga mensyaratkan `host_player_id = userId`, sama seperti pengaman rollback Misi Pulau pada Batch #102.
- Regression test baru memastikan rollback mengikat room, status, match ID, dan host awal secara bersamaan.
- Tidak mengubah alur permainan, jumlah pemain, countdown, sistem poin, skema database, migration, RPC, Auth, RLS, atau frontend.

## Verifikasi dan rilis
- Batch ini hanya memerlukan perubahan Supabase Edge Function `racing-lobby` dan regression test.
- Jalankan game/room regression suite, Content Pack tests/validation, TypeScript, Production build, dan Supabase Functions Deno checks sebelum merge.
- Deploy Edge Function hanya setelah seluruh CI PR dan Main sukses; verifikasi source Production setelah deploy.
- Tidak perlu Vercel deploy karena frontend tidak berubah.
- E2E dua akun/perangkat, kegagalan broadcast nyata, dan host handoff bersamaan tetap pending; tidak diklaim lulus.
- Catat nomor PR/commit, CI, versi Edge Function, dan Code Archive pada arsip induk setelah rilis.
