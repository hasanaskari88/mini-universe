# Batch #109 — Serpentine 3D Edukasi

Tanggal: 26 Desember 2026

## Hasil
- Game baru **Serpentine 3D** berbasis Three.js dalam satu halaman HTML, tersedia dari Hub Game.
- Arena taman 3D, ular yang tumbuh, apel bergerak/berdenyut, efek partikel saat jawaban benar, kamera perspektif yang mengikuti pemain, skor, rekor lokal, jeda, dan mulai ulang.
- Tantangan matematika perkalian/pembagian dengan tiga pilihan jawaban. Jawaban benar memberi 10 poin dan menambah panjang ular.
- Kontrol keyboard (WASD/tombol panah) dan tombol arah layar sentuh.
- Logika inti dipisahkan ke modul JavaScript murni agar dapat diuji tanpa browser.
- Kebijakan hasil `local-only`: skor/rekor disimpan di localStorage perangkat; tidak menulis ke Supabase dan tidak masuk nilai resmi/leaderboard.

## Pengujian otomatis dan rilis
- PR #109 merged ke main pada commit `a08dc1cc6df14930d5e2b5f2b71443bf231b7500`.
- PR CI #51932109520 SUCCESS dan Main CI #51932232066 SUCCESS.
- Main CI: 269/269 game/regression tests lulus, Content Pack tests/validation, TypeScript check, dan Production build lulus.
- Regression guard tambahan memastikan tabrakan badan ular ikut menghitung segmen ekor ketika pertumbuhan sedang menunggu langkah berikutnya.
- CI final Main #51932516644 SUCCESS setelah regression guard tersebut.
- Vercel Production deployment final `dpl_E4wrtcqu4KxC4iYdDEqyPhZmSNez` READY pada commit `2299afec16f657d3e7ca1dfd562fb15df637dde3`; alias `https://mini-universe.vercel.app`. Tidak membuat Preview.
- Tidak ada perubahan Supabase, schema, migration, RPC, Auth, RLS, atau data.

## Batas verifikasi
- Browser visual smoke test pada desktop/HP nyata dan WebGL fallback masih perlu diverifikasi; tidak diklaim lulus dari tes source.
- Mode solo local-only tidak membutuhkan E2E dua akun/perangkat.

## File
- `public/games/serpentine-3d.html`
- `public/games/serpentine-3d-core.mjs`
- `scripts/serpentine-3d.test.mjs`
- `app/games/catalog.ts`
# Batch #109 — Serpentine 3D Edukasi

Tanggal: 26 Desember 2026

## Hasil
- Game baru **Serpentine 3D** berbasis Three.js dalam satu halaman HTML, tersedia dari Hub Game.
- Arena taman 3D, ular yang tumbuh, apel bergerak/berdenyut, efek partikel saat jawaban benar, kamera perspektif yang mengikuti pemain, skor, rekor lokal, jeda, dan mulai ulang.
- Tantangan matematika perkalian/pembagian dengan tiga pilihan jawaban. Jawaban benar memberi 10 poin dan menambah panjang ular.
- Kontrol keyboard (WASD/tombol panah) dan tombol arah layar sentuh.
- Logika inti dipisahkan ke modul JavaScript murni agar dapat diuji tanpa browser.
- Kebijakan hasil `local-only`: skor/rekor disimpan di localStorage perangkat; tidak menulis ke Supabase dan tidak masuk nilai resmi/leaderboard.

## Cakupan pengujian otomatis
- Bank soal, aritmetika, pilihan unik, dan rotasi soal.
- Posisi awal, larangan putar balik, batas arena, tabrakan badan/ekor, serta pertumbuhan ular.
- Validasi jawaban dan skor rekor lokal.
- Integrasi katalog, Three.js, kontrol sentuh/keyboard, serta ketiadaan pemanggilan backend.

## Batas verifikasi
- CI PR dan Main wajib menjalankan seluruh game regression suite, TypeScript, Content Pack validation, dan Production build.
- Browser visual smoke test pada HP/perangkat nyata dan WebGL fallback masih perlu diverifikasi; tidak diklaim lulus dari tes source.
- Tidak ada perubahan Supabase, schema, migration, RPC, Auth, RLS, atau data.
- Vercel Production hanya dilakukan setelah CI Main sukses; tidak membuat Preview.

## File
- `public/games/serpentine-3d.html`
- `public/games/serpentine-3d-core.mjs`
- `scripts/serpentine-3d.test.mjs`
- `app/games/catalog.ts`
