# Integrasi TKA Production — validasi database dan status aktivasi

Tanggal: 25 Desember 2026

## Ringkasan
Koneksi Supabase TKA Production berhasil ditemukan. Project yang benar bernama `TKA`, ref `twjdguiihtettgfwpivg`, status `ACTIVE_HEALTHY`. Project test terpisah bernama `tka-platform-test`, ref `wpwlnfnpxybspkobconj`.

## Migrasi Production
- Skema `public.exams`, `public.questions`, dan `private.question_answer_keys` diperiksa sebelum perubahan.
- Migration `20261225043318_grisan_question_sync_api` berhasil diterapkan.
- RPC `public.get_grisan_question_snapshot()` menghasilkan versi 1, 46 paket, 1.783 soal.
- Semua 1.783 soal memuat field kunci jawaban dari tabel privat.
- Tidak ada paket terbit kosong dan tidak ada kunci privat yang hilang pada pemeriksaan sebelumnya.
- Hak EXECUTE: `anon=false`, `authenticated=false`, `service_role=true`.
- Migrasi hanya menambah fungsi snapshot read-only dan grant terbatas; tidak mengubah data CBT.

## Kode Grisan yang telah tersedia
- Grisan PR #32 memvalidasi snapshot masuk: versi, UUID, metadata, duplikasi, batas 100 paket/5.000 soal/8 MiB sebelum RPC cache.
- Grisan PR #33 menyediakan tombol SSO opsional, callback aman same-origin, dan provisioning profil hanya untuk identity `custom:tka` terverifikasi.
- Edge Function `admin-player-management` Production v24 dan frontend Grisan Production sudah dideploy sebelumnya.
- Tombol SSO tetap tersembunyi karena provider OIDC belum dikonfigurasi dan feature flag belum aktif.

## Deployment API TKA — 25 Desember 2026
- Project Vercel terdeteksi pada team `Heins14`: project `grisan`, repository `hasanaskari88/tka-platform`, domain Production `https://grisan.vercel.app`.
- PR TKA #20 memperbaiki Route Handler agar kompatibel dengan `nextConfig.cacheComponents=true`: segment config `runtime` dan `dynamic` dihapus, request-time execution memakai `await connection()`, Node.js tetap runtime default.
- PR #20 merged ke `main`, commit `10c069c7e437795be1d2c4e49d3dc6f32e7566d2`.
- CI PR run `51734128397` SUCCESS: 26 assertion kontrak, TypeScript penuh, ESLint file integrasi, dan source archive.
- Preview commit PR `e121c0cd384663d7a3b53437baf23b0bb80954b1` READY. Production deployment `dpl_ASstzdGwQZ5cvRdJ2kLqDqowwBR3` READY pada commit merge #20; alias `https://grisan.vercel.app` terpasang.
- Arsip TKA artifact `17828751580`, 4.754.155 bytes, SHA-256 `ec18aec5ac0fd67b84d0efe54f8be781a4d7075261a2e440f5d7ac3851adb395`.
- Build mencatat warning prerender `cookies()` pada route admin lama (`/admin/migrasi` dan `/api/admin/ai-usage`) tetapi tetap selesai; dicatat sebagai temuan legacy terpisah.

## Gerbang yang masih tertunda
- `GRISAN_QUESTION_SYNC_TOKEN` belum tersedia pada environment Production Vercel TKA.
- `TKA_QUESTION_SYNC_URL` dan `TKA_QUESTION_SYNC_TOKEN` belum disetel pada Supabase Edge Function Grisan; konektor Supabase yang tersedia tidak menyediakan operasi secrets.
- HTTP request dari lingkungan pengujian ini gagal dijalankan (URL publik tidak dapat diakses/DNS tidak ter-resolve). Karena itu status 401/200 belum diverifikasi dan tidak diklaim lulus.
- Sinkronisasi manual belum dijalankan. OAuth Server TKA, asymmetric ID-token signing key, client registration, dan Custom OIDC Provider Grisan juga belum dikonfigurasi.

## Rencana batch selanjutnya
1. Set secret acak yang sama pada Vercel TKA `GRISAN_QUESTION_SYNC_TOKEN` dan Supabase Edge Function Grisan `TKA_QUESTION_SYNC_TOKEN`; set `TKA_QUESTION_SYNC_URL=https://grisan.vercel.app/api/integrations/grisan/questions`.
2. Uji tanpa token/salah token (401) dan token benar (200 + versi 1).
3. Jalankan sync manual; cocokkan 46 paket/1.783 soal dan pastikan cache lama aman saat sumber gagal.
4. Setelah API stabil, konfigurasi OIDC dan uji dua akun sebelum mengaktifkan feature flag.

