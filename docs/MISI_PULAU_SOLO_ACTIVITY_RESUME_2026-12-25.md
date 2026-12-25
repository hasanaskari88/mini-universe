# Pemulihan progres aktivitas solo Misi Pulau — 25 Desember 2026

## Tujuan
Mencegah aktivitas pulau yang sudah atau sedang dikerjakan terulang tanpa perlu ketika pemain memuat ulang halaman solo.

## Implementasi
- Snapshot ringan berisi `matchId`, `playerId`, `startedAt`, daftar tahap selesai, pickup bintang/permata, dan progres gerbang.
- Snapshot disimpan ke `sessionStorage` setelah interaksi aktivitas berhasil. Tidak ada penulisan per frame atau gerakan.
- Kunci penyimpanan memakai akun dan `matchId`, sehingga snapshot perjalanan lama tidak diterapkan ke perjalanan baru.
- Saat pemulihan, helper memvalidasi identitas run, versi snapshot, urutan tahap, ID item, jumlah pickup, dan progres gerbang. Data rusak/tidak cocok diabaikan; permainan kembali ke checkpoint server yang sudah ada.
- Checkpoint soal tetap menggunakan RPC `save_misi_pulau_checkpoint` dengan payload enam field yang sama. Snapshot aktivitas tidak dikirim ke Supabase dan bukan sumber kebenaran untuk hasil/leaderboard.

## Batas dan kompatibilitas
- Tidak ada perubahan skema, migration, RLS, Auth, Edge Function, Realtime, dependency, atau alur room.
- Room tetap memakai penyimpanan sesi per pemain yang sudah ada.
- Jika storage browser tidak tersedia atau snapshot tidak valid, permainan tetap berjalan dari checkpoint server; pemain mungkin perlu mengulang aktivitas yang belum tersimpan lokal.
- Snapshot hanya bertahan dalam sesi tab browser sesuai perilaku `sessionStorage`.

## Pengujian
- Pemulihan pickup sebagian.
- Pemulihan setelah tahap harta karun selesai dan unlock checkpoint berikutnya.
- Pemulihan progres gerbang berurutan.
- Penolakan snapshot milik run/akun lain, duplikasi item, tahap mustahil, dan progres gerbang tidak valid.
- Pemeriksaan integrasi bahwa snapshot aktivitas dipisahkan dari RPC Supabase.
- CI PR dan Main harus lulus sebelum merge/deploy. Uji browser dua akun/perangkat tetap dicatat terpisah dan tidak diklaim lulus tanpa verifikasi nyata.
