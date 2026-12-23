# Riset Lebar Lintasan dan Starting Grid 15 Peserta — Revisi 23 Desember 2026

## Keputusan yang sudah diterapkan pada source audit
Grisan Circuit tetap memakai tiga jalur kendali agar sesuai dengan kontrol kiri/tengah/kanan dan obstacle yang sudah ada. Jalan diperlebar dari 15 menjadi 20 unit; pusat lane sekarang -5,5 / 0 / +5,5. Garis tepi, marka pemisah, obstacle, koin, gate soal, dan finish disesuaikan.

### Pemeriksaan integrasi tambahan
- Pohon scenery sebelumnya berada pada x ±9, ±10, dan ±11. Setelah jalan menjadi lebar 20 (tepi ±10), sebagian pohon akan masuk ke badan jalan. Source dikoreksi agar pohon berada di luar lintasan, pada x ±12 sampai ±14.
- Collision obstacle dan rival tetap menggunakan indeks lane 0–2 serta fungsi `laneX` yang sama. Tidak dibuat sistem lane kedua.
- Kart lokal dan dua rival AI tetap memakai loop animasi dan aturan collision yang sudah ada.
- Kamera dan tabrakan belum diverifikasi secara visual di browser.

## Kapasitas 15 dan grid
15 adalah batas anggota room/lobby. Itu tidak berarti scene balapan sudah menampilkan 15 kart. Scene saat ini masih menampilkan satu kart lokal dan dua rival AI. Grid 5 baris × 3 kolom adalah rancangan untuk sesi room berikutnya, bukan kode yang sudah aktif. Jangan mengklaim multiplayer 15 kart sebelum scene menerima data peserta room dan uji visual selesai.

Tiga jalur lebih baik daripada 15 jalur sejajar karena menjaga kontrol yang sudah ada dan tidak memerlukan perubahan seluruh sistem lane. Grid lima baris menempatkan tiga kart per baris, sehingga kapasitas ditambah tanpa memperlebar jalan secara ekstrem. Jarak antarbaris, kamera, dan overlap kart masih harus ditentukan lewat uji scene.

## Referensi eksternal
1. **SuperTuxKart — Making Tracks: Gameplay Fundamentals**  
   https://supertuxkart.net/Making_Tracks%3A_Gameplay_Fundamentals  
   Panduan track resmi menekankan jalan yang terbaca, tidak terlalu sempit terutama di garis start, dan playable pada jumlah kart besar.

2. **Game Developer — A Rational Approach To Racing Game Track Design**  
   https://www.gamedeveloper.com/design/a-rational-approach-to-racing-game-track-design  
   Membahas lebar jalan, peluang passing, dan skala kamera third-person.

3. **Nintendo Life — Interview: Mario Kart 8 Director, Kosuke Yabuki**  
   https://www.nintendolife.com/news/2014/05/interview_mario_kart_8_director_kosuke_yabuki_on_key_features_of_the_wii_us_blockbuster_release  
   Menjelaskan track perlu dievaluasi ulang ketika jumlah pemain, perilaku kart, dan kamera berubah.

4. **TKART — How to design the perfect karting track**  
   https://tkart.it/en/magazine/expert-advice/design-perfect-karting-track  
   Mengutamakan racing line dan karakter tikungan saat merancang lintasan.

## Batas perubahan
Tidak menambah tikungan kosmetik sebelum checkpoint, gate, obstacle, dan pergerakan scene bisa mengikuti geometri baru. Track panjang yang ada sudah menempatkan lima gate pada jarak tertentu; setiap perubahan rute harus mempertahankan urutan lima soal dan finish.
