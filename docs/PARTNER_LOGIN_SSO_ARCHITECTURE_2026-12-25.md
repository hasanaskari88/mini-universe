# Integrasi login TKA ↔ Grisan Universe — rancangan SSO

Status: jalur teknis OIDC terkonfirmasi melalui Supabase Auth; belum diaktifkan dan belum mengubah login yang berjalan.

## Keputusan arsitektur
Gunakan Supabase Auth OAuth 2.1 Server milik TKA sebagai issuer OIDC dan Grisan sebagai relying party. Ini menghindari pembuatan identity broker atau token login khusus. Supabase OAuth Server mendukung Authorization Code + PKCE, OIDC ID token, UserInfo, discovery, dan JWKS. Fitur ini berstatus beta dan tersedia di semua paket tanpa biaya terpisah; pengguna yang masuk melalui OAuth tetap dihitung ke MAU project TKA.

Dokumentasi:
- [Supabase OAuth 2.1 Server](https://supabase.com/docs/guides/auth/oauth-server)
- [Getting Started](https://supabase.com/docs/guides/auth/oauth-server/getting-started)
- [OAuth flows](https://supabase.com/docs/guides/auth/oauth-server/oauth-flows)
- [Token security & RLS](https://supabase.com/docs/guides/auth/oauth-server/token-security)

## Konfigurasi yang dibutuhkan di TKA
1. Di Supabase project TKA, buka Authentication → OAuth Server dan aktifkan OAuth 2.1 Server.
2. Set authorization path, misalnya `/oauth/consent`, pada domain website TKA.
3. Bangun halaman consent yang memakai `getAuthorizationDetails`, `approveAuthorization`, dan `denyAuthorization`; login/password TKA yang sekarang tetap menjadi cara autentikasi pengguna.
4. Daftarkan Grisan sebagai OAuth client dengan callback URL HTTPS yang exact-match. Matikan dynamic client registration.
5. Pastikan JWT signing key asimetris (misalnya ES256 atau RS256). OIDC ID token dengan scope `openid` tidak dapat diterbitkan memakai HS256.
6. Verifikasi endpoint discovery dan JWKS dari project TKA sebelum Grisan diaktifkan.

## Alur yang dituju
1. Peserta masuk ke website TKA seperti biasa.
2. Peserta memilih permainan Grisan melalui tautan resmi.
3. Grisan memulai Authorization Code + PKCE dengan `state`, `nonce`, dan callback URI yang telah didaftarkan.
4. Supabase Auth TKA mengarahkan peserta ke consent page TKA; pengguna menyetujui akses Grisan.
5. Browser kembali membawa authorization code sekali pakai; backend Grisan menukarnya dengan token menggunakan PKCE dan kredensial client yang disimpan server-side.
6. Grisan memverifikasi signature melalui JWKS, issuer, audience, expiry, nonce, dan state; lalu memetakan `(issuer, sub)` ke profil pemain.
7. Grisan membuat sesi aplikasinya sendiri. Password TKA tidak pernah dikirim ke Grisan dan tidak pernah disimpan di sana.

## Identitas dan data profil
- Identitas primer: `iss + sub`; bukan username atau nama tampilan.
- Klaim minimum: `sub`, `iss`, `aud`, `iat`, `exp`, `nonce`; nama tampilan hanya bila dibutuhkan.
- Jangan mempercayai `user_metadata` untuk otorisasi atau penempatan kelas. Nilai nama/kelas yang diperlukan untuk Hall of Fame harus diambil dari sumber profil TKA yang dipercaya melalui server-side API atau dipetakan oleh admin Grisan.
- Buat unique mapping `(issuer, subject)` ke satu `game_profiles.id`; login ulang dan lintas perangkat harus kembali ke profil yang sama.
- Skor, poin, riwayat, dan Hall of Fame tetap disimpan di Grisan. TKA hanya menjadi sumber identitas peserta dan bank soal.

## Keamanan dan fallback
- Authorization Code + PKCE, redirect URI exact-match, state dan nonce sekali pakai.
- Simpan client secret hanya di server; jangan taruh access token/refresh token di URL atau log.
- Validasi issuer, audience, signature/JWKS, expiry, nonce, dan state.
- Provisioning profil dilakukan server-side dengan unique constraint; jangan membuat akun baru hanya berdasarkan nama.
- Login lokal Grisan tetap tersedia sebagai fallback sampai uji migrasi, pemulihan akun, dan lintas perangkat lulus.
- Logout Grisan tidak otomatis menghapus akun TKA; global logout dapat dipertimbangkan setelah alur dasar stabil.

## Tahapan deployment
A. Bank soal read-only API TKA dan validasi penerima/cache Grisan — kode sudah digabung, aktivasi Production masih menunggu akses project TKA, migration, secret, dan deploy provider.
B. Aktifkan OAuth Server TKA, pastikan asymmetric signing key, daftarkan Grisan client, dan siapkan consent page.
C. Implementasikan callback OIDC dan mapping `(iss, sub)` di Grisan tanpa menghapus login lokal.
D. Uji dua akun dan dua perangkat, token invalid/expired/replay, redirect URI salah, consent deny, kelas, logout, dan fallback.
E. Aktifkan bertahap setelah CI dan uji staging/production terkontrol lulus.

## Hal yang masih dibutuhkan
- Domain Production TKA dan akses ke Supabase project TKA.
- Konfirmasi OAuth Server sudah bisa diaktifkan dan signing key asimetris tersedia.
- Sumber profil/kelas TKA yang tepercaya untuk mengisi nama dan kelas di Hall of Fame.
