# Arsitektur Grisan Universe
Diperbarui: 22 Desember 2026.

## Stack dan alur
Next.js App Router, React, TypeScript, Three.js, Supabase Auth/PostgreSQL/Edge Functions/Realtime.
1. Login kode pemain/password.
2. /lounge: room list jika belum bergabung; waiting lounge 3D setelah create/join.
3. Roster, ready, kode undangan dan chat dibatasi room aktif.
4. Grisan Circuit tetap solo dengan rival AI lokal.
5. Edge Function membuat lima soal, memvalidasi jawaban dan reward server-side.

## Room
- UI: app/lounge/room.tsx.
- Server: supabase/functions/racing-lobby/index.ts.
- RPC create/join/leave menjaga transaksi dan locking; unique index membatasi satu membership per pemain.
- Trigger DB mengirim room_changed ke private topic; client mengambil roster ulang dari Edge Function.
- Query room/member/profile harus sukses untuk mengembalikan roster; kegagalan query menjadi error, bukan fallback parsial.
- Chat diverifikasi server-side dan ephemeral, tidak disimpan.

## Racing dan skor
- app/racing/page.tsx mengatur UI, kontrol, audio dan state lokal.
- app/components/three-racing-scene.tsx menggambar lintasan, kart, rival AI, koin dan lima gerbang.
- racing-game membuat lima soal dan memvalidasi jawaban.
- complete_racing_attempt mengunci attempt, menyelesaikan ronde kelima dan menulis reward ledger dalam satu transaksi.
- Leaderboard menggunakan total lima soal.

## Batas dan keamanan
Tidak ada start bersama, countdown, race session atau sinkronisasi kart lintas perangkat. Tombol balapan tetap SOLO. Jangan tulis posisi per frame ke PostgreSQL. Service role hanya digunakan di server; RPC finalisasi hanya dapat dieksekusi service_role.

Target 20–100 pemain adalah sasaran uji, bukan kapasitas terverifikasi. CI belum membuktikan browser E2E, private Realtime atau performa perangkat. Temuan audit dan checklist berada di CODE_AUDIT_2026-12-22.md dan TESTING.md.

## Identitas visual avatar 3D
- `avatar_key` dari `game_profiles` dipakai langsung oleh model karakter lounge lokal dan roster pemain room.
- Empat gaya (Petualang, Komet, Penjaga Hutan, Bintang) memiliki palet, aksesori, wajah, dan model 3D berbeda; gambar DiceBear tetap hanya foto profil pada UI akun.
- Karakter lounge memiliki pose idle dan ayunan tangan sederhana saat bergerak. Tidak ada aset model eksternal atau layanan tambahan.
- Kart dan pembalap diberi detail rounded bodywork, visor, lampu, dan aksesori geometri Three.js agar tampilan lebih seperti mainan kart.


## Gerak karakter Lounge — 22 Desember 2026
- Avatar lokal memakai vektor input WASD/panah sebagai arah gerak dan arah hadap.
- Vektor diagonal dinormalisasi agar kecepatannya konsisten; rotasi karakter menuju arah gerak secara halus.
- Animasi jalan mengayunkan lengan dan kaki bergantian; saat diam kembali ke pose idle.
- Avatar roster remote belum menerima transform/posisi gerak live; mereka tetap idle. Jangan menyimpan koordinat setiap frame ke PostgreSQL.
- Pemeriksaan visual browser dan ponsel masih pending.


## Kustomisasi avatar — 22 Desember 2026
- `game_profiles.avatar_config` menyimpan warna kulit/rambut/mata, gaya rambut, warna baju/celana/sepatu, dan aksesori sebagai JSONB dengan allowlist constraint.
- Profil menyimpan pilihan melalui server action; kolom yang boleh diperbarui pemain dibatasi pada `display_name`, `avatar_key`, `avatar_config`, `updated_at`.
- `racing-lobby` mengirim konfigurasi profil pada roster. `ThreeWorldScene` membangun avatar lokal dan remote dengan pilihan yang sama.
- Akun lama memakai konfigurasi default dan `avatar_key` sebagai fallback. Tidak ada foto/selfie atau aset eksternal.


## Pratinjau editor avatar Profil — 22 Desember 2026
- `app/components/avatar-customizer.tsx` menampilkan pratinjau Three.js langsung dan kontrol pilihan yang sama dengan konfigurasi tersimpan.
- Perubahan lokal belum tersimpan sampai form server action dikirim. Tombol Acak/Atur ulang tidak mengubah database.
- Pratinjau menggunakan renderer terpisah yang ringan; konfigurasi yang sama dipakai oleh renderer Lounge dan roster.
