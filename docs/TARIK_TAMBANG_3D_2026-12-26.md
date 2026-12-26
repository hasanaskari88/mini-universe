# Batch #110 — Tarik Tambang 3D Rebutan Kuis

Tanggal: 26 Desember 2026

## Tujuan dan desain
Menambah permainan kelas berbasis 3D yang dapat dimainkan dua tim pada satu layar/proyektor. Dipilih Tarik Tambang sebagai mekanik pertama karena rebutan soal langsung menentukan pergerakan tali; Balap Perahu 3D dapat memakai pola kuis dan state machine serupa pada batch berikutnya.

## Fitur
- Arena tarik tambang 3D Three.js dengan dua tim Merah/Biru, tali, penanda tengah, lintasan, dan karakter tim.
- Rebutan: tim pertama menekan tombol layar atau keyboard (A untuk Merah, L untuk Biru) mendapat kesempatan menjawab.
- Jawaban benar menarik tali satu langkah ke arah tim lawan. Jawaban salah memberi satu kesempatan mencuri kepada tim lawan; jika kesempatan kedua salah, ronde berakhir tanpa pergeseran.
- Pertandingan dimenangkan ketika penanda mencapai garis kemenangan (lima langkah).
- Soal matematika perkalian/pembagian dengan tiga opsi; tombol sentuh besar cocok untuk layar proyektor/HP.
- Main ulang dan ronde berikutnya; state game dipisahkan sebagai modul JavaScript murni yang diuji otomatis.

## Batasan arsitektur
- Mode dua tim lokal pada satu perangkat/layar, bukan multiplayer lintas perangkat.
- Hasil local-only; tidak mengirim skor ke Supabase dan tidak masuk ledger/leaderboard resmi.
- Tidak ada perubahan schema, migration, RPC, Auth, RLS, atau data. Tidak menambah polling/backend.
- Three.js r128 dari CDN; perlu koneksi internet saat memuat library. Pengujian browser/WebGL nyata tetap dicatat terpisah.

## Pengujian dan rilis
- PR #110 merged ke main pada commit `a9438362252daef93de12b1d5d60d68b34e53c44`.
- PR CI #51933344568 SUCCESS; Main CI #51933467824 SUCCESS.
- 277/277 automated tests lulus; Content Pack validation, TypeScript check, dan Production build lulus.
- Vercel Production deployment `dpl_ZXZQEvY5uV1NWeSRNY97d6H1dXzB` READY pada alias `https://mini-universe.vercel.app`; tidak membuat Preview.
- Code Archive run #51933467818 SUCCESS; artifact `17906571272`, ukuran 797.704 byte, SHA-256 `ba7b3a9751c4b08161fa60c99aa8536be164f59acfaffd98a1703a2d9794175e`, retensi sampai 26 Maret 2027.
- Tidak ada perubahan Supabase, schema, migration, RPC, Auth, RLS, atau data.

## Batas verifikasi
- Browser smoke test visual pada desktop/HP, WebGL, dan interaksi dua tim nyata masih perlu diverifikasi; tidak diklaim lulus dari CI.
- Game local-only satu perangkat tidak membutuhkan E2E lintas perangkat.


## File
- `public/games/tarik-tambang-3d.html`
- `public/games/tarik-tambang-3d-core.mjs`
- `scripts/tarik-tambang-3d.test.mjs`
- `app/games/catalog.ts`
