# Fondasi Pengelola dan Arah Grisan Universe — 23 Desember 2026

## Tujuan produk
Grisan Universe adalah lingkungan bermain dan belajar yang memiliki banyak permainan, identitas pemain yang berkelanjutan, bank soal terpusat, ruang sosial/lobby, serta rekap pembelajaran. Grisan Circuit adalah salah satu permainan inti, bukan satu-satunya isi Universe.

## Implementasi fondasi pengelola
### Sudah ada pada source main
- Panel pengelola /admin: provisioning peserta massal, pencarian peserta, edit nama, penempatan kelas, pembuatan kelas/sekolah, reset PIN individual/massal, dan cetak kartu.
- Route /admin/activity: dashboard ringkasan, rekap per peserta, klasemen kelas/sekolah, dan riwayat sesi Grisan Circuit.
- Edge Function admin-player-management action activity-summary memverifikasi JWT dan role admin sebelum membaca data melalui service role.
- Data ringkasan bersumber dari game_profiles, game_classes, player_point_events, dan racing_attempts. Tidak dibuat ledger poin kedua.
- Rekap peserta menampilkan nama tampilan, kode pemain, kelas/sekolah, poin, jumlah sesi, sesi selesai, dan aktivitas terakhir.
- Klasemen kelas/sekolah dihitung dari total poin peserta. Peringkat individu global berasal dari ledger poin yang sama.
- Batas saat ini: rekap sesi membaca maksimal 5.000 attempt terakhir dan ledger maksimal 20.000 event; perlu pagination/summary SQL sebelum data tumbuh besar.

### Status backend dan rilis
- Supabase Production project Grisan: zkafqrtlobkelyaprncx.
- admin-player-management versi 7 ACTIVE, verify_jwt=true.
- Supabase Functions CI #34 SUCCESS untuk perubahan action rekap.
- Main CI #486 SUCCESS (TypeScript + production build) untuk dashboard admin.
- Vercel Production dpl_GCUyD9cvHThkien7sm1g9gZcnmPw READY pada commit e41bfba56d69fc5a79dd970e4959b17eaacc7bc6.
- Commit setelah rilis tersebut menambahkan klasemen Lounge dan katalog game registry; Main CI #491 masih berjalan pada saat dokumen ini disusun. Perubahan setelah commit e41bfba belum dirilis ke Vercel Production.

## Klasemen di Lounge
- Komponen app/lounge/leaderboard.tsx memakai Edge Function leaderboard yang sudah ada.
- Pilihan lingkup: Universe/global, sekolah, dan kelas.
- Ditempatkan di browser room saat pemain belum bergabung serta di dropdown saat berada di room.
- Data poin bersumber dari ledger player_point_events; scope sekolah/kelas mengikuti penempatan pemain pada game_classes.
- Batas: jika pemain belum ditempatkan ke kelas/sekolah, scope tersebut menampilkan keterangan belum tersedia. Uji browser akun nyata masih diperlukan.

## Katalog game HTML
- Registry sederhana: app/games/catalog.ts.
- Halaman Hub Game membaca universeGames dan hanya menampilkan entri enabled=true.
- Menambah game baru: salin file HTML ke public/games/, lalu tambahkan satu entri dengan ID stabil, route, judul, kategori, ikon, tema, dan status aktif pada registry.
- Game mandiri belum mengirim skor/aktivitas ke profil, leaderboard, atau riwayat. Registry ini menyederhanakan pendaftaran game, bukan sistem penyimpanan skor.

## Data peserta dan privasi
Data minimum yang diperlukan untuk rekam jejak anak: kode akun stabil, nama tampilan, kelas, sekolah, avatar, waktu pendaftaran, poin, dan riwayat aktivitas. Hindari meminta alamat rumah, nomor telepon, tanggal lahir lengkap, atau data sensitif lain yang tidak diperlukan untuk fungsi belajar/bermain. Nama tampilan boleh berubah, tetapi ID akun tidak berubah agar riwayat tetap menyatu.

## Audit awal sinkronisasi bank soal rekanan
Repository sumber: https://github.com/hasanaskari88/tka-platform.

Temuan source-level:
- Fungsi get_admin_exam_questions(uuid) menggabungkan konten soal dengan private answer keys dan hanya memberi EXECUTE kepada service_role.
- Fungsi get_admin_practice_question_bank(uuid, integer) juga hanya untuk service_role.
- Route latihan app/api/practice/learning-content memerlukan sesi login pengguna CBT; ini bukan kontrak server-to-server untuk Grisan.
- Edge Function fallback-read yang ada melayani profil/admin-content; belum menyediakan resource bank soal.
- Akses Supabase connector ke project rekanan ditolak pada pemeriksaan read-only sesi ini. Tidak ada perubahan pada repo atau database rekanan.

