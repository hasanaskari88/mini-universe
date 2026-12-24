# Kontrak Integrasi Game Universe — jalur ringan (24 Desember 2026)

## Prinsip utama
Grisan Universe mengutamakan **Fun First**. Permainan tambahan harus tetap responsif dan tidak menunggu Supabase untuk setiap gerakan, soal, pilihan, animasi, atau perubahan skor.

Jalur standar untuk game santai:
1. Game berjalan sepenuhnya di browser.
2. Soal, kunci, feedback, efek, skor, dan progres lokal dikelola oleh game itu sendiri.
3. Saat game selesai, browser mengirim **satu RPC** untuk mencatat ringkasan hasil ke riwayat poin.
4. Jika jaringan gagal, game tetap selesai; pemain dapat mencoba menyimpan hasil lagi tanpa mengulang permainan.

Tidak ada sesi database per permainan, request per soal, polling, heartbeat, atau validasi jawaban server pada jalur standar.

Grisan Circuit tetap memakai alur balapan dan sistem attempt-nya sendiri. Jalur ringan ini hanya untuk game tambahan di Hub Game.

## Komponen
- `universe_games`: registry metadata game aktif, judul, deskripsi, path, ikon, urutan, dan bank soal opsional.
- `universe-game-result`: RPC `record_universe_game_result` yang dipanggil langsung oleh Supabase client saat game selesai.
- `player_point_events`: satu ledger event per satu putaran game.
- `universe_game_sessions` dan `complete_universe_game_session`: jalur lama/opsional untuk game khusus yang benar-benar membutuhkan pemeriksaan server. Jangan gunakan untuk game santai secara default.

## Kontrak jalur ringan
Game HTML memuat helper bersama `public/games/universe-result-bridge.js` dan di-embed melalui `/games/play/[slug]`. Saat game berakhir, game memanggil `window.GrisanUniverseResult.submit(...)`; helper mengirim pesan same-origin:
`grisan-universe:game-complete` berisi slug, runId UUID, poin, skor visual, jumlah benar, dan total soal.

Wrapper memverifikasi asal pesan dan kecocokan slug, lalu memanggil RPC satu kali:
`record_universe_game_result(p_game_slug, p_run_id, p_points, p_score, p_correct_count, p_total_questions)`.

RPC:
- Mengambil identitas pemain dari `auth.uid()`, bukan dari payload browser.
- Memastikan profil pemain/admin dan game aktif.
- Memakai season aktif saat hasil disimpan.
- Membatasi angka ekstrem agar ledger tetap wajar, tetapi **tidak memeriksa ulang kunci jawaban atau skor gameplay**.
- Menggunakan `reference_key` unik berbasis pemain dan runId agar retry tidak menggandakan poin.
- Menyimpan satu event ke `player_point_events`; tidak membuat row sesi atau jawaban.

Poin dan ringkasan skor bersifat **trust-based / gamifikasi**, bukan bukti ujian resmi. Pengguna teknis dapat memodifikasi nilai dari browser. Ini diterima karena tujuan jalur ini adalah kesenangan, motivasi, dan riwayat aktivitas ringan. Jangan gunakan jalur ini untuk nilai akademik, ujian resmi, hadiah bernilai uang, atau keputusan yang memerlukan integritas skor.

## Kapan perlu jalur server-validated?
Hanya jika kelak ada game yang memang membutuhkan hasil berintegritas tinggi. Jalur sesi dan validasi server yang lama dapat dipakai sebagai opsi terpisah, bukan prasyarat seluruh game. Jangan menambahkan validasi server hanya demi konsistensi arsitektur.

## Beban Supabase yang ditargetkan
- Saat bermain: **0 request Supabase**.
- Saat selesai: **1 RPC / 1 ledger event**.
- Katalog Hub: 1 permintaan saat halaman dibuka; bukan saat bermain.
- Tidak ada request berulang per soal, polling, atau penyimpanan posisi/animasi.

## Status
- [x] Registry metadata dinamis.
- [x] RPC ringan satu kali untuk mencatat hasil.
- [x] Idempotensi retry berdasarkan runId.
- [x] Wrapper iframe same-origin untuk mengirim hasil.
- [x] Dikejar Macan dan Charlie Sirkus 3D mengirim ringkasan lokal saat game over/finish.
- [x] Statistik season dan rekap admin menghitung event `universe_game` dari ledger.\n- [x] Hall of Fame Poin Universe menjumlahkan seluruh ledger season aktif, termasuk hasil game santai.\n- [x] Riwayat admin menggabungkan attempt Grisan Circuit dan hasil game santai; poin game ditampilkan sebagai gamifikasi.
- [ ] Browser E2E terautentikasi: permainan selesai dan poin terlihat di Hall of Fame.
- [ ] Uji jaringan gagal lalu retry simpan.
- [ ] Deploy frontend setelah CI lulus.

## Catatan kompatibilitas
Tabel sesi dan RPC validasi lama tidak dihapus agar tidak melakukan perubahan destruktif pada riwayat/schema yang sudah tersedia. Jalur ringan tidak menulis ke tabel sesi tersebut. Game baru cukup mengikuti event wrapper dan RPC ringan di atas.
