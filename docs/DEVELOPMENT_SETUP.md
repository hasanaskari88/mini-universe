# Panduan Pengembangan

Diperbarui: 22 Desember 2026.

## Sumber utama
- Repository: `heins14/grisan-universe`.
- Branch aktif: `main`.
- Codespaces tidak diperlukan; gunakan integrasi GitHub.
- Supabase project: `zkafqrtlobkelyaprncx`.

## Alur kerja
1. Baca Arsip Induk, Issue #2, dan dokumen terkait.
2. Periksa branch `main`, commit SHA, migration history, tabel, Edge Function, dan deployment aktif.
3. Audit alur serta kontrak sebelum mengubahnya.
4. Siapkan kode, migration, tipe, dan dokumentasi sebagai satu batch.
5. Verifikasi SQL, RLS, grants, function permissions, dan sumber Edge Function.
6. Deploy Edge Function; service-role key tidak boleh masuk browser.
7. Commit satu kali ke `main`; tunggu GitHub Actions dan satu Vercel Production deployment.
8. Cocokkan SHA dan catat hasil serta pengujian yang belum dilakukan.

## CI dan kuota
Workflow menjalankan TypeScript check dan Next.js production build. Folder Edge Function Deno memerlukan verifikasi deploy terpisah. Hindari branch/PR preview, commit docs-only, dan deployment manual karena Vercel Hobby memiliki batas deployment harian.

## Keamanan
Jangan commit password, token, service-role key, secret, refresh token, atau jawaban benar. Jangan mengakses database CBT sumber dari browser.
