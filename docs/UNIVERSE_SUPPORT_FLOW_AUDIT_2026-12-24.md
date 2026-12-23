# Audit Terpadu Admin, Lounge, Hub Game, dan Hasil — 24 Desember 2026

Tanggal: 24 Desember 2026  
Branch: `main`  
Status: audit source selesai; paginasi profil/kelas sudah diperbaiki dan lolos CI. Integrasi paket CBT terhambat karena endpoint sinkronisasi yang dirujuk Grisan belum ada pada branch main repositori rekanan.

## Tujuan dan batas

Audit ini melanjutkan audit Room/Race dan ledger poin dengan menelusuri jalur pendukung yang dipakai pemain dan pengelola. Alur produk tidak berubah:

**Login → Lounge/Room → SIAP bersama → host mulai → Grisan Circuit lima soal/BOOST → finish → hasil, riwayat, dan leaderboard.**

Hub Game HTML tetap menjadi ruang permainan tambahan. Audit tidak mengubah game, skema, Edge Functions Production, atau deployment. Temuan dikelompokkan menurut akar masalah agar perbaikan berikutnya dapat dilakukan sebagai satu batch.

## Ringkasan hasil

| Area | Kondisi source | Temuan / batas |
|---|---|---|
| Gerbang admin | Halaman admin memeriksa sesi dan role admin; Edge Function admin-player-management memvalidasi JWT dan role lagi | Pemeriksaan akses berlapis sudah ada pada jalur yang diperiksa |
| Kelola pemain | Bulk-create hingga 100 akun, edit nama, penempatan kelas, reset PIN satuan/massal, dan cetak kartu login tersedia | Belum ada tindakan non-destruktif untuk menonaktifkan akun; jangan menghapus profil karena riwayat dan ledger harus tetap utuh |
| Rekap aktivitas | Profil/kelas, attempt, dan ledger dihitung di server dan dibaca bertahap | Paginasi profil/kelas sudah diseragamkan pada batch ini |
| Daftar peserta dan reset PIN massal | Profil dan ledger poin dibaca bertahap | Paginasi sudah diseragamkan pada batch ini |
| Leaderboard | Profil, kelas, ledger poin, dan riwayat attempt dibaca bertahap | Batas satu halaman 1.000 profil/kelas sudah dihilangkan |
| Bank soal | Sinkronisasi CBT read-only menyimpan cache privat; admin dapat memasangkan paket ke ID game | Assignment saat ini hanya disimpan/ditampilkan oleh panel. Racing runtime masih membuat soal melalui generator lokal server; game HTML memakai QUIZ_DATA statis. Belum ada runtime yang membaca assignment |
| Hub Game | Katalog terpusat mengarahkan ke dua HTML statis di `public/games/` | Game berjalan mandiri dan membutuhkan CDN eksternal untuk sebagian aset/library |
| Hasil game HTML | Layar hasil dan skor dihitung di browser | Tidak ada submit hasil ke server, profil, ledger, riwayat, atau leaderboard. Nilai browser tidak boleh langsung diberi poin tanpa validasi |
| Lounge | Klasemen Universe/sekolah/kelas memakai Edge Function leaderboard; room memakai snapshot server dan Realtime | Klasemen Lounge saat ini menampilkan akumulasi poin, bukan hasil game HTML |
| Rilis dan verifikasi | Source dan CI dapat diperiksa | E2E browser dua akun/perangkat, visual HP/desktop, reconnect, dan beban 20–100 pemain tetap belum diklaim lulus |

## Temuan dikelompokkan berdasarkan akar masalah

### A. Paginasi profil dan kelas belum seragam

Temuan statis pada source:

- `admin-player-management?action=activity-summary`: profil peserta dan daftar kelas diambil dalam satu query, sementara attempt dan ledger sudah memakai loop halaman 1.000 baris.
- `admin-player-management?action=list`: profil peserta diambil dalam satu query; ledger poinnya sudah dipaginasi.
- `admin-player-management?action=reset-passwords`: daftar seluruh peserta untuk reset PIN massal diambil dalam satu query.
- `leaderboard`: profil dan kelas memakai `.limit(1000)`, sedangkan ledger dan attempt sudah dibaca per halaman.

Dampak sekarang kemungkinan rendah untuk skala awal satu sekolah dan 20–100 pemain. Namun, akar masalahnya sama: data profil/kelas belum mengikuti pola paginasi yang sudah diterapkan untuk ledger dan attempt.

**Perbaikan dilakukan:** helper paginasi bersama diterapkan pada activity-summary, daftar pemain, daftar kelas, reset PIN massal, dan leaderboard. Setiap query memakai urutan stabil dengan ID sebagai tie-break. Tidak ada migration atau tabel baru. Commit final: `39a86c9a3116b560a1caf4af3e6f67f10ef2ac7c` (admin) dan `e2c3ed72749c28e3c83f507110afa8414de9fc79` (leaderboard).

### B. Konfigurasi paket soal belum menjadi sumber runtime

Panel Bank Soal menyediakan cache privat dan penyimpanan assignment per ID game. Namun, pemeriksaan recursive tree branch main repositori rekanan tidak menemukan app/api/integrations/grisan/questions/route.ts maupun endpoint alternatif yang memenuhi kontrak yang dipanggil Grisan. Kode runtime Grisan juga belum membaca assignment tersebut:

