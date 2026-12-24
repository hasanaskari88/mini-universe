# Audit akar masalah indikator online dan layout Lounge — 24 Desember 2026

## Kesimpulan utama
Gejala yang terlihat di situs Production tidak bisa disimpulkan dari source main saja. Deployment Production yang aktif saat audit masih memakai commit `f11ee66b7e27202c3f64bb970a6e7502f0c7be33` (23 Desember 2026 12:52 UTC), sedangkan source perbaikan Lounge berada pada commit setelahnya. Karena belum ada deployment baru, perubahan CSS dan UI di main memang belum terlihat pada situs aktif. Ini menjelaskan mengapa badge lama tampak tidak berubah.

## Akar masalah yang dibuktikan dari source dan database

1. **Badge bukan status online sungguhan.** UI sebelumnya menampilkan `room.players.length`, yaitu jumlah membership yang tersimpan pada snapshot room. Angka itu tidak mengukur siapa yang sedang tersambung. Titik hijau hanya elemen CSS statis dan tetap hijau meskipun koneksi putus.
2. **Presence belum punya izin publish.** Audit RLS Production pada `realtime.messages` menemukan policy SELECT untuk anggota room, tetapi tidak ada policy INSERT untuk extension `presence`. Karena itu, menambahkan `channel.track()` tanpa migration RLS akan gagal; hanya mengubah teks/warna badge tidak menyelesaikan sumber datanya.
3. **Header menumpang di atas scene.** `.lounge-topbar` sebelumnya `position:absolute` di atas scene 3D. Di layar sempit, grup action dapat membungkus menjadi beberapa baris, sementara judul scene tetap memakai offset top statis. Kedua layer dapat saling menutupi. Badge online juga berada sebagai elemen tengah header, bukan bagian dari grup action yang responsif.
4. **CSS lama masih terlihat di Production.** Source main telah memiliki badge gelap transparan sejak audit sebelumnya, tetapi Production masih menjalankan commit lama. Maka melihat kotak putih di Production bukan bukti bahwa aturan CSS terbaru gagal; deployment-nya memang belum membawa perubahan tersebut.
5. **Tidak perlu service atau polling baru.** Room sudah menggunakan private Supabase Realtime channel. Presence cocok untuk status online yang jarang berubah; tidak digunakan untuk posisi avatar, pergerakan, atau stream frame.

## Batch perbaikan yang disusun dan diterapkan ke source main

### Batch A — data online yang benar
- Gunakan Presence pada private topic room yang sama.
- Presence key menggunakan ID akun terautentikasi; payload hanya playerId.
- Track hanya setelah status SUBSCRIBED dan ulangi pada reconnect.
- Ambil online keys dari event `presence:sync`; hitung pemain online dengan irisan terhadap roster room dari snapshot server.
- Jika publish Presence belum diizinkan/gagal, UI menyatakan status online tidak tersedia, bukan menampilkan angka nol palsu.
- Tidak ada timer, polling, heartbeat, atau update pergerakan.

Source: `app/lounge/room.tsx`, commit `9b2c657065eaddc06c1fe677f62e0a7d58c67699`.

### Batch B — otorisasi Presence yang tetap privat
- Tambah policy INSERT khusus extension `presence`.
- Hanya user authenticated yang masih menjadi anggota room pada topic `racing-room:<roomId>` dapat mengirim Presence.
- Policy SELECT anggota room yang sudah ada tetap menjadi pembatas pembacaan. Tidak membuka topic menjadi public dan tidak memberi akses ke non-anggota.

Migration: `20261224130000_add_room_presence_tracking_policy.sql`, commit `670bf9b636906f42a9de4779eb7f87354f7ef52d`.
Migration belum diterapkan ke Production.

