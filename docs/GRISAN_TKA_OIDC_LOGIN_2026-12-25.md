# Login TKA → Grisan via Supabase Custom OIDC — 25 Desember 2026

Status: implementasi aplikasi disiapkan dalam PR #33; belum diaktifkan karena provider dan credential belum dikonfigurasi di Supabase.

## Arsitektur
- TKA Supabase Auth OAuth 2.1 Server = OIDC issuer.
- Grisan Supabase Auth = OIDC relying party melalui Custom Provider `custom:tka`.
- Supabase Auth Grisan menangani PKCE, discovery, JWKS/ID-token validation, dan external identity mapping.
- Callback website Grisan adalah `/auth/callback`; URL redirect yang didaftarkan pada TKA OAuth client adalah callback URL khusus yang ditampilkan saat membuat Custom OIDC Provider di Supabase Grisan.
- Setelah callback berhasil, Grisan memanggil Edge Function `admin-player-management` dengan bearer token Grisan untuk provisioning profil.
- `game_profiles.id` tetap sama dengan `auth.users.id`; Hall of Fame dan skor tetap memakai data lokal Grisan.

## Perubahan kode
- Login Grisan menampilkan tombol TKA hanya bila `NEXT_PUBLIC_TKA_SSO_ENABLED=true`.
- Tombol memakai `signInWithOAuth({ provider: "custom:tka" })` dan scope `openid profile`.
- `/auth/callback` menukar code dengan `exchangeCodeForSession`, memverifikasi user melalui `getUser`, membatasi redirect ke path same-origin, lalu memanggil provisioning untuk identity `custom:tka`.
- Edge Function menerima action `provision-tka-player` hanya untuk user yang app metadata/identities-nya menunjukkan provider `custom:tka`.
- Profil dibuat idempotent, role selalu `player`, class_id null, username teknis deterministik dari UUID, dan display name dibatasi 40 karakter.
- Metadata role/kelas dari user_metadata tidak dipercaya; admin Grisan tetap mengatur kelas.
- Login lokal Grisan tidak berubah dan tetap tersedia.

## Konfigurasi manual yang dibutuhkan
1. Di Supabase TKA, aktifkan Authentication → OAuth Server dan authorization path `/oauth/consent`.
2. Pastikan TKA memakai asymmetric JWT signing key untuk OIDC ID token.
3. Daftarkan Grisan OAuth client di TKA; redirect URI harus memakai callback URL yang ditampilkan oleh Grisan Supabase Custom Provider, bukan `/auth/callback` website.
4. Di Supabase Grisan → Authentication → Providers → New Provider → Auto-discovery (OIDC), buat `custom:tka`; masukkan issuer URL, client ID, client secret; scopes `openid profile`; aktifkan email optional jika provider tidak memberikan email.
5. Set `NEXT_PUBLIC_TKA_SSO_ENABLED=true` di Vercel Production setelah provider siap.
6. Deploy Production setelah CI lulus dan lakukan uji dua akun/perangkat.

## Batasan yang disengaja
- Profil TKA baru dibuat sebagai player dengan kelas kosong; kelas harus ditetapkan admin atau diambil dari sumber profil TKA tepercaya.
- Akun lokal Grisan lama tidak otomatis digabung berdasarkan username/email. Pengaitan akun lama harus melalui proses link identity yang membutuhkan autentikasi kedua sisi; jangan melakukan auto-merge yang dapat membuka pengambilalihan akun.
- Belum ada klaim SSO Production/E2E aktif sebelum konfigurasi Supabase TKA/Grisan dan pengujian nyata selesai.
