# Inventaris Jenis Permainan Grisan Universe

Tanggal: 24 Desember 2026  
Status: inventaris produk dan arah teknis; bukan klaim bahwa seluruh game sudah dibuat.

## Baseline platform

Kontrak fondasi website, katalog, runtime HTML, multiplayer hemat, dan peta modular ada di [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md). Dokumen ini tetap menjadi bank ide dan urutan prioritas game; bukan daftar komitmen untuk membuat semuanya.

## Arah utama

Grisan Universe adalah kumpulan pengalaman bermain dan belajar untuk anak SD. Grisan Circuit tetap menjadi satu game balapan edukatif, bukan satu-satunya aktivitas. Setiap game harus punya mekanik inti yang berbeda agar pengalaman terasa bervariasi.

Prinsip wajib:
- Fun First: permainan harus menyenangkan, mudah dipahami, cepat dimulai, dan memberi alasan untuk bermain bersama.
- HTML/CSS/JavaScript ringan sebagai pilihan utama. Satu file HTML mandiri boleh dipakai jika game cukup kecil; jika perlu aset atau kode bersama, gunakan file lokal terpisah di `public/games/`.
- Gameplay, animasi, pertanyaan, jawaban, skor sementara, dan progres berjalan di browser.
- Multiplayer menggunakan sinkronisasi event seperlunya, bukan streaming posisi atau frame.
- Tidak ada request Supabase per soal, jawaban, gerakan, animasi, timer, atau perubahan skor.
- Database hanya untuk identitas/room yang memang sudah ada dan satu ringkasan hasil per pemain ketika game selesai. Game latihan lokal boleh tidak mencatat hasil sama sekali.
- Hasil game santai bersifat gamifikasi/trust-based; bukan nilai akademik resmi atau kompetisi berhadiah.
- Hindari tabel, migration, Edge Function, service, atau library multiplayer baru kecuali ada kebutuhan nyata yang tidak dapat dipenuhi fondasi saat ini.
- Jangan mengubah alur Grisan Circuit.

## Inventaris permainan

| Jenis / calon game | Mekanik utama | Bentuk bermain | Prioritas |
|---|---|---|---|
| **Grisan Circuit** (sudah ada) | Balapan edukatif, BOOST, lima soal | Multiplayer kompetitif berbasis room | Pertahankan |
| **Dikejar Macan** (sudah ada) | Runner, hindari rintangan, kuis | Solo; hasil lokal dan jalur hasil ringan tersedia | Sudah ada |
| **Charlie Sirkus 3D** (sudah ada) | Arena/rintangan dan tantangan matematika | Solo; hasil lokal dan jalur hasil ringan tersedia | Sudah ada |
| **Misi Pulau** | Labirin/puzzle, buka gerbang, kumpulkan artefak, capai tujuan | Co-op bergiliran; satu tim menang bersama | **Pertama dibuat** |
| **Bangun Bersama** | Menyusun jembatan/menara/kendaraan dari potongan | Co-op: tiap pemain memilih atau memasang bagian sesuai tantangan | Kandidat berikutnya |
| **Misi Harta Karun** | Peta petunjuk, pola, kode, dan teka-teki | Co-op atau tim melawan waktu lokal | Kandidat berikutnya |
| **Tantangan Ingatan** | Mengingat pasangan gambar, urutan, atau pola | Solo, bergantian, atau tim | Mudah dibuat |
| **Kuis Estafet** | Menjawab pertanyaan secara bergiliran; jawaban tim membentuk progres | Multiplayer turn-based; kompetisi tim opsional | Mudah dibuat |
| **Kebun Ajaib** | Menanam, memilih kebutuhan, menyelesaikan tantangan untuk merawat kebun | Co-op asinkron ringan atau giliran; progres lokal per sesi | Kandidat variasi |
| **Jelajah Angkasa** | Navigasi peta, memilih rute, memecahkan teka-teki planet | Co-op turn-based atau solo | Kandidat variasi |
| **Arena Bola Mini** | Menyusun strategi dan memilih arah/aksi dalam ronde singkat | Multiplayer berbasis giliran; bukan simulasi fisika real-time | Kandidat variasi |
| **Puzzle Kata / Susun Cerita** | Menyusun kata, kalimat, urutan cerita, atau petunjuk | Solo atau co-op | Mudah dibuat |
| **Mini Golf / Lempar Sasaran** | Memilih sudut/kekuatan secara diskret, lalu animasi lokal | Bergiliran; hasil ronde disinkronkan | Kandidat variasi |
| **Kreasi Musik / Pola Ritme** | Menyusun pola bunyi/ketukan sederhana | Solo atau kolaborasi giliran | Eksplorasi setelah fondasi stabil |

