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
PR, Main CI, Production deployment, smoke check, dan Code Archive akan dicatat setelah masing-masing gerbang benar-benar selesai.
