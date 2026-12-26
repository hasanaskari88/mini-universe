# Batch #108 — Tantangan Ingatan

Tanggal: 26 Desember 2026

## Fitur
Menambahkan mini-game lokal **Tantangan Ingatan** pada portal Lounge. Pemain membuka kartu untuk mencocokkan operasi matematika dengan hasilnya, dengan delapan pasangan perkalian/pembagian dasar.

## Materi
- Perkalian: 2×3, 3×4, 4×5, 5×6.
- Pembagian: 42÷6, 56÷7, 72÷8, 100÷10.
- Semua operand 1–10 dan hasil 1–100.

## Implementasi
- Game HTML/CSS/JavaScript mandiri di `public/games/tantangan-ingatan.html`.
- Logika deck, shuffle deterministik berbasis seed, validasi pasangan, dan format waktu berada di `public/games/tantangan-ingatan-core.mjs`.
- Portal Lounge menggunakan katalog `app/games/catalog.ts`; game ditandai `local-only`.
- Tidak memakai Supabase, Realtime, iframe result bridge, server session, schema, migration, atau dependency baru. Langkah/waktu/progres hanya ditampilkan lokal dan tidak masuk Poin Universe/Hall of Fame.

## Pengujian
Regression tests memeriksa delapan pasangan unik, kebenaran operasi, batas angka, deterministic shuffle, validasi pasangan, format waktu, tautan katalog, dan tidak adanya panggilan backend. CI menjalankan test:games, Content Pack tests/validation, TypeScript, dan Production build.

## Deployment
Perubahan frontend statis; setelah PR dan seluruh CI lulus, deploy ke Vercel Production saja. Tidak ada Supabase deployment. E2E browser dan visual QA lintas perangkat masih perlu verifikasi manual; tidak diklaim lulus.


## Hasil rilis
- PR #108 merged, commit `6a0d88f663106b91262f57c232a5852b879f5173`.
- PR CI #51925378639 dan Main CI #51925513595 SUCCESS; 262/262 game/regression tests, Content Pack tests 4/4, validation, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_B6ZwPaeHewNqK1FGbWNNwaqA6fxN`, alias `https://mini-universe.vercel.app`.
- Code Archive #51925513613 SUCCESS; artifact `17903556113`, 780.484 byte, SHA-256 `b81d8de35d30ab88b247ffd003616b4b2f62ebf5c29a7d52ab10a6fea2425a60`, retensi sampai 26 Maret 2027.
- E2E browser/visual QA masih pending. Game tidak menyimpan hasil ke akun.
