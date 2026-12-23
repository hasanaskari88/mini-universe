# Hub Game HTML — 23 Desember 2026

## Tujuan
Menampilkan dua game HTML yang sudah ada di repo sebagai pilihan tambahan di Grisan Universe tanpa mengubah alur dan sistem Grisan Circuit.

## Implementasi
- Route hub: `app/games/page.tsx` → `/games`.
- Game statis: `public/games/dikejar-macan.html` dan `public/games/sirkus-3d.html`.
- Header Lounge menyediakan tautan Hub Game.
- Setiap game memiliki tombol kembali ke Hub Game.
- HTML asli dipertahankan; hanya ditambah tombol kembali.
- Tidak memakai iframe atau mengonversi kode Three.js menjadi React; game dibuka sebagai dokumen HTML statis di domain yang sama.

## Batas integrasi
- Permainan mandiri, tidak mengubah room atau Grisan Circuit.
- Skor, kuis, progres, dan penyelesaian game ini tidak tersimpan ke profil, leaderboard, atau riwayat Grisan Universe.
- Dependensi Three.js, Tailwind, dan font dari CDN tetap mengikuti file HTML asli; perlu koneksi internet untuk memuat dependensi tersebut.

## Checklist
- [ ] CI/typecheck/build.
- [ ] Code Archive sukses.
- [ ] Deploy Production.
- [ ] Uji akses /games dan kedua game di desktop/HP.
- [ ] Pastikan tombol kembali berfungsi dan Grisan Circuit tetap normal.


## Status rilis — 23 Desember 2026
- Main CI #481 SUCCESS pada source commit `6d9bcd4af38f2d3a4e86b49f07252574aee41282` (TypeScript check dan Production build).
- Code Archive #60 SUCCESS pada commit dokumentasi terakhir `bb1cd3cc2e441cbb24c96f2c29739d4fd32fb179`.
- Vercel Production deployment `dpl_3B4fQH5Edr2VJN7BYBPvJdf5YeWx` READY; alias utama tetap `https://grisan-universe-heins14-6684.vercel.app`.
- HTTP 200 terverifikasi untuk `/games`, `/games/dikejar-macan.html`, `/games/sirkus-3d.html`, dan `/lounge`. HTML Lounge memuat tautan Hub Game.
- Uji visual/play-through desktop dan HP belum dilakukan; HTTP 200 bukan bukti game telah diuji dimainkan.
