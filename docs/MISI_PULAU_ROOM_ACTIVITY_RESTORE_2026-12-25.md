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
- PR #41 Mini Universe CI #961 lulus: 4/4 Content Pack tests, 169/169 game/regression tests, Content Pack validation, TypeScript, dan Production build. Main CI #962 juga lulus.
- Production deployment `dpl_3GaVfTeyjZDA6XapZ3VbF6PfuXk8` READY pada commit `79216ed58bc961bc510cee448ed57afdbd1ab6e1`, alias `https://mini-universe.vercel.app` aktif. Smoke check `/games/misi-pulau` HTTP 200; bukan E2E gameplay.
- Code Archive #1479 artifact `17835972247`, 652.561 byte, SHA-256 `d63c8485c3fc5bbb1bdbe3c2c8b12c566e3b9a5020da0ba489a38472c81adbd9`. Pengujian browser dua akun/perangkat tetap pending.
