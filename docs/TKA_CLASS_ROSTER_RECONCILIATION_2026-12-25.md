# Koreksi roster TKA dan rekonsiliasi akun Grisan — 25 Desember 2026

## Koreksi kelas TKA

Klarifikasi pemilik data: kelompok `GURU` berisi akun admin seluruhnya, bukan kelas siswa. Karena itu:
- TKA memiliki dua kelompok siswa untuk pemetaan awal: `VIA` dan `VIB`.
- `GURU` adalah kelompok akun admin TKA, bukan kelas Grisan.
- Jangan membuat kelas `GURU`, jangan memasukkan akun admin TKA ke roster pemain, dan jangan mengubah role admin TKA menjadi role admin Grisan.
- Jumlah agregat yang sudah diverifikasi: `VIA` 15 siswa, `VIB` 16 siswa, `GURU` 8 admin dan 0 siswa. Total 31 siswa dan 8 admin pada kelompok tersebut; snapshot profil TKA sebelumnya juga mencatat 9 admin secara keseluruhan, sehingga jangan menyimpulkan seluruh admin memiliki class_code GURU.

## Identitas login

TKA memakai **Username / NISN + Password**, bukan kode peserta terpisah. Username siswa TKA dapat dipakai sebagai identifier akun Grisan bila memenuhi pola Grisan. Login dan password kedua aplikasi tetap terpisah; jangan menyalin password TKA. Bulk-create Grisan menggunakan username dan nama siswa, lalu menetapkan kelas VIA/VIB melalui pengelola kelas.

## Rekonsiliasi akun Grisan yang sudah ada

Audit database Grisan Production dilakukan read-only:
- Ada 2 profil role `player` dan 1 profil `admin`.
- Kedua profil player sudah memiliki class_id.
- Satu profil player mempunyai riwayat 3 racing attempts.
- Satu profil player belum memiliki riwayat pada tabel racing attempts, universe game sessions, Misi Pulau records, maupun player point events.
- Tidak ada room aktif/riwayat room players dalam snapshot tabel yang diperiksa.

**Batas penting:** audit ini tidak membuktikan apakah kedua akun tersebut cocok dengan salah satu username siswa TKA. Jangan menghapus, mengganti username, memindahkan kelas, membuat ulang, atau menggabungkan akun. Riwayat melekat pada UUID profil Grisan; pertahankan akun yang sudah ada sampai identitasnya dikonfirmasi secara aman.

## Keputusan operasional

1. Buat hanya kelas siswa `VIA` dan `VIB` di Grisan (jika belum ada, setelah memeriksa nama kelas yang sudah tersimpan).
2. Cocokkan dua akun player Grisan yang sudah ada dengan roster TKA melalui proses administrasi yang terkontrol sebelum impor massal. Jangan menampilkan data pribadi atau menggunakan nama saja sebagai bukti.
3. Impor hanya siswa TKA yang belum memiliki akun Grisan, dengan format bulk `username | nama`; tetapkan kelas sesuai `VIA` atau `VIB`.
4. Biarkan Grisan membuat password tersendiri. Jangan mengimpor akun admin TKA.
5. Simpan riwayat dan skor yang sudah ada; jangan melakukan account merge otomatis.

## Pengujian dan batas klaim

- Pemeriksaan database menggunakan query agregat read-only; tidak ada data yang diubah.
- Satu query awal merujuk nama tabel aktivitas yang tidak ada; skema diperiksa ulang, lalu query agregat dijalankan terhadap tabel yang benar. Hasil final berasal dari query yang berhasil.
- Belum ada username individual yang dibaca atau dibandingkan, dan tidak ada pemetaan identitas yang diklaim selesai.
- Tidak ada perubahan runtime, Supabase, Auth, RLS, migration, secret, dependency, maupun Production.
- Pemeriksaan ini bukan E2E login dua akun/perangkat. Pengujian kode/CI untuk perubahan dokumentasi akan berjalan melalui PR; E2E nyata tetap menunggu verifikasi operasional.
