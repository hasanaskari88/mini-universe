# Audit room host handoff dan start guard — 26 Desember 2026

## Temuan
Handler `start_hub_game_room` dan `start_misi_pulau` di `supabase/functions/racing-lobby/index.ts` membaca snapshot room, memeriksa bahwa pemanggil adalah host, lalu mengubah status room dengan update bersyarat hanya pada `id` dan `status = waiting`.

Jika host meninggalkan room tepat setelah pemeriksaan awal dan RPC `leave_racing_room` memindahkan host ke anggota lain, update start yang tertunda sebelumnya masih dapat mengubah room menjadi `starting`. Dengan demikian host lama dapat memulai room setelah kehilangan hak host.

## Perbaikan
PR #97 menambahkan `.eq("host_player_id", userId)` pada update waiting → starting untuk kedua handler. Update database kini menjadi pemeriksaan akhir yang atomik terhadap status waiting dan kepemilikan host. Bila host sudah berpindah, tidak ada baris yang berubah dan handler mengembalikan konflik agar UI memuat ulang room.

Perbaikan tidak mengubah RPC/migration, roster, host succession, alur gameplay, atau poin. Perlindungan ini menutup race antara transfer host dan start request pada dua jalur tersebut.

## Pengujian
- Regression test di `scripts/racing-room-lifecycle.test.mjs` memeriksa kedua handler dan memastikan filter `status = waiting` serta `host_player_id = userId` ada dalam conditional update yang sama.
- Main CI run #51911622792 SUCCESS: Content Pack tests, game/room/regression tests, Content Pack validation, TypeScript, dan Production build.
- Supabase Functions CI run #51911622885 SUCCESS.
- PR #97 merged pada commit `01cec39b26e00fd8da86ebce7e204abc61cd4eba`.
- Supabase Edge Function `racing-lobby` Production ACTIVE v14; source setelah deploy diperiksa dan memuat dua host guard.

## Audit terkait
- Host leave SQL mengunci baris room dengan `FOR UPDATE`, menutup attempt aktif sebelum menghapus membership, lalu mempromosikan anggota tertua atau menghapus room kosong.
- Circuit room start memakai RPC transaksional `start_racing_room` yang memeriksa host di dalam transaksi; perubahan PR #97 berlaku pada jalur start Hub Game dan Misi Pulau yang memakai update langsung.
- HTML Hub Game wrapper membatasi slug/path dengan allowlist, memeriksa origin dan source iframe, memvalidasi session/answer shape, serta hanya mengirim jawaban ke RPC server-owned. RPC mengunci sesi milik pemain, menghitung reward dari snapshot server, dan menyimpan ledger dengan reference key unik.
- Pengujian replay, submit parsial, submit ganda, serta keselarasan snapshot soal HTML/browser dan server sudah memiliki regression tests.

## Batas verifikasi
Uji nyata dua akun/perangkat, gangguan jaringan, dan perilaku browser saat host menutup tab tetap ditunda. Regression test dan CI memverifikasi kontrak kode, bukan pengalaman E2E di perangkat nyata.

Tidak ada perubahan Vercel/frontend, database/schema/migration, Auth/RLS, data pemain, atau ledger poin.
