# Penyelarasan data profil TKA ↔ Grisan Universe — 26 Desember 2026

## Keputusan ruang lingkup

Yang diselaraskan hanya **data profil siswa yang dibutuhkan untuk identitas dan pengelompokan pemain**. Database TKA dan Grisan tidak digabung. Tidak ada migrasi seluruh tabel, pertukaran Auth UUID, sinkronisasi password, penyalinan jawaban/hasil CBT, atau penggantian tabel game.

TKA tetap menjadi sumber data administrasi siswa. Grisan tetap menjadi sumber data akun operasional dan progres permainan.

## Pemetaan field minimum

| Data TKA `public.profiles` | Tujuan Grisan | Kebijakan |
|---|---|---|
| `username` | `game_profiles.username` | Identifier login Grisan; harus lolos format unik 3–20 karakter `[a-z0-9_]`. |
| `full_name` / nama siswa | `game_profiles.display_name` | Nama tampilan, dipangkas dan dibatasi 1–40 karakter. |
| `class_code` | `game_classes.name` lalu `game_profiles.class_id` | Pemetaan kelas siswa; buat/pilih kelas VIA dan VIB sesuai data sumber. |
| `role` | Tidak disalin mentah | Hanya profil TKA ber-role student yang masuk roster pemain. Admin TKA tidak otomatis menjadi admin Grisan. |

Field yang tetap eksklusif Grisan:
- `game_profiles.id`: UUID Auth Grisan, bukan UUID TKA.
- Kredensial Auth/password/PIN: dibuat dan dikelola terpisah oleh Grisan.
- `role`: otorisasi internal Grisan (`player` / `admin`).
- `avatar_key`, `avatar_config`, `class_id`, dan atribut game lain: mengikuti kebutuhan Universe.
- Poin, season, room, sesi game, dan riwayat: tidak disentuh proses penyelarasan profil.

Field TKA seperti NISN/username, nama, dan kode kelas hanya dipakai sejauh diperlukan. Jangan salin password, `plain_password`, hash, email Auth, UUID Auth, jawaban, atau sesi ujian.

## Hasil pemeriksaan sumber pada 25 Desember 2026

- TKA memiliki 31 profil siswa dan 9 profil admin.
- Seluruh 31 siswa memiliki username dan class_code yang dapat digunakan sebagai sumber roster.
- Kelas siswa: VIA (15) dan VIB (16).
- GURU berisi akun admin, bukan kelas siswa; jangan membuat kelas GURU.
- Grisan memiliki 2 pemain lama dan 1 admin saat snapshot audit. Akun dan riwayat yang sudah ada wajib dipertahankan.
- Username TKA cocok secara sintaksis dengan aturan username Grisan pada snapshot tersebut, tetapi tetap perlu pemeriksaan benturan/duplikasi dengan akun Grisan yang telah ada sebelum pembuatan akun.

## Mekanisme operasional paling sederhana

1. Ekspor hanya profil TKA ber-role student dengan kolom username, nama siswa, dan class_code. Tidak perlu mengekspor kolom kredensial atau data ujian.
2. Cocokkan username satu per satu dengan dua akun pemain Grisan yang sudah ada. Jangan menggabungkan akun berdasarkan nama saja; jika identitas belum pasti, tahan baris tersebut untuk konfirmasi admin.
3. Buat/pastikan kelas Grisan VIA dan VIB. Jangan masukkan admin/GURU ke roster siswa.
4. Gunakan Panel Pengelola Grisan → Peserta → bulk-create per kelas, format `username | nama`. Endpoint saat ini menerima maksimal 100 baris per proses, menetapkan satu kelas untuk seluruh batch, menolak username duplikat dalam batch, dan membuat password Grisan terpisah secara acak bila PIN tidak diberikan.
5. Tinjau daftar baris yang gagal dan jangan mengulang seluruh batch secara membabi buta. Akun yang sudah ada ditangani melalui pengelolaan profil/kelas yang tersedia, bukan dibuat ulang.
6. Simpan kartu login Grisan secara aman untuk dibagikan kepada pemilik akun. Jangan menggunakan password TKA.
7. Setelah roster diverifikasi, gunakan `game_profiles` dan `game_classes` sebagai data profil aktif Grisan. Tidak diperlukan sinkronisasi otomatis berkala untuk kebutuhan awal; perubahan nama/kelas dapat dikelola melalui panel Grisan.

## Verifikasi kode yang dilakukan

- Struktur migration Grisan menunjukkan `game_profiles` sudah memiliki kolom inti username, display_name, avatar, role, dan class_id; `game_classes` menyimpan nama kelas dan sekolah.
- Kode Panel Pengelola dan Edge Function diperiksa: bulk-create membuat Auth Grisan baru, menyimpan profil sebagai `player`, menetapkan `class_id`, membatasi 100 baris, memvalidasi username/nama, dan membatalkan Auth baru bila insert profil gagal.
- Fungsi pengelolaan nama dan kelas hanya mengubah field profil Grisan terkait; tidak menyentuh riwayat poin atau sesi permainan.
- Jalur provisioning `custom:tka` yang ada adalah jalur SSO dormant yang berbeda. Jangan mengaktifkannya sebagai bagian dari penyelarasan roster ini.
- Audit ini bersifat baca kode/dokumentasi. Tidak ada perubahan database, Auth, RLS, secret, atau Production. Tidak ada roster siswa yang diimpor pada batch dokumentasi ini.

## Gerbang sebelum impor nyata

- [ ] Rekonsiliasi dua akun pemain Grisan lama dengan roster TKA.
- [ ] Konfirmasi kelas VIA/VIB di Grisan.
- [ ] Uji satu akun dummy per kelas: login, tampil nama/kelas, edit profil, main, dan pastikan riwayat poin tetap melekat pada UUID Grisan.
- [ ] Baru jalankan impor siswa yang disetujui; periksa jumlah berhasil/gagal dan username unik.
- [ ] Uji dua akun/perangkat nyata tetap dicatat terpisah dan tidak diklaim lulus sebelum dilakukan.

## Batas dan keputusan

Tidak perlu menambah kolom `tka_user_id` atau tabel sinkronisasi profil pada tahap ini: username yang unik cukup untuk pencocokan operasional, sementara Auth dan riwayat tetap terpisah. Jika kelak dibutuhkan sinkronisasi otomatis, rancang sebagai pemetaan profil minimal yang eksplisit dan idempotent, bukan menyalin seluruh `profiles` atau menggabungkan dua Auth.
