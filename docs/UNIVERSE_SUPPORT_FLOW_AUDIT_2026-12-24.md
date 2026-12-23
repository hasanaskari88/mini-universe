# Audit Terpadu Admin, Lounge, Hub Game, dan Hasil — 24 Desember 2026

Tanggal: 24 Desember 2026  
Branch: `main`  
Status: audit source selesai; belum ada perubahan runtime pada batch ini.

## Tujuan dan batas

Audit ini melanjutkan audit Room/Race dan ledger poin dengan menelusuri jalur pendukung yang dipakai pemain dan pengelola. Alur produk tidak berubah:

**Login → Lounge/Room → SIAP bersama → host mulai → Grisan Circuit lima soal/BOOST → finish → hasil, riwayat, dan leaderboard.**

Hub Game HTML tetap menjadi ruang permainan tambahan. Audit tidak mengubah game, skema, Edge Functions Production, atau deployment. Temuan dikelompokkan menurut akar masalah agar perbaikan berikutnya dapat dilakukan sebagai satu batch.

## Ringkasan hasil

| Area | Kondisi source | Temuan / batas |
|---|---|---|
| Gerbang admin | Halaman admin memeriksa sesi dan role admin; Edge Function admin-player-management memvalidasi JWT dan role lagi | Pemeriksaan akses berlapis sudah ada pada jalur yang diperiksa |
| Kelola pemain | Bulk-create hingga 100 akun, edit nama, penempatan kelas, reset PIN satuan/massal, dan cetak kartu login tersedia | Belum ada tindakan non-destruktif untuk menonaktifkan akun; jangan menghapus profil karena riwayat dan ledger harus tetap utuh |
| Rekap aktivitas | Profil/kelas, attempt, dan ledger dihitung di server; attempt dan ledger sudah dipaginasi | Query profil dan kelas masih satu halaman pada activity-summary; berpotensi terpotong saat melewati batas respons |
| Daftar peserta dan reset PIN massal | Ledger poin sudah dipaginasi | Query daftar profil pada action list dan reset-passwords belum dipaginasi |
| Leaderboard | Ledger poin dan riwayat attempt dibaca bertahap; peringkat global/sekolah/kelas tersedia | Query profil dan kelas dibatasi satu halaman 1.000 baris; belum menjadi masalah pada skala awal, tetapi membatasi pertumbuhan Universe |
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

**Perbaikan yang disarankan:** satu batch konsistensi paginasi pada semua query daftar profil/kelas di dua Edge Function tersebut. Gunakan urutan stabil dengan ID sebagai tie-break agar halaman tidak tumpang tindih. Tidak perlu migration atau tabel baru.

### B. Konfigurasi paket soal belum menjadi sumber runtime

Panel Bank Soal menyediakan sinkronisasi read-only dan penyimpanan assignment per ID game. Namun, kode runtime yang diperiksa belum membaca assignment tersebut:

- Grisan Circuit membuat soal di Edge Function `racing-game` melalui generator soal server.
- Kedua game HTML memiliki bank soal statis di file masing-masing.
- Pesan di panel sendiri menyatakan pemakaian paket aktif dan pengiriman hasil masih tahap berikutnya.

**Keputusan:** jangan mengubah UI assignment seolah-olah konfigurasi sudah aktif. Tahap integrasi harus menyambungkan satu kontrak runtime yang jelas: ID game → assignment aktif → soal aman untuk browser. Kunci jawaban dan validasi tetap di server. Pertahankan Grisan Circuit yang sudah berjalan; jangan mengganti alur balapannya.

### C. Hasil HTML belum memiliki kontrak penyimpanan yang aman

Dua HTML menghitung skor, jawaban, koin, dan status selesai secara lokal. Tidak ada sesi permainan server yang mengikat awal permainan, soal yang diberikan, jawaban, dan hasil akhir.

**Keputusan:** jangan menerima angka skor mentah dari browser sebagai poin resmi. Tahap paling sederhana yang aman adalah menetapkan kontrak sesi dan validasi server terlebih dahulu. Bila hanya ingin mencatat partisipasi, catat sebagai aktivitas non-poin dan jangan campurkan dengan reward Grisan Circuit. Hindari tabel/layanan baru sebelum dipastikan struktur yang sudah ada tidak dapat dipakai.

### D. Pengelolaan akun harus menjaga histori

Panel saat ini menyediakan tambah, edit nama, pindah kelas, dan reset PIN. Tidak ditemukan alur hapus/arsip akun pada komponen yang diperiksa.

**Keputusan:** jangan menambahkan hard-delete profil. Jika kelak dibutuhkan, gunakan status nonaktif yang mempertahankan identitas, ledger poin, dan riwayat attempt; lakukan hanya setelah aturan akses dan dampak leaderboard ditetapkan.

## Urutan kerja paling sederhana

1. **Batch teknis kecil:** samakan paginasi profil/kelas pada admin activity, daftar pemain, reset massal, dan leaderboard. Tidak perlu mengubah tampilan atau skema.
2. **Batch integrasi belajar:** hubungkan assignment paket soal ke runtime server untuk Grisan Circuit terlebih dahulu; pertahankan generator sebagai fallback yang jelas sampai sinkronisasi benar-benar aktif.
3. **Batch game HTML:** setelah kontrak sesi/validator tersedia, kirim satu ringkasan hasil saat permainan selesai. Jangan mengirim frame, posisi, gerakan, atau timer terus-menerus.
4. **Verifikasi lapangan:** uji dua akun/perangkat, hasil dan leaderboard, kemudian HP/desktop dan beban sesuai kapasitas yang ditargetkan.

Urutan ini menjaga alur awal dan mencegah pekerjaan visual atau integrasi skor yang belum aman mengganggu gameplay inti.

## Validasi dan batas klaim

- Audit ini bersifat statis terhadap source `main`; bukan bukti interaksi browser.
- Batch ledger sebelumnya telah memiliki Mini Universe CI `51461359260` SUCCESS dan Supabase Functions CI `51461353094` SUCCESS.
- Code Archive `51461594157` tercatat SUCCESS untuk arsip pada batch ledger.
- Temuan baru pada dokumen ini belum merupakan perbaikan kode dan belum memiliki CI khusus.
- Tidak ada migration, perubahan Production DB, Edge Function deploy, Vercel Production deploy, atau Preview deploy pada audit ini.
- E2E dua akun/perangkat, reconnect, visual HP/desktop, dan beban 20–100 pemain tetap pending.

## Dokumen terkait

- [PROJECT_MASTER](PROJECT_MASTER.md)
- [ROADMAP](ROADMAP.md)
- [KNOWN_ISSUES](KNOWN_ISSUES.md)
- [TESTING](TESTING.md)
- [Audit Ledger Poin](POINT_LEDGER_AUDIT_2026-12-24.md)
- [Batch Room/Race](BATCH_REPAIR_STATUS_2026-12-24.md)
- [Audit Hub Game HTML](GAME_HUB_HTML_2026-12-23.md)
