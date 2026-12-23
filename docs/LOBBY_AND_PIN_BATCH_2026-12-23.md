# Batch Lounge 15 Pemain dan PIN Massal — 23 Desember 2026

## Tujuan yang tetap
Alur produk tidak berubah: Login → Lounge/room → Grisan Circuit → lima soal → BOOST → finish/hasil → leaderboard. Perubahan ini memperbaiki kapasitas room dan operasional akun tanpa mengubah identitas pemain.

## Batch 3A — kapasitas room
- Database migration baru: `20261223010000_expand_racing_room_capacity_to_15.sql`.
- Migration memperlebar constraint `max_players` menjadi 2–15, mengubah default menjadi 15, dan memperbarui RPC `create_racing_room` agar room baru berkapasitas 15.
- Room lama mempertahankan nilai `max_players` yang sudah tersimpan; tidak ada perubahan diam-diam pada room yang sudah dibuat.
- `racing-lobby` membaca `max_players` dari database dan RPC join tetap menghitung anggota di bawah row lock; tidak perlu angka kapasitas kedua di Edge Function.
- UI roster sudah menggunakan nilai kapasitas dari server.
- `three-world-scene.tsx` sekarang menampilkan hingga 14 avatar anggota lain, ditambah avatar lokal, agar seluruh 15 pemain dapat terlihat.
- Lounge menampilkan jumlah pemain siap dan menjelaskan bahwa status siap saat ini belum memulai balapan; tombol Balapan Solo tetap diberi label jelas.

### Batas arsitektur yang sengaja tidak dipalsukan
Saat ini belum ada race session lintas pemain, countdown bersama, start timestamp, atau gerakan kart tersinkron. `racing-game` masih membuat attempt solo per pemain. `racing_attempts` juga belum menyimpan waktu finish/skor kualifikasi yang dapat dipakai mengurutkan grid secara sahih. Karena itu tombol "Mulai Balapan Bersama" dan starting grid belum dibuat. Menambah tombol saja akan mengarahkan anak-anak ke beberapa sesi solo yang tidak benar-benar dimulai bersama.

Langkah berikutnya sebelum fitur itu: tetapkan satu race-session ID, aturan anggota yang ikut (minimal dua pemain dan kesiapan host/anggota), countdown server, attempt per pemain yang terikat ke sesi, hasil kualifikasi satu kali, tie-break deterministik, serta lifecycle reconnect/leave. Baru setelah itu grid terbaik-ke-terdepan dan balapan bersama dapat diaktifkan sebagai satu alur.

## Batch 3B — PIN massal dan kartu
- Edge Function `admin-player-management` ditambah aksi `reset-passwords`: tanpa daftar pemain merotasi PIN semua akun pemain; dengan daftar `players` hanya peserta yang dipilih. Maksimal 100 peserta per batch.
- Reset massal memperbarui password Auth dari akun yang sama; UUID profil, kelas, poin, dan riwayat tidak berubah.
- PIN otomatis tetap tersedia. PIN khusus dapat diisi 6–8 angka, baik ketika membuat akun massal, reset satu akun, maupun reset beberapa akun.
- PIN khusus dalam satu batch divalidasi agar tidak duplikat. Password lama tidak dibaca atau disimpan dalam database.
- Hasil sukses/gagal dikembalikan per peserta. Kartu hanya menampilkan PIN baru setelah proses berhasil; dapat dicetak sekaligus atau disalin.
- UI Kartu PIN menyediakan reset seluruh peserta, reset satu peserta, dan reset beberapa peserta dengan format `kode_pemain | PIN baru`.
- Reset seluruh peserta meminta konfirmasi karena PIN lama langsung tidak berlaku.

