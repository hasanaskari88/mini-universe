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
- PR #43 merged ke `main` pada commit `c5be3705fa118ab25c7fc6194abcddfcdd027212`.
- PR Mini Universe CI #966 SUCCESS: 174/174 game/regression tests, Content Pack tests, Content Pack validation, TypeScript, dan Production build lulus.
- PR Supabase Functions CI #158 SUCCESS: seluruh test provisioning/adapter dan Deno type checks lulus.
- Main Mini Universe CI #967 dan Supabase Functions CI #159 SUCCESS.
- Vercel Production READY: deployment `dpl_6m92MDHRXi4XTYpuBc2T6VffZGFU`, source SHA cocok, alias `https://mini-universe.vercel.app` aktif, `aliasError=null`.
- Smoke check homepage, login, dan callback tanpa authorization code merespons HTTP 200; callback tanpa code diarahkan ke fallback login. Ini bukan E2E OAuth.
- Runtime error scan 1 jam setelah deploy: tidak ada runtime errors.
- Code Archive run #51757593115 SUCCESS: artifact `17837516628`, 656.477 byte, SHA-256 `51ac46fd1caa833fc410efac6a077697d245aaeedcdc63adaccbe7b0d102a3d8`, retensi sampai 25 Maret 2027.
- SSO tetap belum aktif di Production; flag belum tersedia dan provider OIDC TKA/Grisan belum dapat diverifikasi/diaktifkan melalui konektor yang tersedia. E2E dua akun/perangkat, consent allow/deny, dan linking akun lama tetap pending.