Daftar ini adalah bank ide, bukan komitmen membuat semua game. Pilih berdasarkan variasi mekanik, manfaat bermain bersama, biaya implementasi, dan kemudahan perawatan. Ide baru boleh ditambahkan bila tetap ringan dan sesuai tujuan.

## Model teknis paling hemat

### A. Game single-player / lokal
- File HTML dibuka melalui Hub.
- Semua state permainan berada di memori browser.
- Tidak perlu koneksi database selama bermain.
- Jika hasil ingin masuk Hall of Fame, kirim satu ringkasan melalui RPC `record_universe_game_result` saat selesai. Gunakan runId yang sama ketika mencoba menyimpan ulang.
- Jika hasil tidak perlu dicatat, jangan mengirim request apa pun.

### B. Multiplayer bergiliran / co-op
- Gunakan room Lounge yang sudah ada; jangan membuat sistem room kedua.
- Pertahankan satu private Realtime channel untuk room selama pemain berada di room/game.
- Sinkronkan hanya tindakan penting: mulai game, pilihan langkah, hasil tantangan, pergantian giliran, snapshot pemulihan, dan selesai.
- Setiap pesan kecil, berisi identitas match, nomor urut, aktor, dan aksi. Abaikan pesan duplikat/lama.
- Peta dan tantangan dibuat deterministik dari matchId/seed agar semua browser dapat membangun tampilan yang sama tanpa mengirim seluruh peta berulang kali.
- Tidak ada penyimpanan per giliran. State permainan sementara berada di browser host/koordinator dan disebarkan melalui Realtime.
- Jika host terputus, jeda dan kembali ke room pada versi awal; jangan menambah host migration kompleks sebelum benar-benar diperlukan.
- Satu RPC hasil per pemain saat selesai, hanya jika game memang memberi poin.

### C. Multiplayer gerak kontinu
- Tidak menjadi pilihan awal. Streaming posisi/physics meningkatkan pesan, konsumsi Realtime, kompleksitas sinkronisasi, dan risiko lag.
- Bila suatu ide memerlukan gerakan aktif, cari versi ronde diskret atau giliran terlebih dahulu (misalnya Arena Bola Mini berbasis pilihan aksi).
- Evaluasi game real-time hanya setelah ada kebutuhan dan pengukuran perangkat/jaringan nyata.

## Anggaran interaksi Supabase

| Aktivitas | Perilaku yang dituju |
|---|---|
| Membuka Lounge | Memakai alur autentikasi dan pemuatan room yang sudah ada; hindari refresh berkala |
| Berada di room | Satu koneksi Realtime per pemain; Presence hanya untuk status online |
| Memulai game | Satu event Broadcast untuk semua anggota room |
| Bermain | Broadcast event diskret; nol query/insert database per langkah |
| Chat | Tetap memakai jalur room yang sudah ada; jangan membuat log chat permanen |
| Menyelesaikan game | Maksimal satu RPC ringkasan per pemain; idempotent untuk retry |
| Keluar room | Gunakan leave flow yang sudah ada |

Catatan penting:
- Broadcast bukan query database dan tidak membuat row ledger, tetapi tetap memakai kuota/kapasitas Realtime dan koneksi WebSocket. Karena itu pesan harus ringkas dan jarang.
- Presence adalah status sementara, bukan histori aktivitas.
- Jangan menambah polling, heartbeat buatan, timer request, autosave per aksi, atau logging analitik per event.
- Satu RPC akhir hanya untuk hasil yang memang perlu masuk poin. Jangan mencatat setiap permainan latihan jika tidak dibutuhkan.
- Jangan menyebut penggunaan Supabase “nol” untuk multiplayer: koneksi Realtime tetap digunakan, tetapi operasi database selama gameplay ditargetkan nol.

## Urutan implementasi yang disarankan

1. **Misi Pulau** — prototipe co-op turn-based dari room Lounge; satu peta pendek, beberapa gerbang soal, satu tujuan menang.
2. **Tantangan Ingatan atau Puzzle Kata** — game ringan yang bisa selesai sebagai HTML lokal tanpa backend.
3. **Kuis Estafet / Bangun Bersama** — memperkaya variasi co-op dengan aksi diskret.
4. **Misi Harta Karun / Jelajah Angkasa / Kebun Ajaib** — variasi tema dan mekanik setelah fondasi stabil.
5. **Arena Bola Mini / Mini Golf** — hanya jika versi ronde diskret dapat memberi pengalaman yang menyenangkan.
6. Game real-time gerak kontinu dipertimbangkan terakhir, bukan prasyarat agar Universe terasa hidup.

## Gerbang kualitas setiap game

