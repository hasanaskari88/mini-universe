# Audit akar masalah alur Room dan Gameplay — 23 Desember 2026

## Status audit

**Audit menyeluruh Grisan Universe belum selesai.** Pemeriksaan ini adalah audit terarah pada alur Room → Ready → Start → Race → Finish/Leave. Audit source dan pemeriksaan data Production dilakukan sebelum perubahan kode. Belum ada perubahan aplikasi, Edge Function, SQL, atau Production dalam pemeriksaan ini. CI/build dan HTTP 200 tidak dianggap bukti gameplay benar.

## Temuan terkonfirmasi: status kualifikasi lama masih hidup

Gejala yang dilaporkan: status pemain menampilkan **KUALIFIKASI GAGAL · MENUNGGU** meskipun alur room sudah disederhanakan tanpa kualifikasi.

Bukti source saat ini di `main`:

1. `supabase/functions/racing-lobby/index.ts` masih membaca attempt `qualification` ketika `grid_mode = qualification`, membentuk `qualificationStatus` dari attempt historis, dan menolak aksi `ready` jika pemain belum qualified.
2. `app/lounge/room.tsx` masih memiliki cabang UI yang menampilkan `KUALIFIKASI GAGAL`, `SEDANG KUALIFIKASI`, dan `BELUM KUALIFIKASI`.
3. `supabase/migrations/20261223080807_simplify_room_start_without_qualification.sql` hanya mengubah default menjadi `random` dan mengubah room berstatus waiting yang **belum kedaluwarsa**. Migration itu tidak membersihkan room waiting yang sudah kedaluwarsa.
4. `racing-lobby?action=current` mencari membership lalu langsung memanggil `getRoom`; ia tidak menjalankan `cleanupExpiredRooms`. Pembersihan kedaluwarsa saat ini hanya dijalankan ketika aksi `create`.
5. `supabase/migrations/20261223040000_unify_room_grid_and_atomic_start.sql` masih mempertahankan mode `qualification`, validasi `qualification_incomplete`, dan penghitungan grid berbasis hasil kualifikasi.
6. `supabase/functions/racing-game/index.ts` masih memuat pesan error kualifikasi dan jalur kompatibilitas lama. `app/racing/page.tsx` masih menampilkan label/petunjuk dan tombol `MULAI KUALIFIKASI` untuk URL room yang tidak membawa `mode=race`.

## Bukti data Production (SELECT/read-only)

Pada pemeriksaan 23 Desember 2026 pukul 13:45 UTC, ditemukan satu room lama berstatus `waiting`, `grid_mode = qualification`, dengan dua anggota. Room tersebut sudah kedaluwarsa pada 08:01 UTC. Dua attempt historis pada room itu masing-masing berstatus `completed` dan `failed`, keduanya bertipe `qualification`.

Ini menjelaskan teks yang terlihat: Edge Function memetakan attempt historis gagal ke `qualificationStatus = failed`; UI menambahkan status kesiapan `MENUNGGU`. Room tetap muncul dari aksi `current` karena membership dan room belum dibersihkan. Room itu tidak termasuk sasaran migration penyederhanaan karena sudah kedaluwarsa saat migration dijalankan.

**Kesimpulan:** ini bukan sekadar salah label. Ada dua sumber masalah yang saling menguatkan: room lama kedaluwarsa tetap dipulihkan sebagai room aktif, dan dependensi kualifikasi masih berada di API, UI, serta fungsi database. Mengganti teks saja akan menyembunyikan masalah tanpa menghilangkan penyebabnya.

## Model sederhana yang harus menjadi satu-satunya alur aktif

- Room: `waiting → starting → racing → finished` (atau dibatalkan/keluar sesuai RPC yang sudah ada).
- Anggota: hanya `is_ready` sebagai status kesiapan.
- Mulai: host memulai jika minimal dua anggota dan semua anggota siap.
- Starting grid: acak oleh server; tidak ada mode kualifikasi atau best-practice.
- Gameplay: satu attempt bertipe `race` per pemain room, lima soal server, BOOST, finish, hasil dan leaderboard.
- Data attempt `qualification` lama tetap disimpan sebagai histori; tidak dibaca atau memengaruhi alur room baru.

## Urutan audit dan penyelesaian (tanpa tambalan terpisah)

1. **Bekukan kontrak alur di atas** sebagai satu-satunya perilaku aktif.
2. Petakan seluruh pemanggil dan penulis status room/attempt: halaman Lounge, halaman Racing, kedua Edge Function, RPC/migration, trigger Realtime, leave/host transfer, dan pembacaan hasil.
3. Hapus dependensi runtime kualifikasi secara kolektif dalam satu perubahan terkoordinasi: response contract, UI, validasi ready/start, dan fungsi SQL. Jangan menghapus histori attempt lama.
4. Selesaikan lifecycle room kedaluwarsa di jalur `current` dan `get/ready` dengan memakai mekanisme cleanup yang sudah ada dan FK cascade yang sudah tersedia; jangan membuat tabel atau service baru.
5. Verifikasi satu sumber kebenaran: snapshot `racing-lobby` untuk room, RPC atomik untuk start/leave, attempt server untuk gameplay/hasil, Realtime hanya sebagai invalidation.
6. Jalankan migration CI dari database kosong, Deno check seluruh Edge Function, TypeScript/build, Code Archive, lalu browser E2E dua akun/perangkat. Setelah itu lakukan regresi solo, room, finish, leave, host transfer, room kedaluwarsa, reconnect, hasil dan leaderboard.
7. Jangan deploy Production sebelum gerbang verifikasi lulus. Tidak ada Preview deployment.

