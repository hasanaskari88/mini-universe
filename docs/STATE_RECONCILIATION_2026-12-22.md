# Rekonsiliasi Status dan Arsip — 22 Desember 2026

Dokumen ini menyatukan status kode, layanan, CI, Production, dan pengujian berdasarkan pemeriksaan repository serta deployment pada 22 Desember 2026. Ini adalah snapshot, bukan klaim bahwa semua fitur sudah lolos uji pengguna.

## 1. Status yang terverifikasi

### Repository dan rilis
- Repository: `heins14/grisan-universe`, branch `main`.
- HEAD yang diperiksa: `3b1954ec08937d55c7eacfd0b0e0e7efc1535b65`.
- Source code commit terakhir yang memiliki CI sukses: `ef70cc35f7ec45c5f1e2c4261ad984650a94cf20`, GitHub Actions #339.
- Commit HEAD setelahnya hanya mencatat dokumentasi visual 3D. Pemeriksaan workflow untuk HEAD docs tidak menemukan run push tersendiri.
- Vercel Production deployment `dpl_FpY5Jef1BPWHup5bewTfYyh5uWym` READY dan menunjuk ke HEAD `3b1954e...`.
- URL utama: https://grisan-universe-heins14-6684.vercel.app.

### Alur produk yang dipertahankan
Login → Lounge/waiting room → room dan roster/ready/chat → masuk Grisan Circuit solo → lima soal → BOOST → finish → hasil dan leaderboard.
Room belum memulai balapan bersama dan bukan multiplayer kart.

### Room dan komunikasi
- Room/member di PostgreSQL menjadi sumber kebenaran.
- Mutasi create/join/leave/host transfer dilakukan melalui RPC/Edge Function, dengan transaksi dan locking yang sudah ditambahkan.
- Satu membership aktif per pemain ditegakkan unique index.
- Trigger DB mengirim sinyal perubahan pada private Realtime topic; client mengambil roster ulang dari Edge Function.
- Chat diverifikasi di server, dibatasi input, ephemeral dan tidak disimpan.
- Rate limit chat masih best-effort per instance. Moderasi/pelaporan belum ada.
- Pengaturan Supabase Realtime “Allow public access” belum diverifikasi; wajib dipastikan nonaktif sebelum penggunaan lebih luas.

### Racing dan hasil
- Gameplay masih solo dengan rival AI lokal.
- Lima soal server-side; kunci dan validasi tidak dipercayakan kepada browser.
- RPC `complete_racing_attempt` mengunci attempt, memeriksa pemilik/status/ronde, menyelesaikan ronde kelima dan menulis reward ledger dalam transaksi yang sama.
- Constraint ronde dan correct_count dibatasi 1–5 dan 0–5; leaderboard diselaraskan ke lima soal.
- Ini adalah verifikasi implementasi/migration, bukan bukti browser end-to-end.

### Visual
- `avatar_key` profil mengendalikan model karakter 3D lounge untuk pemain lokal dan roster remote.
- Empat avatar berbeda melalui palet dan aksesori.
- Gambar profil pada halaman akun tetap 2D; yang 3D adalah karakter di scene Lounge.
- Kart/pembalap memperoleh detail geometri tambahan.
- Tidak ada dependency atau layanan eksternal baru untuk peningkatan visual ini.

## 2. Ketidaksinkronan arsip yang ditemukan
- README sebelumnya masih memuat catatan status room dan deployment lama, sehingga tidak mewakili versi racing/visual terbaru.
- DEPLOYMENT sebelumnya hanya mencatat baseline dan rilis room; belum mencatat deployment Production terakhir READY.
- PROJECT_MASTER dan beberapa ADR masih mengandung paragraf historis yang menyatakan Supabase/Three.js/room belum dibuat atau chat belum server-validated. Paragraf itu perlu dibaca sebagai arsip bertanggal, bukan status terkini.
- ADR-021 masih menjelaskan filter/penandaan speaker sebagai pembatas UI; implementasi chat server-authoritative yang lebih baru dicatat di ADR-022 dan dokumen arsitektur.
- STATUS pada dokumen lama yang menyebut Presence sebagai roster room harus dianggap digantikan oleh roster berbasis membership database.

## 3. Pengujian yang belum boleh diklaim selesai
- Dua akun: create/join/roster/ready/unready/leave/host transfer.
- Isolasi private Realtime dan pengaturan Allow public access.
- Chat dua arah, ticker, batas input dan pesan sementara.
- Gameplay lima soal dari awal sampai finish; poin/reward/leaderboard.
- Uji jawaban ronde terakhir berulang/bersamaan untuk memastikan reward tunggal.
- Profil avatar lokal dan remote di browser.
- Desktop dan ponsel: layout, kontrol sentuh, WebGL, frame rate, audio.
- Posisi rival, deteksi rintangan, penalti tabrakan dan cooldown.
- Target 20–100 pemain bersamaan belum diuji.

## 4. Risiko dan pekerjaan yang masih terbuka
1. Verifikasi private Realtime dan matikan public access.
2. Jalankan pengujian manual dua akun serta gameplay penuh.
3. Evaluasi Supabase Auth Leaked Password Protection yang pernah dilaporkan nonaktif pada advisor sebelumnya.
4. Tinjau lockfile dan reproducibility CI.
5. Rencanakan moderasi/pelaporan chat sebelum penggunaan lebih luas.
6. Jangan mulai multiplayer kart atau integrasi CBT sebelum fondasi lounge/racing solo lolos pengujian dasar.
7. Jangan menyimpan posisi kart setiap frame ke PostgreSQL; jika multiplayer dilanjutkan, rancang transport state terpisah dan event terbatas.

## 5. Arah kerja paling sederhana
- Jangan menambah fitur baru pada tahap ini.
- Prioritaskan verifikasi konfigurasi private Realtime, kemudian uji dua akun dan satu sesi gameplay penuh.
- Catat hasil tes nyata pada TESTING.md dan KNOWN_ISSUES.md; jangan mengubah checklist menjadi selesai tanpa bukti.
- Setelah fondasi lolos, lanjutkan hanya satu perbaikan yang paling berdampak pada alur Lounge → Grisan Circuit.
- Kumpulkan perubahan dokumentasi/kode dalam satu batch dan satu commit Production untuk menghemat kuota.

## 6. Rujukan
- README.md
- ARCHITECTURE.md
- GRISAN_CIRCUIT.md
- TESTING.md
- KNOWN_ISSUES.md
- DEPLOYMENT.md
- DEVELOPMENT_LOG.md
- DECISIONS.md


## Status terbaru — 22 Desember 2026 (editor avatar 3D Profil)
- Commit fitur editor: `24910d19b415fc7314e538bd9ad29e59910e1b3e`; GitHub Actions #346 SUCCESS (TypeScript check dan production build).
- Vercel Production: `dpl_FyKmppx4qTVHMmxDLhaszuEjjm5p` READY untuk commit `9d500eca85778824dc6c3105124a4dd3eae3b6f1`.
- Main setelah pembaruan fallback WebGL: `c469e3d22468895e89c10d3783a8cc4eb9282c82`; CI #348 sedang berjalan saat catatan ini dibuat.
- Editor Profil sudah memiliki preview Three.js langsung, Acak, Atur ulang, dan penyimpanan server action. Uji browser dan dua akun masih pending.