Keputusan integrasi:
1. Jangan membuka private answer-key RPC ke role anon atau authenticated.
2. Tambahkan endpoint khusus di aplikasi rekanan yang memakai token integrasi rahasia dan service-role hanya di server.
3. Endpoint hanya mengembalikan paket/soal yang diterbitkan dan field yang diperlukan; tidak pernah mengembalikan data peserta CBT.
4. Grisan menjalankan sinkronisasi manual/terjadwal dengan batch dan batas frekuensi, menyimpan snapshot/cache lokal, checksum, waktu sinkron, serta log hasil.
5. Kunci jawaban tersimpan hanya di backend/cache privat Grisan dan tidak dikirim ke browser.
6. Perlu validasi per tipe soal: multiple choice, complex multiple choice, true/false matrix, essay, dan maze. Jangan mengasumsikan semua jenis memiliki struktur kunci yang sama.

Status sinkronisasi: BELUM AKTIF. Butuh endpoint rekanan, secret lintas aplikasi, dan pemeriksaan schema/read-only yang berwenang sebelum mengaktifkan sync.

## Urutan pengembangan berikutnya
### Batch A — validasi fondasi
- [ ] Main CI #491 untuk lounge leaderboard dan game registry SUCCESS.
- [ ] Uji /admin/activity dengan sesi admin sungguhan; cek jumlah, tabel, refresh, akses non-admin ditolak.
- [ ] Uji leaderboard Lounge dengan akun yang punya kelas/sekolah dan akun tanpa penempatan.
- [ ] Uji desktop/HP, browser room list dan room aktif.
- [ ] Deploy Production setelah CI sukses; verifikasi route dan regression Grisan Circuit.

### Batch B — pengelolaan peserta lengkap
- [ ] Tambah status akun aktif/arsip dan edit data kelas/sekolah yang aman tanpa mengganti Auth user ID.
- [ ] Tambah halaman detail peserta: profil, poin, riwayat game, dan progres belajar.
- [ ] Ekspor rekap CSV dan filter periode/kelas/sekolah.
- [ ] Pindahkan hitung statistik ke query/RPC agregat atau pagination saat data mulai besar.

### Batch C — integrasi bank soal CBT
- [ ] Audit schema Production rekanan yang diizinkan dan daftar paket/soal terbit.
- [ ] Buat API read-only server-to-server dengan secret dan rate limit.
- [ ] Buat tabel cache soal Grisan, paket, mapping tipe soal, checksum, sync log, dan status aktif.
- [ ] UI pengelola untuk pilih paket, sinkronkan, lihat hasil sync, dan pilih paket aktif per game.
- [ ] Uji validator server per tipe soal sebelum mengaktifkan paket.

### Batch D — Universe game dan lounge
- [ ] Daftarkan semua game HTML melalui registry.
- [ ] Tambahkan adapter hasil server untuk game HTML satu per satu; jangan percaya skor dari browser.
- [ ] Samakan identitas player dan ledger poin untuk semua game.
- [ ] Perkaya Lounge dengan panel pemain, aktivitas, room discovery, klasemen, dan dekorasi ringan tanpa memperberat scene 3D.

## Invarian
- Satu ID akun stabil per peserta; reset PIN tidak membuat akun baru.
- Satu ledger poin server; semua game baru harus menulis melalui jalur server yang idempotent.
- CBT rekanan tetap terpisah dan read-only dari sisi Grisan.
- Tidak ada answer key di browser.
- Klasemen hanya menghitung hasil yang sah dan tersimpan di server.
- Tidak mengklaim uji browser/E2E lulus hanya berdasarkan CI/build/HTTP 200.


## Tahap awal integrasi bank soal — 23 Desember 2026
### Source Grisan
- Menambahkan migration supabase/migrations/20261223130000_universe_question_sync_cache.sql untuk cache privat paket/soal dan log sinkronisasi.
- Tabel universe_question_packages, universe_questions, universe_question_sync_runs mengaktifkan RLS, mencabut akses public/anon/authenticated, dan hanya memberi akses service_role.
- RPC sync_universe_question_snapshot menerima snapshot lengkap, membatasi 100 paket/5.000 soal, menolak snapshot kosong, menyimpan semua paket/soal dalam satu transaksi, dan menandai entri lama nonaktif tanpa menghapus riwayat.
- Edge Function admin-player-management memiliki action question-list dan question-sync di source; action sync membutuhkan TKA_QUESTION_SYNC_URL dan TKA_QUESTION_SYNC_TOKEN di secret server.
- Halaman admin /admin/questions menampilkan status konfigurasi, paket, jumlah soal, dan riwayat sync; tidak menampilkan kunci jawaban.
- Supabase Functions CI #35 SUCCESS untuk source Edge Function. Database Migration CI #11 sedang berjalan untuk clean reset migration. Main CI #499 sedang antre.

