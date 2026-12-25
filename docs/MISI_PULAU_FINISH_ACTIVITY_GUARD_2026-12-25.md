# Misi Pulau — penguncian aktivitas sebelum finish

Tanggal: 25 Desember 2026

## Tujuan
Menjaga alur asli Misi Pulau tetap utuh: pemain menyelesaikan 20 checkpoint soal dan tiga aktivitas selingan (dua treasure hunt dan satu lintasan gerbang) sebelum portal akhir dapat menutup run.

## Temuan audit
- UI dan `activateMissionQuestion` sudah menahan checkpoint berikutnya ketika aktivitas aktif.
- Namun helper domain `answerMissionQuestion` sebelumnya tidak memiliki guard defensif terhadap state yang memiliki aktivitas aktif tetapi juga memiliki `activeQuestionId` (state malformed/hasil restore yang tidak konsisten).
- `finishMissionRun` sebelumnya hanya memeriksa 20 jawaban dan tidak secara eksplisit mengunci tiga stage aktivitas. Alur normal UI sudah mencegah kondisi ini, tetapi fungsi domain sebaiknya tetap menegakkan invariant sendiri.

## Perubahan
- `answerMissionQuestion` menolak penilaian selama aktivitas aktif dengan alasan `activity_incomplete`.
- `finishMissionRun` mewajibkan ketiga stage `[0,1,2]` selesai dan tidak ada aktivitas aktif sebelum mengubah status menjadi `won`.
- Tidak mengubah layout pulau, urutan aktivitas, jumlah soal, rumus poin, penyimpanan checkpoint, RPC hasil, Supabase, Realtime, Edge Function, schema, migration, RLS, Auth, atau dependency.

## Pengujian
- Regression test untuk bypass jawaban saat aktivitas aktif.
- Regression test untuk tiap stage yang hilang pada state 20/20.
- Regression test untuk state finish malformed serta jalur finish normal.
- Batch wajib melewati seluruh `npm run test:games`, Content Pack validation/tests, TypeScript, dan Production build di CI sebelum merge/deploy.
- Browser E2E dua akun/perangkat tetap dicatat terpisah dan tidak diklaim lulus oleh tes kode.

## Rilis
- PR #42 merged ke `main` pada commit `0f63f02551249f04bbd104077409f0f6e9f2a0f0`. PR CI #964 dan Main CI #965 SUCCESS: 172/172 game/regression tests, 4/4 Content Pack tests, Content Pack validation, TypeScript, dan Production build lulus. Percobaan PR CI #963 sempat menemukan celah pada guard state aktivitas; helper diperbaiki dan pengujian ulang #964 lulus seluruhnya.
- Production deployment `dpl_9jHQk9MRUPXep17dtjcbpaZVo8v6` READY, source commit sama, alias utama `https://mini-universe.vercel.app` aktif (`aliasError=null`). Smoke check halaman Misi Pulau dan homepage HTTP 200; ini bukan E2E gameplay.
- Code Archive #1484 SUCCESS: run `51756105043`, artifact `17837325151`, 654.314 byte, SHA-256 `2198a6a70f35e3ded2a665a370a7e5f6dbda558e07ab41391274f2738ccf1bf8`, retensi sampai 25 Maret 2027.
- E2E browser dua akun/perangkat dan verifikasi visual WebGL tetap pending; tidak diklaim lulus. Tidak ada perubahan Supabase atau backend.
