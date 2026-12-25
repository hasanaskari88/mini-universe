# Audit kredensial massal TKA ↔ Grisan

Tanggal: 25 Desember 2026  
Batch: klarifikasi password terpisah dan roster bulk-create

## Keputusan
Jangan menyamakan atau menyalin password TKA ke Grisan. Tanpa OAuth/OIDC SSO yang benar, dua aplikasi memang memiliki sesi dan password terpisah. Menyamakan password hanya membuat admin mengelola rahasia yang sama di dua sistem dan tidak menyinkronkan perubahan password.

## Temuan kode
- `app/login/actions.ts`: Grisan melakukan `signInWithPassword` menggunakan email internal turunan dari kode pemain dan password input. Tidak ada validasi angka saja.
- `app/login/page.tsx`: menerima kode 3–20 karakter dan password teks; label saat ini “Password / PIN login”.
- `app/admin/player-manager.tsx`: bulk roster memisahkan setiap baris dengan `|`; dua kolom pertama adalah kode dan nama, kolom ketiga opsional. Maksimum 100 baris.
- `supabase/functions/admin-player-management/index.ts`: memvalidasi kode/nama, duplikasi, batas 100, kelas, lalu membuat akun Auth. Password acak 8 digit dibuat saat kolom opsional kosong. Profil role player dibuat sesudah Auth user; jika insert profil gagal, Auth user yang baru dibuat dihapus.
- Reset password hanya mengubah akun Grisan yang dipilih.
- Identitas dan riwayat permainan terikat pada UUID Grisan, bukan username semata.

## Alur paling ringan
1. Salin/ekspor kode peserta dan nama dari TKA.
2. Tempel dua kolom `kode | nama` di Grisan; biarkan kolom ketiga kosong.
3. Grisan membuat password tersendiri; cetak kartu massal.
4. Peserta memakai password TKA pada TKA dan password Grisan pada Grisan.

Kode yang sama hanya untuk pencocokan administratif. Jika format kode TKA tidak memenuhi pola Grisan, normalisasi/petakan kode, bukan password.

## Test dan batas
- Audit statis terhadap empat jalur sumber di atas.
- Tidak ada runtime code yang diubah, sehingga tidak mengklaim test unit/CI baru atau E2E lulus.
- CI PR akan menjadi pemeriksaan repository/docs. E2E dua akun/perangkat, pencetakan kartu, dan verifikasi history tetap pending.
- Tidak ada perubahan DB/schema/migration/RLS/Auth provider/secret/Edge Function/dependency/Production.

## Kesimpulan
Fitur yang diperlukan untuk menghindari kerja input password dua kali sudah tersedia: bulk roster dua kolom dan password Grisan otomatis. Tidak perlu mengembangkan sinkronisasi password atau custom login bridge.
