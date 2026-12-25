# Konsistensi pemulihan aktivitas room Misi Pulau — 25 Desember 2026

## Tujuan
Memastikan state aktivitas room yang dipulihkan dari sessionStorage mengikuti aturan validasi yang sama dengan mode solo, sehingga data sesi yang rusak atau tidak masuk akal tidak membuat checkpoint/aktivitas macet.

## Implementasi
- Room memakai `restoreMissionActivitySnapshot` yang sama dengan solo untuk memulihkan tahap selesai, pickup, dan progres gerbang.
- Fallback tahap dihitung dari checkpoint soal yang tersimpan, bukan dari array lokal yang belum tervalidasi.
- Validasi run room juga menolak ID soal duplikat, posisi di luar pulau, jumlah jawaban salah di luar batas, serta nilai hasil akhir yang tidak valid.
- Jika snapshot aktivitas tidak lolos validasi, hanya progres aktivitas yang tidak dipulihkan; state kembali ke fallback checkpoint soal yang sah.

## Batas
- Tidak mengubah kontrak Realtime, RPC, Edge Function, schema, migration, RLS, Auth, atau jumlah panggilan Supabase.
- Tidak mengubah aturan permainan, jumlah soal, skor, atau leaderboard.
- Tidak menambah dependency.

## Pengujian
- Tes helper bersama untuk progres gerbang room dan penolakan snapshot tahap mustahil.
- Tes integrasi memastikan room menggunakan validator yang sama dengan solo.
- CI PR dan Main harus lulus sebelum merge/deploy. Pengujian browser dua akun/perangkat tetap terpisah dan tidak diklaim lulus tanpa verifikasi nyata.
