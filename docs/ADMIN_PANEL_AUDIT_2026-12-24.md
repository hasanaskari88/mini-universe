# Audit Panel Pengelola dan Manajemen Pemain — 24 Desember 2026

## Cakupan

Audit source `main` pada:

- `app/admin/page.tsx` dan `app/admin/player-manager.tsx`
- `app/admin/activity/page.tsx` dan `app/admin/activity/dashboard.tsx`
- `supabase/functions/admin-player-management/index.ts`
- `app/leaderboard/page.tsx`

Audit ini bersifat baca-saja. Tidak ada runtime, database, Auth, RLS, migration, RPC, Edge Function, dependency, atau konfigurasi Production yang diubah.

## Temuan yang sudah tersedia dan konsisten

1. Akses halaman admin diperiksa di server melalui sesi Auth dan role `game_profiles.role === admin`; Edge Function memvalidasi bearer token dan memeriksa role admin lagi sebelum memakai service role.
2. Pengelolaan pemain sudah mendukung pembuatan akun massal (maksimal 100 per batch), kelas/sekolah, penempatan kelas, perubahan nama, pencarian lokal, reset PIN individual/massal, serta cetak/salin kartu login.
3. Kegagalan pembuatan profil setelah Auth user dibuat ditangani dengan menghapus Auth user yang baru dibuat, agar tidak meninggalkan akun yatim.
4. Rekap aktivitas telah menyediakan statistik pemain, klasemen kelas/sekolah, riwayat permainan dengan filter dan pagination tampilan, serta arsip season.
5. Leaderboard pemain memiliki lingkup global, kelas, dan sekolah; PIN/kredensial tidak ditampilkan pada papan peringkat.
6. Misi Pulau tidak disentuh dalam batch audit ini.

## Temuan teknis yang perlu ditangani dalam batch runtime berikutnya

### P1 — Riwayat admin dipaginasi setelah seluruh data dimuat

Aksi `activity-summary` membaca seluruh baris `racing_attempts` dan `player_point_events` melalui loop halaman 1.000 baris, menggabungkan serta memfilter semuanya di memori Edge Function, baru mengambil 20 baris untuk halaman yang diminta. Setiap perubahan filter/pencarian di dashboard memanggil aksi yang sama lagi. Karena itu pagination saat ini membatasi payload tampilan, bukan jumlah data yang dibaca dari database.

### P1 — Daftar pemain menghitung total poin dengan scan ledger penuh

Aksi `list` memuat semua profil pemain dan membaca seluruh `player_point_events` untuk menghitung total poin per pemain. Daftar kelas juga dibaca seluruhnya. Ini dapat diterima untuk instalasi sekolah yang masih kecil, tetapi biaya query dan memori meningkat seiring pertumbuhan akun/ledger.

### P2 — Rekap season juga membaca seluruh ledger dan attempt

Aksi `season-list` hanya menampilkan maksimal 30 season, tetapi statistiknya dihitung dengan membaca seluruh ledger dan seluruh attempt. Pekerjaan ini dapat dipersempit berdasarkan season yang sedang ditampilkan atau dipindahkan ke agregasi database yang terukur.

## Rekomendasi batch perbaikan paling sederhana

1. Pertahankan alur UI dan sumber data otoritatif yang sekarang.
2. Pisahkan ringkasan agregat dari daftar riwayat; lakukan filter, urut, dan pagination di sisi database, bukan setelah semua riwayat ditarik ke Edge Function.
3. Hindari menambah tabel log baru atau request per aktivitas. Pilih agregasi SQL/RPC yang mengembalikan hasil ringkas dan hanya tambahkan migration bila tidak ada cara aman dengan struktur yang ada.
4. Tambahkan regression tests untuk pagination stabil, filter status/jenis/pencarian, urutan, total per halaman, agregasi poin, dan kesesuaian total peserta/kelas.
5. Audit batas operasi reset PIN massal dan ukuran respons kartu sebelum menambah kapasitas batch; jangan mengubah kebijakan PIN tanpa uji kompatibilitas.
6. Jalankan test suite terkait, typecheck, validator, dan production build. Deploy Production hanya setelah CI main lulus.

## Status verifikasi

- Pemeriksaan source dan kontrak alur: selesai.
- Runtime regression tests baru: tidak ditambahkan karena tidak ada perubahan runtime pada batch audit.
- CI/build baru: tidak dijalankan untuk perubahan dokumentasi saja.
- Browser visual/E2E: tidak dijalankan dan tidak diklaim lulus.
- Database/Production: tidak berubah.

## Keputusan

Jangan mengubah UI pengelola yang sudah berfungsi hanya demi merapikan ulang. Prioritas pengembangan berikutnya adalah mengurangi full-scan berulang pada `activity-summary`, `list`, dan `season-list` dengan tetap mempertahankan riwayat lengkap serta hasil agregat yang akurat.
