# Bootstrap Pengelola Pertama

<small>Status 20 Desember 2026: satu pengguna Auth pengelola sudah ada; profil `admin` dipasangkan ke pengguna tersebut. Jangan mendaftar atau membuat akun admin kedua.</small>

Panduan ini hanya untuk membuat satu akun pengelola awal. Jangan gunakan email pribadi siswa dan jangan mengirim password melalui chat.

## Status akun pertama
Pengguna Auth internal `admin@players.grisan.invalid` sudah ada dan terkonfirmasi. Pemeriksaan database menemukan profil belum ada; profil `admin` kemudian dibuat dan diverifikasi pada `public.game_profiles` dengan role `admin`. Password dan UUID tidak dicatat di dokumen ini.

## 1. Buat pengguna Auth (langkah selesai; tidak perlu diulang)

1. Buka Supabase Dashboard dan pilih proyek `grisan-universe`.
2. Buka **Authentication → Users**.
3. Pilih **Add user → Create new user**.
4. Isi email internal: `admin@players.grisan.invalid`.
5. Buat password kuat yang hanya Anda ketahui dan simpan di pengelola password yang aman.
6. Aktifkan opsi konfirmasi email/confirmed user, lalu buat pengguna.
7. Salin UUID pengguna yang baru dibuat.

Alamat `.invalid` hanya identifier internal untuk login kode pemain, bukan alamat email untuk menerima pesan. Jangan gunakan opsi invitation/email.

## 2. Status profil administrator

Langkah ini sudah selesai pada 20 Desember 2026. Profil `admin` dipasangkan ke pengguna Auth yang sudah ada. Jangan jalankan ulang insert contoh di bawah atau membuat akun kedua. SQL berikut dipertahankan sebagai referensi saja; jangan digunakan tanpa pemeriksaan database terlebih dahulu.

```sql
insert into public.game_profiles (id, username, display_name, role)
values (
  'GANTI-DENGAN-UUID-DARI-AUTH-USERS',
  'admin',
  'Pengelola Grisan',
  'admin'
);
```

Jika SQL melaporkan UUID tidak valid, pastikan UUID disalin utuh dari baris pengguna Auth. Jika username `admin` sudah digunakan, jangan hapus data; minta pemeriksaan dahulu.

## 3. Uji akses

1. Buka website Grisan Universe lalu pilih **Masuk**.
2. Gunakan kode pemain `admin` dan password yang dibuat pada langkah 1.
3. Setelah masuk, profil harus menampilkan tombol **Buka Panel Pengelola**.
4. Buka panel. Halaman harus menampilkan identitas administrator.
5. Keluar. Jangan bagikan password atau UUID akun.

## Pendaftaran setelah admin pertama

Pendaftaran publik ditutup. Halaman `/register` hanya menjelaskan status tersebut dan mengarahkan pengguna ke login. Akun pemain akan disiapkan oleh pengelola melalui fungsi provisioning yang aman setelah modul panel admin selesai. Jangan membuka sign-up publik atau memberi role admin dari browser.

## Batas kemampuan saat ini

Panel admin baru berupa halaman dasar yang dilindungi pemeriksaan role server-side. Panel belum dapat membuat akun siswa atau mereset password. Fungsi itu akan dibuat sebagai Edge Function/server tepercaya yang memeriksa role admin setiap permintaan. Secret key tidak boleh ditaruh pada variabel `NEXT_PUBLIC_*`, source code, atau chat.

Jika langkah 2 gagal atau profil tidak muncul, berhenti dan kirim teks error (tanpa password, token, atau secret) agar dapat diperiksa.
