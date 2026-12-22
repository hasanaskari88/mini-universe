# Audit Kode Menjelang Pengujian — 22 Desember 2026

## Cakupan dan batas pemeriksaan

Audit statis dilakukan pada branch `main`, commit `0616d5a6aa470db9f71b256ad57cfa54d62230d8`. Area yang ditinjau: autentikasi pemain, profil/admin, lounge dan room, Edge Functions lobby/game/leaderboard, scene Three.js, konfigurasi build/CI, migrasi database, serta dokumen pengujian.

Ini adalah pemeriksaan kode dan konsistensi alur, bukan uji browser atau uji dua akun. Tidak ada klaim bahwa perilaku visual, Realtime lintas akun, audio, sentuhan, atau performa perangkat telah terverifikasi.

## Ringkasan alur aktual

1. Kode pemain dinormalisasi lalu dipetakan ke identifier Auth internal `.invalid`; login menggunakan Supabase Auth.
2. Pemain masuk ke lounge. Jika belum menjadi anggota room, daftar room dan pembuatan/gabung dengan kode ditampilkan.
3. Edge Function `racing-lobby` memvalidasi JWT dan role, lalu menjalankan aksi room. Create/join/leave memakai RPC database; roster dibaca ulang dari server.
4. Topic Realtime room digunakan untuk event perubahan roster dan chat sementara. Isi chat tidak disimpan.
5. Tombol balapan membawa pemain ke Grisan Circuit solo. Lima ronde soal dibuat dan dinilai oleh Edge Function `racing-game`; kart rival dan simulasi balap berjalan lokal di browser.
6. Poin dan papan peringkat dibaca melalui Edge Function leaderboard.

## Temuan kode yang perlu ditindaklanjuti

### A. Ketidaksesuaian jumlah soal pada papan peringkat — terkonfirmasi

- `supabase/functions/racing-game/index.ts` menetapkan `TOTAL = 5` dan menyelesaikan attempt pada ronde kelima.
- `app/components/three-racing-scene.tsx` juga membuat lima gerbang kuis.
- `supabase/functions/leaderboard/index.ts` mengisi `totalQuestions: 8` pada hasil racing.
- Dampak: label hasil dapat menampilkan misalnya `5/8 benar`, padahal permainan berisi lima soal.
- Tindakan: samakan nilai tampilan leaderboard menjadi lima atau turunkan dari satu konstanta/field yang benar. Jangan mengubah jumlah ronde tanpa keputusan produk.

### B. Pencatatan hadiah tidak satu transaksi dengan penyelesaian attempt — risiko integritas data

- Action `answer` lebih dulu mengubah attempt menjadi `completed`, lalu melakukan `upsert` ke `player_point_events`.
- Jika upsert gagal setelah attempt selesai, server mengembalikan error tetapi attempt sudah tidak aktif. Pengiriman ulang jawaban tidak dapat mengulang pencatatan hadiah.
- Dampak: hasil balapan dapat selesai tetapi poin tidak masuk.
- Tindakan: pada perbaikan berikutnya, satukan finalisasi attempt dan ledger dalam RPC transaksional, atau sediakan jalur rekonsiliasi idempoten. Ini bukan alasan untuk mengubah kode sebelum hasil uji saat ini dicatat.

### C. Batas skema attempt masih lebih longgar daripada gameplay

- Migration awal mengizinkan `current_round` sampai 9 dan `correct_count` sampai 8, sedangkan gameplay aktif lima ronde.
- Saat ini tidak membuktikan bug runtime, tetapi skema tidak menegakkan batas domain permainan.
- Tindakan: rapikan constraint saat ada migrasi terencana; pastikan tidak memutus data historis.

### D. Ketahanan query data room

- `getRoom` dan `listRooms` mengabaikan error pada sebagian query profil/anggota dan dapat mengembalikan roster parsial dengan nama/avatar fallback.
- Dampak: gangguan query dapat tampak seperti pemain hilang atau profil default, bukan error layanan yang jelas.
- Tindakan: bila pengujian menunjukkan roster tidak konsisten, kembalikan error eksplisit untuk query inti. Tidak perlu menambah mekanisme realtime/polling baru.

### E. Keterbatasan pengujian otomatis dan reproduksibilitas

- CI menjalankan TypeScript check dan Next production build; belum ada test suite unit, integrasi Edge Function/Deno, atau browser E2E yang terlihat di repository.
- Workflow memakai `npm install`; tidak terlihat `package-lock.json` di tree branch yang diaudit. Tanpa lockfile, resolusi dependency CI kurang reproducible, terutama untuk dependency dengan rentang versi.
- CI tidak menguji kebijakan Realtime private, transaksi SQL, atau perilaku dua akun.
- Tindakan: setelah uji manual awal stabil, tambahkan pengujian kecil untuk helper/game scoring dan integrasi room; commit lockfile bila memang belum sengaja dikelola di luar repo.

## Hal yang terlihat konsisten

- Auth diverifikasi server-side di Edge Functions; service role tidak dikirim ke browser.
- Jawaban soal dan perhitungan BOOST dilakukan di server; jawaban benar tidak dapat ditentukan hanya dari payload browser.
- Create room, join, leave dan host transfer menggunakan operasi database dengan lock; unique index memastikan satu membership per pemain.
- Chat memverifikasi membership dan mengambil identitas/nama dari profil server; isi pesan tidak disimpan.
- Roster scene 3D dibatasi ke pemain dalam room aktif dan pemain lokal tidak dimasukkan sebagai avatar remote.
- Label tombol balapan tetap SOLO; kode saat ini belum mengimplementasikan start bersama atau sinkronisasi kart lintas perangkat.

## Pemeriksaan wajib saat pengujian manual

1. **Room:** akun A buat room, akun B join dengan kode; cocokkan roster di kedua sesi.
2. **Ready:** ubah siap/batal siap dari masing-masing akun; pastikan roster di kedua sesi berubah tanpa refresh manual.
3. **Host:** host keluar saat anggota lain masih ada; pastikan host berpindah dan room tetap aktif. Uji host keluar sendirian.
4. **Isolasi:** akun non-anggota tidak boleh membaca roster atau menerima chat room. Pastikan Supabase Realtime `Allow public access` nonaktif.
5. **Chat:** pesan dua arah, speaker/ticker, batas panjang, tautan ditolak, dan pesan tidak ada setelah reload. Jangan masukkan data pribadi siswa ke chat.
6. **Balapan:** tepat lima gerbang/soal, BOOST, nyawa/game over, finish, retry, dan hasil poin. Catat angka benar dan angka yang ditampilkan di leaderboard.
7. **Perangkat:** desktop dan ponsel; layout, kontrol sentuh, audio, WebGL, dan performa.

## Urutan perbaikan yang disarankan

1. Selesaikan pengujian dua akun dan gameplay yang sedang dilakukan pengguna; kumpulkan gejala dan langkah reproduksi.
2. Perbaiki hanya temuan yang terbukti, mulai dari angka leaderboard dan integritas hadiah.
3. Rapikan pesan error/query room dan konsistensi skema.
4. Baru setelah itu pertimbangkan uji beban dan pengembangan multiplayer race.

Jangan memulai sinkronisasi kart multiplayer sebelum room/lobby dan hasil balapan solo lolos pengujian dasar.
