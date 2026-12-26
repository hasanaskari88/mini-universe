# Batch #103 — Pengaman rollback start Hub Game (26 Desember 2026)

## Temuan
Audit lanjutan setelah Batch #102 menemukan ketidakkonsistenan pada jalur kegagalan broadcast `game_start` untuk Hub Game. Update awal sudah mengunci `room_id`, status `waiting`, dan `host_player_id`, tetapi rollback setelah broadcast gagal hanya mengunci `room_id`, status `starting`, dan `active_match_id`. Jika host berpindah selama proses pengiriman, respons gagal dari host lama masih dapat mengembalikan room ke `waiting`.

## Perbaikan
- Rollback Hub Game kini juga mensyaratkan `host_player_id = userId`, sama seperti pengaman rollback Misi Pulau pada Batch #102.
- Regression test memastikan rollback mengikat room, status, match ID, dan host awal secara bersamaan.
- Tidak mengubah alur permainan, jumlah pemain, countdown, sistem poin, skema database, migration, RPC, Auth, RLS, atau frontend.

## Verifikasi dan rilis
- PR #103: https://github.com/heins14/grisan-universe/pull/103 — merged ke `main`, commit `f1947270f91c0dcfe64a2ae5a16b1936556caa90`.
- PR Mini Universe CI #51917940805 dan Supabase Functions CI #51917940737 SUCCESS.
- Main Mini Universe CI #51918025293 dan Supabase Functions CI #51918025414 SUCCESS. Game/room regression suite, Content Pack tests/validation, TypeScript, Production build, dan Deno type-check Edge Functions lulus.
- Supabase Edge Function `racing-lobby` Production ACTIVE v17. Source pascadeploy diperiksa dan memuat host guard serta match ID pada rollback Hub Game. Bundle SHA-256 `5617e4c571b1eab102553544e90ce1945b5de08f6e7c44ef7b62acfe4fe373a1`.
- Code Archive untuk commit merge: run #51918025340 SUCCESS; artifact `17900775711`, 762.521 byte, SHA-256 `c57a21cd8253cd349c3194a9fa9f4b2cca433009f2e019162849bd3fb4cb059f`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan schema/migration, RPC, Auth/RLS, data, UI, atau gameplay. Tidak perlu Vercel deploy karena frontend tidak berubah.
- E2E dua akun/perangkat, kegagalan broadcast nyata, host handoff bersamaan, browser close, dan reconnect tetap pending; tidak diklaim lulus.
