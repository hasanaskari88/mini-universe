## Koreksi berdasarkan pemeriksaan database TKA Production — 25 Desember 2026

**Koreksi penting:** TKA tidak memiliki kolom/identitas khusus bernama kode peserta untuk login. Form login TKA memakai **Username / NISN + Password**. Karena itu, istilah “kode peserta TKA” pada catatan sebelumnya harus dibaca sebagai kekeliruan dan diganti dengan **username TKA**.

### Snapshot database yang diperiksa
- Project Supabase Production: `TKA` (ref `twjdguiihtettgfwpivg`), status aktif sehat.
- `public.profiles`: 40 profil; 39 memiliki username; 31 role student dan 9 role admin; 1 profil tanpa username; 1 profil tanpa class_code; terdapat 3 nilai class_code berbeda.
- Semua 40 profil Auth memiliki akun terkait; seluruhnya memakai identity provider `email`; 40 akun terkonfirmasi.
- Dari 39 username, 38 hanya huruf dan 1 hanya angka. Panjang 4–9 karakter. Semua 39 cocok dengan pola login Grisan `[a-z0-9_]{3,20}`; tidak ada username berisi spasi atau `@`.
- 1.094 exam_sessions memiliki user_id; terhubung ke 30 akun unik.
- Kolom `profiles.plain_password` ada pada skema TKA dan 37 dari 40 profil memiliki nilai nonkosong. Pemeriksaan hanya menghitung keberadaan dan panjang (6–9 karakter); **nilai password tidak dibaca, disalin, atau ditampilkan**. Kolom plaintext ini merupakan risiko keamanan tersendiri dan bukan alasan untuk menduplikasi password ke Grisan.

### Alur sinkronisasi roster yang benar
1. Gunakan **username TKA** sebagai login identifier/kode akun Grisan, bukan membuat kode peserta baru.
2. Ambil username, nama siswa, dan class_code dari sumber administrasi TKA. Untuk roster awal, ekspor/siapkan satu kali dan tempel ke bulk-create Grisan dalam format `username | nama`; kelas ditetapkan lewat pengelolaan kelas Grisan.
3. Biarkan password Grisan dibuat terpisah dan acak. Jangan menyalin `plain_password` TKA atau memakai password yang sama.
4. Satu profil TKA tanpa username perlu diselesaikan manual sebelum dibuatkan akun Grisan; jangan mengarang username.
5. Role admin TKA tidak otomatis menjadi admin Grisan. Akun yang dibuat melalui bulk-create Grisan adalah role player; hak admin Grisan harus diberikan lewat alur admin terpisah yang terotorisasi.
6. Ini masih dua login (bukan SSO). Yang dapat dipakai sama adalah username, bukan sesi/password.

### Batas pemeriksaan
Snapshot di atas adalah agregat database Production pada saat audit; tidak ada nama siswa, username individual, hash, atau nilai password yang ditampilkan. Tidak ada query tulis, perubahan database, Auth, RLS, migration, secrets, atau deployment. Username cocok secara sintaksis, tetapi belum membuktikan setiap pemilik akun TKA sudah dipetakan secara identik ke akun Grisan yang mungkin telah ada. Hindari auto-link berdasarkan nama saja.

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