## Matriks uji wajib

- [ ] Akun baru membuat room; room baru selalu random.
- [ ] Pemain kedua join; roster dan jumlah anggota sama di kedua browser.
- [ ] Ready/unready dari kedua akun; semua browser menunjukkan status yang sama.
- [ ] Host mulai hanya jika dua anggota siap; semua pemain menerima countdown/sesi yang sama.
- [ ] Lima soal, BOOST, finish; hasil tersimpan sekali dan klasemen/riwayat benar.
- [ ] Pemain keluar sebelum start; host transfer dan membership konsisten.
- [ ] Pemain keluar saat race; attempt ditutup sesuai aturan, room tidak macet.
- [ ] Room kedaluwarsa; aksi current mengembalikan pemain ke daftar room, bukan room lama.
- [ ] Reconnect/reload tidak membuat attempt atau membership ganda.
- [ ] Data qualification lama tidak tampil dan tidak menghalangi ready/start.

## Batas audit yang belum selesai

Audit ini belum membuktikan seluruh Grisan Universe stabil. Belum dilakukan browser E2E dua akun/perangkat, visual/performa HP/desktop, uji kapasitas 5/10/15, dan audit regresi menyeluruh untuk profil/avatar, admin, game HTML, leaderboard global/sekolah/kelas, serta integrasi data CBT. Bagian-bagian itu tetap harus diperiksa setelah kontrak room/gameplay disatukan. Tidak ada klaim bahwa audit full telah selesai.


## Penyatuan runtime room/gameplay — 23 Desember 2026

Perubahan kode terkoordinasi masuk ke `main` pada commit `0c285e061dca596532da0ffb6ee6a9feaf481831`:

- Lobby berhenti membaca attempt `qualification` dan `solo_best`; response pemain hanya membawa status identitas, host, dan `isReady`.
- Guard kualifikasi dari aksi SIAP dan API mode starting-grid dihapus dari runtime aktif.
- Lounge hanya menampilkan HOST/SIAP/MENUNGGU. Halaman Racing menganggap setiap URL dengan `roomId` sebagai balapan room bersama, bukan jalur kualifikasi.
- RPC `start_racing_room` selalu mengacak grid di server. Attempt qualification aktif lama ditutup sebagai failed pada transaksi start; histori tidak dihapus dan attempt latihan solo tidak disentuh.
- Room waiting kedaluwarsa dibersihkan pada pemulihan `current`; permintaan snapshot `get` juga mengembalikan `room:null` untuk room waiting kedaluwarsa. UI kembali memuat daftar room.
- Kolom `grid_mode` masih dipertahankan untuk kompatibilitas skema, tetapi tidak dibaca runtime aktif. Default dan room waiting yang masih ada diubah menjadi `random` oleh migration baru.

**Status validasi saat commit:** belum dinyatakan lulus. CI migration reset, Edge Function Deno check, TypeScript/build, dan Code Archive harus diperiksa. Browser E2E dua akun/perangkat masih wajib. Tidak ada perubahan langsung pada Production dan tidak ada deployment.

**Kontrak tunggal:** room waiting → semua siap → host mulai (minimal dua pemain) → countdown bersama → race lima soal/BOOST → finish dan hasil. Realtime hanya pemicu refresh snapshot; snapshot lobby tetap sumber kebenaran.


## Catatan validasi CI — 23 Desember 2026

- Mini Universe CI #513: **SUCCESS** (TypeScript check dan production build).
- Supabase Functions CI #38: **SUCCESS** (Deno check untuk Edge Functions, termasuk racing-lobby dan racing-game).
- Code Archive #150 (commit kode) dan #151 (commit dokumentasi): **SUCCESS**.
- Database Migration CI #14: percobaan pertama gagal pada langkah **Start disposable local Supabase stack**; langkah `supabase db reset` tidak berjalan. Ini kegagalan infrastruktur sebelum migrasi diuji, bukan laporan SQL migration gagal. Percobaan ulang job sedang berjalan saat catatan ini dibuat.
- Browser E2E dua akun/perangkat tetap belum dilakukan. Belum ada deployment Production.

Jadi validasi kode dan Edge Function sudah lulus, tetapi validasi migration reset dan gameplay end-to-end belum boleh dinyatakan selesai.


## Pembaruan Database Migration CI — 23 Desember 2026

Percobaan ulang Database Migration CI #14 juga gagal pada langkah `Start disposable local Supabase stack`; langkah penerapan migrasi tidak dijalankan. Jadi belum ada hasil yang menyatakan SQL migration lulus atau gagal. Jangan deploy migration ke Production sampai ada lingkungan disposable yang berhasil menjalankan seluruh `supabase db reset`. TypeScript/build, Deno check, dan Code Archive tetap sukses. Browser E2E belum dilakukan.
