> **Status arsitektur diperbarui — 25 Desember 2026:** rancangan OAuth/OIDC di bawah ini ditangguhkan sebagai arsip historis. Untuk rilis Grisan saat ini, gunakan login native kode pemain + PIN dan pengelolaan akun massal di `/admin`. Ini bukan SSO; akun TKA dan Grisan terpisah. Lihat `docs/TKA_LOGIN_ALTERNATIVE_DECISION_2026-12-25.md` untuk alur aktif dan alasan keputusan.

# Integrasi login TKA ↔ Grisan Universe — rancangan SSO

Status: pendekatan teknis terkonfirmasi; belum diaktifkan dan belum mengubah login yang berjalan.

## Keputusan arsitektur paling sederhana
Gunakan dua kemampuan Supabase Auth yang saling melengkapi:
- Supabase Auth TKA menjadi OAuth 2.1/OIDC identity provider.
- Supabase Auth Grisan memakai **Custom OIDC Provider** dengan identifier `custom:tka` untuk masuk ke Grisan.

Dengan begitu, Supabase Auth Grisan menangani callback OAuth, PKCE, validasi ID token/JWKS, dan pemetaan identitas eksternal ke user Grisan. Tidak perlu membuat server token sendiri, tabel mapping khusus, atau sesi login buatan sendiri. Ini cocok dengan struktur saat ini karena `game_profiles.id` terhubung ke `auth.users.id`, dan Hall of Fame menggunakan profil lokal Grisan.

Dokumentasi resmi:
- [Supabase OAuth 2.1 Server](https://supabase.com/docs/guides/auth/oauth-server)
- [Getting Started OAuth Server](https://supabase.com/docs/guides/auth/oauth-server/getting-started)
- [Custom OAuth/OIDC Providers](https://supabase.com/docs/guides/auth/custom-oauth-providers)
- [OAuth flows](https://supabase.com/docs/guides/auth/oauth-server/oauth-flows)

## Konfigurasi TKA
1. Di project Supabase TKA, buka Authentication → OAuth Server dan aktifkan OAuth 2.1 Server.
2. Set authorization path, misalnya `/oauth/consent`, pada domain website TKA.
3. Halaman `/oauth/consent` TKA menampilkan aplikasi dan scopes; pengguna menyetujui atau menolak.
4. Daftarkan Grisan sebagai OAuth client. Redirect URI yang didaftarkan adalah callback URL yang diberikan Supabase Auth Grisan saat membuat Custom OIDC Provider (bukan callback halaman Grisan secara langsung).
5. Pastikan JWT signing key asimetris tersedia; OIDC ID token dengan scope `openid` tidak dapat diterbitkan memakai HS256.
6. Dynamic client registration tetap nonaktif.

## Konfigurasi Grisan
1. Di Supabase Grisan → Authentication → Sign In / Providers → New Provider → Auto-discovery (OIDC).
2. Identifier: `custom:tka`; issuer: URL Auth TKA; masukkan client ID dan client secret dari OAuth client TKA.
3. Scopes minimum: `openid profile`; tambahkan `email` hanya bila dibutuhkan. Atur email optional bila provider tidak mengirim email.
4. Supabase Auth Grisan akan menggunakan discovery dan JWKS dari issuer TKA, serta PKCE untuk alur login.
5. Website Grisan menampilkan tombol “Masuk dengan akun TKA” melalui `signInWithOAuth({ provider: "custom:tka" })`.
6. Callback Grisan menukar auth code menjadi session dengan `exchangeCodeForSession`, lalu membuat `game_profiles` lokal bila user baru.

## Identitas, profil, dan Hall of Fame
- Identitas TKA dikenali oleh Supabase Auth Grisan sebagai external identity; user lokal Grisan memiliki `auth.users.id` sendiri yang stabil untuk login berikutnya.
- `game_profiles.id` tetap memakai `auth.uid()`; profil baru otomatis dibuat dengan role `player`, username teknis unik, dan nama tampilan dari klaim profil yang sudah diverifikasi.
- Jangan memakai `user_metadata` untuk role atau izin. Nama tampilan boleh dipakai sebagai label, tetapi kelas tidak boleh dipercaya dari metadata yang dapat diedit pengguna.
- Penempatan kelas dilakukan oleh admin Grisan atau melalui endpoint profil TKA yang tepercaya setelah skema sumber diverifikasi.
- Skor, poin, riwayat, dan Hall of Fame tetap disimpan di Grisan. TKA menjadi sumber identitas peserta dan bank soal setelah aktivasi.

## Keamanan dan fallback
- Authorization Code + PKCE; callback URL exact-match di TKA.
- Client secret hanya disimpan di konfigurasi Supabase Grisan, tidak di browser atau repository.
- Supabase Auth memverifikasi ID token terhadap JWKS issuer TKA; signing key asimetris wajib untuk ID token OIDC.
- Profil baru dibuat server-side setelah session Grisan sah; role selalu default `player`, tidak mengambil role dari klaim TKA.
- Login lokal Grisan tetap tersedia sebagai fallback sampai uji dua akun/perangkat dan pemulihan akun lulus.
- Logout Grisan tidak otomatis menghapus akun TKA; global logout dapat dipertimbangkan kemudian.

## Tahapan deployment
A. Bank soal read-only API TKA dan validasi penerima/cache Grisan — kode sudah merged dan receiver deployed; aktivasi provider API TKA masih menunggu project Vercel/Supabase TKA, migration, dan secrets.
B. Selesaikan consent UI TKA (#19), aktifkan OAuth Server TKA, dan daftarkan OAuth client.
C. Konfigurasikan Custom OIDC Provider `custom:tka` di Supabase Grisan; implementasikan tombol login dan callback/provisioning profil.
D. Uji dua akun dan dua perangkat, consent allow/deny, token invalid/expired/replay, callback/redirect salah, kelas, logout, dan fallback.
E. Aktifkan bertahap setelah CI dan uji staging/production terkontrol lulus.

## Hal yang masih dibutuhkan
- Akses ke project Supabase TKA dan hosting Production TKA.
- Domain Production TKA dan URL issuer project Supabase TKA.
- Konfirmasi signing key asimetris tersedia.
- Sumber profil/kelas TKA yang tepercaya untuk pengisian kelas Hall of Fame.