## Pemeriksaan ulang deployment Production — 25 Desember 2026
- Pemeriksaan Vercel terbaru mengonfirmasi Grisan Universe Production berstatus READY pada deployment `dpl_A5w4bvK5bt73o3xqZRctnUJ8sPpD`, alias `https://mini-universe.vercel.app` terpasang tanpa alias error.
- Deployment runtime Grisan berasal dari commit `001072f19ea77f2d264acc0e2b9f106ab173bf60` (PR #33). Perubahan setelahnya yang tercatat di main adalah dokumentasi, bukan runtime.
- Pemeriksaan Vercel terbaru juga mengonfirmasi TKA Production alias `https://grisan.vercel.app` READY pada deployment `dpl_7A5SFQmXNjLqFLUDg9V2o6HtWf6H`, source main commit `3b35d7f6a7d873627f13c4d81ab916aeb4cc9d15`.
- Status READY hanya membuktikan build/deployment dan alias. Ini **bukan** bukti HTTP 401/200, sinkronisasi paket, atau login SSO E2E. Gerbang token dan OIDC tetap sama seperti daftar di atas.
- Tidak ada perubahan kode runtime, database, secret, feature flag, atau deployment baru yang dilakukan pada pemeriksaan ini.


## Pembaruan gerbang token dan deployment — 25 Desember 2026, 13:20 WIB
- Pengguna mengonfirmasi token sudah dipasang pada kedua sisi.
- Pemeriksaan metadata Vercel (tanpa membaca/dekripsi nilai secret) menemukan `GRISAN_QUESTION_SYNC_TOKEN` tercatat sebagai environment variable bertipe sensitive pada target Production project TKA.
- Deployment TKA Production terbaru yang diperiksa: `dpl_BqxvDYtVvJzigu43bdTf3G7SzVMh`, READY, commit `e3e990be32ae7b33c4efd532296d7b1fb5b269cb`, alias `https://grisan.vercel.app` terpasang.
- Grisan Supabase Edge Function `admin-player-management` masih ACTIVE v24; source code memuat aksi admin `question-sync`, memeriksa `TKA_QUESTION_SYNC_URL` dan `TKA_QUESTION_SYNC_TOKEN`, mengambil snapshot HTTPS, memvalidasi batas/kontrak, lalu menjalankan RPC cache. Kegagalan sumber/validasi/DB tidak mengganti cache lama.
- Secret Supabase tidak dapat dibaca atau diverifikasi nilainya melalui konektor saat ini. Konfirmasi pengguna dicatat, tetapi keberadaan efektif secret di runtime masih harus dibuktikan melalui status integrasi admin atau hasil sync.
- Percobaan membuka endpoint HTTP dari pemeriksa web tidak berhasil (endpoint tidak dapat diakses dari jalur pemeriksaan ini). Tidak ada klaim 401/200 dan belum ada hasil sinkronisasi live.
- Langkah berikut: masuk sebagai admin Grisan, buka pengelolaan bank soal TKA, pastikan status integrasi menunjukkan terkonfigurasi, jalankan sinkronisasi satu kali, lalu verifikasi jumlah paket/soal dan riwayat run. Jika gagal, simpan pesan error tanpa membagikan token; cache lama harus tetap tersedia.
- SSO tetap terpisah dan nonaktif sampai konfigurasi OIDC serta uji dua akun selesai.

## Pembaruan setelah sinkronisasi berhasil — 25 Desember 2026
- Pengguna mengonfirmasi sinkronisasi paket TKA ke Grisan berhasil.
- Pada daftar hasil sinkronisasi terdapat beberapa paket dengan jumlah soal 0. Ini diperlakukan sebagai kebutuhan penyaringan/pengelolaan tampilan, bukan penghapusan data sumber atau cache.
- Batch pengelolaan paket kosong dicatat pada docs/ADMIN_QUESTION_PACKAGE_FILTER_2026-12-25.md: daftar utama menyembunyikan paket kosong, admin tetap dapat menampilkannya, dan assignment baru ke paket kosong ditolak.
- Jumlah paket kosong aktual belum dicatat pada pembaruan ini; tidak ada angka yang diasumsikan.
