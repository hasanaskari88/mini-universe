# Audit Sinkronisasi Lounge dan Waiting Room — 23 Desember 2026

## Tujuan dan ruang lingkup
Mencatat penyebab yang terlihat dari source mengapa tampilan Lounge/Waiting Room antar-pemain dapat berbeda, lalu menetapkan perbaikan lintas-alur agar tidak menambal satu komponen dan merusak alur Login → Lounge → room → Grisan Circuit → hasil/leaderboard.

Pemeriksaan ini adalah inspeksi source pada branch `main`, bukan hasil uji browser dua akun. Temuan kode di bawah dapat diverifikasi dari file yang disebutkan; dampak runtime tetap perlu dikonfirmasi dengan dua akun/perangkat.

## Ringkasan temuan

**Akar masalah paling kuat:** frontend room sudah mendengarkan event Supabase Realtime `room_changed`, tetapi sebagian besar aksi yang mengubah roster/status room di Edge Function `racing-lobby` tidak mengirim event tersebut. Akibatnya, browser yang melakukan aksi mendapat snapshot baru dari respons request, sementara browser pemain lain tidak mendapat sinyal untuk mengambil snapshot baru.

### 1. Lounge room aktif

File: `app/lounge/room.tsx`

- Saat masuk room, frontend membuka private channel `racing-room:<roomId>`.
- Listener `room_changed` memanggil `refreshRoom(room.id)`; pola ini benar: event hanya sinyal, lalu snapshot resmi diambil dari `racing-lobby?action=get`.
- Listener chat terpisah melalui event `chat_message`.
- Pemain yang menekan SIAP langsung memasang respons `data.room` ke state lokal. Pola yang sama berlaku untuk create/join.
- Tidak ada mekanisme polling roster berkala; refresh manual tersedia di panel pemain.

### 2. Pengirim event lobby belum lengkap

File: `supabase/functions/racing-lobby/index.ts`

Aksi berikut mengubah data yang dilihat semua anggota, tetapi pada jalur suksesnya hanya mengembalikan snapshot kepada pemanggil dan tidak memanggil pengirim event `room_changed`:

| Aksi | Perubahan data | Dampak ke pemain lain |
|---|---|---|
| `join` | menambah anggota room | roster/jumlah pemain dapat tetap lama |
| `ready` | mengubah `is_ready` | indikator siap dan hitungan siap tidak berubah |
| `grid_mode` | mengganti mode dan reset kesiapan lewat RPC | mode/indikator siap dapat tidak sama |
| `leave` | menghapus anggota / memperbarui host melalui RPC | pemain yang tersisa dapat melihat roster lama |

Aksi `create` juga tidak memberi sinyal ke halaman browser room-list. Halaman pemilihan room saat ini memuat daftar melalui `refreshRooms()` dan tombol segarkan manual.

### 3. Event sudah ada di alur balapan, bukan di seluruh lifecycle room

File: `supabase/functions/racing-game/index.ts`

- Fungsi `notifyRoomChanged` memang tersedia dan dipanggil pada beberapa transisi attempt/start/hasil.
- Ini menjelaskan mengapa sebagian perubahan selama gameplay dapat tersinkron, tetapi perubahan lobby sebelum balapan tidak konsisten.
- Jangan memindahkan sumber kebenaran ke payload Broadcast. Snapshot dari Edge Function tetap menjadi sumber data resmi.

### 4. Dampak yang mungkin terlihat pengguna

- Pemain A menekan SIAP; A melihat status siap, B masih melihat MENUNGGU.
- Pemain baru bergabung; host atau anggota lama tidak langsung melihat avatar/jumlah anggota terbaru.
- Pemain keluar; anggota lain masih melihat pemain yang sudah keluar.
- Host mengganti mode; layar anggota lain masih menunjukkan mode atau kesiapan lama.
- Daftar room di browser tidak otomatis menampilkan room baru atau perubahan jumlah anggota.

Gejala ini konsisten dengan source yang diperiksa, tetapi belum dikonfirmasi melalui sesi browser dua akun.

## Peta alur sistem yang harus tetap satu

1. **Identitas:** Supabase Auth + `game_profiles` menentukan pemain dan profil/avatar.
2. **Room lifecycle:** `racing_rooms` menyimpan status, host, kapasitas, mode, dan waktu; `racing_room_players` menyimpan membership dan kesiapan.
3. **Snapshot:** `racing-lobby` menyusun satu representasi room untuk UI. Jangan membuat state room kedua di browser atau tabel baru.
4. **Realtime:** private Broadcast hanya memberi tahu bahwa snapshot berubah. Browser lalu memanggil `get` untuk membaca snapshot resmi.
5. **Gameplay:** `racing-game` dan `racing_attempts` tetap menangani attempt, jawaban, BOOST, countdown, dan hasil.
6. **Hasil/leaderboard:** tetap memakai ledger/summary yang sudah ada; perbaikan lounge tidak boleh mengubah reward atau attempt.

