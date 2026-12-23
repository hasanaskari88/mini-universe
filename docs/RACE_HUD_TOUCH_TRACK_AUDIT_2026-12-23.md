# Audit HUD, kontrol sentuh, dan sinkronisasi lintasan — 23 Desember 2026

## Referensi yang dibandingkan
- `game dikejar macan.html`
- `game sirkus .html`
- Implementasi aktif: `app/racing/page.tsx`, `app/components/three-racing-scene.tsx`, `app/globals.css`

Dua HTML adalah game mandiri. Yang diadopsi adalah pola interaksi yang sederhana dan terbaca, bukan menyalin seluruh game atau mengganti alur Grisan Circuit.

## Temuan kode sebelum perbaikan
1. **HUD kontras salah:** `.race-stat` dasar memakai latar putih, lalu `.buto-playing .race-stat` hanya mengubah teks menjadi putih. Akibatnya teks menyatu dengan kartu putih; pengguna dapat melihat ikon tetapi label/nilai sulit dibaca.
2. **Touch hanya swipe:** handler hanya mengubah lajur bila ada swipe horizontal. Menyentuh sisi kiri/kanan layar tanpa menggeser jari tidak melakukan apa pun.
3. **Tombol arah memenuhi layar kecil:** dua tombol arah besar berada di pojok kanan bawah bersama tombol jeda, sehingga area kontrol terasa padat dan kurang natural.
4. **Obstacle hampir menempel gate:** obstacle ketiga berada pada z=-85 sementara gate pertama di z=-82. Pola obstacle berulang setiap 250 unit dan gate juga berjarak 250 unit, sehingga kedekatan tersebut berulang di setiap checkpoint.
5. **Geometri utama konsisten:** jalan lebar 20 unit, pusat lajur -5.5/0/+5.5, garis tepi sekitar ±9.5, dan gate berada di sekitar ±9.2. Tidak perlu membuat sistem lajur kedua.

## Perubahan source
- HUD memakai panel hijau gelap transparan, garis aksen emas, label kuning terang, nilai putih, dan meter BOOST yang kontras.
- Touch di area kiri/kanan lintasan mengubah lajur satu langkah; area tengah netral. Swipe kiri/kanan tetap berfungsi.
- Tombol arah di layar dihilangkan dari UI aktif; tombol jeda dipertahankan sebagai satu kontrol kecil.
- Petunjuk chevron kiri/kanan yang halus ditambahkan pada layar kecil.
- Posisi obstacle menjadi daftar eksplisit yang menjaga jarak dari gate. Pola recycle obstacle tetap 250 unit agar sinkron dengan interval gate.

## Status verifikasi
- [x] Audit dua HTML dan source aktif.
- [x] Perubahan source tersimpan pada commit `b75ebe87fd1f9d71a17c16ad1b580182891eae12`.
- [x] Main CI #476 SUCCESS: TypeScript check dan Production build.
- [x] Code Archive #46 SUCCESS untuk commit `5a5041c`.
- [x] Vercel Production `dpl_CPJZb8jbUWtRABa4GxeuK7zVheSh` READY pada commit `5a5041c`.
- [x] Route `/racing` merespons HTTP 200 dan petunjuk sentuh baru ter-render.
- [ ] Uji visual langsung di browser desktop dan HP; pemeriksaan HTTP/HTML bukan pengganti uji visual.
- [ ] Uji dua akun sampai finish; hasil, leaderboard, dan riwayat.
- Catatan: perubahan ini belum dinyatakan lulus uji visual atau multiplayer end-to-end.

## Batas perubahan
Tidak mengubah lima soal server, sumber bank soal, BOOST, penyimpanan hasil, sistem room, atau alur finish. Perubahan dibatasi pada keterbacaan HUD, input touch, dan jarak obstacle/checkpoint.
