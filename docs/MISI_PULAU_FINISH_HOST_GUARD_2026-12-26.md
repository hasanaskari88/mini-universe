# Audit Misi Pulau finish host guard — 26 Desember 2026

## Temuan
Aksi `finish_misi_pulau` sebelumnya membaca snapshot room dan memeriksa `room.hostPlayerId === userId`, lalu mengubah status room dari `starting` menjadi `finished` dengan filter room ID dan status saja.

Jika host meninggalkan room setelah pemeriksaan awal dan RPC `leave_racing_room` lebih dahulu mempromosikan anggota lain, permintaan finish dari host lama masih dapat mengubah status room menjadi `finished`. Ini adalah race condition yang sama jenisnya dengan celah start Hub Game/Misi Pulau yang ditutup pada PR #97.

## Perbaikan
PR #99 menambahkan `.eq("host_player_id", userId)` pada conditional update `starting → finished`. Dengan demikian database memeriksa status dan kepemilikan host pada operasi update yang sama. Jika host sudah berpindah, tidak ada baris yang berubah dan handler mengembalikan konflik agar client memuat ulang room.

Perbaikan tidak mengubah alur permainan, host succession SQL, presence/broadcast, RPC, schema, atau ledger poin.

## Pengujian
- Regression test baru di `scripts/racing-room-lifecycle.test.mjs` memeriksa conditional update finish dan memastikan filter status + host hadir bersamaan.
- Assertion lama di `scripts/misi-pulau-room-security.test.mjs` diperbarui dari pola update lama menjadi pola host-guard baru.
- PR CI run awal menemukan assertion lama tersebut; setelah penyesuaian, seluruh Game core, room protocol, regression tests, Content Pack validation, TypeScript, dan Production build lulus.
- Main CI #51912317143 SUCCESS.
- Supabase Functions CI #51912317140 SUCCESS.
- PR #99 merged pada commit `50e2d122a67b43e259c83f29236d8d31b4dd4e7e`.
- Supabase Edge Function `racing-lobby` Production ACTIVE v15. Source pascadeploy diperiksa: dua guard start dan satu guard finish hadir.

## Batas verifikasi
Uji nyata dua akun/perangkat, gangguan jaringan, dan penutupan browser tetap ditunda. CI menguji kontrak kode, bukan pengalaman E2E lapangan.

Tidak ada perubahan Vercel/frontend, database/schema/migration, Auth/RLS, data pemain, atau ledger poin.
