# Strategi Pengujian

Diperbarui: 22 Desember 2026.

## Bukti build terakhir
- Branch `main` pada SHA `0616d5a6aa470db9f71b256ad57cfa54d62230d8`.
- GitHub Actions run #331 / `50971408929` pada SHA `80c94074579c0dd6781ba501984cabf48c08e208`: TypeScript check dan production build SUCCESS.
- Vercel Production deployment untuk SHA `0616d5a6aa470db9f71b256ad57cfa54d62230d8`: READY.
- CI/build bukan pengganti uji browser, transaksi database, Realtime dua akun, audio, gameplay, atau performa perangkat.
- Audit statis sebelum pengujian dicatat di [CODE_AUDIT_2026-12-22.md](./CODE_AUDIT_2026-12-22.md).

## Gameplay solo
- [ ] Desktop/ponsel: mulai, pindah lajur, pause/resume, finish, coba lagi.
- [ ] BOOST manual membuka soal dan menghentikan simulasi.
- [ ] Jawaban benar menambah charge; salah tidak menambah charge.
- [ ] Tepat lima gerbang kuis dan lima ronde soal.
- [ ] AI menghindari rintangan, menerima penalti tabrakan, dan tidak teleport.
- [ ] Efek dan musik dapat dimatikan terpisah; preferensi tersimpan.
- [ ] Musik berhenti saat pause, kuis, game over, finish, dan keluar.
- [ ] HUD/audio/BOOST/kontrol tidak bertumpuk di desktop dan ponsel.
- [ ] WebGL dan frame rate diuji pada ponsel kelas menengah.
- [ ] Skor/hasil leaderboard menunjukkan jumlah soal yang benar (saat ini kode leaderboard masih mengirim total 8, sedangkan gameplay aktif 5; temuan audit).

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

## Pengujian fondasi room — tambahan
- [ ] Dua akun: host membuat room, pemain kedua join, kedua roster identik.
- [ ] Ready/unready dari satu akun memperbarui akun lain melalui trigger Broadcast.
- [ ] Host keluar saat ada anggota lain: host tertua berikutnya menjadi host dan semua klien memperbarui roster.
- [ ] Dua operasi join/leave berdekatan tidak membuat membership ganda atau room tanpa host.
- [ ] Room expired tidak muncul di list/current; membership kedaluwarsa dibersihkan.
- [ ] Akun dari room lain/non-member tidak dapat subscribe ke topic atau mengambil roster.
- [ ] Verifikasi Realtime Allow public access nonaktif.
- [ ] Chat: nama pengirim selalu berasal dari profil server; payload client tidak dapat menyamar sebagai pemain lain.
- [ ] Chat: tautan/pesan kosong/pesan lebih dari 120 karakter ditolak; laju tinggi menerima 429 bila instance yang sama menangani request.
- [ ] Pesan chat tidak tersimpan setelah reload/keluar; tidak ada tabel chat.
- [ ] Event room_changed berasal dari trigger database, bukan dari aksi Broadcast client.

## Bukti build rilis — 22 Desember 2026
- [x] GitHub Actions #331: TypeScript check SUCCESS.
- [x] GitHub Actions #331: production build SUCCESS.
- [x] Vercel Production deployment untuk SHA `0616d5a6aa470db9f71b256ad57cfa54d62230d8`: READY.
- [x] Supabase Edge Function racing-lobby v2 aktif dengan JWT verification.
- [ ] Browser dua akun/perangkat: roster, host transfer, dan chat.
- [ ] Mobile browser: layout room list, lounge, dan input chat.
- [ ] Pastikan Realtime Allow public access nonaktif dan uji isolasi room.
