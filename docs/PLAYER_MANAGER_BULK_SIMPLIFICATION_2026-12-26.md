# Penyederhanaan pengelola peserta dan penyembunyian sekolah — 26 Desember 2026

## Tujuan batch
Memudahkan admin membuat banyak akun siswa tanpa mengetik PIN satu per satu, sekaligus menyembunyikan field sekolah dari tampilan Grisan Universe untuk sementara. Perubahan dijaga sempit agar dekat dengan Production saat ini.

## Perubahan UI
- Form tambah massal menerima tempelan dua kolom dari Excel/Google Sheets: username dan nama siswa.
- Pemisah yang didukung: tab (hasil copy spreadsheet) dan karakter `|` (format lama). Baris judul seperti `username | nama` atau `username<TAB>Nama Lengkap` dilewati otomatis.
- Satu batch tetap ditujukan ke satu kelas yang dipilih sebelum submit, maksimal 100 akun.
- Server membuat PIN numerik 8 digit yang unik dalam batch untuk setiap akun; kartu login menampilkan username, nama, PIN, dan kelas. Admin dapat mencetak semua kartu atau menyalin seluruh data login.
- Kolom ketiga opsional masih dapat digunakan untuk PIN khusus 6–8 digit agar alur lama tidak rusak; PIN khusus harus unik dalam batch.
- Form pembuatan kelas hanya meminta nama kelas. Label sekolah tidak lagi ditampilkan pada daftar kelas, dropdown, daftar peserta, atau kartu login.

## Perlakuan data sekolah
- Tidak ada penghapusan tabel/kolom dan tidak ada migration.
- `game_classes.school_name` tetap dipertahankan sebagai metadata internal untuk pengembangan multi-sekolah mendatang.
- API list kelas dan relasi kelas pada daftar pemain hanya mengirim `id`, `name`, dan metadata non-sekolah yang diperlukan UI.
- Saat membuat kelas, server menggunakan school_name yang sudah ada dari kelas tertua sebagai konteks internal; jika tabel kelas masih kosong, fallback internal `Sekolah Utama` dipakai. Dengan demikian kelas 6A/6B yang sudah ada di SD NEGERI GETASAN tidak dibuat ulang di bawah nama sekolah placeholder.
- Nilai sekolah yang sudah tersimpan tidak diubah.

## Keamanan dan kompatibilitas
- PIN tetap dibuat melalui Supabase Auth Admin di server; tidak ada password yang dibuat atau disimpan di browser.
- Respons kredensial hanya dikirim setelah pembuatan Auth dan insert `game_profiles` berhasil. Rollback Auth ketika insert profil gagal tetap berlaku.
- PIN otomatis unik di dalam batch melalui generator existing. PIN tidak ditampilkan lagi setelah hasil proses ditinggalkan; reset PIN tetap menjadi mekanisme penggantian.
- Tidak ada perubahan login, role, kelas pemain yang sudah ada, UUID Auth, poin, room, sesi, riwayat, soal, atau integrasi TKA.
- Tidak ada perubahan schema, migration, RLS, secrets, dependencies, atau konfigurasi Supabase.

## Pengujian kode
- Regression test pengelola peserta diperluas untuk memeriksa penerimaan tab/pipe, informasi PIN otomatis/kartu login, serta tidak adanya field sekolah pada UI dan proyeksi API.
- Test juga memeriksa bahwa create-class mempertahankan konteks school_name yang sudah ada, bukan menimpa data kelas lama.
- CI PR wajib menjalankan `npm run test:games`, Content Pack tests/validation, TypeScript check, dan Production build.
- Pengujian autentikasi nyata dengan batch dummy, cetak kartu, login siswa, serta dua perangkat tetap menjadi E2E manual dan tidak boleh diklaim lulus sebelum dijalankan.

## Batas deployment
Ini satu batch runtime kecil. Tidak ada impor roster TKA dan tidak ada perubahan Production database secara langsung. Merge/deployment hanya setelah seluruh PR CI lulus. Jika Main CI atau deployment gagal, hentikan batch berikutnya dan perbaiki pada commit terdekat.


## Hasil verifikasi dan rilis — 26 Desember 2026
- PR #56 merged ke `main`, commit `e8b71b8fcba6eadc86ff3f9931580c88b0133c29`.
- PR CI Mini Universe #51869500959 dan Supabase Functions #51869500879 SUCCESS. Content Pack tests, seluruh game/protocol/regression tests, validasi Content Pack, TypeScript, Production build, test safeguards, dan seluruh Deno type-check Edge Functions lulus.
- Main CI Mini Universe #51869598958 dan Supabase Functions #51869598977 SUCCESS.
- Code Archive #51869598968 SUCCESS; artifact `17879804906`, 685.289 bytes, SHA-256 `8fcd38f0d9f0d49c42b6cb0228cefeeeac2628bac4db45695a691a0cafb8ef79`, retensi sampai 26 Maret 2027.
- Vercel Production deployment `dpl_5ZxQHizeZjdGbLfnPRbr24PR6Pe9` READY untuk commit yang sama; alias `https://mini-universe.vercel.app` aktif (`aliasError=null`). Build Vercel selesai, TypeScript selesai, seluruh halaman statis terbangun.
- Smoke check Production: `/`, `/login`, dan `/admin` mengembalikan HTTP 200; tanpa sesi, `/admin` diarahkan ke login. Runtime error scan 1 jam: tidak ditemukan error.
- Batas: admin UI terautentikasi, submit batch akun dummy, verifikasi kartu PIN, login siswa, dan uji riwayat lintas perangkat belum dilakukan. E2E tersebut tetap pending dan tidak diklaim lulus.
