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


## Audit terpadu — checklist tambahan 22 Desember 2026
### Database dan akun
- [ ] Cocokkan enam versi migration repository dengan schema_migrations live dan statements SQL; pastikan instalasi baru berjalan dalam urutan benar.
- [ ] Migration baru memperbarui default avatar_config dan privilege game_profiles.
- [ ] Verifikasi has_table_privilege anon/authenticated: tidak ada TRUNCATE/TRIGGER/REFERENCES yang tidak diperlukan; update hanya kolom aman.
- [ ] Buat akun uji baru melalui admin bulk-create; pastikan profile insert berhasil dengan default lengkap; hapus/bersihkan akun uji setelah tes.
- [ ] Uji satu attempt aktif per pemain dan expiry/cleanup; histori lama tidak terhapus.
- [ ] Verifikasi RPC execute hanya service_role dan RLS tetap sesuai.

### Avatar
- [ ] Avatar berbentuk voxel/kotak konsisten; tidak ada rambut runcing/kerucut.
- [ ] Semua outfit mengubah torso, lengan, bawahan, dan sepatu sesuai desain.
- [ ] Tab kategori berfungsi tanpa scroll panjang; preview tetap terlihat.
- [ ] Aksesori tidak mengambang/menembus pada tampak depan, samping, belakang.
- [ ] Tombol Kembali ke Lounge dan Simpan terlihat jelas.
- [ ] Preview, Lounge, room roster dan thumbnail memakai representasi yang konsisten.
- [ ] Simpan, reload, logout/login, dua akun, desktop/ponsel.

### Racing dan HUD
- [ ] Semua lima gate diuji; obstacle berikutnya memiliki jarak aman berbasis waktu tempuh.
- [ ] Saat soal terbuka, timer balapan berhenti; setelah lanjut, ada zona aman yang cukup.
- [ ] Tabrakan mengurangi satu nyawa, memulihkan posisi, dan memberi invulnerability window; tidak ada hit beruntun.
- [ ] Tiga nyawa habis menghasilkan game over; progres soal server tetap utuh.
- [ ] Skor sesi dan poin akun tampil terpisah; cocokkan hasil, ledger, profil, leaderboard.
- [ ] BOOST meter/durasi dapat dijelaskan dan diuji; waktu respons dihitung sejak soal benar-benar dibuka.
- [ ] Retry jawaban final setelah timeout tidak menggandakan reward dan tetap memulihkan hasil.
- [ ] HUD tetap terbaca saat kuis, audio, BOOST, kontrol dan safe-area mobile aktif.

### Lounge, admin, dan CI
- [ ] Refresh room gagal tidak mengeluarkan pemain dari state room; retry berhasil.
- [ ] Dua akun menguji create/join/ready/leave/host transfer/chat dan isolasi Realtime.
- [ ] Verifikasi Realtime Allow public access nonaktif.
- [ ] Uji bulk-create 1, 20, dan 100 akun; cek batas waktu dan kegagalan parsial.
- [ ] Uji edit nama, kelas, reset PIN, dan alur akun nonaktif bila ditambahkan.
- [ ] Typecheck/build; Deno check Edge Functions; migration/RLS verification.
- [ ] Uji browser alur Login → Lounge → Racing → lima soal → finish → leaderboard pada desktop dan ponsel.

## Batch 0 — verifikasi database (22 Desember 2026)
- [x] Remote migration history berisi 17 versi; file repository dipulihkan agar timestamp/nama cocok.
- [x] Default avatar_config memiliki semua field wajib dan lolos uji constraint melalui transaksi UPDATE/ROLLBACK.
- [x] Constraint avatar tervalidasi dan 3/3 profil existing tetap lengkap.
- [x] Effective privilege authenticated: SELECT tersedia; INSERT, table UPDATE, DELETE, TRUNCATE, TRIGGER, REFERENCES tidak tersedia.
- [x] UPDATE kolom terbatas pada display_name, avatar_key, avatar_config, updated_at.
- [ ] Buat peserta uji melalui admin bulk-create dan pastikan profile insert berhasil; bersihkan akun uji setelah verifikasi.
- [ ] Uji penyimpanan profil dari browser.
- [ ] Jalankan supabase migration list lokal dan simulasi instalasi database bersih bila CLI/environment tersedia.

## Batch 1 — Avatar Studio voxel (implementasi branch audit)
- [ ] TypeScript check dan production build pada branch perubahan.
- [ ] Buka Profil; tombol Kembali ke Lounge bekerja.
- [ ] Tab Karakter/Pakaian/Aksesori berpindah tanpa menghapus pilihan tab lain.
- [ ] Semua rambut lama/baru tampil tanpa kerucut/runcing; nilai legacy spiky jatuh ke rambut pendek.
- [ ] Setiap outfit memengaruhi badan dan lengan; bawahan dan sepatu terlihat utuh.
- [ ] Cek seluruh aksesori dari depan, samping, belakang; tidak clipping/terbang.
- [ ] Simpan profil, muat ulang, logout/login; pilihan tetap konsisten.
- [ ] Avatar 3D di Lounge dan thumbnail SVG di header/kartu/roster memakai warna dan gaya yang sama.
- [ ] Dua akun berbeda menampilkan konfigurasi masing-masing.
- [ ] Desktop dan ponsel: preview, tab, tombol, dan scroll nyaman; fallback WebGL tetap aman.
- Catatan: kode Batch 1 berada di branch audit dan belum diuji browser atau dirilis.

