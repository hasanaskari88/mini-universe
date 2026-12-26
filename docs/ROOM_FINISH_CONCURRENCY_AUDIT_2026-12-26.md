# Batch #106 — Audit konsistensi finish/fail/leave room

## Cakupan
- Edge Function `racing-game`: `syncRoomRaceStatus`, `fail`, dan jawaban terakhir yang menyelesaikan attempt.
- Edge Function `racing-lobby`: aksi `leave`.
- Production PostgreSQL definitions: `complete_racing_attempt`, `fail_racing_attempt`, `leave_racing_room`, dan `start_racing_room`.
- Regression suite room lifecycle.

## Hasil audit
1. **Finish**: `complete_racing_attempt` mengunci row attempt pemain (`FOR UPDATE`), menolak attempt nonaktif/ronde tidak cocok, menyimpan hasil terminal dan ledger poin dalam satu transaksi. Ledger memiliki `ON CONFLICT(reference_key) DO NOTHING`, sehingga retry tidak menggandakan poin.
2. **Fail**: RPC mengunci row attempt yang sama dan hanya mengubah attempt berstatus `active`. Pemanggil Edge Function kemudian mencoba sinkronisasi status room; kegagalan sync dikembalikan sebagai `roomSyncPending`, bukan menghapus hasil attempt.
3. **Leave**: `leave_racing_room` mengunci row room, menutup attempt aktif milik pemain, baru menghapus membership, lalu menandai room `finished` hanya jika sudah ada attempt race dan tidak ada lagi attempt race aktif. Operasi host succession tetap berada di transaksi yang sama.
4. **Lock ordering**: completion/fail mengunci attempt, tetapi tidak mengambil row lock pada room. Leave mengunci room lalu attempt. Dengan tidak adanya row-lock terbalik pada completion, audit tidak menemukan siklus deadlock pada jalur yang diperiksa.
5. **Room reconciliation**: Edge Function memeriksa error lookup/update, hanya menandai room selesai jika minimal dua attempt berstatus terminal (`completed`/`failed`), dan conditional update membatasi status sumber ke `starting` atau `racing`.

## Perubahan Batch #106
Tidak ditemukan bug runtime baru yang cukup terbukti untuk dibenahi. Agar invariant yang telah diaudit tidak mudah regresi, ditambahkan dua regression tests:
- Mengunci row-lock/urutan transisi completion dan leave, terminal guard, serta idempotensi ledger.
- Mengunci kondisi terminal-only, minimum dua attempt, conditional status update, dan propagasi error pada `syncRoomRaceStatus`.

Tidak ada perubahan runtime, frontend, migration, schema, RPC, Edge Function, Auth/RLS, secret, atau data. Tidak diperlukan Vercel maupun Supabase Production deployment.

## Production dan batas verifikasi
- Query agregasi read-only terhadap `racing_rooms` dan attempt race saat pemeriksaan mengembalikan hasil kosong (tidak ada room untuk dianalisis pada saat itu).
- Ini bukan simulasi transaksi paralel. PostgreSQL concurrent transaction test, E2E dua akun/perangkat, dan visual QA masih pending; tidak diklaim lulus.
- Batch ini test/docs-only, menjaga perilaku website Production tetap sama.
