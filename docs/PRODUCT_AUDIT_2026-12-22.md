# Audit Terpadu dan Masukan Pengguna — 22 Desember 2026

## Tujuan dan status
Dokumen ini menggabungkan keluhan terbaru pengguna dengan pemeriksaan kode aktual pada branch main. Ini adalah **audit statis tahap temuan**, bukan klaim bahwa seluruh pengujian runtime sudah selesai. Tidak ada perubahan gameplay atau avatar dalam commit arsip ini.

- Repository: `heins14/grisan-universe`
- Branch: `main`
- HEAD yang diperiksa: `36592a335135d8dcae382746b742462a40433f17`
- Browser E2E, multi-account, perangkat desktop/ponsel, dan inspeksi visual langsung belum dilakukan.

## 1. Masukan pengguna yang harus dipertahankan
1. Setelah mengedit avatar harus ada tombol/link **Kembali ke Lounge** yang jelas.
2. Avatar masih terlihat aneh; gaya rambut runcing seperti duri harus dihapus.
3. Bentuk karakter diarahkan ke gaya voxel/kotak ala Roblox: kepala, torso, lengan, tangan, kaki, sepatu, dan rambut konsisten. Hindari campuran bentuk bulat/kapsul yang tidak menyatu.
4. Pilihan pakaian harus mengubah keseluruhan outfit, termasuk badan/lengan dan bawahan bila relevan; bukan hanya mengganti atasan.
5. Editor memakai tab kategori agar tidak perlu scroll panjang.
6. Aksesori harus terpasang wajar pada kepala/telinga/wajah dan tidak mengambang/menembus model.
7. Jarak gerbang soal dan rintangan harus aman; pemain perlu waktu membaca/menjawab lalu mengendalikan kart.
8. Nyawa harus punya fungsi jelas. Tabrakan tidak boleh membuat pemain terasa langsung mengulang dari awal; perlu pemulihan/respawn yang adil.
9. Skor balapan harus dibedakan dari poin akun yang benar-benar direkam.
10. HUD harus terbaca dan berfungsi: kontras, posisi, lapisan, ukuran, dan tombol desktop/ponsel.
11. Keluhan hari ini dan keputusan harus tercatat; periksa akar masalah seluruh kode sebelum patch baru, hindari tambal-sulam dan jangan mengubah tujuan produk.

## 2. Temuan langsung pada kode

### Avatar
- `app/components/avatar-model.ts` masih memakai `SphereGeometry`, `CapsuleGeometry`, dan `ConeGeometry` sebagai bentuk dominan; belum menyerupai voxel/kotak.
- Opsi `spiky` mengganti rambut menjadi `ConeGeometry(.43,.72,8)`; inilah penyebab bentuk runcing.
- Semua outfit berbagi torso dasar yang sama. Perubahan outfit sebagian besar menambah bentuk; lengan tetap memakai material shirt dan celana tetap sama. Jadi variasi pakaian belum berupa satu set outfit utuh.
- `app/components/avatar-customizer.tsx` merender semua kategori dan warna sekaligus; belum ada tab. Kartu saat ini berupa emoji + teks, bukan thumbnail model.
- `app/profile/page.tsx` memiliki brand link ke `/lounge`, tetapi tidak ada tombol navigasi kembali eksplisit di area aksi editor.
- Builder yang sama dipakai preview dan Lounge, tetapi kesamaan builder belum membuktikan framing, skala, pencahayaan, dan tampilan semua sudut sudah cocok.

### Grisan Circuit: gerbang, rintangan, nyawa
- `app/components/three-racing-scene.tsx` menempatkan rintangan awal pada `z = -27 - i * 25`, sedangkan gerbang pada `z = -82 - (round - 1) * 216`.
- Ada rintangan hanya sekitar 5 unit dari gerbang pertama. Pada kecepatan dasar 18 unit/detik, jeda itu sekitar 0,28 detik. Ini mendukung keluhan bahwa setelah menjawab pemain dapat langsung bertemu rintangan.
- Gerbang membuka soal dan menjeda scene, tetapi tidak ada zona aman khusus setelah kuis; rintangan dekat tetap menunggu saat scene berjalan lagi.
- `app/racing/page.tsx` memberi tiga nyawa. Tabrakan mengurangi satu; pada nol, attempt dikirim sebagai `failed`, game over tampil, dan pemain harus memulai attempt baru.
- Cooldown sekitar 0,9–1,15 detik hanya mencegah pengurangan nyawa berulang. Tidak ada respawn/checkpoint atau perlindungan memadai setelah melanjutkan kuis.
- Nyawa saat ini adalah batas kegagalan, bukan sistem pemulihan.

### HUD dan skor
- HUD merupakan overlay CSS `.buto-hud` dengan z-index 12; audio 18, panel kuis 30, tombol keluar 35. Aturan lebar HUD ditimpa lagi oleh media query. Semua stacking/layout perlu diuji pada viewport nyata.
- HUD SKOR dihitung lokal: `distanceScore + coins * 10 + correct * 200`.
- Poin akun final dihitung server: `10 * correctCount + floor(boost / 10)`. Penyelesaian attempt dan ledger dilakukan lewat RPC `complete_racing_attempt`.
- Action `fail` hanya mengubah status attempt menjadi `failed`; tidak menulis reward.
- Jadi label HUD `SKOR` bukan poin akun. Koin dan jarak belum menjadi poin akun.

