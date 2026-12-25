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

## Gerbang yang masih tertunda
- Vercel project TKA tidak muncul pada koneksi Vercel saat pencarian project `tka` (0 hasil). Belum ada jalur deploy hosting TKA yang terverifikasi.
- Secret bearer token belum disetel pada hosting TKA dan Grisan.
- Endpoint HTTP belum diuji; sinkronisasi end-to-end belum dijalankan.
- OAuth Server TKA, asymmetric ID-token signing key, client registration, dan Custom OIDC Provider Grisan belum dikonfigurasi.
- Jangan mengaktifkan SSO atau mengklaim endpoint live sebelum pengujian HTTP dan E2E lulus.

## Rencana batch selanjutnya
1. Hubungkan project hosting/Vercel TKA yang benar.
2. Atur secret server-to-server dan deploy API endpoint.
3. Uji token valid/invalid, payload, batas ukuran, serta cache lama saat sumber gagal.
4. Jalankan sync manual, verifikasi 46 paket/1.783 soal dan tipe soal.
5. Selesaikan konfigurasi OIDC, lalu uji login dengan dua akun sebelum feature flag diaktifkan.
