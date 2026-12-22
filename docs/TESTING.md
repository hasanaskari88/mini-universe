# Strategi Pengujian
Diperbarui: 22 Desember 2026.

## Bukti kode dan server
- GitHub main berisi perbaikan lima soal dan finalisasi reward atomik.
- Migration `atomic_racing_completion_and_five_question_limits` berhasil diterapkan.
- Edge Function racing-game v9 dan leaderboard v6 aktif dengan JWT verification.
- Ini bukan bukti browser E2E, uji dua akun, atau visual/performa perangkat.

## Gameplay solo
- [ ] Desktop/ponsel: mulai, pindah lajur, pause/resume, finish, retry.
- [ ] BOOST manual membuka soal dan menghentikan simulasi.
- [ ] Jawaban benar menambah charge; salah tidak menambah charge.
- [ ] Tepat lima gerbang dan lima ronde soal.
- [ ] AI menghindari rintangan, menerima penalti tabrakan, dan tidak teleport.
- [ ] Efek dan musik bisa dimatikan terpisah; preferensi tersimpan.
- [ ] Musik berhenti saat pause/kuis/game over/finish/keluar.
- [ ] HUD, audio, BOOST dan kontrol tidak bertumpuk di desktop/ponsel.
- [ ] WebGL dan frame rate diuji di ponsel kelas menengah.
- [x] Total soal leaderboard disamakan menjadi lima.
- [x] Attempt selesai dan reward ledger ditulis dalam satu RPC/transaksi.
- [x] Constraint attempt membatasi ronde 1–5 dan jawaban benar 0–5.
- [ ] Uji lima soal penuh, hasil poin, dan leaderboard melalui browser.
- [ ] Uji pengiriman jawaban ronde terakhir bersamaan/berulang; pastikan hanya satu reward.

## Lobby dan keamanan
- [x] Tabel room/membership, RLS, RPC join row-lock dan Edge Function tersedia.
- [ ] Dua akun: create, join, roster, ready/unready, host transfer.
- [ ] Private channel anggota dan penolakan non-anggota.
- [ ] Realtime Allow public access nonaktif.
- [ ] Chat dua arah, ticker, ephemeral, batas 120 karakter, tautan ditolak.

## Kontrol perangkat
- [ ] HP: tombol kiri/kanan satu tangan; swipe horizontal; swipe vertikal tidak mengubah lajur.
- [ ] Desktop: panah dan A/D berfungsi.
- [ ] Rival terlihat dari awal dan mengejar wajar; tabrakan tidak berulang tanpa cooldown.
- [ ] Avatar, room list, lounge dan input chat tidak rusak di desktop/ponsel.

## Multiplayer race — belum tersedia
- [ ] Countdown bersama, race session, attempt per pemain, snapshot kart, reconnect, dan uji beban 20–100 pemain.

## Pemeriksaan visual avatar dan balapan (pembaruan 22 Desember 2026)
- [ ] Ganti setiap pilihan avatar di Profil, simpan, lalu pastikan model 3D lokal di lounge berubah sesuai pilihan.
- [ ] Masuk dengan dua akun berbeda; pastikan karakter 3D pemain lain memakai avatar_key masing-masing.
- [ ] Pastikan aksesori Petualang/Komet/Penjaga Hutan/Bintang terlihat dan tidak saling tertukar.
- [ ] Gerakkan avatar lokal; pastikan pose tangan/kaki tidak patah dan tetap responsif.
- [ ] Periksa pembalap/kart dari kamera balapan di desktop dan ponsel; pastikan detail tidak menutupi HUD atau mengganggu frame rate.
- Catatan: perubahan geometri 3D sudah diterapkan pada kode, tetapi belum diverifikasi lewat browser/perangkat nyata.


## Gerak avatar Lounge — pembaruan 22 Desember 2026
- [ ] WASD/panah: avatar menghadap arah maju/kiri/kanan/mundur sesuai vektor gerak, tidak berjalan mundur saat berpindah arah.
- [ ] Gerak diagonal tetap memiliki kecepatan yang sama dengan gerak lurus.
- [ ] Putaran arah terasa halus dan tidak membuat karakter berputar penuh saat melintasi sudut -180/180 derajat.
- [ ] Ayunan lengan dan kaki selaras dengan gerak; idle kembali saat input dilepas.
- [ ] Uji keyboard, kontrol sentuh (jika tersedia), dan performa desktop/ponsel.
- Catatan implementasi kode dasar sudah masuk; semua item pengujian di atas masih belum diverifikasi lewat browser nyata.


## Kustomisasi avatar — 22 Desember 2026
- [ ] Ubah warna kulit/rambut/mata, model rambut, pakaian, sepatu, dan aksesori; simpan lalu muat ulang profil.
- [ ] Pastikan setiap pilihan tersimpan di `game_profiles.avatar_config` dan ditolak bila nilai di luar allowlist.
- [ ] Masuk dua akun ke room yang sama; pastikan roster 3D menampilkan konfigurasi masing-masing.
- [ ] Periksa semua model rambut/aksesori di desktop dan ponsel; pastikan tidak clipping.
- [ ] Pastikan akun lama tetap tampil dengan preset fallback dan alur Grisan Circuit tidak berubah.
- Catatan: migration dan kode sudah diterapkan; checklist ini belum diuji lewat browser nyata.


## Pratinjau 3D Profil — pembaruan 22 Desember 2026
- [ ] Buka Profil; pastikan karakter 3D tampil dan dapat berputar ringan.
- [ ] Ubah setiap pilihan; pastikan preview berubah tanpa submit.
- [ ] Acak dan Atur ulang tidak menyimpan otomatis; tombol Simpan menyimpan pilihan terakhir.
- [ ] WebGL tidak tersedia: kontrol tetap bisa dipakai dan pesan fallback tampil.
- [ ] Setelah simpan dan muat ulang, preview Profil dan avatar Lounge memakai konfigurasi tersimpan.
- Catatan: kode preview sudah ditambahkan; semua butir masih menunggu uji browser nyata.


## Audit terpadu — pengujian tambahan wajib (22 Desember 2026)
- [ ] Profil menampilkan tombol kembali Lounge yang eksplisit dan bekerja.
- [ ] Avatar voxel: kepala, badan, lengan, tangan, kaki, sepatu; rambut tidak runcing; semua opsi pakaian mengubah outfit utuh.
- [ ] Tab editor berpindah tanpa scroll panjang; preview tetap terlihat dan pilihan tidak hilang.
- [ ] Aksesori diperiksa dari depan/samping/belakang pada editor dan Lounge.
- [ ] Setelah tiap gerbang kuis tersedia zona aman sebelum obstacle pada semua ronde/lajur.
- [ ] Satu tabrakan mengurangi satu nyawa, memicu pemulihan/respawn dan perlindungan; tidak ada tabrakan beruntun saat resume.
- [ ] Tiga nyawa habis menghasilkan game over; attempt gagal tidak dihitung sebagai hasil selesai.
- [ ] HUD ronde, nyawa, koin, skor sesi, poin akun, BOOST; kontras, ukuran, stacking dan posisi diuji desktop/ponsel.
- [ ] Cocokkan skor sesi, reward server, player_point_events, profil dan leaderboard.
- [ ] Uji pause/resume saat kuis, jawaban lambat, request error, retry, finish dan restart.
