# Riset dan Keputusan Avatar Custom — 22 Desember 2026

## Tujuan
Meningkatkan avatar Grisan Universe dari empat preset visual menjadi karakter 3D yang dapat dikustomisasi pemain dan tampil konsisten di halaman profil, Lounge, roster room, serta pengalaman game tanpa mengubah alur utama:

Login → Lounge/room → Grisan Circuit solo → lima soal → BOOST → finish → hasil/leaderboard.

## Kondisi kode saat ini — diperbarui setelah implementasi
- Profil menyimpan preset kompatibilitas `avatar_key` dan konfigurasi pilihan `game_profiles.avatar_config`.
- `app/profile/actions.ts` memvalidasi seluruh nilai melalui allowlist sebelum menyimpan; pemain hanya dapat memperbarui kolom profil yang diizinkan.
- Migration `20261222130000_add_custom_player_avatar_config.sql` menambahkan JSONB, default akun lama, constraint, dan grant kolom terbatas.
- `app/components/avatar-customizer.tsx` menyediakan kontrol pilihan, tombol acak/atur ulang, serta pratinjau 3D langsung yang mengikuti perubahan pilihan.
- `app/components/three-world-scene.tsx` menerapkan konfigurasi pada avatar 3D Lounge; Edge Function `racing-lobby` mengirim konfigurasi dari profil ke roster room.
- Tidak ada selfie, upload model siswa, SaaS avatar, atau dependency baru selain Three.js yang sudah dipakai.
- Pratinjau Profil dan renderer Lounge memakai konfigurasi serta geometri sejenis; keduanya merupakan renderer terpisah.

## Pilihan gratis yang diteliti

### 1. CharacterStudio — kandidat open-source
- Repository: https://github.com/M3-org/CharacterStudio
- Lisensi kode yang dinyatakan repository: MIT.
- Fitur yang didokumentasikan: editor point-and-click, impor VRM, pengaturan warna, animasi, optimasi, ekspor GLB/VRM.
- Prasyarat yang tercatat: aset harus dipasang terpisah (contohnya loot-assets); aset dan model pihak ketiga tetap perlu diperiksa lisensinya.
- Kelebihan: dapat di-host sendiri, kode dapat diperiksa/diubah, tidak bergantung pada kuota avatar SaaS.
- Kekurangan: bukan komponen plug-and-play Next.js; pemasangan aset dan integrasi editor/runtime akan menambah pekerjaan serta beban pemeliharaan.
- Sumber: https://github.com/M3-org/CharacterStudio

### 2. Avaturn — layanan hosted dengan jalur gratis
- Dokumentasi menyebut integrasi HTML/JS dan Three.js, serta pembuatan dan ekspor avatar gratis tanpa batas melalui alur pengembang dasarnya.
- Fitur kustomisasi yang disebutkan: bentuk tubuh, pakaian, aksesori, gaya rambut, sepatu, dan kacamata.
- Halaman harga menampilkan paket Pro berbayar untuk fitur lanjutan seperti API/SDK kustom, branding, pengelolaan pengguna sendiri, dan unggah pakaian.
- Artinya, jangan menganggap semua fitur SDK/API atau white-label tersedia gratis. Syarat paket perlu diperiksa ulang sebelum produksi.
- Sumber: https://docs.avaturn.me/ dan https://avaturn.me/pricing/

### 3. MetaPerson / Avatar SDK — bukan pilihan utama untuk produksi gratis
- Creator memungkinkan pembuatan dan ekspor avatar pertama secara gratis.
- Integrasi komersial/API dan pembuatan avatar tambahan memiliki batas atau biaya paket.
- Pembuatan avatar dari foto juga membawa kebutuhan privasi tambahan; tidak diperlukan untuk pengalaman anak sekolah.
- Sumber: https://avatarsdk.com/metaperson-creator/ dan https://avatarsdk.com/pricing-cloud/

### Catatan Ready Player Me
Ready Player Me bukan fondasi yang layak dipilih untuk implementasi baru; sumber yang ditemukan menyatakan platform avatarnya dihentikan pada 31 Januari 2026.
- Sumber: https://avatarsdk.com/ready-player-me-alternative/

## Keputusan teknis awal
**Utamakan editor avatar native Grisan berbasis Three.js, bukan menanam SDK eksternal terlebih dahulu.**

Alasan:
1. Runtime Three.js sudah menjadi bagian aplikasi; tidak perlu menambah layanan atau dependency besar.
2. Tampilan avatar dapat dibuat ringan untuk target perangkat sekolah/ponsel.
3. Tidak memerlukan foto wajah, akun layanan pihak ketiga, atau upload model dari siswa.
4. Konfigurasi dapat disimpan sebagai data sederhana dan digunakan ulang di profil, Lounge, roster, serta game.
5. Tidak ada biaya per avatar atau ketergantungan pada kuota layanan pihak ketiga.

CharacterStudio dipertahankan sebagai referensi dan opsi cadangan bila kebutuhan editor berkembang melebihi kemampuan builder native. Avaturn hanya dipertimbangkan jika uji integrasi membuktikan jauh lebih cepat dan syarat privasi, lisensi, serta paket gratisnya sesuai.

