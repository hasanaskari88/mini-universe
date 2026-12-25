# Keputusan alternatif login TKA ↔ Grisan — 25 Desember 2026

## Keputusan
**Hentikan jalur OAuth/OIDC sebagai prasyarat rilis Grisan.** Untuk tujuan operasional saat ini, gunakan akun pemain native Grisan yang dikelola admin. Jalur ini sudah tersedia dan jauh lebih sederhana daripada membangun protokol SSO sendiri.

Ini bukan SSO teknis: peserta akan masuk ke TKA dan Grisan dengan sesi masing-masing. Agar identitas operasional mudah dicocokkan, gunakan kode peserta/username TKA yang sama sebagai kode pemain Grisan bila formatnya memenuhi aturan Grisan. PIN Grisan dibuat terpisah; jangan menyamakan atau membagikan password TKA.

## Dasar keputusan dari kode yang ada
- Halaman login Grisan memiliki alur native kode pemain + PIN/password melalui Supabase Auth.
- Panel admin `/admin` sudah memiliki PlayerManager: membuat kelas, bulk-create sampai 100 akun sekali proses, mengatur kode/nama/PIN opsional, membuat PIN otomatis, mencetak kartu login, mencari/mengubah nama, menempatkan kelas, dan reset PIN satuan/massal.
- Edge Function `admin-player-management` membuat akun Auth dan profil `game_profiles` dengan role `player`; jika insert profil gagal, akun Auth yang baru dibuat dibatalkan. Kode pemain unik dan kegagalan per baris dikembalikan.
- Skor, poin, dan riwayat Grisan tetap melekat ke UUID Auth/`game_profiles.id`. TKA tetap menjadi aplikasi terpisah dan sumber bank soal melalui integrasi read-only yang sudah ada.
- OAuth/OIDC menambah ketergantungan pada OAuth Server TKA, consent, signing key asimetris, client registration, discovery/JWKS, Custom Provider Grisan, callback, secret, dan E2E. Audit sebelumnya menunjukkan beberapa prasyarat itu belum aktif atau belum bisa diverifikasi.

## Alur yang dipakai
1. Admin menyiapkan kelas di Panel Pengelola Grisan (sekali per kelas).
2. Admin menyalin daftar peserta TKA ke menu Peserta Grisan dengan format satu baris `kode_pemain | nama | PIN opsional`.
3. Untuk pencocokan, pakai username/kode peserta TKA sebagai `kode_pemain` Grisan bila sesuai pola 3–20 karakter huruf kecil, angka, atau underscore. Jika tidak sesuai, gunakan kode pendek yang konsisten dan simpan pemetaan di daftar administrasi sekolah.
4. Grisan membuat akun native; PIN unik otomatis lebih disarankan. Admin mencetak kartu login dan membagikannya kepada peserta.
5. Peserta menggunakan login TKA untuk kegiatan TKA dan login Grisan untuk permainan. Riwayat dan poin Grisan tersimpan pada akun Grisan yang sama dari waktu ke waktu.
6. Jika PIN hilang, admin melakukan reset PIN dari panel Grisan. Tidak perlu menyentuh akun/password TKA.

## Batas dan keamanan
- Jangan mengirim password TKA ke Grisan, menyimpan password TKA, atau memakai satu password di dua aplikasi.
- Jangan menggabungkan akun lama secara otomatis berdasarkan nama/email. Jika suatu hari diperlukan, lakukan proses link identity yang membuktikan kontrol atas kedua akun.
- Kode peserta yang sama hanya alat pencocokan administratif, bukan bukti autentikasi atau hak akses.
- PIN dicetak/diberikan secara privat; hasil PIN hanya tersedia saat proses pembuatan/reset. Hindari menaruh file kartu pada repositori.
- Admin tetap menentukan kelas dan role. Peserta native Grisan selalu dibuat sebagai `player`.

## Status kode SSO lama
- Tombol TKA tetap tersembunyi karena `NEXT_PUBLIC_TKA_SSO_ENABLED` tidak aktif di Production.
- Callback, identity guard, dan provisioning `custom:tka` dipertahankan dormant agar tidak mengganggu login native dan tidak perlu penghapusan berisiko. Tidak ada provider/secret yang diaktifkan.
- Dokumen rancangan OIDC sebelumnya kini berstatus arsip historis/ditangguhkan, bukan instruksi rilis aktif.
- Jangan membuat custom token exchange atau protokol ticket sendiri sebagai pengganti OAuth. Implementasi federasi buatan sendiri memerlukan validasi signature, expiry, audience, nonce/replay protection, account linking, dan sesi Auth; itu tidak lebih sederhana atau aman daripada provider terkelola.

## Pengujian dan batas klaim
- Audit source mencakup login native, PlayerManager, bulk-create, reset PIN, pembuatan Auth user, insert profil, dan kompensasi deleteUser saat insert gagal.
- Tes regresi terkait admin player list dan provisioning yang tersedia tetap menjadi bukti kode sebelumnya; audit ini tidak mengubah runtime code sehingga tidak mengklaim test suite baru dijalankan.
- Pengujian operasional yang masih perlu dilakukan pemilik: buat satu kelas uji, buat 2 akun dummy, cetak kartu, login pada dua browser/perangkat, pastikan masing-masing UUID/riwayat terpisah, reset satu PIN, lalu pastikan akun lainnya tidak berubah.
- Tidak ada E2E nyata yang diklaim dalam batch dokumentasi ini.

## Dampak
- Dokumentasi/keputusan arsitektur saja. Tidak ada perubahan login runtime, database, migration, RLS, Edge Function, Auth provider, secret, dependency, atau Production deployment.
- Code Archive otomatis dibuat setelah perubahan masuk ke `main`.