- Grisan Circuit membuat soal di Edge Function `racing-game` melalui generator soal server.
- Kedua game HTML memiliki bank soal statis di file masing-masing.
- Pesan di panel sendiri menyatakan pemakaian paket aktif dan pengiriman hasil masih tahap berikutnya.

**Hambatan dan keputusan:** endpoint GET /api/integrations/grisan/questions yang dipanggil question-sync belum ada pada branch main CBT rekanan. Karena koneksi repositori rekanan saat ini read-only, endpoint tidak dapat dibuat dari repo itu melalui koneksi yang tersedia. Jangan mengubah UI seolah-olah sinkronisasi aktif, jangan menebak payload, dan jangan membaca DB rekanan dengan service-role key lintas proyek. Generator Grisan Circuit tetap menjadi fallback. Tahap integrasi berikutnya memerlukan endpoint read-only yang resmi di CBT atau kontrak snapshot yang disepakati. Kunci jawaban dan validasi tetap di server.

### C. Hasil HTML belum memiliki kontrak penyimpanan yang aman

Dua HTML menghitung skor, jawaban, koin, dan status selesai secara lokal. Tidak ada sesi permainan server yang mengikat awal permainan, soal yang diberikan, jawaban, dan hasil akhir.

**Keputusan:** jangan menerima angka skor mentah dari browser sebagai poin resmi. Tahap paling sederhana yang aman adalah menetapkan kontrak sesi dan validasi server terlebih dahulu. Bila hanya ingin mencatat partisipasi, catat sebagai aktivitas non-poin dan jangan campurkan dengan reward Grisan Circuit. Hindari tabel/layanan baru sebelum dipastikan struktur yang sudah ada tidak dapat dipakai.

### D. Pengelolaan akun harus menjaga histori

Panel saat ini menyediakan tambah, edit nama, pindah kelas, dan reset PIN. Tidak ditemukan alur hapus/arsip akun pada komponen yang diperiksa.

**Keputusan:** jangan menambahkan hard-delete profil. Jika kelak dibutuhkan, gunakan status nonaktif yang mempertahankan identitas, ledger poin, dan riwayat attempt; lakukan hanya setelah aturan akses dan dampak leaderboard ditetapkan.

## Urutan kerja paling sederhana

1. **Batch teknis kecil — selesai:** paginasi profil/kelas pada admin activity, daftar peserta, daftar kelas, reset PIN massal, dan leaderboard sudah diseragamkan; tidak mengubah tampilan atau skema.
2. **Batch integrasi belajar — menunggu sumber:** implementasikan endpoint read-only GET /api/integrations/grisan/questions di CBT rekanan (atau sepakati format snapshot yang tersedia), lalu validasi payload dan hubungkan assignment ke runtime server. Sampai itu tersedia, generator Grisan tetap aktif sebagai fallback.
3. **Batch game HTML:** setelah kontrak sesi/validator tersedia, kirim satu ringkasan hasil saat permainan selesai. Jangan mengirim frame, posisi, gerakan, atau timer terus-menerus.
4. **Verifikasi lapangan:** uji dua akun/perangkat, hasil dan leaderboard, kemudian HP/desktop dan beban sesuai kapasitas yang ditargetkan.

Urutan ini menjaga alur awal dan mencegah pekerjaan visual atau integrasi skor yang belum aman mengganggu gameplay inti.

## Validasi dan batas klaim

- Audit ini bersifat statis terhadap source `main`; bukan bukti interaksi browser.
- Mini Universe CI run `51462469809` SUCCESS (TypeScript check + production build).
- Supabase Functions CI run `51462469871` SUCCESS (Deno check seluruh Edge Functions, termasuk admin-player-management dan leaderboard).
- Code Archive run `51462469892` SUCCESS; artifact `grisan-universe-code-archive-e2c3ed72749c28e3c83f507110afa8414de9fc79` tersedia (ID `17716734281`).
- Recursive tree branch main CBT rekanan diperiksa; endpoint sinkronisasi Grisan yang dirujuk belum ditemukan. Pemeriksaan source tidak membuktikan keadaan branch lain atau deployment aktif.
- Koneksi GitHub rekanan yang tersedia bersifat read-only; tidak ada perubahan pada repo rekanan.
- Tidak ada perubahan migration/schema, Production DB, Edge Function deploy, Vercel Production deploy, atau Preview deploy pada batch ini.
- E2E dua akun/perangkat, reconnect, visual HP/desktop, dan beban 20–100 pemain tetap pending.

## Dokumen terkait

- [PROJECT_MASTER](PROJECT_MASTER.md)
- [ROADMAP](ROADMAP.md)
- [KNOWN_ISSUES](KNOWN_ISSUES.md)
- [TESTING](TESTING.md)
- [Audit Ledger Poin](POINT_LEDGER_AUDIT_2026-12-24.md)
- [Batch Room/Race](BATCH_REPAIR_STATUS_2026-12-24.md)
- [Audit Hub Game HTML](GAME_HUB_HTML_2026-12-23.md)
