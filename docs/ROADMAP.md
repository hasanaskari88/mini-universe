# Roadmap Grisan Universe

Diperbarui: 22 Desember 2026.

## Fokus aktif — stabilisasi Grisan Circuit
- [x] Lounge fullscreen 3D dengan Presence.
- [x] Grisan Circuit solo: kart, lima soal server, BOOST, pause, finish, ledger.
- [x] Audio sintetis dengan tombol efek dan musik terpisah.
- [x] Tombol BOOST manual untuk membuka soal selama balapan.
- [x] AI tanpa teleport, menghindari rintangan, dan menerima penalti tabrakan.
- [x] Pemisahan lapisan HUD, audio, BOOST, dan kontrol arah.
- [ ] Uji end-to-end desktop/ponsel termasuk AI, BOOST, audio, HUD, dan performa WebGL.

## Multiplayer — tahap berikutnya setelah solo stabil
1. Host memulai room setelah anggota siap; server menetapkan countdown/start timestamp.
2. Satu race session dan attempt pribadi per pemain.
3. Supabase Realtime Broadcast untuk snapshot posisi/lajur terbatas (target awal 10–15 update/detik); Presence hanya untuk roster.
4. Ranking berdasarkan lap/checkpoint/progress, bukan posisi layar.
5. Reconnect/grace period; pemain putus digantikan AI setelah batas waktu.
6. Uji dua akun/perangkat dan beban bertahap sampai target 20–100 pemain total.

## Batas arsitektur
- Room, kode, roster, ready/unready, dan private room topic belum berarti multiplayer race.
- Broadcast posisi adalah sinkronisasi visual awal, bukan fisika server-authoritative/anti-cheat penuh.
- Tidak menulis posisi kart per frame ke PostgreSQL.
- Evaluasi Node/Colyseus hanya bila pengukuran membuktikan Broadcast tidak cukup.
- CBT sumber tetap read-only dan belum terintegrasi.


## Penguatan fondasi room — selesai 22 Desember 2026
- [x] Satu pemain hanya memiliki satu membership room pada satu waktu; dijaga oleh unique index dan advisory lock RPC.
- [ ] Uji dua permintaan join bersamaan untuk akun yang sama.
- [ ] Lanjutkan ke countdown/race session setelah kontrak room dan pengujian dua akun terverifikasi.


## Kontrol dan AI — patch implementasi
- [x] Tombol sentuh kiri/kanan besar untuk ponsel; swipe dan keyboard tetap didukung.
- [x] Rival mulai di belakang pemain dan mengejar secara bertahap.
- [x] Deteksi benturan kart pemain–rival dengan cooldown dan knockback.
- [ ] Uji langsung ponsel: tap, swipe, tabrakan kart, penalti nyawa, dan perilaku AI menghindari rintangan.


## Room-first lounge — implementasi awal
- [x] Pemain tanpa room langsung melihat daftar room sebagai halaman awal lounge.
- [x] Buat room dan gabung lewat kode dari halaman daftar.
- [x] Setelah masuk room, tampilkan scene lounge, roster, kode, ready/unready, dan keluar.
- [x] Profil menyediakan empat gaya avatar DiceBear tanpa unggah/unduh.
- [x] Chat sementara per room dan ticker pengumuman dari pesan yang ditandai speaker.
- [ ] Uji dua akun nyata untuk chat, ticker, roster, dan pergantian room.
- [ ] Evaluasi moderasi chat sisi server sebelum penggunaan siswa secara luas.
- [ ] Multiplayer race tetap menunggu solo stabil dan kontrak start bersama.


## Penguatan fondasi sebelum fitur room berikutnya
- [x] Room create + membership host atomik.
- [x] Leave + transfer host + delete room kosong atomik.
- [x] Roster berubah melalui trigger database dan private Broadcast; snapshot server tetap sumber kebenaran.
- [x] Hilangkan global Presence dari scene; peserta 3D dibatasi pada room aktif.
- [x] Tutup jalur Broadcast INSERT dari browser.
- [x] Validasi chat di Edge Function; chat ephemeral tanpa tabel pesan.
- [x] Cleanup room waiting yang kedaluwarsa saat action lobby.
- [ ] Uji dua akun: create/join/ready/leave/host transfer, termasuk aksi hampir bersamaan.
- [ ] Pastikan Realtime Allow public access nonaktif dan uji isolasi antar-room.
- [ ] Uji chat dua arah, nama pengirim tidak dapat dipalsukan, penolakan link/pesan panjang, dan ticker.
- [ ] Pertimbangkan rate limit global/moderasi sebelum chat dipakai luas di sekolah.
- [ ] Baru setelah lobby lolos uji dan Grisan Circuit solo stabil, desain countdown/race session.


## Fokus audit dan batch perbaikan — 22 Desember 2026
Fitur baru ditahan sampai temuan audit selesai diperbaiki. Urutan:
1. **Batch 0 — database/migration:** cocokkan enam timestamp migration dengan live history, perbaiki default avatar_config, revoke privilege berlebih, tinjau index FK, uji provisioning akun baru.
2. **Batch 1 — Avatar Studio:** model voxel, hapus spiky, outfit lengkap, tab, anchor aksesori, tombol kembali Lounge, samakan representasi avatar pada preview/room/roster.
3. **Batch 2 — Grisan Circuit:** segmen gate dan obstacle aman, respawn/protection, definisi nyawa, skor sesi vs poin akun, BOOST timing/siklus, HUD kontras dan tidak tertutup overlay, attempt idempotent/expiry.
4. **Batch 3 — stabilitas:** room refresh retry, admin provisioning, Realtime/chat, CI reproducibility, Deno check, browser E2E desktop/ponsel.
Semua perubahan dikerjakan pada satu branch terkoordinasi dan dirilis setelah verifikasi. Tidak mengubah alur utama dan tidak menambahkan multiplayer race.