## Batas kustomisasi tahap pertama
Editor native sebaiknya menyediakan pilihan yang jelas dan ramah anak:
- Bentuk dasar tubuh (misalnya tipe tubuh/proporsi sederhana, bukan pengaturan ekstrem).
- Warna kulit.
- Gaya dan warna rambut.
- Bentuk/warna mata.
- Atasan, bawahan, dan warna pakaian.
- Sepatu.
- Aksesori kepala/wajah dan item dekoratif.
- Pratinjau 3D langsung, tombol acak, reset, dan simpan.

Tahap pertama menggunakan komponen geometri/material Three.js yang sudah ada. Jangan dulu membuat sistem pakaian modular kompleks, upload GLB oleh pemain, selfie-to-avatar, marketplace item, atau animasi rig baru.

## Rancangan integrasi data
- Tambahkan kolom JSONB terpisah, misalnya `avatar_config`, pada `game_profiles`; jangan menjejalkan JSON ke `avatar_key`.
- Tetapkan schema/allowlist di server: nilai warna harus berupa hex tervalidasi; pilihan gaya harus berasal dari daftar yang disediakan; ukuran/proporsi dibatasi rentang aman; ukuran payload dibatasi.
- Pertahankan `avatar_key` sebagai fallback preset untuk akun lama dan avatar default.
- Update profil melalui server action dan RLS hanya untuk pemilik profil; jangan membuka izin tulis kolom lain.
- Propagasikan konfigurasi yang sudah divalidasi ke roster room melalui Edge Function. Jangan menerima konfigurasi mentah dari broadcast browser.
- Renderer Lounge membangun avatar dari konfigurasi tervalidasi; konfigurasi yang tidak dikenal atau rusak kembali ke preset default.
- Pertimbangkan cache model/material dan pembatasan jumlah karakter yang dirender untuk menjaga performa.

## Urutan implementasi paling sederhana
1. Audit skema `game_profiles`, RLS/grants, tipe database, serta payload roster Edge Function.
2. Tambahkan migration additive untuk `avatar_config jsonb` dan kebijakan update kolom terbatas.
3. Buat satu tipe konfigurasi dan validator server sebagai sumber kebenaran.
4. Bangun editor client dengan pratinjau Three.js dan kontrol sederhana; simpan konfigurasi melalui server action.
5. Kirim konfigurasi tervalidasi ke roster room dan gunakan renderer yang sama untuk avatar lokal/remote.
6. Uji fallback akun lama, validasi input, simpan/muat ulang, dua akun, dan performa ponsel.
7. Perbarui dokumentasi dan lakukan satu batch commit/deploy setelah seluruh perubahan lolos CI.

## Kriteria selesai
- Pemain dapat mengubah beberapa bagian karakter secara mandiri, bukan hanya memilih preset.
- Kustomisasi tetap tersimpan setelah logout/login.
- Pemain lain melihat avatar kustom yang sama di roster Lounge.
- Data lama tanpa `avatar_config` tetap tampil normal.
- Tidak ada upload foto/selfie, file model siswa, atau layanan berbayar wajib.
- Performa dan layout lolos uji browser desktop serta ponsel.
- Alur Lounge dan Grisan Circuit tidak berubah.

## Status
Riset dan rancangan awal selesai. Migration `avatar_config`, editor pilihan warna/model/aksesori, validasi server action, dan propagasi konfigurasi avatar ke roster room sudah diterapkan pada kode dan database. Uji browser dua akun dan pemeriksaan visual lintas perangkat masih pending.

## Tambahan kebutuhan gerak avatar — 22 Desember 2026
- Karakter harus selalu menghadap arah geraknya, termasuk diagonal dan perubahan kiri/kanan; jangan hanya memutar ke portal atau tujuan tetap.
- Arah maju mengikuti orientasi model 3D, bukan asumsi sumbu layar. Ketika arah berubah, putaran dilakukan halus dan gerak diagonal dinormalisasi agar tidak lebih cepat.
- Siklus jalan mengayunkan tangan dan kaki secara berlawanan; saat diam, animasi kembali ke idle.
- Implementasi dasar untuk avatar Lounge lokal sudah diterapkan pada `three-world-scene.tsx`: vektor gerak menentukan rotasi, transisi arah dihaluskan, dan kaki ikut berayun. Belum ada uji browser/perangkat nyata.
- Avatar remote di roster masih berupa karakter idle karena posisi/gerak pemain lain belum disinkronkan. Jangan menambahkan penyimpanan posisi per frame ke PostgreSQL; kebutuhan multiplayer gerak memerlukan desain Realtime terpisah jika kelak disetujui.

Jangan tandai editor avatar atau sinkronisasi gerak remote sebagai selesai sebelum kode dan bukti pengujian tersedia.


## Pembaruan editor 3D Profil — 22 Desember 2026
- Pratinjau emoji diganti dengan renderer Three.js ringan di halaman Profil.
- Perubahan warna kulit, rambut, mata, pakaian, sepatu, gaya rambut, dan aksesori langsung memperbarui pratinjau sebelum disimpan.
- Tombol Acak dan Atur ulang hanya mengubah pilihan lokal sampai pemain menekan Simpan profil.
- Renderer memakai pixel ratio terbatas, ResizeObserver, dan pembersihan geometri/material saat konfigurasi berubah; bila WebGL tidak tersedia, kontrol formulir tetap dapat digunakan.
- Belum ada klaim uji browser atau performa perangkat nyata.
