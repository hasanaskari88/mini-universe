# Batch dashboard aktivitas admin — ringkasan ringan dan rekap sesuai tab — 24 Desember 2026

## Tujuan
Mengurangi pemindaian ledger saat pengelola membuka dashboard dan mencegah pemuatan rekap peserta/klasemen yang belum dibutuhkan, tanpa mengubah angka historis atau alur layar.

## Perubahan
- `activity-summary` kini memakai exact count untuk jumlah peserta, kelas, total attempt balapan, attempt selesai, dan event game Universe.
- Statistik pemain aktif 7 hari dihitung dari aktivitas 7 hari terakhir saja, dengan distinct player ID; semua jenis point event tetap dihitung sebagai aktivitas seperti perilaku sebelumnya.
- Aktivitas terbaru mengambil maksimal 40 attempt terbaru dan 40 event game terbaru, menggabungkan keduanya lalu mengambil 40 paling baru. Profil/kelas hanya diambil untuk pemain pada daftar terbaru tersebut.
- Rekap peserta, total poin seumur hidup, klasemen kelas dan sekolah dipindahkan ke aksi `activity-player-standings`. Aksi berat ini baru dipanggil ketika tab Peserta/Klasemen dibuka atau saat pengelola menyegarkan tab tersebut.
- Agregasi rekap dipindahkan ke helper murni `activity-dashboard.mjs`, dengan regression tests untuk total poin (termasuk adjustment negatif), sesi selesai, klasemen, urutan stabil, dan pemain aktif distinct.
- Riwayat/filter tetap memakai aksi `activity-history` yang terpisah.

## Kesetaraan data
- Total peserta dan kelas menggunakan exact count, bukan jumlah halaman.
- Total attempt tetap menghitung semua baris racing_attempts ditambah event point dengan activity_type `universe_game`.
- Sesi selesai tetap menghitung status completed dari racing_attempts ditambah semua event game Universe.
- Poin peserta tetap menjumlah seluruh player_point_events, termasuk adjustment positif/negatif; tidak ada perubahan formula atau aturan poin.
- Aktivitas terakhir tetap memperhitungkan semua point event dan waktu completed_at/created_at pada attempt.

## Batasan
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, tabel, aturan poin, atau dependency.
- Tidak ada write database tambahan.
- Misi Pulau tetap beku dan tidak disentuh.
- Browser visual dan E2E dengan sesi admin nyata tetap dicatat terpisah; CI bukan klaim uji E2E.

## Verifikasi batch
- PR, Main CI, Supabase Functions CI, Production deploy, smoke checks, dan Code Archive menunggu gerbang batch.
