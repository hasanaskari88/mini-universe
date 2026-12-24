# Baseline Platform Game Grisan Universe

Tanggal: 24 Desember 2026  
Status: kontrak fondasi produk dan runtime; bukan klaim semua game atau multiplayer sudah aktif.

## Tujuan

Menjadikan Grisan Universe sebagai hub untuk banyak game belajar yang ringan, berbeda mekanik, mudah ditambahkan, dan bisa dimainkan sendiri maupun bersama teman. Grisan Circuit tetap satu game dengan alur balapan yang sudah ada. Fondasi baru tidak boleh mengubah alur tersebut.

Prinsip: Fun First, HTML-first, mobile-friendly, mulai cepat, aset ringan, gameplay berjalan di browser, dan Supabase hanya dipakai untuk identitas/room yang memang sudah ada serta pencatatan hasil akhir bila diperlukan.

## Pemisahan domain data

Data tidak dipusatkan seluruhnya pada Supabase. Akun/profil/room/season/ledger tetap memakai Supabase Production yang sudah ada sebagai sumber otoritatif. Katalog, definisi game, aset, soal kasual, dan Map Pack disimpan sebagai paket statis berversi di repository. State sesi tetap di browser; multiplayer hanya bertukar Broadcast sementara. Pengolahan konten dapat memakai tool lokal/offline yang mengimpor dan mengekspor JSON tervalidasi, tanpa koneksi database produksi. Rincian: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

## Bentuk platform

Satu game tidak harus memakai satu framework. Pilih bentuk paling sederhana sesuai kebutuhan:

1. **Single HTML** — pilihan default untuk game kecil. HTML, CSS, dan JavaScript berjalan di browser; aset lokal seperlunya.
2. **HTML + shared helper** — gunakan helper lokal bersama untuk hasil, audio, kontrol, atau utilitas yang memang dipakai beberapa game.
3. **Next.js page + game canvas/DOM** — hanya bila game membutuhkan integrasi UI/akun/room yang tidak praktis dibungkus HTML.
4. **Room multiplayer** — game HTML tetap menjadi renderer/gameplay; halaman wrapper atau adapter room menangani sinkronisasi event. Jangan menanam Supabase client terpisah di setiap game.

Tidak ada kewajiban memakai engine 3D, framework game, WebGL, atau library multiplayer. Gunakan Canvas/DOM/CSS terlebih dahulu; 3D hanya jika benar-benar menambah kesenangan dan masih ringan.

## Kontrak katalog game

Hub Game saat ini membaca daftar game aktif dari registry `universe_games` melalui Edge Function `universe-games` (satu request saat Hub dibuka). `app/games/catalog.ts` adalah metadata statis di source dan bukan sumber aktif Hub saat ini; jangan menganggap keduanya otomatis tersinkron. Konten permainan, soal kasual, aset, dan Map Pack tetap berada di GitHub sebagai file statis. Setiap entri game perlu metadata yang konsisten:

- `id`: slug stabil, tidak berubah setelah hasil tercatat.
- `title`, `subtitle`, `description`, `emoji`, `theme`, `tag`: informasi tampilan.
- `playMode`: solo, cooperative, atau turn-based/team.
- `launchMode`: standalone atau room.
- `resultPolicy`: local-only atau record-on-finish.
- `href`: jalur peluncuran yang aman dan lokal.

Registry runtime menentukan game aktif yang tampil di Hub; paket konten dan aset statis disimpan di GitHub. Perubahan registry dan file source harus diselaraskan secara sengaja. Game yang belum siap tidak perlu dipublikasikan sebagai aktif.

## Kontrak runtime game HTML

- Game menerima konfigurasi peluncuran melalui URL/query yang divalidasi wrapper atau melalui pesan awal dari parent.
- Gameplay, soal, jawaban, skor sementara, timer, animasi, suara, dan progres sesi berada di browser.
- Game tidak memanggil Supabase langsung.
- Hasil akhir dikirim lewat `window.GrisanUniverseResult.submit(...)` yang sudah ada; wrapper memvalidasi origin, iframe source, slug, runId, dan ringkasan sebelum memanggil RPC idempoten.
- `resultPolicy: local-only` berarti tidak mengirim RPC hasil.
- `resultPolicy: record-on-finish` berarti paling banyak satu RPC per pemain saat sesi selesai; retry memakai runId yang sama.
- Tidak ada autosave, event analytics, logging per jawaban, per gerakan, atau per frame.
- Game wajib memiliki tombol kembali/keluar yang jelas dan tidak boleh mengunci navigasi Lounge.

## Kontrak multiplayer hemat

Urutan pilihan:
1. Solo lokal bila tujuan permainan tidak membutuhkan pemain lain.
2. Co-op/turn-based bila aksi pemain dapat dibuat diskret.
3. Sinkronisasi room hanya untuk aksi yang mengubah state bersama.
4. Hindari gerak kontinu/physics multiplayer sebagai baseline.

