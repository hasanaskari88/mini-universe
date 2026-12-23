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
