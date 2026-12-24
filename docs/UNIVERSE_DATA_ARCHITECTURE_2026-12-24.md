# Arsitektur Data Terbagi dan Tangguh — Grisan Universe

Tanggal: 24 Desember 2026  
Status: keputusan arsitektur. Tidak menambah layanan, database, atau aplikasi produksi pada tahap ini.

## Tujuan

Mengurangi ketergantungan runtime Grisan Universe pada satu aplikasi/database, membagi tanggung jawab data, dan menjaga permainan tetap berjalan saat salah satu sumber data tidak tersedia. Pemisahan harus mengurangi beban operasional, bukan menambah banyak server yang harus dipelihara.

**Prinsip:** pisahkan domain dan format data terlebih dahulu; pisahkan proses/layanan hanya jika ada kebutuhan nyata.

## Domain data dan pemiliknya

| Domain | Pemilik utama | Bentuk | Kapan diakses |
|---|---|---|---|
| Akun, autentikasi, profil, kelas, membership room | Supabase Production yang ada | Database/Auth | Login, Lounge, admin |
| Hasil akhir, poin, season, riwayat resmi Universe | Supabase ledger yang ada | Database/RPC | Satu kali setelah sesi selesai, jika dipilih |
| Definisi game, katalog, aturan, aset, Map Pack | Repository GitHub | TS/JSON/HTML/static assets | Build/deploy atau unduh aset statis |
| Soal latihan/game kasual | Paket konten JSON lokal/versioned | JSON/JS | Saat game dimulai; cache browser |
| State sesi permainan | Browser pemain/host selama sesi | Memori runtime | Selama bermain; tidak disimpan ke DB |
| Sinkronisasi aksi multiplayer | Supabase Realtime channel room yang ada | Event ephemeral | Hanya saat room game aktif |
| Data sumber CBT rekanan | Sistem CBT pemilik data; Grisan memakai snapshot/export read-only | Snapshot JSON berversi | Saat admin memperbarui paket, bukan per pertanyaan |
| Pengolahan dan validasi konten | Tool lokal/offline ringan (opsional) | CLI/browser utility + JSON | Saat membuat/memeriksa paket konten |

Tidak ada satu domain yang boleh diam-diam mengambil alih tanggung jawab domain lain. Kunci jawaban privat CBT tidak boleh dipindahkan ke paket publik bila diperlukan untuk penilaian resmi.

## Pola aliran data

1. Pengelola membuat atau mengubah konten di tool lokal/offline atau sumber resmi.
2. Tool memvalidasi format, ID, jumlah opsi, referensi aset, dan versi; hasilnya diekspor menjadi JSON statis.
3. JSON dan aset ditinjau lalu disimpan di GitHub bersama kode dan arsip.
4. Website menyajikan konten sebagai aset statis. Browser memuat paket yang dibutuhkan, lalu gameplay berjalan lokal.
5. Untuk multiplayer, browser bertukar event kecil melalui satu channel room yang sudah ada; event tidak menjadi log database.
6. Setelah sesi selesai, jika poin dibutuhkan, browser mengirim satu ringkasan melalui RPC hasil yang idempoten. Identitas tetap ditentukan oleh `auth.uid()`.
7. Jika Supabase/Realtime sementara tidak tersedia, game solo dan konten lokal tetap bisa berjalan; fitur room/pencatatan yang membutuhkan koneksi memberi status jelas dan tidak merusak sesi lokal.

## Pemisahan aplikasi pengolah data

Aplikasi pengolah data terpisah **boleh** dibuat, tetapi bentuk pertama sebaiknya bukan server baru:

- **Pilihan awal:** script Node/CLI atau halaman admin lokal/offline sederhana untuk impor, validasi, pratinjau, dan ekspor JSON.
- Tidak memerlukan Supabase credentials, koneksi database produksi, akun siswa, atau API publik.
- Tidak mengakses database secara langsung. Input berasal dari CSV/JSON export yang sah; output berupa paket JSON tervalidasi.
- Tidak menulis hasil pengolahan ke database saat siswa bermain.
- Tool boleh dijalankan di komputer pengelola dan tidak harus selalu online.
- Jika kemudian ada kebutuhan kolaborasi beberapa admin, baru evaluasi tool terpisah dengan autentikasi/penyimpanan sendiri. Jangan membuat service/database kedua sebelum kebutuhan, biaya, backup, dan pemilik datanya jelas.

Dengan demikian pekerjaan dapat dibagi: pengembang game mengerjakan runtime, pengelola konten mengolah paket soal/peta, dan sistem akun hanya menangani identitas serta hasil yang memang perlu dicatat.

## Kontrak paket konten

Paket konten statis memiliki metadata minimum:

```ts
type ContentPack<T> = {
  schemaVersion: number;
  packId: string;
  packVersion: string;
  updatedAt: string;
  source: "local-authoring" | "cbt-export" | "curated";
  checksum?: string;
  items: T[];
};
```

Ketentuan:
- ID stabil dan unik; jangan menggunakan urutan array sebagai identitas.
- Versi schema terpisah dari versi paket konten.
- Referensi gambar/audio harus menunjuk aset lokal yang tersedia.
- Validasi dilakukan sebelum commit/build; paket yang gagal validasi tidak dipublikasikan.
- Paket lama tetap dapat dipakai sampai paket baru lolos pemeriksaan.
- Hindari menaruh password, token, data pribadi siswa, atau kunci jawaban rahasia dalam file publik.
- Untuk snapshot soal CBT, hanya ekspor data yang diizinkan pemilik sistem; sediakan versi dan tanggal snapshot, bukan koneksi langsung dari game ke database CBT.

