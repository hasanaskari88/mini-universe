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

## Pengujian
- Unit test bank soal, aritmetika, pilihan, siklus ronde, rebutan pertama, validasi tim, jawaban benar/salah, kesempatan mencuri, perpindahan tali, batas kemenangan.
- Integration source test katalog, renderer Three.js, keyboard/touch control, dan tidak adanya backend calls.
- CI PR/Main, typecheck, content validation, dan production build dicatat setelah selesai.

## File
- `public/games/tarik-tambang-3d.html`
- `public/games/tarik-tambang-3d-core.mjs`
- `scripts/tarik-tambang-3d.test.mjs`
- `app/games/catalog.ts`
