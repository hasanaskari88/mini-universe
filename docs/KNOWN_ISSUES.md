# Masalah dan Pekerjaan Terbuka
Diperbarui: 22 Desember 2026.

## Selesai di sisi kode/server
- [x] Room persisten, create/join/list/current/get/ready/leave.
- [x] Host transfer atomik dan room kosong dihapus.
- [x] Satu membership per pemain.
- [x] Event roster berasal dari trigger DB; chat diverifikasi server-side dan tidak disimpan.
- [x] Leaderboard total soal disamakan menjadi lima.
- [x] Attempt completed dan reward ledger atomik lewat RPC.
- [x] Constraint attempt disamakan dengan lima ronde.
- [x] Query inti room/member/profile mengembalikan error eksplisit jika gagal.
- [x] Edge Function racing-game v9, leaderboard v6 dan racing-lobby v4 aktif.

## Menunggu uji manual
- [ ] Dua akun: create/join/roster/ready/leave/host transfer.
- [ ] Private Realtime isolation dan Allow public access nonaktif.
- [ ] Chat dua arah, ticker, ephemeral dan batas input.
- [ ] Gameplay lima soal, BOOST, finish, poin, leaderboard.
- [ ] Visual/performa desktop dan ponsel.
- [ ] Posisi rival, AI menghindari rintangan, penalti tabrakan dan cooldown.

## Pekerjaan lanjutan
- [ ] Tambahkan unit/integration/browser test setelah pengujian manual awal.
- [ ] Tinjau lockfile untuk reproducibility CI.
- [ ] Leaked Password Protection Supabase Auth masih tercatat nonaktif pada advisor sebelumnya.
- [ ] Chat belum memiliki moderasi/pelaporan; rate limit best-effort per instance.
- [ ] Countdown, race session, kart sync dan multiplayer race belum tersedia.
- [ ] Target 20–100 pemain belum diuji.
- [ ] Integrasi bank soal CBT read-only belum aktif.

## Visual 3D — pembaruan kode 22 Desember 2026
- [x] `avatar_key` profil dihubungkan ke model karakter 3D lounge lokal.
- [x] Empat pilihan avatar kini memiliki warna dan aksesori 3D berbeda.
- [x] Model karakter mendapat wajah, pakaian, tangan, kaki, serta gerak idle/ayunan sederhana.
- [x] Kart balap mendapat detail bodywork membulat, visor, lampu, dan pembalap lebih ekspresif.
- [ ] Validasi visual lintas perangkat dan frame rate masih menunggu uji browser manual.


## Gerak avatar Lounge — 22 Desember 2026
- [x] Arah hadap avatar lokal diturunkan dari vektor gerak, bukan diarahkan terus-menerus ke portal.
- [x] Input diagonal dinormalisasi agar tidak lebih cepat.
- [x] Siklus jalan mengayunkan lengan dan kaki; idle saat tidak bergerak.
- [ ] Uji gerak dan animasi di browser desktop/ponsel belum dilakukan.
- [ ] Posisi/arah gerak avatar pemain lain belum disinkronkan; roster remote tetap idle.


## Kustomisasi avatar — 22 Desember 2026
- [x] Kolom `avatar_config` dan validasi allowlist database/server sudah diterapkan.
- [x] Profil menyimpan warna, rambut, mata, pakaian, sepatu, dan aksesori.
- [x] Konfigurasi avatar diteruskan oleh Edge Function roster dan dipakai oleh renderer Lounge.
- [ ] Uji simpan/muat ulang, dua akun, dan visual desktop/ponsel masih pending.
- [x] Pratinjau profil emoji diganti dengan pratinjau 3D langsung berbasis Three.js.
- [ ] Kecocokan visual pratinjau Profil dan Lounge, simpan/muat ulang, dua akun, serta perangkat desktop/ponsel masih menunggu uji browser.


## Pratinjau editor 3D Profil — 22 Desember 2026
- [x] Halaman Profil memakai pratinjau Three.js dan pilihan kustom yang memperbarui preview secara langsung.
- [x] Tombol Acak dan Atur ulang hanya mengubah state lokal; penyimpanan tetap melalui tombol Simpan profil.
- [x] Fallback pesan tersedia bila WebGL tidak dapat dibuat.
- [ ] Verifikasi browser, aksesibilitas, dan performa ponsel belum dilakukan.


## Audit terpadu 22 Desember 2026 — temuan baru
- [ ] Profil: tombol Kembali ke Lounge yang eksplisit.
- [ ] Avatar: hapus rambut kerucut/runcing; ubah bentuk dominan bulat/kapsul ke gaya voxel/kotak.
- [ ] Avatar: outfit utuh termasuk lengan dan bawahan, bukan hanya variasi atasan.
- [ ] Avatar Studio: tab kategori dan preview tetap; pilihan visual konsisten.
- [ ] Aksesori mengikuti anchor kepala/wajah dan lolos inspeksi semua sudut.
- [ ] Racing: zona aman antara gerbang kuis dan rintangan.
- [ ] Racing: desain ulang respawn/checkpoint, cooldown perlindungan, dan fungsi tiga nyawa.
- [ ] Racing: pisahkan Skor sesi lokal dari Poin akun server; putuskan status koin.
- [ ] HUD: audit DOM/state/CSS stacking, kontras, layout desktop/mobile, semua kontrol.
- [ ] Audit semua route, server actions, Edge Functions, migration, RLS/grants, dan CI sebelum patch.

Detail: [PRODUCT_AUDIT_2026-12-22](PRODUCT_AUDIT_2026-12-22.md).
