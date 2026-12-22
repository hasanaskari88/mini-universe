# Strategi Pengujian

Diperbarui: 22 Desember 2026.

## Bukti build terakhir
- Commit audio `eb17d98799a54fb5c7d218739c4a0180f9340d26`: Vercel Production READY.
- GitHub Actions run #324 / `50949438126`: TypeScript check dan production build SUCCESS.
- Build bukan pengganti uji browser visual, audio, dan gameplay. Batch gameplay revision ini belum diuji browser.

## Gameplay solo
- [ ] Desktop/ponsel: mulai, pindah lajur, pause/resume, finish, coba lagi.
- [ ] BOOST manual membuka soal dan menghentikan simulasi.
- [ ] Jawaban benar menambah charge; salah tidak menambah charge.
- [ ] Lima gerbang kuis dan attempt lima ronde tetap benar.
- [ ] AI menghindari rintangan, menerima penalti tabrakan, dan tidak teleport.
- [ ] Efek dan musik dapat dimatikan terpisah; preferensi tersimpan.
- [ ] Musik berhenti saat pause, kuis, game over, finish, dan keluar.
- [ ] HUD/audio/BOOST/kontrol tidak bertumpuk di desktop dan ponsel.
- [ ] WebGL dan frame rate diuji pada ponsel kelas menengah.

## Lobby dan keamanan
- [x] Tabel room/membership, RLS, RPC join row-lock, dan Edge Function lobby tersedia.
- [ ] Uji dua akun: create, join, roster, ready/unready, host transfer.
- [ ] Verifikasi private channel anggota dan penolakan non-anggota.
- [ ] Verifikasi Realtime Allow public access nonaktif.

## Multiplayer race — belum tersedia
- [ ] Countdown serentak dan race session.
- [ ] Attempt pribadi per pemain.
- [ ] Broadcast snapshot kart terbatas tanpa write per frame ke database.
- [ ] Ranking progress, reconnect, dan host disconnect.
- [ ] Load test sampai target 20–100 pemain total.


## Konsistensi membership room
- [x] Sebelum perubahan, query duplikasi membership mengembalikan nol baris.
- [x] Migration `prevent_multiple_racing_room_memberships` berhasil diterapkan.
- [x] Query katalog PostgreSQL mengonfirmasi unique index pada `racing_room_players.player_id`.
- [ ] Uji race condition join serentak dari dua sesi untuk akun yang sama.
- [ ] Uji alur room create/join/ready/leave pada dua akun nyata.


## Kontrol sentuh dan interaksi rival
- [ ] HP: tombol kiri/kanan mudah ditekan dengan satu tangan dan tidak memicu zoom/scroll.
- [ ] HP: swipe kiri/kanan berpindah satu lajur; swipe vertikal tidak mengubah lajur.
- [ ] Desktop: tombol panah dan A/D tetap berfungsi.
- [ ] Rival terlihat mulai di belakang pemain lalu mengejar secara wajar.
- [ ] Kontak kart pemain–rival mengurangi satu nyawa, memberi jarak/knockback, dan cooldown mencegah pengurangan berulang.
- [ ] Rival menghindari rintangan; jika gagal, terlihat melambat/kehilangan nyawa.


## Room-first lounge dan chat
- [ ] Akun tanpa room melihat daftar room dan dapat membuat room.
- [ ] Akun dapat bergabung memakai kode dan masuk ke lounge room.
- [ ] Dua akun melihat roster/ready state yang konsisten.
- [ ] Pesan chat dari satu akun muncul pada akun lain di room yang sama.
- [ ] Pesan speaker muncul sebagai ticker; pesan biasa tidak.
- [ ] Pesan tidak berlanjut setelah reload/keluar room (ephemeral).
- [ ] Tautan ditolak dan pesan dibatasi 120 karakter.
- [ ] Avatar DiceBear tampil pada profil, daftar room, dan roster di desktop/ponsel.
- [ ] Periksa fallback jika layanan avatar pihak ketiga gagal.
