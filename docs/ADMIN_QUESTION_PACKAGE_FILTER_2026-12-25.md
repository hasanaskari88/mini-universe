# Pengelolaan paket soal kosong di Admin Grisan — 25 Desember 2026

## Tujuan
Membuat daftar paket soal hasil sinkronisasi lebih ringkas tanpa menghapus paket atau mengubah snapshot sumber TKA. Paket dengan nol soal tetap tersimpan sebagai data cache dan dapat muncul kembali setelah admin memilih tampilan paket kosong.

## Perubahan runtime
- Daftar utama menyembunyikan paket dengan question_count = 0 secara default.
- Admin dapat mencari berdasarkan judul, submateri, jenis aktivitas, atau mode target.
- Urutan default adalah jumlah soal terbanyak; pilihan kedua adalah nama A–Z.
- Checkbox **Tampilkan paket 0 soal** membuka kembali paket kosong untuk pemeriksaan. Ini hanya filter tampilan, bukan operasi hapus/nonaktifkan.
- Ringkasan jumlah paket tersimpan tetap menghitung seluruh paket, sedangkan teks di atas daftar menunjukkan jumlah paket aktif yang memiliki soal.
- Dropdown pemasangan paket per permainan hanya menawarkan paket aktif yang memiliki minimal satu soal. Jika sebuah permainan sudah terpasang ke paket kosong/arsip, pilihan lama tetap terlihat sebagai opsi disabled agar status lama tidak hilang; admin dapat memilih paket yang valid untuk menggantinya.
- Edge Function memeriksa jumlah soal aktif sekali ketika admin menyimpan assignment. Paket tanpa soal ditolak; assignment lama tidak dihapus otomatis.

## File utama
- src/lib/admin-question-packages.mjs dan deklarasi .d.mts: helper pencarian, filter, dan sorting murni.
- app/admin/questions/question-bank.tsx: kontrol pencarian, sorting, dan tampilkan paket kosong.
- app/globals.css: gaya responsif untuk filter.
- supabase/functions/admin-player-management/index.ts: validasi server untuk assignment.
- scripts/admin-question-packages.test.mjs: regression tests.
- package.json: memasukkan tes baru ke npm run test:games.

## Batas perubahan dan keselamatan data
- Tidak ada paket, soal, assignment lama, akun, atau riwayat yang dihapus.
- Tidak ada migration, perubahan schema/RLS/RPC, sinkronisasi ulang, atau perubahan kontrak TKA.
- Tidak ada perubahan pada gameplay, bank soal privat, SSO, atau Misi Pulau.
- Query jumlah soal tambahan hanya dijalankan saat admin menyimpan pasangan paket untuk suatu permainan; bukan pada setiap frame atau polling.

## Pengujian dan gerbang rilis
- Regression tests mencakup default hide, tampilkan kembali paket kosong, pencarian metadata, sorting jumlah soal dan A–Z, input count tidak valid, kontrol UI, serta penolakan assignment kosong di server.
- CI pull request dan Production build harus lulus sebelum perubahan masuk main.
- Setelah merge, Main CI dan Code Archive otomatis berjalan. Deployment Production hanya dilakukan dari main setelah CI sukses.
- Uji browser visual dan interaksi menggunakan sesi admin nyata masih perlu dilakukan setelah rilis; hasil CI tidak dianggap sebagai bukti E2E browser.

## Status batch
- Branch: feat/admin-question-package-filter.
- PR #35 merged ke main pada commit 9e3d3f0a5dbb1377b0719efbb7014a816d690389. PR CI #938 dan Supabase Functions CI #146 SUCCESS; Main CI #939 dan Supabase Functions CI #147 SUCCESS. Test suite, TypeScript, Production build, serta seluruh Deno checks lulus. Vercel Production READY: dpl_CHzgKQC12mSahNRK36NwvkMZz3Vi, alias mini-universe.vercel.app aktif dan aliasError null. Code Archive #1442 SUCCESS: run 51740786823, artifact 17830518199, 631486 bytes, SHA-256 277c9119fbeae30c3ef268ac3d790552c00fc7e12c31178efc42a4514b4e10be. HTTP/browser smoke check admin dengan sesi nyata belum dapat diverifikasi; E2E visual/admin tetap pending.