## Saran perbaikan paling sederhana

### Tahap A — tutup celah event room (prioritas pertama)
- Tambahkan satu helper kecil di `racing-lobby` untuk mengirim `room_changed` ke channel room yang sama.
- Panggil helper **setelah** perubahan database berhasil pada `join`, `ready`, `grid_mode`, dan `leave`. Untuk `create`, sinyal room-list dibahas terpisah.
- Jangan kirim event jika validasi atau mutasi database gagal.
- Payload cukup berisi `roomId` dan jenis perubahan; jangan sertakan data profil sensitif atau jawaban.
- Broadcast bersifat best-effort. Jika pengiriman gagal, perubahan database tetap sah dan tombol refresh manual tetap menjadi fallback.
- Jangan mengirim event untuk setiap frame/gerakan kart.

### Tahap B — konsistensi halaman daftar room
- Pertahankan tombol segarkan manual.
- Setelah sinkronisasi room aktif stabil, evaluasi satu sinyal invalidasi daftar room untuk create/join/leave. Jangan menambahkan polling timer.
- Sebelum memakai channel global, periksa kebijakan private-channel authorization dan batasi payload hanya sebagai sinyal, bukan daftar pemain atau data room.
- Jika channel global memerlukan perubahan kebijakan yang tidak sebanding, daftar room boleh tetap memakai refresh manual pada tahap pertama. Jangan membuka channel privat room secara publik.

### Tahap C — lifecycle dan pemulihan koneksi
- Tampilkan status koneksi Realtime dengan jelas: tersambung, menyambungkan, atau terputus.
- Ketika channel tersambung kembali, ambil satu snapshot terbaru agar browser mengejar perubahan yang terjadi saat offline.
- Saat event diterima beruntun, batasi refresh yang tumpang tindih (coalesce satu refresh aktif + satu refresh lanjutan bila ada event baru). Hindari request paralel yang saling menimpa.
- Jika refresh gagal, pertahankan snapshot terakhir dan sediakan tombol refresh manual; jangan mengosongkan room atau menganggap anggota keluar.
- Ketika pindah room/unmount, bersihkan channel lama agar tidak menerima event ganda.

## Urutan verifikasi sebelum rilis

1. Dua akun membuka room yang sama.
2. Akun kedua join: kedua layar menampilkan roster dan jumlah pemain sama.
3. Akun pertama dan kedua bergantian tekan SIAP/tidak siap: semua layar menampilkan status yang sama.
4. Host mengganti mode: mode dan reset kesiapan terlihat pada kedua layar.
5. Salah satu pemain leave: roster dan status host konsisten pada pemain yang tersisa.
6. Simulasikan koneksi putus lalu tersambung: snapshot kembali sama tanpa membuat membership/attempt baru.
7. Mulai balapan: semua pemain tetap diarahkan ke sesi/countdown yang sama.
8. Pastikan chat, Grisan Circuit solo, attempt, reward, hasil, dan leaderboard tidak berubah.

Catat hasil uji per skenario; jangan menyebut sinkronisasi selesai hanya karena CI/build lulus.

## Batas perubahan

- Tidak perlu tabel baru, Edge Function baru, database kedua, layanan realtime eksternal, atau polling berkala.
- Tidak perlu mengubah skema room atau ledger attempt untuk memperbaiki celah event ini.
- Perubahan pertama sebaiknya hanya pada `racing-lobby`, dengan helper event kecil, lalu uji dua akun.
- Setelah hasil uji stabil, baru perbaiki indikator koneksi/reconnect dan daftar room bila memang diperlukan.
- Jangan deploy Production sebelum source, fungsi, dan uji dua akun selesai serta perubahan sesuai keputusan kerja pada branch `main`.

## Status
- [x] Inspeksi listener Realtime Lounge.
- [x] Inspeksi aksi mutasi `racing-lobby`.
- [x] Inspeksi pemanggilan `notifyRoomChanged` pada `racing-game`.
- [x] Temuan dan urutan saran dicatat.
- [ ] Uji browser dua akun/perangkat.
- [ ] Implementasi helper invalidasi room pada aksi lobby.
- [ ] Uji reconnect dan halaman room-list.
- [ ] CI dan review sebelum rilis Production.
