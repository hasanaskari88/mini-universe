# Batch #111 — Penyegaran visual Serpentine 3D dan Tantangan Ingatan 3D

Tanggal: 26 Desember 2026

## Tujuan
Memperbaiki dua game lokal yang sebelumnya tampak seperti prototipe geometris sederhana. Alur belajar dan aturan permainan dipertahankan; perubahan difokuskan pada presentasi 3D dan kejelasan objek.

## Perubahan
- Serpentine: kepala ular kini memiliki bentuk kepala/moncong, mata, pupil, lubang hidung, lidah bercabang, tubuh bersegmen dengan bagian perut dan punggung; apel menjadi objek buah yang jelas di atas pedestal dengan penanda mengambang. Taman diberi elemen pohon dan detail lingkungan. Gerak ular diberi bobbing ringan.
- Tantangan Ingatan: papan kartu HTML 2D diganti scene Three.js/WebGL dengan 16 ubin 3D, tekstur label dibuat di canvas, raycasting untuk sentuhan/klik, animasi reveal, efek hover/bobbing, papan dan panggung 3D. Aturan 8 pasangan soal-hasil, timer, langkah, dan restart tetap memakai core yang sama.
- Kedua game tetap standalone, local-only, dan tidak menambah panggilan Supabase/backend atau menambah dependency aplikasi.

## Pengujian otomatis
- Regression test Serpentine memeriksa bank soal, gerak/batas/tabrakan/pertumbuhan/skor, serta struktur visual ular dan target apel.
- Regression test Ingatan memeriksa pasangan aritmetika, pengacakan deterministik, validasi pasangan, timer, reset timer mismatch, renderer Three.js, geometri ubin, CanvasTexture, raycaster, pointer interaction, animasi reveal, dan ketiadaan backend calls.
- Kedua test tetap terdaftar di `npm run test:games`.
- CI PR/Main, TypeScript, Content Pack validation, dan production build harus lulus sebelum merge/deploy.

## Batas verifikasi
- Browser/WebGL visual smoke test pada desktop dan HP belum dilakukan; jangan menafsirkan kelulusan source/regression test sebagai verifikasi visual nyata.
- Three.js r128 masih dimuat dari CDN; koneksi internet dibutuhkan saat game dibuka.
- Tidak ada perubahan Supabase schema, migration, RPC, Auth, RLS, data, atau room/game registry. Katalog game yang ada tidak dihapus atau diganti pada batch ini.
