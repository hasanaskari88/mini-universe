# Riset Lebar Lintasan dan Starting Grid 15 Peserta — 23 Desember 2026

## Keputusan desain Grisan Circuit

**Gunakan tiga jalur berkendara yang lebih lega, dengan starting grid 5 baris × 3 kolom.** Jangan membuat 15 jalur sejajar. Tiga jalur cocok dengan kontrol kiri/tengah/kanan yang sudah ada, sedangkan 5 baris menampung 15 kart tanpa membuat lintasan sangat lebar.

Perubahan geometri source:
- Lebar jalan: 15 → 20 unit (bertambah sekitar 33%).
- Pusat tiga jalur: -5,5 / 0 / +5,5 unit (sebelumnya -4,5 / 0 / +4,5).
- Garis tepi: -9,5 dan +9,5 unit.
- Garis pembagi jalur: -2,75 dan +2,75 unit.
- Gerbang soal dan finish diperlebar mengikuti badan jalan.
- Obstacle dan koin memakai fungsi posisi jalur yang sama agar tidak tertinggal pada koordinat lama.

Grid 15 kart direncanakan 3 kolom dan 5 baris, dengan jarak antarkart longitudinal sekitar 4–4,5 unit dan pola sedikit berselang-seling. Posisi grid harus dibentuk server dari `grid_position` dan hanya dirender di klien; hasil kualifikasi menentukan urutan posisi, bukan koordinat yang dikirim browser.

## Referensi eksternal yang ditinjau

1. **SuperTuxKart — Making Tracks: Gameplay Fundamentals**  
   https://supertuxkart.net/Making_Tracks%3A_Gameplay_Fundamentals  
   Panduan resmi pembuat track ini menekankan jalan harus mudah dibaca, jangan terlalu sempit khususnya dekat garis start, dan track tetap playable ketika diisi sampai 20 kart. Ini paling relevan untuk kebutuhan 15 pemain.

2. **Game Developer — A Rational Approach To Racing Game Track Design**  
   https://www.gamedeveloper.com/design/a-rational-approach-to-racing-game-track-design  
   Artikel membahas lebar jalan, ruang untuk passing, serta skala kamera third-person. Angka lebar jalur dalam artikel bukan angka wajib untuk Grisan; yang dipakai adalah prinsip memberi ruang cukup untuk kendaraan dan kamera.

3. **Nintendo Life — Interview: Mario Kart 8 Director, Kosuke Yabuki**  
   https://www.nintendolife.com/news/2014/05/interview_mario_kart_8_director_kosuke_yabuki_on_key_features_of_the_wii_us_blockbuster_release  
   Direktur Mario Kart 8 menjelaskan bahwa track lama perlu didesain ulang, termasuk lebar dan tata ruang, ketika perilaku kart, kamera, dan jumlah pemain berubah. Prinsipnya: perubahan kapasitas harus diikuti evaluasi geometri dan kamera, bukan hanya mengganti angka kapasitas.

4. **TKART — How to design the perfect karting track**  
   https://tkart.it/en/magazine/expert-advice/design-perfect-karting-track  
   Panduan ahli ini menekankan lintasan sebaiknya dirancang dari racing line dan karakter tikungan, bukan sekadar menyusun tikungan dan jalan lurus. Ini menjadi acuan tahap berikutnya untuk memperpanjang dan memvariasikan track setelah sinkronisasi checkpoint siap.

## Hal yang sengaja tidak dilakukan

- Tidak membuat 15 jalur sejajar: terlalu lebar, tidak cocok dengan kontrol tiga jalur, dan memperbesar kebutuhan kamera.
- Tidak menambahkan tikungan secara kosmetik sebelum posisi gate, obstacle, dan checkpoint diselaraskan. Track berkelok harus tetap memiliki jalur yang terbaca, area aman untuk BOOST, dan jarak reaksi yang cukup.
- Tidak menyatakan 15 pemain sudah bisa balapan bersama. Room 15, grid, countdown, attempt bersama, dan hasil race tetap memerlukan implementasi sesi room.
- Tidak menerapkan migration atau deploy Production pada batch ini.

## Status verifikasi

- Source track diubah pada branch audit.
- CI TypeScript/build dan Deno check sebelumnya lulus untuk commit sebelumnya; perubahan track ini perlu CI baru.
- Uji visual browser, kamera, collision, dan 15 kart belum dilakukan.