Untuk game room:
- Reuse membership, host, kapasitas, leave, dan private topic `racing-room:<roomId>` yang sudah ada.
- Jangan membuat room kedua, tabel state game, log aksi, polling, heartbeat, atau koneksi baru per game.
- Satu private Realtime channel per room/pemain selama berada di room. Presence hanya status online.
- Event Broadcast kecil dan diskret: launch, action, challenge, turn/state update, snapshot, finish.
- Payload membawa `matchId`, `seq`, `actorId`, dan action minimum. Batasi ukuran, validasi bentuk, abaikan duplikat/lama.
- Peta dan state awal dibangun deterministik dari seed/matchId agar tidak perlu mengirim seluruh state berulang kali.
- Host coordinator untuk prototipe; host putus berarti pause dan kembali ke room. Tidak perlu host migration pada baseline.
- Tidak ada penulisan database selama giliran berlangsung.
- Maksimal satu RPC hasil akhir per pemain jika hasil memang masuk Hall of Fame.
- Broadcast ephemeral tidak menulis row log bila `persist` tidak diaktifkan, tetapi tetap memakai kuota Realtime, bandwidth, dan koneksi WebSocket. Jaga event tetap jarang dan ringkas.

### Catatan otorisasi

Chat room saat ini dikirim melalui Edge Function dengan service role; hal itu tidak membuktikan browser player boleh mengirim Broadcast langsung. Audit source menyatakan policy INSERT untuk extension `broadcast` belum tersedia, sementara policy Presence terpisah. Sebelum client mengirim event game, tambahkan hanya policy sempit yang memeriksa `auth.uid()` sebagai anggota room dan topic `racing-room:<roomId>`; jangan memberi izin `persistence`. Ini dapat memerlukan satu migration policy, tetapi bukan tabel game/log dan tidak menambah write database per aksi. Uji clean migration dan dua akun sebelum digunakan.

## Kontrak peta modular

Game berbasis peta menggunakan **Map Pack** statis, bukan tabel database.

- Satu Map Pack memiliki `mapId`, `version`, ukuran/grid, titik awal/tujuan, dan daftar area/chunk.
- Area/chunk memiliki ID stabil, koordinat/posisi sambungan, jenis medan, jalur/gerbang, objek, dan referensi tantangan.
- Peta dapat dikembangkan dengan menambahkan chunk baru di sisi/arah mana pun tanpa mengubah chunk lama.
- Sambungan antarchunk menggunakan port/edge yang eksplisit agar jalur tidak putus.
- Seed/matchId memilih variasi dekorasi atau urutan tantangan, tetapi topologi peta dan jawaban harus dapat direproduksi di semua browser.
- Simpan Map Pack sebagai JSON/JS lokal di `public/games/maps/<game>/<map-pack>.json` atau modul lokal. Versi map disertakan dalam match start.
- Untuk rilis pertama cukup satu peta kecil yang disusun manual. Generator/procedural map baru ditambahkan bila peta manual sudah terasa terbatas.
- Peta baru dapat ditambahkan sebagai Map Pack atau chunk baru; tidak memerlukan migration atau row database.

Contoh bentuk konseptual:

```ts
type MapPack = {
  mapId: string;
  version: number;
  seedMode: "fixed" | "match";
  chunks: Array<{
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    connections: Array<{ edge: "north" | "east" | "south" | "west"; targetChunkId: string }>;
    cells: Array<{ x: number; y: number; kind: "path" | "wall" | "gate" | "goal" | "artifact" }>;
  }>;
};
```

## Inventaris jenis permainan

Bank ide dan prioritas detail ada di [Inventaris Game Fun First](GAME_INVENTORY_FUN_FIRST_2026-12-24.md). Keluarga mekanik yang perlu ditampung fondasi:

- Balapan edukatif: Grisan Circuit.
- Runner/arcade lokal: Dikejar Macan, Charlie Sirkus 3D.
- Peta, labirin, puzzle dan eksplorasi: Misi Pulau, Misi Harta Karun, Jelajah Angkasa.
- Bangun/konstruksi kooperatif: Bangun Bersama.
- Memori, kata, cerita, kuis estafet: Tantangan Ingatan, Puzzle Kata, Kuis Estafet.
- Simulasi ringan/merawat: Kebun Ajaib.
- Ronde strategi/ketangkasan: Arena Bola Mini, Mini Golf/Lempar Sasaran.
- Ritme/pola: Kreasi Musik.

Ini inventaris opsi, bukan janji semua dibuat. Game baru boleh ditambahkan bila mekaniknya berbeda, ringan, aman untuk anak, dan tetap sesuai tujuan bermain-belajar.

