# Batch #102 — Pengaman rollback start Misi Pulau

Tanggal: 26 Desember 2026

## Temuan
Handler start_misi_pulau mengubah room waiting ke starting dengan active_match_id=matchId, tetapi jika broadcast game_start gagal, rollback sebelumnya hanya memfilter room ID dan status. Itu tidak mengikat pemulihan ke sesi yang gagal.

## Perubahan
Rollback sekarang juga mensyaratkan active_match_id=matchId dan host_player_id=userId. Ini membuat rollback compare-and-set terhadap sesi yang dibuat oleh permintaan tersebut. Kegagalan broadcast lama tidak boleh membatalkan sesi lain atau perubahan host yang terjadi sesudahnya.

## Pengujian
Regression test memeriksa assignment active_match_id pada start dan filter active_match_id + host_player_id pada rollback. CI wajib menjalankan seluruh suite game/room, Content Pack, TypeScript, dan Production build.

## Deployment
Hanya Edge Function Supabase racing-lobby yang perlu diperbarui setelah CI PR dan Main sukses. Tidak ada schema/migration, Auth/RLS, frontend/Vercel, atau perubahan alur permainan.

## Batas verifikasi
Uji source/CI bukan E2E. Dua akun/perangkat, broadcast nyata, perpindahan host bersamaan, browser close, dan reconnect tetap menunggu pengujian nyata.