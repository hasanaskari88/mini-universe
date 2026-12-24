# Audit Rilis Production Grisan Universe — 24 Desember 2026

## Ringkasan rilis

Rangkaian rilis yang sebelumnya tertunda kini sudah diterapkan dan diverifikasi pada Production. Tujuan produk dan alur inti tidak berubah: room → countdown → lima soal → BOOST → finish → hasil dan klasemen.

- Supabase Production: zkafqrtlobkelyaprncx, status ACTIVE_HEALTHY.
- Vercel Production: https://grisan-universe-heins14-6684.vercel.app
- Branch: main.
- Kode website dan dokumentasi rilis dibangun dari main commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e. Rename migration agar sama dengan ledger Production berada pada commit 3c332e55c1121f9680dcefb490f318738b1b3749; perubahan setelahnya hanya dokumentasi rilis.

## 1. Rekonsiliasi migration history

Dua migration question-cache/assignment sudah cocok byte-for-byte dengan SQL yang tersimpan di ledger Production. Nama file source diselaraskan ke versi Production tanpa menjalankan ulang SQL:

- 20261223124703_universe_question_sync_cache.sql
- 20261223125137_universe_game_question_assignments.sql

Empat migration berikut diterapkan ke Production melalui Supabase Migration API. Supabase memberi versi ledger aktual berikut:

| Versi Production | Migration | Hasil |
|---|---|---|
| 20261224011034 | unify_room_gameplay_without_qualification | sukses |
| 20261224011035 | add_admin_room_management | sukses |
| 20261224011037 | make_room_ready_optional | sukses |
| 20261224011039 | add_room_presence_tracking_policy | sukses |

Nama file migration di main kemudian diselaraskan persis dengan versi yang tercatat:

- 20261224011034_unify_room_gameplay_without_qualification.sql
- 20261224011035_add_admin_room_management.sql
- 20261224011037_make_room_ready_optional.sql
- 20261224011039_add_room_presence_tracking_policy.sql

Ledger Production kini memuat 30 migration dan seluruh 30 versi memiliki pasangan file source dengan versi yang sama.

## 2. Pemeriksaan skema setelah apply

Query verifikasi Production menghasilkan:

- Policy INSERT room members can track room presence: ditemukan tepat satu.
- Fungsi force_close_racing_room(uuid,uuid,text): tersedia.
- Fungsi start_racing_room(uuid,uuid,jsonb): tidak lagi memiliki ready_count atau qualified_count gate.
- Penjagaan minimal dua pemain tetap ada.
- Tabel audit racing_room_admin_events tersedia dan awalnya kosong; event akan tercatat saat admin melakukan force-close.

Tidak ada attempt, ledger poin, atau histori evaluasi yang dihapus.

## 3. Edge Functions Production

Empat fungsi dideploy dari file main, verify_jwt=true, lalu isi file terpasang dibaca kembali dan dibandingkan dengan source. Semuanya cocok persis:

| Fungsi | Versi aktif setelah deploy | Status | Source sama persis |
|---|---:|---|---|
| racing-lobby | 7 | ACTIVE | ya |
| racing-game | 13 | ACTIVE | ya |
| leaderboard | 9 | ACTIVE | ya |
| admin-player-management | 10 | ACTIVE | ya |

## 4. Vercel Production

Deployment:

- ID: dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh
- URL deployment: https://grisan-universe-nezshcukz-heins14-6684.vercel.app
- Deployment ini dibangun dari HEAD main 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e dan status READY.
- Target: production
- State: READY
- Branch: main
- Commit: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e
- Alias Production terpasang: grisan-universe-heins14-6684.vercel.app dan grisan-universe-git-main-heins14-6684.vercel.app.

Build log mengonfirmasi Next.js compile, TypeScript, static generation, dan route optimization selesai. Route yang terdaftar termasuk /admin/rooms, /admin/activity, /games, /leaderboard, /login, /lounge, dan /racing.

Pemeriksaan HTTP terhadap alias Production memberikan status 200 untuk /, /login, /games, /leaderboard, /admin/rooms, dan /lounge. Ini memverifikasi respons HTTP/SSR, bukan interaksi browser yang membutuhkan autentikasi.

## 5. Validasi dan batas bukti

- Database Migration CI run 51476736155: SUCCESS pada disposable local Supabase database.
- Mini Universe CI run 51476736211: SUCCESS (TypeScript check dan production build).
- Code Archive run 51480406250: SUCCESS, artifact 17723879395, 371,277 bytes, source commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e, expires 24 Maret 2027.
- Database Migration CI run 51480235129: SUCCESS setelah seluruh migration diterapkan pada database lokal kosong dan stack disposable dihentikan.
- Mini Universe CI run 51480235141: SUCCESS pada commit migration rename 3c332e55c1121f9680dcefb490f318738b1b3749; Vercel Production build untuk HEAD 8a8cde8 juga SUCCESS.
- Supabase Production migration ledger dan objek terverifikasi setelah apply.
- Keempat Edge Functions terverifikasi ACTIVE dan source cocok persis.
- Vercel Production deployment terverifikasi READY dan halaman utama/route publik merespons HTTP 200.

Belum diklaim lulus: E2E dua akun/perangkat untuk join/leave, presence dua pemain, host start, countdown, lima soal, BOOST, finish, klasemen, admin force-close, dan pengujian visual desktop/mobile. Tidak ada sesi dua akun yang dapat dipakai untuk menjalankan skenario autentikasi secara sah pada pemeriksaan ini. Fitur sudah dirilis ke Production dan sekarang siap diuji melalui akun pengguna; keterbatasan E2E bukan alasan menahan rilis.

## 6. Catatan operasional berikutnya

1. Buka situs Production dan jalankan skenario dua akun/perangkat.
2. Jika ada kegagalan, catat langkah, akun/role, room, waktu, dan pesan error; perbaiki akar masalah di main, bukan dengan patch ad hoc di Production.
3. Setelah perubahan kode, jalankan CI, deploy Production dari commit main, verifikasi deployment READY dan route terkait, lalu buat Code Archive untuk commit terbaru.
4. Tidak perlu membuat Preview deployment untuk alur rilis ini.

Catatan di dokumen lama yang menyebut migration belum diterapkan atau website belum dideploy adalah status historis saat audit tersebut dibuat. Status operasional terkini adalah ringkasan rilis di dokumen ini.


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.


## Pemeriksaan auth guard setelah rilis
- GET /admin/rooms tanpa sesi login menghasilkan halaman autentikasi, bukan dashboard admin. Form yang dirender meminta Kode pemain dan Password/PIN login; konten konsol admin tidak bocor ke pengunjung anonim.
- GET /login merender form login dengan input playerCode dan password serta tombol Masuk dan mulai bermain.
- Ini adalah smoke test HTTP/SSR dan pemeriksaan auth guard; bukan pengujian login dengan kredensial valid atau interaksi dashboard.
