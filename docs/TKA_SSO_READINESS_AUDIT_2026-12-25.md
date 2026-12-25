# Audit kesiapan SSO TKA ↔ Grisan — 25 Desember 2026

## Status singkat
**Belum aktif di Production.** Fondasi kode kedua aplikasi sudah tersedia, tetapi rantai identitas belum tersambung. Audit ini hanya memperbarui bukti dan urutan aktivasi; tidak mengaktifkan fitur, mengubah autentikasi, atau mengubah konfigurasi Supabase.

## Bukti yang diperiksa

### Grisan Universe
- app/login/tka-login-button.tsx memanggil signInWithOAuth dengan provider custom:tka dan scopes openid profile.
- app/login/page.tsx hanya merender tombol ketika NEXT_PUBLIC_TKA_SSO_ENABLED === true.
- app/auth/callback/route.ts menukar code menjadi session, memanggil getUser(), lalu hanya menjalankan provisioning untuk identitas provider Auth custom:tka.
- Provisioning membuat profil lokal dengan role player; kelas tidak dipercaya dari metadata pengguna. Login kode pemain/PIN tetap tersedia sebagai fallback.
- Metadata environment Production Vercel diperiksa tanpa dekripsi secret. Yang terlihat hanya NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY; NEXT_PUBLIC_TKA_SSO_ENABLED tidak ada. Tidak ada hidden Production env dalam hasil pemeriksaan ini.

### TKA Platform
- Route app/oauth/consent dan UI consent sudah ada; UI mengambil detail authorization dari Supabase Auth OAuth Server SDK dan menyediakan Izinkan/Tolak.
- Dokumen docs/GRISAN_OAUTH_CONSENT_2026-12-25.md di repo TKA menyatakan OAuth Server belum diaktifkan dan OAuth client Grisan belum didaftarkan.
- Karena server belum aktif, keberadaan UI consent saja belum membuat endpoint OAuth berfungsi.

### Batas pemeriksaan Supabase
- Konektor yang tersedia tidak menyediakan pembacaan konfigurasi Auth provider/OAuth Server project secara langsung.
- Percobaan membaca endpoint discovery publik TKA dan Grisan melalui pemeriksa web tidak berhasil dijangkau. Ini bukan bukti endpoint pasti mati; status discovery, signing key, serta Custom OIDC Provider tetap belum terverifikasi.
- Tidak ada konfigurasi provider, secret, database, migration, schema, RLS, Edge Function, atau feature flag yang diubah dalam audit ini.

## Arsitektur yang dipertahankan
Tetap gunakan Supabase Auth TKA sebagai OAuth 2.1/OIDC identity provider dan Supabase Auth Grisan sebagai OIDC client melalui Custom Provider custom:tka. Gunakan Authorization Code + PKCE; jangan membuat broker token, tabel mapping, atau password sharing baru.

Dokumentasi Supabase yang diperiksa:
- https://supabase.com/docs/guides/auth/oauth-server
- https://supabase.com/docs/guides/auth/oauth-server/getting-started
- https://supabase.com/docs/guides/auth/custom-oauth-providers
- https://supabase.com/docs/guides/auth/oauth-server/oauth-flows

Catatan: dokumentasi Supabase yang diperiksa menandai OAuth 2.1 Server sebagai Public Beta. OIDC ID token membutuhkan asymmetric signing key; ID token tidak dapat diterbitkan dengan HS256 simetris. Custom OIDC provider Grisan harus memakai issuer HTTPS dan discovery/JWKS yang valid.