### Batch C — perbaikan layout, bukan tambalan posisi badge
- Header dipindahkan dari overlay absolute menjadi bagian normal dari layout flex.
- Grup action dapat wrap secara responsif; status online berada bersama action room, bukan di tengah scene.
- Scene memakai ruang layar yang tersisa setelah header; judul scene memakai offset relatif terhadap scene, bukan terhadap viewport.
- Room browser ikut memakai header normal-flow sehingga padding kosong lama di atas konten dihapus.
- Badge browser tidak lagi memakai titik hijau yang menyiratkan status online.

CSS: `app/globals.css`, commit `0506cb1e03eb8019ecf6c4376f32ddacdd45a548`.

## Status verifikasi
- Code Archive untuk source commit migration `670bf9b`: run `51475186502` SUCCESS; artifact `17722782630`, ukuran 360,812 byte, kedaluwarsa 24 Maret 2027.
- Database Migration CI run `51475186457`: sedang berjalan saat audit ini disusun.
- Mini Universe CI run `51475186482`: sedang berjalan saat audit ini disusun.
- RLS Production diperiksa read-only; policy INSERT Presence belum diterapkan.
- Production deployment aktif masih commit `f11ee66`.
- Tidak ada migration apply, Edge Function deploy, Vercel Preview/Production deploy, atau klaim E2E.
- Browser E2E dua akun/perangkat tetap diperlukan untuk membuktikan hitungan online join/leave, reconnect, dan tampilan desktop/mobile.

## Skenario uji batch
1. Dua akun masuk room yang sama: angka online menjadi 2 dan jumlah anggota tetap ditampilkan terpisah.
2. Akun kedua menutup tab/kehilangan koneksi: angka online turun setelah Presence leave/timeout server; anggota room tetap terdaftar sampai lifecycle room membersihkan membership.
3. Akun kedua reconnect: angka online kembali 2 tanpa refresh manual.
4. Uji pada lebar desktop dan mobile: header tidak menimpa judul scene, badge tidak berada di tengah teks, dan tombol tetap dapat disentuh.
5. Saat Realtime gagal: angka online tidak mengaku 0; badge menyatakan status online tidak tersedia/menyambung, sementara aksi server SIAP, MULAI, KELUAR tetap bisa dipakai.

## Batas makna
Presence adalah indikator koneksi ke private channel, bukan bukti bahwa pemain sedang aktif menggerakkan avatar. Anggota room dan pemain online adalah dua angka berbeda dan UI harus mempertahankan perbedaan itu.


## Koreksi akhir audit responsif — 24 Desember 2026
- Pemeriksaan setelah patch pertama menemukan satu media query lama di bagian bawah CSS masih menimpa perubahan awal: room browser masih diberi padding-top 100px dan judul scene masih offset top 74px pada layar sempit.
- Override terakhir itu sudah diperbaiki pada CSS commit 361b09bea566071460c5880b98a4952c97daf546. Sekarang padding browser mengikuti header normal-flow dan judul scene memakai offset relatif 14px.
- Database Migration CI run 51475186457 selesai SUCCESS, termasuk apply seluruh migration dari database kosong dan teardown stack lokal.
- Mini Universe CI run 51475534686 dan Code Archive run 51475534420 untuk CSS final sedang berjalan saat catatan ini diperbarui.


## Hasil verifikasi final — 24 Desember 2026
- Mini Universe CI run 51475534686 SUCCESS pada CSS commit 361b09b: TypeScript dan production build lulus.
- Database Migration CI run 51475186457 SUCCESS; semua migration berjalan dari database kosong dan stack disposable berhasil dihentikan.
- Code Archive final main run 51475613557 SUCCESS; artifact 17722652443 untuk commit dokumentasi 7cfa5fd, 365,221 byte, berlaku sampai 24 Maret 2027.
- Production deployment masih f11ee66. Migration Presence belum diterapkan ke Production, dan UI source terbaru belum dideploy.
- E2E dua akun/perangkat dan visual responsive nyata belum dilakukan; tidak ada klaim bahwa indikator online sudah terbukti berfungsi di Production.