## CI Batch 1 — 22 Desember 2026
- [x] GitHub Actions #355 pada commit `58605748426d9fc00e69e52496a0705f9fc94841`: dependency install SUCCESS, TypeScript check SUCCESS, production build SUCCESS.
- [ ] Browser visual, simpan/muat ulang, dua akun, multi-angle, desktop/ponsel masih pending.
- Catatan: CI build tidak membuat deployment Vercel.

## Batch 2 — Grisan Circuit stabilization
- [ ] Jalankan lima ronde; setelah setiap gate, ukur jarak ke obstacle berikutnya dan pastikan tidak ada tabrakan instan setelah resume.
- [ ] Uji speed normal dan BOOST; zona aman tetap cukup pada speed maksimum.
- [ ] Tabrakan pertama/kedua hanya mengurangi satu nyawa; cooldown 1,2 detik mencegah hit beruntun; nyawa ketiga memicu game over.
- [ ] HUD menampilkan KOIN SESI, SKOR SESI, POIN AKUN; poin akun tetap dash sampai hasil final tersimpan.
- [ ] HUD tetap terbaca saat kartu soal muncul; overlay tidak menggelapkan teks/ikon secara berlebihan.
- [ ] Waktu BOOST hanya mengukur waktu menjawab sejak question_started_at; waktu berkendara menuju gate berikutnya tidak mengurangi gain.
- [ ] Mulai balapan baru saat attempt lama aktif; attempt lama berubah failed dan hanya satu attempt baru berstatus active.
- [ ] Tutup tab/keluar di tengah race, lalu mulai lagi; tidak ada unique-index error.
- [ ] Jawaban final dengan jaringan lambat/retry; pastikan reward tidak ganda dan hasil bisa dipulihkan.
- [ ] Cocokkan SKOR SESI dengan POIN AKUN/ledger/leaderboard; jangan menyamakan skor lokal dengan poin yang disimpan.

## CI Batch 2 — 22 Desember 2026
- [x] GitHub Actions #362 pada commit 143487d4964275ef7694fe5d2493fc22f1344ded: dependency install, TypeScript check, dan production build SUCCESS.
- [ ] Browser E2E dan pemeriksaan visual tetap pending.
- Catatan: CI tidak melakukan deployment Vercel; branch audit masih memiliki 0 deployment.

- [ ] Meter BOOST naik saat jawaban benar, tampil AKTIF dengan sisa detik saat burst berjalan, lalu menjadi TERPAKAI/0% setelah durasi habis; reward BOOST server tetap tersimpan.

## CI Batch 2 final — 22 Desember 2026
- [x] GitHub Actions #363 pada commit 86c5b0947b80ab925fde64b6d53980c997a1f6b3: npm install, TypeScript check, production build SUCCESS.
- [x] Vercel branch audit tetap 0 deployment setelah perubahan UI/scene.
- [ ] Browser E2E dan inspeksi visual belum dilakukan.


## Checklist room race terpadu — 23 Desember 2026

### Uji dua akun/perangkat sebelum uji kapasitas
- [ ] Create room dengan mode qualification; join akun kedua; pastikan mode dan roster sama.
- [ ] Qualification: satu attempt per pemain, hasil benar/durasi muncul, gagal/selesai tersiar tanpa polling.
- [ ] Ready ditolak sebelum qualification selesai; host ganti mode ke solo-best/random dan semua ready direset.
- [ ] Solo-best: hasil practice sesuai kelas menentukan grid; akun tanpa hasil diberi fallback acak yang tersimpan.
- [ ] Random: grid ditetapkan satu kali dan tidak berubah saat refresh/reconnect.
- [ ] Minimal 2 pemain dan semua anggota siap; start ditolak jika ada anggota belum siap.
- [ ] Klik start ganda/retry menghasilkan satu sesi dan satu race attempt per pemain.
- [ ] Semua pemain melihat countdown timestamp yang sama dan kart remote bergerak melalui Broadcast.
- [ ] Jawaban, BOOST, fail, reward, dan hasil tetap konsisten di server; qualification tidak memberi reward.
- [ ] Active practice tidak ditutup otomatis dan memblokir start sampai selesai.
- [ ] Uji reconnect saat waiting, countdown, dan balapan; catat posisi lintasan yang belum pulih penuh.
- [ ] Semua attempt terminal membuat room finished dan standings room tampil.
- [ ] Host leave/disconnect dan pemain leave selama race ditangani tanpa room/session menggantung.

### Uji 15 peserta
- [ ] Uji bertahap 2 → 5 → 10 → 15 akun/perangkat.
- [ ] Ukur pesan Broadcast, latency, kart stale, reconnect, penggunaan Realtime dan PostgreSQL.
- [ ] Pastikan tidak ada polling cepat atau write gerak ke database.

Belum satu pun checklist di atas dinyatakan lulus hanya berdasarkan CI; browser/multi-akun harus diuji terpisah.


### Tambahan pengujian concurrency dan pemain keluar
- [ ] Uji ready toggle bersamaan dengan host start; hasil harus konsisten dan tidak menerima pemain yang belum siap.
- [ ] Uji dua permintaan start bersamaan; hanya satu sesi/attempt per pemain.
- [ ] Uji pemain keluar saat countdown dan saat balapan; attempt-nya menjadi failed dengan durasi dari timestamp start bersama.
- [ ] Uji host keluar saat waiting dan saat racing; host waiting berpindah ke anggota berikutnya, sesi race tetap berjalan.
- [ ] Uji pemain yang sudah keluar tetap tampil dengan nama yang benar pada standings.
- [ ] Uji room menjadi finished jika attempt terakhir gagal karena pemain keluar.
