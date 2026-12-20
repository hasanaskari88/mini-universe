# Arsitektur Sistem

## Status
Rancangan konseptual. Belum ada aplikasi atau layanan yang diimplementasikan.

## Prinsip
- Modular Monolith pada fase awal.
- Pemisahan domain melalui modul.
- Integrasi CBT hanya melalui lapisan server.
- Jawaban benar dan kalkulasi reward tidak dikirim ke browser.
- Realtime multiplayer menggunakan layanan khusus saat fase tersebut tiba.

## Konteks tingkat tinggi
```text
Browser Pemain
   | HTTPS
   v
Next.js Application
   |-- Account / Profile
   |-- Learning / Question Delivery
   |-- Game / Battle / Adventure
   |-- Rewards / Inventory
   |-- Admin / Moderation
   |
   |-- Supabase (data persisten Mini Universe)
   |-- CBT Integration (server-to-server, read-only)
   |       |
   |       v
   |     CBT API
   |
   |-- Realtime Room Service (fase multiplayer)
```

## Alur pengiriman dan validasi soal
1. Server memilih soal yang tersedia di cache.
2. Browser menerima prompt dan opsi yang aman ditampilkan.
3. Kunci jawaban tetap berada di server.
4. Jawaban pemain dikirim ke endpoint server.
5. Server memvalidasi jawaban dan menghitung skor/reward.
6. Hasil disimpan ke database Mini Universe.

## Alur multiplayer
Klien mengirim aksi pemain; layanan room memeriksa aturan dan urutan event; hasil terverifikasi diteruskan ke backend untuk penyimpanan. Jangan menyimpan setiap frame gerakan ke PostgreSQL.

## Rencana pemisahan modul
Account, Avatar, Learning, Game Engine, Battle, Adventure, Rewards, Inventory, Social, Moderation, dan Admin.

Lihat [Arsip Induk](PROJECT_MASTER.md) dan [Keputusan](DECISIONS.md).
