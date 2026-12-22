# Log Pengembangan — 22 Desember 2026

## Penyelesaian temuan audit kode
- Leaderboard racing disamakan menjadi lima soal.
- RPC complete_racing_attempt mengunci attempt, memvalidasi status/pemilik/ronde, memperbarui attempt dan menulis reward dalam satu transaksi.
- Constraint ronde dan jawaban benar disamakan dengan lima ronde.
- Racing-lobby v4 meneruskan error query room/member/profile agar kegagalan layanan tidak terlihat sebagai roster parsial.
- Migration hasil racing berhasil diterapkan. Edge Functions racing-game v9, leaderboard v6 dan racing-lobby v4 aktif dengan JWT verification.
- Belum ada uji browser lima soal, leaderboard, dua akun atau perangkat nyata.

## Batas yang dipertahankan
Room belum menjadi multiplayer race. Tidak ada penyimpanan chat. Pengujian dua akun, private Realtime, desktop dan ponsel masih harus dilakukan.

## 22 Desember 2026 — peningkatan visual 3D
- Mengganti avatar lounge generik dengan karakter 3D yang diturunkan dari `avatar_key` profil.
- Menerapkan model yang sama pada avatar lokal dan pemain lain; pilihan avatar sekarang memengaruhi warna, aksesori, dan tampilan karakter di dunia 3D.
- Menambahkan detail kart/pembalap untuk mengurangi siluet kotak yang kaku.
- Dokumentasi checklist visual diperbarui. Pengujian browser, dua akun, dan performa perangkat belum diklaim selesai.


## 22 Desember 2026 — koreksi orientasi dan gerak avatar
- Memperbaiki orientasi karakter lokal: sebelumnya rotasi terus mengarah ke portal sehingga dapat tampak berjalan mundur ketika bergerak ke arah lain.
- Arah hadap sekarang dihitung dari vektor gerak; perubahan arah dihaluskan dan gerak diagonal dinormalisasi.
- Menambahkan ayunan kaki yang berlawanan dengan lengan saat berjalan.
- Belum mengubah alur Lounge/Grisan Circuit dan tidak menambah dependency.
- Pengujian browser dan perangkat nyata belum dilakukan; avatar remote masih idle.


## 22 Desember 2026 — kustomisasi avatar native
- Menambahkan konfigurasi JSONB tervalidasi pada profil pemain dan memperbarui grant kolom edit terbatas.
- Menambahkan kontrol profil untuk warna kulit, rambut, mata, baju, celana, sepatu, model rambut, dan aksesori.
- Menghubungkan konfigurasi ke Edge Function roster dan model geometri Three.js lokal/remote.
- Mempertahankan `avatar_key` untuk kompatibilitas akun lama dan preset awal.
- Belum mengklaim uji browser, dua akun, atau performa perangkat.


## 22 Desember 2026 — menyamakan pengalaman editor avatar
- Menambahkan komponen client `avatar-customizer.tsx` dengan preview 3D Three.js, kontrol real-time, Acak, dan Atur ulang.
- Menghubungkan halaman Profil ke komponen baru; konfigurasi tetap dikirim melalui server action yang sudah divalidasi.
- Menambahkan fallback jika WebGL gagal dan membersihkan resource renderer saat konfigurasi berubah.
- Menyinkronkan dokumentasi dan checklist; belum mengklaim uji browser.
