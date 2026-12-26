# Batch #107 — Audit pembersihan room kedaluwarsa

Tanggal: 26 Desember 2026

## Cakupan
- `cleanupExpiredRooms` pada `supabase/functions/racing-lobby/index.ts`.
- RPC `join_racing_room`, `start_racing_room`, dan relasi foreign key room/attempt.
- Dampak penghapusan room terhadap membership dan histori attempt.

## Temuan
1. Pembersihan hanya menghapus baris `racing_rooms` dengan `status = waiting` dan `expires_at <= now`. Room `starting`, `racing`, dan `finished` tidak masuk kondisi DELETE.
2. Pembersihan dipanggil pada aksi `create` dan `current`; bukan polling berkala. Ini menjaga beban database tetap rendah.
3. `join_racing_room` mengambil row lock pada room (`FOR UPDATE`) sebelum memeriksa status/kedaluwarsa dan menambah membership. `start_racing_room` juga mengunci room sebelum memeriksa expiry/status dan membuat attempt, lalu mengunci roster.
4. Karena DELETE dan kedua RPC bersaing pada row room yang sama, perubahan join/start dan cleanup terserialisasi. Jika start lebih dahulu mengubah status, predicate cleanup `status = waiting` tidak lagi cocok; jika cleanup lebih dahulu menghapus room, join/start tidak dapat melanjutkan pada room yang hilang.
5. Foreign key Production mengonfirmasi membership menggunakan `ON DELETE CASCADE`, sedangkan `racing_attempts.room_id` menggunakan `ON DELETE SET NULL`. Dengan demikian room/membership usang dibersihkan tetapi histori attempt tetap ada tanpa konteks room.

## Keputusan
Tidak ditemukan race condition yang terbukti dan tidak ada perubahan runtime, SQL, schema, RPC, Edge Function, Auth/RLS, data, atau konfigurasi deployment. Mengubah mekanisme cleanup tanpa bukti masalah justru menambah kompleksitas dan risiko.

Regression tests ditambahkan untuk:
- filter cleanup hanya pada room waiting yang expired;
- urutan lock join/start terhadap expiry;
- preservasi attempt history dan cascade membership.

## Verifikasi Production read-only
- Definisi RPC Production diperiksa langsung.
- Foreign key Production diperiksa melalui katalog PostgreSQL.
- Agregasi status room Production sebelumnya kosong pada saat audit; tidak ada room aktif untuk simulasi transaksi live.

## Batas verifikasi
- Tidak menjalankan transaksi paralel destruktif pada Production.
- E2E dua akun/perangkat tetap pending dan tidak diklaim lulus.
- Batch ini test/docs-only; tidak memerlukan Supabase redeploy atau Vercel Production deployment.

## Arsip
- PR, CI, dan Code Archive akan dicatat setelah hasil workflow tersedia.
