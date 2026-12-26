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
