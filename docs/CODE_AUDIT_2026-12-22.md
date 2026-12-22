# Audit Kode dan Kesesuaian Fitur — 22 Desember 2026

## Ruang lingkup
Pemeriksaan statis terhadap tree repository `main` pada HEAD `ecde0f2347fe99da21ea7fcf2d68db0295f543d4`, termasuk halaman dan komponen Next.js, helper autentikasi/Supabase, Edge Functions admin/lobby/game/leaderboard, seluruh migration yang terdaftar, workflow CI, dan dokumen proyek. Ini bukan pengujian runtime atau audit keamanan formal; hasilnya tidak boleh dianggap sebagai bukti browser E2E.

## Kesesuaian alur produk
| Area | Hasil pemeriksaan kode | Status |
|---|---|---|
| Login | Kode pemain dinormalisasi dan dipetakan ke identifier Auth internal `.invalid`; sesi diperiksa di server | Implementasi ada; uji login browser tetap diperlukan |
| Profil/avatar | Nama, preset, konfigurasi JSONB tervalidasi; editor 3D, Acak, reset, submit server action | Implementasi ada; simpan/muat ulang belum diuji |
| Admin | Edge Function pengelolaan pemain, kelas, bulk provisioning, pencarian, penempatan kelas, kartu kredensial | Implementasi ada; seluruh operasi admin perlu uji role/otorisasi nyata |
| Lounge/room | Room list, create/join/current/get, roster, ready, leave, host transfer, private topic dan chat sementara | Implementasi server ada; dua akun dan isolasi room belum diuji |
| Grisan Circuit | Balapan solo, AI lokal, tiga lajur, lima soal, BOOST, pause/finish, server validation | Implementasi ada; sesi penuh belum diuji browser |
| Hasil/leaderboard | Penyelesaian attempt dan reward ledger atomik melalui RPC; leaderboard memakai lima soal | Implementasi ada; verifikasi hasil aktual masih pending |
| Integrasi CBT | Pemisahan database dan rancangan read-only dipertahankan | Belum aktif; jangan menganggap soal CBT sudah terhubung |

## Temuan yang sudah sesuai
- Main memuat migration room lifecycle, unique membership, atomic racing completion/five-question limit, dan avatar config.
- `racing-lobby` memeriksa JWT dan mengambil roster dari database; event Broadcast berfungsi sebagai sinyal refresh, bukan sumber kebenaran.
- `racing-game` memeriksa pengguna dan profil di server; jawaban benar tidak dikirim sebagai data publik soal.
- Finalisasi attempt/reward dikunci dan dilakukan dalam satu transaksi RPC.
- Profil mengirim pilihan avatar melalui server action yang memeriksa allowlist; database juga memiliki CHECK constraint.
- Editor 3D membatasi pixel ratio, mengamati ukuran container, membersihkan renderer/geometri/material, dan menyediakan fallback ketika WebGL gagal.
- Kode tidak menambahkan layanan animasi/asset eksternal baru untuk editor avatar.

## Temuan yang perlu ditangani
1. **Pratinjau dan Lounge memakai dua implementasi geometri avatar terpisah.** Pilihan konfigurasi inti sama, tetapi detail bentuk/aksesori dan aksen preset tidak identik. Ini berisiko membuat hasil preview sedikit berbeda dari karakter Lounge. Perbaikan yang paling tepat nantinya adalah menyatukan fungsi pembentuk model; jangan menambah dependency.
2. **Pilihan “Gaya avatar” dan editor konfigurasi belum menjadi satu state visual.** `avatar_key` dipakai Lounge terutama untuk aksen/fallback, sedangkan konfigurasi JSONB yang sudah ada mengendalikan sebagian besar tampilan. Perubahan preset tidak sepenuhnya tercermin sebagai perubahan model pada preview. Perlu diputuskan apakah preset menjadi template lengkap atau sekadar aksen; jangan menambah kontrol baru sebelum keputusan ini jelas.
3. **CI belum reproducible sepenuhnya.** Tidak ada `package-lock.json` pada tree; workflow memakai `npm install`, bukan `npm ci`. CI hanya menjalankan TypeScript check dan Next production build; Edge Functions Deno, migration SQL, unit/integration/E2E belum diperiksa otomatis.
4. **Status error pada UI room perlu pengujian.** `refreshRoom` menangkap kegagalan get room, mengosongkan room dan mencoba daftar room. Ini dapat membuat error layanan terlihat seperti kembali ke daftar room; pastikan UX tidak menyembunyikan masalah yang perlu dicoba ulang.
5. **Deployment tertinggal dari source.** CI #348 lulus untuk `c469e3d`; HEAD `ecde0f2` hanya dokumentasi. Production READY yang tercatat masih pada `9d500ec`, jadi fallback WebGL belum dapat dinyatakan live.

## Pemeriksaan kualitas dan batas klaim
- GitHub Actions #348: SUCCESS untuk TypeScript check dan Next production build pada `c469e3d22468895e89c10d3783a8cc4eb9282c82`.
- Workflow tidak menjalankan browser test, lint terpisah, test Edge Function, SQL migration test, atau load test.
- Tidak ada lockfile di tree yang diperiksa.
- Belum dilakukan uji browser, dua akun, perangkat mobile/desktop, audio, WebGL frame rate, atau pengujian beban.
- Konfigurasi Supabase Realtime “Allow public access” dan status Leaked Password Protection perlu diverifikasi langsung di dashboard; dokumen sebelumnya menyebut pemeriksaan itu belum selesai.
- Tidak ada bukti kapasitas 20–100 pemain; itu tetap target pengujian.

## Rekomendasi urutan paling hemat
1. Jangan menambah fitur baru.
2. Selesaikan satu perbaikan konsistensi preset/preview bila diputuskan perlu; jika tidak, catat batasnya.
3. Pertimbangkan lockfile dan `npm ci` dalam satu batch kode berikutnya setelah dapat menjalankan install/build yang terverifikasi.
4. Perbarui dokumentasi bersama kode dalam satu commit.
5. Tunggu slot deployment tersedia, lakukan satu Production deployment, cocokkan SHA.
6. Jalankan checklist manual di `TESTING.md`; hanya tandai selesai berdasarkan bukti.

## Inventaris kode utama
- UI: `app/login`, `app/profile`, `app/admin`, `app/lounge`, `app/racing`, `app/leaderboard`, `app/components`.
- Server: `supabase/functions/admin-player-management`, `racing-lobby`, `racing-game`, `leaderboard`.
- Database: migration `supabase/migrations/*.sql`; tabel inti meliputi profil/kelas/poin, attempt racing, room dan membership.
- Integrasi: `src/lib/auth`, `src/lib/supabase`, `src/types/database.ts`.
- CI: `.github/workflows/ci.yml`.
- Referensi produk dan operasional: `PROJECT_MASTER.md`, `ARCHITECTURE.md`, `GRISAN_CIRCUIT.md`, `SECURITY.md`, `TESTING.md`, `KNOWN_ISSUES.md`, `DEPLOYMENT.md`.

---
Audit ini adalah baseline statis per 22 Desember 2026. Setiap perubahan kode/konfigurasi berikutnya harus memperbarui bagian terkait dan status pengujian.
