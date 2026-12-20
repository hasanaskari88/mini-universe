# Database Grisan Universe

## Proyek aktif
- Nama: `grisan-universe`
- Project ref: `zkafqrtlobkelyaprncx`
- Organisasi: `Heins14`
- Region: `ap-southeast-1` (Singapore)
- Status terakhir diverifikasi: `ACTIVE_HEALTHY`
- PostgreSQL: 17.12
- URL API: `https://zkafqrtlobkelyaprncx.supabase.co`
- Biaya pembuatan yang dikutip saat provisioning: US$0/bulan pada paket organisasi Free. Pemakaian aktual tetap mengikuti kuota dan kebijakan paket Supabase.

Proyek ini khusus untuk Grisan Universe. Database CBT sumber tidak dipakai sebagai database aplikasi dan tidak boleh diubah oleh Grisan Universe.

## Migration yang sudah diterapkan
Migration `20261220132757_create_game_profiles` berhasil diterapkan dan diverifikasi pada 20 Desember 2026.

Tabel `public.game_profiles`:
- `id`: UUID, primary key, foreign key ke `auth.users.id`, cascade delete.
- `username`: unik, huruf kecil, 3–20 karakter, hanya huruf, angka, dan underscore.
- `display_name`: 1–40 karakter.
- `avatar_key`: default `explorer-01`.
- `created_at`, `updated_at`: timestamp.

RLS aktif. Policy hanya mengizinkan pengguna terautentikasi membaca, membuat, dan memperbarui profil miliknya sendiri. Tidak ada policy publik. Tabel belum memiliki baris pemain.

## Migration source
File SQL yang disimpan di repository:
`supabase/migrations/20261220132757_create_game_profiles.sql`

## Prinsip desain berikutnya
- Progres, XP, koin, inventori, dan reward tidak boleh dapat diubah langsung oleh pemain melalui browser.
- Perubahan ekonomi permainan harus melalui proses server dan transaksi yang dapat diaudit.
- Tabel yang diekspos melalui Data API wajib memakai RLS dan grant minimum.
- Data bank soal disinkronkan dari API CBT baca-saja ke cache Grisan Universe.
- Kunci jawaban tetap berada di server dan tidak dikirim ke browser.
- Jangan menyimpan password atau token rahasia CBT.

## Belum dikerjakan
- Tabel progres, wallet, inventory, quest, match, dan cache soal.
- Backup/restore dan kebijakan retensi.
- Uji akses lintas pengguna dan review RLS lanjutan.
- Alur autentikasi dan provisioning akun pemain. Sebelum UI dibuat, tentukan mekanisme akun yang sesuai untuk pengguna usia sekolah serta peran admin/wali.

Lihat [Arsip Induk](PROJECT_MASTER.md), [Keamanan](SECURITY.md), dan [Keputusan](DECISIONS.md).