## Anggaran layanan dan database

Konten dan peta tidak perlu dibaca dari Supabase saat setiap sesi; gunakan paket statis lokal/cache. Jangan membuat database kedua atau microservice hanya untuk memindahkan beban tanpa kebutuhan nyata. Tool pengolah konten tahap awal cukup CLI/halaman offline yang menghasilkan JSON, bukan server baru.


| Kegiatan | Target |
|---|---|
| Memuat game solo | Aset statis; tidak ada query tambahan |
| Bermain solo | 0 request Supabase |
| Memuat room | Memakai alur room yang ada |
| Multiplayer berjalan | 0 query/insert database per aksi; hanya Broadcast ephemeral yang diperlukan |
| Presence | Status online saja; tanpa heartbeat buatan |
| Menyimpan hasil | Maksimal 1 RPC per pemain di akhir; opsional |
| Latihan lokal tanpa poin | 0 request hasil |

Batas ini adalah target desain, bukan jaminan kapasitas. Ukur penggunaan Realtime sebelum menaikkan jumlah pemain; jangan mengorbankan pengalaman hanya demi menghindari database jika satu event kecil sudah cukup.

## Gerbang penerimaan setiap game

- Mekanik terasa berbeda dari game yang sudah ada.
- Dapat dimulai cepat dan dipahami anak tanpa tutorial panjang.
- Sesi singkat, responsif di HP/perangkat sekolah.
- Tidak membuat request Supabase berulang.
- Multiplayer tahan terhadap event duplikat/lama dan tab tertunda.
- Keluar/kembali ke Lounge jelas.
- Hasil hanya dikirim sekali saat selesai jika diperlukan.
- Source, katalog, dokumentasi, CI, dan Code Archive diperbarui bersama.

## Urutan fondasi dan implementasi

1. [x] Inventaris jenis game dan prinsip hemat layanan.
2. [x] Tetapkan kontrak katalog, HTML runtime, hasil, multiplayer, dan Map Pack.
3. [x] Selaraskan metadata katalog website dengan kontrak.
4. [x] Tetapkan pemisahan domain data dan kontrak ContentPack JSON; tool pengolah offline menjadi opsi awal.
5. [x] Tambahkan validator ContentPack offline dan tes tanpa dependency tambahan.\n6. [ ] Tambahkan satu Map Pack contoh saat konten pertama dibuat.
7. [ ] Audit/siapkan policy Broadcast send anggota room.
8. [ ] Implementasi Misi Pulau minimum: satu Map Pack, satu room, giliran, satu kondisi menang.
9. [ ] Tambahkan game lokal kecil (Tantangan Ingatan atau Puzzle Kata) tanpa backend.
10. [ ] CI, archive, dan E2E dua akun sebelum mengaktifkan multiplayer untuk pemain.

## Batas klaim

Dokumen ini adalah baseline arsitektur. Katalog metadata dan kontrak hasil ringan sudah ada sebagian; peluncuran room untuk game tambahan, policy Broadcast send, Map Pack runtime, dan E2E belum dianggap selesai. Tidak ada deployment atau perubahan database pada pembuatan dokumen ini.


## Komunikasi pemain
- [x] Dropdown Chat Room yang sudah ada dipertahankan untuk koordinasi anggota room; pesan hanya sementara dan room-scoped.
- [x] Policy Realtime untuk pengiriman Broadcast oleh anggota room dibatasi pada topik room yang sesuai.
- [x] Ikon Broadcast Universe global tersedia pada root layout lintas halaman; pengumuman muncul saat dipicu.
- [x] Pengiriman broadcast global dibatasi untuk admin melalui Edge Function, sedangkan pemain terautentikasi hanya dapat menerima.
- [ ] Verifikasi E2E dua akun/perangkat dan uji perpindahan halaman masih menunggu; belum ada deploy Edge Function/frontend dari batch ini.

## Komunikasi realtime — hasil audit 24 Desember 2026
- Chat Room memakai Edge Function lobby yang memvalidasi membership, status room, panjang pesan, tautan, dan rate limit ringan sebelum Broadcast ke room.
- Broadcast global memakai topic privat `universe:announcements`; hanya Edge Function server dengan verifikasi role admin yang dapat mengirim, sedangkan authenticated clients hanya membaca.
- Listener global menjaga satu subscription untuk sesi aktif dan menampilkan pengumuman terbaru; tidak ada penyimpanan pesan atau replay offline.
- Validasi teks dipusatkan di `supabase/functions/_shared/message-validation.js`; tes Node berjalan dalam Supabase Functions CI.
- Policy room Broadcast INSERT yang sudah ada dibatasi pada anggota `racing-room:<uuid>`; policy ini disiapkan untuk aksi multiplayer client-side yang diskret, bukan untuk mengganti chat Edge Function saat ini.
