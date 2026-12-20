# Kontrak API

## Status
Belum ada endpoint bisnis yang dibuat. Koneksi Supabase dan helper SSR sudah tersedia; kontrak endpoint akun, permainan, dan integrasi CBT tetap konseptual.

## Integrasi CBT
Mini Universe membutuhkan API baca khusus dari CBT. Endpoint, autentikasi antarsistem, skema respons, batas akses, dan versi API harus disepakati sebelum implementasi.

Data minimum yang mungkin diperlukan: identitas soal, paket/mata pelajaran, tipe soal, teks soal, media, opsi yang boleh ditampilkan, tingkat kesulitan, dan metadata pembaruan. Kunci jawaban hanya boleh tersedia pada proses server yang berwenang.

## Endpoint internal yang direncanakan
- Account/profile: autentikasi dan profil pemain.
- Learning: daftar paket dan pengambilan soal aman.
- Game: room, match, dan pengiriman jawaban.
- Rewards: riwayat dan ringkasan progres.
- Admin: pengelolaan konten dan moderasi.

Nama, metode HTTP, payload, skema error, otorisasi, dan rate limit akan ditetapkan ketika kebutuhan MVP disepakati.

## Ketentuan
- Validasi input server-side.
- Otorisasi per pemain dan per peran.
- Rate limit untuk endpoint sensitif.
- Jangan pernah mengirim jawaban benar ke browser sebelum aturan permainan mengizinkan pengungkapan.
- Log tanpa menyimpan secret atau data sensitif yang tidak diperlukan.

Lihat [Arsip Induk](PROJECT_MASTER.md) dan [Keamanan](SECURITY.md).
