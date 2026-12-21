# Arsitektur Sistem

## Status
Fondasi Next.js App Router tersedia. Proyek Supabase Grisan Universe aktif, tabel profil awal sudah diterapkan dengan RLS, dan helper Supabase SSR tersedia. UI autentikasi, domain permainan, integrasi CBT, dan layanan realtime belum dibuat.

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
Next.js Application (fondasi saat ini)
   |-- Public pages (halaman awal saat ini)
   |-- Account / Profile (helper Supabase SSR tersedia; alur UI dan provisioning akun belum dibuat)
   |-- Learning / Question Delivery (rencana)
   |-- Game / Battle / Adventure (rencana)
   |-- Rewards / Inventory (rencana)
   |-- Admin / Moderation (rencana)
   |
   |-- Supabase PostgreSQL/Auth (proyek khusus Grisan; game_profiles aktif)
   |-- CBT Integration (server-to-server, read-only; rencana)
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

## Pemeriksaan otomatis
Workflow `.github/workflows/ci.yml` menjalankan instalasi dependensi, TypeScript typecheck, dan production build. Status lulus/gagal harus diperiksa di tab Actions; keberadaan file workflow saja bukan bukti build sukses.

Lihat [Arsip Induk](PROJECT_MASTER.md), [Panduan Pengembangan](DEVELOPMENT_SETUP.md), dan [Keputusan](DECISIONS.md).


## Rendering 3D
- `app/components/three-world-scene.tsx` membuat scene Lounge menggunakan Three.js pada sisi klien.
- `app/components/three-racing-scene.tsx` membuat lintasan dan kart 3D; prop `boost` dari game mengubah kecepatan animasi.
- Scene hanya menangani presentasi. Soal, timer validasi, jawaban benar, reward, dan leaderboard tetap dikelola UI/server yang sudah ada.
- Renderer membatasi pixel ratio maksimum 1.5, tidak mengaktifkan shadow map, membersihkan geometry/material saat unmount, dan menghormati `prefers-reduced-motion`.
- Perangkat tanpa WebGL menampilkan fallback; interaksi soal tetap HTML biasa.
- Tidak ada frame gerakan yang ditulis ke database. Multiplayer dan sinkronisasi avatar belum termasuk implementasi ini.


## Lounge Presence dan avatar 3D
Route /lounge bergabung ke channel Supabase Realtime Presence bersama. Payload hanya memuat display_name dan avatar_key; ThreeWorldScene menerima daftar tersebut sebagai props dan membuat representasi avatar 3D sederhana. Presence hanya untuk status online, bukan sumber otoritatif skor atau hasil pertandingan. Scene memperbarui avatar ketika pemain bergabung/keluar. Jangan menulis frame gerakan ke PostgreSQL.

Batas saat ini: satu waiting room bersama, tanpa room privat, host/ready/countdown, start serentak, atau sinkronisasi gerakan saat balapan. Tombol mulai masih membuka Racing pada masing-masing klien.

## Alur game-first yang aktif — 21 Desember 2026
- Route /lounge adalah ruang tunggu 3D fullscreen; avatar lokal digerakkan pada klien, Presence menampilkan pemain online. Posisi avatar lokal belum dikirim ke klien lain.
- Route /racing menampilkan dunia runner 3D fullscreen dari layar awal sampai hasil. UI mulai, pertanyaan, transisi, dan hasil berupa overlay HTML di atas scene.
- racing-game Edge Function memilih soal, menyimpan attempt privat, memeriksa jawaban, menghitung boost, dan mencatat reward idempotent ke ledger.
- Generator v7 membuat soal perkalian atau pembagian bilangan bulat berdasarkan rentang kelas. Kunci jawaban tidak dikirim ke browser.
- Three.js hanya menangani visual dan animasi; tidak menjadi sumber kebenaran untuk soal, poin, atau hasil.

Batas: belum ada physics multiplayer, sinkronisasi avatar lintas perangkat, atau integrasi langsung ke database CBT sumber. Integrasi CBT tetap harus melalui API read-only server-to-server.
