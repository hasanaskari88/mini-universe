# Batch konsistensi identitas SSO TKA — 25 Desember 2026

## Tujuan
Menyamakan keputusan identitas TKA antara callback website Grisan dan provisioning profil server, agar hanya identitas provider Auth `custom:tka` yang lolos ke jalur provisioning.

## Perubahan kode
- Menambahkan helper murni `src/lib/auth/tka-identity.mjs` beserta deklarasi tipe.
- Callback `/auth/callback` dan helper provisioning Edge Function memakai predicate yang sama.
- Identitas sah hanya dikenali dari `app_metadata.provider`, `app_metadata.providers`, atau `identities[].provider` yang dikelola Supabase Auth.
- `user_metadata.provider` tidak dipercaya karena dapat diedit pengguna.
- Aturan profil tidak berubah: UUID Auth Grisan menjadi ID profil, role selalu `player`, kelas tetap null, dan nama tampilan dibatasi serta dibersihkan.

## Pengujian regresi
- Menambah test identitas TKA dari ketiga sumber metadata Auth yang sah.
- Menolak user_metadata yang mencoba menyamar sebagai provider TKA, provider lain, nilai null, dan input non-object.
- Mempertahankan test redirect same-origin, serta test provisioning yang memastikan role/kelas tidak diambil dari metadata pengguna.
- CI PR akan menjalankan game/content tests, TypeScript, validasi Content Pack, Production build, dan Supabase Functions Deno checks.

## Batas perubahan
- Tidak mengaktifkan OAuth Server TKA atau Custom OIDC Provider Grisan.
- Tidak mengubah flag login, secret, callback URL, schema, migration, RLS, RPC, dependency, atau akun siswa.
- Tidak melakukan auto-merge akun lokal berdasarkan username/email.
- Tidak melakukan Production deploy sebelum CI lulus.

## Status SSO saat audit
- TKA Platform `main` sudah memiliki UI consent `/oauth/consent`, tetapi dokumen TKA menyatakan OAuth Server belum diaktifkan dan OAuth client Grisan belum didaftarkan.
- Environment Production Vercel Grisan diperiksa tanpa meminta nilai rahasia; `NEXT_PUBLIC_TKA_SSO_ENABLED` belum tersedia, sehingga tombol login tetap tersembunyi.
- Supabase provider settings tidak dapat diverifikasi melalui konektor yang tersedia. Status aktivasi provider tetap menunggu pemeriksaan dashboard dan uji issuer/client.
- SSO Production/E2E tidak diklaim aktif atau lulus.

## Hasil batch
Menunggu PR CI. Setelah merge, tunggu Main CI dan Code Archive; Production deploy hanya jika gerbang rilis lulus.