### Source rekanan
- Membuat branch feat/grisan-readonly-question-sync di hasanaskari88/tka-platform.
- Branch berisi GET /api/integrations/grisan/questions yang hanya mengirim snapshot paket terbit, memanggil RPC service_role-only, dan gagal tertutup bila private answer-key mirror tidak lengkap.
- Branch tidak digabung dan tidak dideploy. Belum ada secret lintas aplikasi yang dikonfigurasi.
- Akses Supabase connector ke project rekanan masih ditolak; endpoint/schema belum diverifikasi live terhadap Production.

### Status operasional
- Sinkronisasi belum aktif di Production.
- Jangan deploy Edge Function v8 sebelum migration lolos dan diterapkan.
- Jangan aktifkan tombol sync sampai endpoint TKA digabung/deploy dan kedua secret server disetel.
- Kunci jawaban hanya boleh berada di server/cache privat; jangan pernah dikirim ke browser.


## Status terbaru setelah pemeriksaan dan rilis — 23 Desember 2026

### Pengaturan paket soal per game
- Menambahkan tabel privat universe_game_question_assignments; RLS aktif dan hanya service_role mendapat grant.
- Halaman /admin/questions kini menyediakan pemilihan paket soal per game: Grisan Circuit, Dikejar Macan, Charlie Sirkus 3D, serta game yang nanti ditambahkan ke registry.
- Action set-game-package menyimpan pemetaan game_id ke package_id melalui Edge Function admin-player-management.
- Catatan batas penting: pemetaan paket sudah bisa disimpan, tetapi game runtime belum mengambil soal dari cache ini. Adapter server untuk menyajikan soal dan memvalidasi jawaban masih tahap berikutnya.

### Validasi dan Production
- Database Migration CI #11 SUCCESS untuk cache bank soal.
- Database Migration CI #13 SUCCESS untuk pemetaan paket per game.
- Kedua migration sudah diterapkan di Supabase Production; total 26 migration.
- Verifikasi SQL: seluruh tabel cache dan assignment memiliki RLS aktif; privilege tabel hanya postgres dan service_role; RPC snapshot hanya executable oleh service_role.
- Supabase Functions CI #35 SUCCESS untuk sync action, #36 SUCCESS untuk assignment action, #37 SUCCESS untuk leaderboard.
- Edge Function admin-player-management v9 ACTIVE (verify_jwt=true).
- Edge Function leaderboard v8 ACTIVE (verify_jwt=true); akun admin dikecualikan dari ranking peserta.
- Main CI #506 SUCCESS setelah memperbaiki null guard pada halaman bank soal.
- Code Archive #98 SUCCESS.
- Vercel Production deployment dpl_DL9tKZNg8pxhS5hBRmye57YHPVuH READY pada commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33.
- Build route list memuat /admin, /admin/activity, /admin/questions, /games, /lounge, dan /racing.
- Pengujian browser dengan sesi admin/peserta dan perangkat HP belum dilakukan; build/route presence bukan pengganti E2E.

### Status koneksi TKA rekanan
- Branch feat/grisan-readonly-question-sync berisi endpoint read-only, belum merge/deploy.
- TKA_QUESTION_SYNC_URL dan TKA_QUESTION_SYNC_TOKEN belum disetel pada secret server.
- Karena itu tombol sinkronisasi masih nonaktif dan belum ada paket/soal rekanan yang masuk cache Production.
- Jangan menyebut sinkronisasi sudah berhasil sebelum authorized smoke test menunjukkan jumlah paket/soal sesuai dan checksum tersimpan.

### Langkah teknis berikutnya
1. Review dan merge endpoint read-only TKA setelah build/schema diperiksa; deploy endpoint.
2. Set secret URL dan token pada Edge Function Grisan dan secret token pada server TKA. Jangan menaruh token pada source, dokumentasi publik, atau browser.
3. Jalankan satu sinkronisasi manual, cocokkan jumlah paket/soal dengan sumber, dan verifikasi answer key hanya ada di server.
4. Buat adapter server question-provider agar Grisan Circuit dan game HTML mengambil paket terpilih berdasarkan game_id.
5. Catat jawaban/hasil game secara server-side dan idempotent ke ledger poin serta riwayat pemain.
6. Uji akun admin dan dua akun pemain, klasemen tiga lingkup, serta semua game di desktop/HP.