- Bisa dipahami anak tanpa instruksi panjang.
- Bisa mulai cepat dan satu sesi tidak terlalu panjang.
- Punya mekanik yang terasa berbeda dari game yang sudah ada.
- Tetap menyenangkan walau pemain salah menjawab; umpan balik membantu, bukan menghukum.
- Berjalan baik di perangkat sekolah/HP umum dan tidak membutuhkan aset berat.
- Tidak membuat request Supabase berulang.
- Multiplayer tetap masuk akal ketika tab tertunda atau koneksi terputus.
- Ada tombol keluar/kembali ke Lounge yang jelas.
- Skor hanya dicatat sekali di akhir bila memang dibutuhkan.
- Source, katalog, dokumentasi, dan arsip kode diperbarui bersama.

## Status saat inventaris dibuat

- Sudah ada: Grisan Circuit, Dikejar Macan, Charlie Sirkus 3D.
- Jalur hasil game ringan satu RPC akhir sudah tersedia untuk game HTML yang diluncurkan melalui wrapper.
- Misi Pulau sudah memiliki keputusan arsitektur pada dokumen arah multiplayer, tetapi implementasi runtime belum dimulai.
- Izin Broadcast client-to-client pada private room channel harus diverifikasi sebelum implementasi; jangan menganggap policy chat server-side otomatis mengizinkan client mengirim event langsung.
- Belum ada klaim E2E multiplayer tambahan atau deployment baru.


## Koreksi teknis setelah verifikasi dokumentasi Supabase — 24 Desember 2026

Broadcast dari client melalui WebSocket dapat dikirim langsung ke channel dan secara default bersifat ephemeral: pesan diteruskan ke klien yang terhubung, lalu dibuang. Pesan tidak menjadi row permanen `realtime.messages` kecuali sender mengaktifkan `persist`; Broadcast dari database adalah jalur yang berbeda dan memang menyimpan pesan. Untuk channel private, RLS menentukan izin Broadcast saat klien bergabung ke channel; kompleksitas policy memengaruhi waktu koneksi. Karena itu rancangan paling hemat adalah:

1. Tambahkan policy INSERT sangat terbatas untuk `extension = 'broadcast'` pada topic `racing-room:<roomId>`, dan hanya jika `auth.uid()` masih tercatat sebagai anggota room.
2. Jangan memberi izin extension `persistence`; jangan mengirim `persist`.
3. Pemain bergabung satu kali ke channel room yang sudah dipakai. Otorisasi dilakukan pada saat join; aksi turn selanjutnya memakai WebSocket tanpa Edge Function atau query database per aksi.
4. Jangan membuka policy untuk semua authenticated users atau semua topic. Batasi dengan membership dan topic room.
5. Pertahankan satu channel dan satu koneksi per pemain; jangan subscribe/unsubscribe per aksi.

Hasil audit source saat ini: migration `20261222041658_harden_room_lifecycle_and_server_broadcasts.sql` secara eksplisit menghapus policy lama `room members can send room broadcasts`, sedangkan migration Presence hanya mengizinkan extension `presence`. Jadi policy Broadcast send belum tersedia dan perlu migration sempit sebelum client multiplayer dapat mengirim aksi langsung. Ini perubahan policy saja, bukan tabel log atau tabel game.

Dokumentasi resmi: [Broadcast](https://supabase.com/docs/guides/realtime/broadcast) dan [Realtime Authorization](https://supabase.com/docs/guides/realtime/authorization). Dokumentasi menyatakan policy authorization dihitung ketika channel di-join; Broadcast client tidak disimpan kecuali persist diminta; policy insert untuk extension broadcast dapat memberi izin kirim tanpa memberi izin persistence.

## Pembaruan inventaris — Misi Pulau (24 Desember 2026)
- Misi Pulau sudah memiliki runtime room kooperatif dan UI dasar; bukan lagi hanya keputusan arsitektur.
- Game dipilih saat membuat room dari Lounge, berjalan di room bersama yang sama, dan muncul di Hub sebagai pintu masuk ke Lounge.
- Roster 2–15 pemain, satu pawn tim, tiga artefak, tiga gerbang matematika. Hasil tim dicatat satu RPC per pemain setelah menang.
- Broadcast memakai private room topic; RLS membatasi turn action per auth.uid dan snapshot pada host. Tidak ada polling atau write per langkah.
- Status: kode, TypeScript, test suite, build, dan Deno checks lulus. Clean database migration CI #44 masih menunggu. Belum deploy Production atau E2E dua perangkat.

## Pembaruan mode solo — 24 Desember 2026
- Misi Pulau: mode sendiri (1 pemain) dan bersama (2–15 pemain) memakai core game yang sama.
- Mode solo memiliki checkpoint ringkas, disimpan pada milestone atau setiap lima aksi valid; tanpa polling.
- Grisan Circuit solo memakai dua AI dummy lokal yang sudah tersedia di scene Three.js; mode room memakai pemain asli.
- Status kode: menunggu CI final untuk batch solo dan checkpoint.