## Isolasi dan ketahanan runtime

- Game mengakses konten melalui loader/adapter lokal, bukan query database langsung.
- Game tidak mengetahui detail Supabase; wrapper/adapter website yang menangani autentikasi, room, dan pencatatan.
- Jika paket konten tidak ditemukan atau versinya tidak didukung, tampilkan pesan dan fallback yang aman; jangan membuat query berulang.
- State sementara tetap lokal. Reconnect multiplayer meminta snapshot dari host; jika host hilang, jeda dan kembali ke Lounge pada versi awal.
- Hasil yang gagal tersimpan dapat dicoba ulang dengan runId yang sama; jangan membuat event ledger ganda.
- Data akun/season/ledger tetap berada pada satu sumber otoritatif agar tidak terjadi konflik poin dan identitas.

## Penghematan Supabase

Target:
- Game solo: nol request Supabase selama bermain.
- Game multiplayer: nol query/insert database per langkah; hanya event Realtime seperlunya.
- Tidak ada log gerakan, jawaban, frame, animasi, timer, atau autosave.
- Satu RPC hasil akhir per pemain bila dibutuhkan.
- Konten dan peta tidak dibaca dari database saat setiap sesi dimulai; gunakan aset statis/cache.
- Jangan menambah database kedua hanya untuk memindahkan beban tanpa perhitungan total biaya, backup, keamanan, dan pemeliharaan.

Realtime tetap menggunakan koneksi, pesan, dan bandwidth; arsitektur ini mengurangi beban database, bukan menghapus seluruh pemakaian layanan.

## Pembagian kerja paralel

Pekerjaan dapat dikerjakan paralel melalui kontrak yang stabil:
- **Game/runtime:** menerima ContentPack dan konfigurasi launch; mengeluarkan ringkasan hasil.
- **Content tooling:** impor/validasi/ekspor JSON tanpa akses database produksi.
- **Peta:** Map Pack statis yang modular dan berversi.
- **Room adapter:** mengubah aksi pemain menjadi event room diskret.
- **Account/result adapter:** satu RPC hasil akhir dan identitas terverifikasi.
- **QA/archive:** validasi paket, CI, E2E, dokumentasi, dan Code Archive.

Integrasi dilakukan pada kontrak JSON/event yang terdokumentasi, bukan dengan membuat semua komponen saling memanggil langsung.

## Urutan implementasi sederhana

1. [x] Tetapkan pemisahan domain data dan pemilik sumber.
2. [x] Tetapkan ContentPack JSON versioned dan prinsip pengolahan offline.
3. [x] Tambahkan validator ContentPack ringan (`scripts/validate-content-packs.mjs`) dan tes Node bawaan; berjalan offline tanpa dependency tambahan.\n   - Memeriksa metadata wajib, format versi/tanggal/sumber, array items, ID stabil, dan ID item duplikat.\n   - Folder kosong dinyatakan valid sampai paket pertama tersedia; belum memeriksa referensi aset khusus karena belum ada kontrak item per jenis game.
4. [ ] Buat satu paket contoh untuk Map Pack Misi Pulau; belum perlu editor visual.
5. [ ] Buat content loader lokal yang tidak memanggil Supabase.
6. [ ] Sambungkan room adapter setelah izin Broadcast diverifikasi.
7. [ ] Evaluasi kebutuhan tool admin terpisah hanya setelah alur impor/ekspor sederhana terbukti tidak cukup.

## Keputusan yang tidak boleh berubah tanpa alasan

- Tidak memindahkan akun, membership, season, atau ledger ke database kedua.
- Tidak menghubungkan game secara langsung ke banyak database.
- Tidak menambah microservices, message broker, atau realtime server baru untuk baseline.
- Tidak mengubah alur Grisan Circuit.
- Tidak membuat query database per soal/aksi.
- Tidak mengklaim redundansi/ketahanan penuh tanpa backup, pemulihan, dan pengujian nyata.

Detail baseline game dan katalog: [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md). Inventaris permainan: [Inventaris Game Fun First](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).


## Komunikasi realtime — 24 Desember 2026
- Chat room memakai topik privat `racing-room:<roomId>`; hanya anggota room dapat menerima pesan. UI dropdown chat yang sudah ada dipertahankan untuk koordinasi.
- Policy `realtime.messages` kini mengizinkan anggota room mengirim Broadcast hanya pada topik room miliknya sendiri. Pesan tidak dipersist.
- Broadcast lintas halaman memakai topik privat tetap `universe:announcements`; semua pengguna terautentikasi boleh menerima, tetapi pengiriman hanya melalui Edge Function server yang memverifikasi `game_profiles.role = admin`.
- Listener dipasang di root layout agar aktif pada seluruh route saat sesi login tersedia. Pesan baru membuka panel pengumuman; tidak ada riwayat/persistensi pesan.
- Pengiriman global dibatasi 160 karakter, tanpa tautan, dengan pembatasan frekuensi sederhana di memori Edge Function. Tidak ada tabel, polling, atau request database per pesan selain pemeriksaan role saat mengirim.