### Penyimpanan dan leaderboard
- Riwayat profil membaca `player_point_events`; total poin profil berasal dari penjumlahan event ledger.
- Leaderboard Total Poin menjumlahkan ledger; leaderboard Grisan Circuit membaca attempt completed dan menghitung poin dari jawaban benar serta BOOST.
- Kesimpulan kode: poin akun dicatat untuk attempt yang menyelesaikan lima soal; skor jarak/koin lokal tidak menjadi poin akun. Attempt gagal tidak menghasilkan poin pada jalur fail saat ini.
- Ini belum menggantikan verifikasi database langsung atau browser.

## 3. Rancangan koreksi yang disarankan — belum diimplementasikan
1. **Avatar:** ganti bentuk dominan kapsul/bola dengan geometri voxel/kotak membulat; hapus `spiky`; buat outfit sebagai satu set komponen (torso, lengan, bawahan, sepatu) per jenis pakaian; pasang aksesori pada anchor kepala.
2. **Editor:** tab tetap (Karakter, Rambut, Pakaian, Aksesori, Warna), preview tetap terlihat, tombol Kembali ke Lounge dan Simpan mudah ditemukan. Thumbnail pilihan harus merepresentasikan bentuk aktual.
3. **Spacing:** susun lintasan sebagai zona aman → gerbang/kuis → zona pemulihan → rintangan berikutnya. Jangan memakai obstacle periodik yang tidak sadar posisi gerbang. Tetapkan jarak berdasarkan waktu tempuh.
4. **Nyawa:** tabrakan mengurangi satu nyawa, memicu pemulihan/respawn ke titik aman, lalu memberi invulnerability window jelas. Game over hanya ketika semua nyawa habis; progres soal tervalidasi tidak dihapus.
5. **Skor:** pisahkan **Skor sesi** (jarak/koin/aksi lokal) dan **Poin akun** (reward server). Jangan sebut skor sesi sebagai poin tersimpan. Tentukan dulu apakah koin dikonversi menjadi reward; jangan menulis DB per frame.
6. **HUD:** layout desktop/ponsel dengan safe area untuk audio, BOOST, kontrol dan soal; latar solid/opaque, kontras tinggi, state tombol jelas; uji stacking dan interaksi.
7. **Verifikasi:** typecheck/build, alur browser penuh, simpan/muat ulang avatar, dua akun/room, lima soal, tabrakan/nyawa, riwayat poin, leaderboard, desktop dan ponsel. Checklist hanya ditandai selesai berdasarkan bukti.

## 4. Audit lanjutan yang masih wajib
- [x] Memeriksa HEAD/tree dan dokumen status.
- [x] Memeriksa model/editor avatar, halaman profil, halaman Racing, scene Three.js, fungsi racing-game dan leaderboard.
- [x] Menemukan perbedaan skor HUD lokal dan reward server serta jalur gagal tanpa reward.
- [ ] Memeriksa semua route, komponen, server actions, Edge Functions, migrations, grants/RLS, dan konfigurasi CI sebagai satu alur.
- [ ] Menjalankan pemeriksaan otomatis TypeScript/build dan pemeriksaan Edge Functions/SQL yang tersedia.
- [ ] Uji browser desktop/ponsel untuk avatar, HUD, race, penyimpanan, leaderboard.
- [ ] Verifikasi layanan live terhadap commit dan hasil browser.

## 5. Aturan kerja
- Jangan menambah fitur baru sebelum audit dan perbaikan Avatar Studio selesai.
- Jangan memperbaiki gejala CSS tanpa memeriksa DOM, stacking context, ukuran scene, dan state React.
- Jangan mengubah reward/database tanpa memeriksa RPC, Edge Function, leaderboard, riwayat profil, dan dokumentasi.
- Perubahan berikutnya harus satu batch terkoordinasi: kode, tests/checklist, README, Arsip Induk, Known Issues, Changelog, Development Log.
- Jangan mengklaim browser E2E, multi-account, atau device test bila tidak dijalankan.
- Alur utama tetap Login → Lounge/room → Grisan Circuit solo → lima soal → BOOST → finish/hasil → leaderboard. Multiplayer race lintas perangkat di luar lingkup.

## 6. File yang diperiksa pada tahap ini
`app/components/avatar-model.ts`, `app/components/avatar-customizer.tsx`, `app/profile/page.tsx`, `app/profile/actions.ts`, `app/racing/page.tsx`, `app/components/three-racing-scene.tsx`, `supabase/functions/racing-game/index.ts`, `supabase/functions/leaderboard/index.ts`, serta `README.md`, `PROJECT_MASTER.md`, `KNOWN_ISSUES.md`, `TESTING.md`, `GRISAN_CIRCUIT.md`, `SCORING_AND_LEADERBOARD.md`, `DEVELOPMENT_LOG.md`, dan `CHANGELOG.md`.

---
