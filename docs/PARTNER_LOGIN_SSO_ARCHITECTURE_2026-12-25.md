# Integrasi login TKA ↔ Grisan Universe — rancangan tahap SSO

Status: rancangan, belum diaktifkan dan belum mengubah login yang berjalan.

## Keputusan arsitektur
Gunakan satu identitas dari TKA sebagai sumber identitas peserta, bukan menyamakan atau menyalin password ke Grisan. Alur standar yang dituju adalah OIDC Authorization Code + PKCE dengan TKA sebagai issuer/identity provider dan Grisan sebagai relying party. Jika TKA belum memiliki issuer OIDC yang stabil, jangan membuat token login permanen sendiri; siapkan handoff bertanda tangan berumur sangat pendek sebagai jembatan, lalu migrasikan ke OIDC standar.

## Alur yang dituju
1. Peserta masuk ke website TKA seperti biasa.
2. Peserta memilih permainan Grisan dari tautan resmi di TKA.
3. TKA mengarahkan browser ke authorization endpoint dengan client_id, redirect_uri, state, nonce, dan PKCE.
4. TKA menerbitkan authorization code sekali pakai; Grisan menukarnya melalui backend.
5. Grisan memverifikasi issuer, audience, signature/JWKS, expiry, nonce, dan state; lalu memetakan sub stabil ke profil pemain lokal.
6. Grisan membuat sesi aplikasinya sendiri. Password TKA tidak pernah dikirim ke Grisan dan tidak pernah disimpan di sana.

## Klaim identitas minimum
sub (ID peserta stabil), iss, aud, iat, exp, nonce; nama tampilan dan kelas hanya jika memang dibutuhkan. Jangan kirim password, jawaban, nilai, atau data sensitif CBT dalam token login.

## Keamanan
- Authorization Code + PKCE, redirect URI allowlist exact-match, state + nonce sekali pakai.
- Access/ID token pendek masa hidup; verifikasi signature dengan JWKS, issuer dan audience wajib cocok.
- Tidak ada token di URL query yang bisa tersimpan di history; authorization code hanya untuk pertukaran server.
- Logout lokal Grisan tidak otomatis menghapus akun TKA; global logout/back-channel dapat dipertimbangkan kemudian.
- Provisioning akun Grisan dilakukan server-side dengan unique mapping (issuer, subject), bukan berdasarkan nama tampilan.
- Sediakan fallback login lokal/admin sampai uji migrasi dan pemulihan akun lulus.

## Tahapan
A. Bank soal read-only API dan cache sinkronisasi (PR terpisah; sedang disiapkan).
B. SSO discovery/configuration dan tabel mapping identitas tanpa mengubah login lama.
C. Uji dua akun dan dua perangkat, token invalid/expired/replay, redirect URI salah, logout, dan fallback.
D. Aktifkan bertahap setelah CI dan uji staging/production terkontrol lulus.

## Yang belum diputuskan
Domain resmi kedua website, apakah TKA dapat menjadi OIDC issuer (atau perlu identity broker), kebijakan provisioning peserta, dan apakah login lokal Grisan dipertahankan sebagai fallback. Tidak ada password yang dibagikan lintas website.