## Urutan penyelesaian yang tepat
1. **Aktifkan OAuth Server di Supabase TKA**: Authentication → OAuth Server; aktifkan server; authorization path /oauth/consent; pastikan JWT signing key asimetris (RS256/ES256), bukan HS256 untuk ID token; dynamic client registration tetap nonaktif.
2. **Daftarkan client Grisan di OAuth Server TKA**: buat OAuth client confidential untuk integrasi server-side; nama Grisan Universe; simpan client ID dan client secret secara aman, jangan commit ke repo atau kirim melalui chat. Setelah provider Grisan dibuat, daftarkan callback URL persis seperti yang ditampilkan Supabase Grisan. Jangan menebak callback URL.
3. **Buat Custom OIDC Provider di Supabase Grisan**: Authentication → Sign In / Providers → Custom Providers → New Provider → Auto-discovery (OIDC); identifier custom:tka; issuer gunakan nilai issuer persis dari dokumen discovery OIDC TKA, bukan URL website TKA yang ditebak; masukkan client ID/secret dan scopes minimum openid profile. Salin callback URL yang ditampilkan Supabase Grisan, lalu daftarkan exact-match pada client TKA.
4. **Verifikasi koneksi sebelum membuka tombol**: discovery OIDC TKA dapat dibaca dan berisi issuer, authorization endpoint, token endpoint, dan jwks_uri konsisten; JWKS berisi key asimetris dengan kid; token OIDC dapat diverifikasi; provider custom:tka terlihat aktif pada daftar Custom Providers Supabase Grisan; redirect URI exact-match; client secret hanya berada di konfigurasi provider Supabase.
5. **Uji alur menyeluruh pada lingkungan terkontrol**: login sukses dan kembali ke /profile; consent Izinkan berhasil; consent Tolak kembali aman tanpa membuat sesi Grisan; pengguna TKA baru mendapat profil Grisan dengan role player dan kelas null; akun lokal Grisan tidak otomatis digabung berdasarkan email/username; uji code/state/nonce salah, code kedaluwarsa/dipakai ulang, redirect eksternal, provider tidak tersedia, provisioning gagal, refresh session, logout, fallback lokal; uji sedikitnya dua akun pada dua browser/perangkat dan pastikan skor/riwayat terikat ke UUID profil Grisan yang benar.
6. **Aktifkan bertahap**: setelah semua uji lulus, baru tambahkan NEXT_PUBLIC_TKA_SSO_ENABLED=true ke target Production Vercel; deploy Production, smoke-test, lalu pantau runtime errors. Jangan menyalakan flag sebelum provider dan callback tervalidasi.

## Titik macet saat audit ini
1. OAuth Server Supabase TKA belum diaktifkan (berdasarkan catatan repo TKA).
2. OAuth client Grisan belum didaftarkan pada TKA.
3. Signing key asimetris dan discovery/JWKS TKA belum dibuktikan.
4. Custom OIDC Provider custom:tka pada Supabase Grisan belum dapat diverifikasi.
5. Feature flag Production belum tersedia.
6. E2E consent, dua akun/perangkat, provisioning, dan fallback belum dijalankan.

Urutan blocker paling efisien: selesaikan langkah 1–3 pada dashboard Supabase; setelah callback URL dan issuer tersedia, lanjutkan pengujian kode serta E2E; aktifkan flag paling akhir.

## Pengujian kode yang sudah ada
- scripts/tka-oidc-callback.test.mjs: redirect internal same-origin dan pengenalan identitas provider Auth yang sah; menolak user_metadata yang dapat diedit dan provider lain.
- scripts/tka-player-provision.test.mjs: provisioning idempotent, role player, dan kelas tidak diambil dari metadata pengguna.
- CI sebelumnya untuk PR #43 dan Main CI #967 serta Supabase Functions CI #158/#159 lulus; 174/174 game/regression tests dan pemeriksaan TypeScript/build/Deno tercatat pada laporan Batch #43.
- Audit ini tidak mengklaim tes OAuth live atau E2E lulus. Pemeriksaan kode historis bukan pengganti verifikasi provider aktif.

## Dampak audit
- Dokumentasi saja. Tidak ada perubahan runtime, login lokal, flag, Supabase, database, secrets, Edge Functions, RLS, schema, migration, dependency, atau Production deployment.
- Code Archive akan dibuat ulang oleh workflow Code Archive setelah perubahan dokumentasi masuk ke main.