## Status rilis dan verifikasi
- Semua perubahan kode dan migration masih berada di branch `audit/comprehensive-2026-12-22`.
- Migration kapasitas belum diterapkan ke Supabase.
- Edge Function admin-player-management belum dideploy.
- Vercel Production belum diubah; tidak ada deployment produksi/preview yang dibuat.
- GitHub Actions/TypeScript/build dan pengujian browser masih harus dijalankan setelah seluruh perubahan batch selesai.
- Belum ada uji dua akun, 15 akun, reset 30 peserta, atau cetak kartu pada browser nyata.

## Catatan operasional
PIN custom sebaiknya berbeda per anak. Hindari memakai satu PIN bersama untuk satu kelas. Simpan/cetak kartu baru segera setelah reset; PIN yang baru dibuat hanya tersedia pada respons proses itu dan tidak dapat dipulihkan dari database.


## Pemeriksaan lanjutan dan perbaikan — 23 Desember 2026
- Audit langsung memastikan `join_racing_room` menghitung anggota terhadap `target_room.max_players`, bukan angka 8 yang ditanam di fungsi. Karena itu perubahan batas kapasitas tetap konsisten antara create dan join.
- Constraint live saat audit memang membatasi `max_players` pada 2–8 dan default 8; migration baru mengubahnya ke 2–15 dan default 15. Tidak ada room aktif yang perlu dimigrasikan saat pemeriksaan (tabel room kosong).
- Reset PIN massal kini memvalidasi kode pemain, menolak kode berulang dan PIN custom duplikat, serta menghindari PIN otomatis yang berulang di dalam satu batch.
- Tombol Reset PIN dari daftar peserta sekarang langsung membuka tab Kartu PIN dengan kode pemain terisi.
- GitHub Actions #371 lulus pada kode sebelumnya. Perbaikan terbaru berada pada commit `6cd7cda`; CI #373 sedang berjalan saat catatan ini diperbarui.
- Migration belum diterapkan dan Edge Function admin belum dideploy. Production tetap tidak berubah.

- Perbaikan tambahan: API menolak payload reset massal yang format daftar pemainnya bukan array; ini mencegah permintaan malformed ditafsirkan sebagai reset seluruh peserta.


## Status verifikasi terakhir
- GitHub Actions #374 **SUCCESS** pada commit kode `e261febe388162360c72de1aee37b67e6a5b4824`: TypeScript check dan Next.js production build berhasil. UI commit `6cd7cda` dan perubahan Edge Function admin `f58b020` + `e261febe` termasuk dalam tree yang diuji; commit setelahnya hanya memperbarui arsip.
- Branch audit terakhir saat pembaruan catatan: `0951fbe0283ef35c191b78950263ca09a7f89158` (dokumen).
- CI tersebut tidak menjalankan Deno check untuk Supabase Edge Functions. Fungsi admin belum dideploy; validasi runtime autentikasi dan reset PIN tetap menunggu pengujian staging/terkontrol.
- Audit skema race: `racing_rooms.started_at` tersedia, tetapi `racing_attempts` belum memiliki `room_id`, jenis attempt, atau durasi finish. Artinya sesi room dan hasil kualifikasi belum dapat dihubungkan secara aman; desain sesi berikutnya perlu mengikat attempt pada room, menyimpan waktu hasil dari server, dan membatasi satu kualifikasi per pemain per room.


## Verifikasi final source — 23 Desember 2026
- GitHub Actions #379 **SUCCESS**: TypeScript check dan Next.js production build.
- Supabase Functions CI #5 **SUCCESS**: Deno type-check untuk `admin-player-management`, `racing-lobby`, `racing-game`, dan `leaderboard`.
- CI Deno sempat menemukan ketidakcocokan tipe join kelas pada Edge Function admin serta tipe client/query pada lobby. Keduanya diperbaiki; empat Edge Function kini lolos Deno check.
- Ini hanya validasi source. Belum ada uji autentikasi langsung, reset PIN akun nyata, atau room 15 pemain. Migration dan Edge Function admin tetap belum diterapkan/deploy.
