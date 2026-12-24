# Batch penyegaran Lounge, Panel Pengelola, dan Profil — 25 Desember 2026

## Tujuan
Membuat layar utama, Panel Pengelola, halaman Rekap/Klasemen, dan Profil lebih proporsional pada desktop tanpa mengubah alur akun, gameplay, aturan poin, atau backend.

## Perubahan
- Lounge (halaman utama setelah login): lebar area browser room ditingkatkan sampai 1.480 px dan pada desktop memakai dua kolom untuk daftar room/portal serta Hall of Fame. Pada layar kecil, konten kembali ditumpuk.
- Kartu portal dan room diberi kedalaman ringan melalui gradient, bayangan, dan hover lift yang halus; tidak ada animasi berat atau library baru.
- Panel Pengelola dan Rekap/Klasemen memakai workspace sampai 1.600 px, dengan menu empat kolom pada desktop, dua kolom pada tablet, dan satu kolom pada HP.
- Profil memakai lebar sampai 1.440 px. Ringkasan akun tetap di atas; editor avatar 3D dan riwayat poin disusun dalam dua kolom pada desktop.
- Avatar Studio menampilkan pratinjau 3D lebih lega di sisi kiri dan pilihan karakter/pakaian/aksesori di sisi kanan; pada tablet/HP menjadi satu kolom.
- Menghormati `prefers-reduced-motion`; pada HP padding, ukuran preview, dan jumlah kolom disesuaikan.
- Regression test `scripts/ui-layout.test.mjs` memeriksa wrapper halaman, susunan profil, breakpoint, preview 3D, dan fallback reduced-motion. Tes dimasukkan ke `test:games` serta tersedia sebagai `test:ui-layout`.

## Batas perubahan
- Hanya halaman/kelas CSS, susunan markup profil, dan regression test.
- Tidak ada perubahan schema, migration, RPC, RLS, Auth, Supabase Edge Function, data poin, dependency, atau mekanik game.
- Misi Pulau tetap beku/tidak disentuh.

## PR, CI, dan Production
- PR #24 merged ke `main`; runtime commit `a725fa0dfa0a2f6b3422fd82e1488ed24b87b61c`.
- PR CI #917 (run `51678516611`) SUCCESS.
- Main CI #918 (run `51678618107`) SUCCESS: Content Pack tests, seluruh game/protocol/regression tests termasuk UI layout, validator, TypeScript, dan Production build.
- Vercel Production READY: deployment `dpl_8vdnXtZQDajpr452UsvN7hTLcTQy`, source SHA cocok dengan commit main; alias `https://mini-universe.vercel.app` aktif, `aliasError: null`.
- Build Vercel berhasil: Next.js compile, TypeScript, pengumpulan data halaman, dan static page generation selesai.
- Smoke check `/login` HTTP 200; halaman root menampilkan konten Lounge. Ini bukan pengujian visual browser atau E2E dengan akun pengelola/pemain.
- Code Archive #1382 SUCCESS: run `51678618023`, artifact `17806495870`, 596,988 bytes, SHA-256 `051125eba310947edc828174ab460e9edcc128f6c9aeffa50abab6a5ec5124d2`, source commit `a725fa0dfa0a2f6b3422fd82e1488ed24b87b61c`; retensi sampai 24 Maret 2027.

## Verifikasi yang masih menunggu
- Visual desktop/HP pada browser nyata.
- Alur edit dan simpan profil dengan sesi pemain.
- Halaman Panel Pengelola dan Rekap/Klasemen dengan sesi admin terautentikasi.
- Tidak ada klaim E2E lulus dari CI atau HTTP smoke check.
