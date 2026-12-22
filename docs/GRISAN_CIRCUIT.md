# Grisan Circuit — rancangan dan kontrak implementasi

Diperbarui: 22 Desember 2026  
Status awal: implementasi kode disiapkan dalam satu batch; CI dan Production wajib diverifikasi setelah commit.

## Tujuan
Mengubah game runner lama menjadi balapan kart edukatif tanpa mengubah alur server dan tujuan belajar. Pengalaman inti: pemain memilih kelas, memulai balapan, menghindari rintangan, mengumpulkan koin, melewati lima pos soal matematika, mengisi BOOST dari jawaban benar, lalu mencapai finish dan menerima poin akun.

## Referensi
- `game dikejar macan.html`: pola tiga lajur, rintangan, gerbang kuis, jeda saat kuis, dan segmen finish.
- `game sirkus .html`: inspirasi visual arena, HUD, panel kuis, feedback, dan suasana permainan.
- Macan/pengejar tidak dipakai dalam tema balapan. Referensi sirkus bukan sumber jawaban atau reward.

## Implementasi scene
- Satu kart pemain menjadi pusat kendali dan collision.
- Dua rival kart AI lokal bergerak pada lintasan dengan kecepatan relatif berbeda. Ini bukan multiplayer lintas perangkat.
- Tiga lajur dengan pusat sekitar -4.5, 0, dan 4.5 pada lintasan selebar 15 unit.
- Rintangan dan koin bergerak relatif terhadap pemain; kontrol hanya pindah lajur kiri/kanan.
- Lima gerbang soal tetap mengikuti jarak gameplay referensi. Scene berhenti ketika kuis atau jeda dibuka.
- Finish gate muncul setelah soal kelima dijawab dan pemain melanjutkan segmen akhir.
- BOOST aktif lokal selama lima detik ketika charge server pertama kali mencapai 100%. Charge server tetap ditampilkan sebagai persentase dan tidak diubah menjadi timer.
- Jeda menghentikan gerakan scene, timer jarak, dan timer BOOST.

## Kontrak server yang tidak boleh berubah
Halaman tetap memakai Supabase Edge Function `racing-game` dengan aksi:
- `start`: membuat attempt dan mengirim soal publik pertama.
- `answer`: mengirim `attemptId`, `choice`, dan `round`; server memeriksa jawaban dan mengembalikan feedback, charge BOOST, soal berikutnya, serta poin akhir.
- `fail`: menandai attempt gagal ketika nyawa habis.

Kunci jawaban tetap tersimpan di server. Poin tetap dihitung dan dicatat oleh Edge Function dengan ledger/idempotency yang sudah ada. Tidak ada perubahan skema database atau logika reward pada batch visual ini.

## Batas fitur
- Dua rival saat ini adalah AI lokal, bukan pemain sungguhan.
- Lounge Presence menampilkan kehadiran pemain, tetapi tidak menyinkronkan gerakan avatar atau balapan.
- Soal berasal dari generator server Grisan Universe, bukan sinkronisasi bank soal CBT.
- Leaderboard memakai data poin server yang sudah ada.

## Verifikasi
1. GitHub Actions: TypeScript check dan production build.
2. Review diff untuk memastikan scene lama runner/tiger dan props jumping/sliding tidak tersisa pada Racing.
3. Uji browser desktop dan ponsel: start, pindah lajur, collision/nyawa, koin, lima gerbang, pause/resume, BOOST, finish, hasil, dan poin.
4. Periksa Production deployment dan commit SHA yang benar sebelum menyatakan live.

CI/build bukan bukti uji browser. Jika uji browser belum dilakukan, status visual/gameplay tetap belum terverifikasi.
