# Audit Sinkronisasi Lounge dan Waiting Room — 23 Desember 2026

## Tujuan dan ruang lingkup
Mencatat penyebab yang terlihat dari source mengapa tampilan Lounge/Waiting Room antar-pemain dapat berbeda, lalu menetapkan perbaikan lintas-alur agar tidak menambal satu komponen dan merusak alur Login → Lounge → room → Grisan Circuit → hasil/leaderboard.

Pemeriksaan ini adalah inspeksi source pada branch `main`, bukan hasil uji browser dua akun. Temuan kode di bawah dapat diverifikasi dari file yang disebutkan; dampak runtime tetap perlu dikonfirmasi dengan dua akun/perangkat.

## Ringkasan temuan

**Status setelah verifikasi Production:** trigger database sudah mengirim event `room_changed`; dugaan awal bahwa aksi lobby tidak mengirim event telah dikoreksi. Temuan yang terbukti adalah dua penolakan otorisasi private channel dan potensi refresh snapshot berulang ketika event datang beruntun. Penyebab runtime lengkap belum dipastikan melalui uji dua akun.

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

### Tahap A — otorisasi private channel (prioritas pertama)
- Telusuri mengapa dua subscriber ditolak `Unauthorized` meski room yang sama tercatat memiliki dua membership saat pemeriksaan database.
- Pastikan browser memulihkan sesi pengguna sebelum subscribe, dan Realtime menerima access token pemain yang valid, bukan hanya API key.
- Periksa urutan membership, pergantian room, expiry sesi, serta cleanup channel lama.
- Jangan mengubah private channel menjadi public dan jangan melonggarkan policy anggota room.

### Tahap B — kurangi request snapshot
- Pertahankan trigger database yang sudah ada; jangan kirim event duplikat dari `racing-lobby`.
- Coalesce event beruntun: maksimal satu `get` aktif dan satu refresh susulan bila ada perubahan baru saat request berjalan.
- Snapshot server tetap sumber kebenaran. Jika refresh gagal, pertahankan snapshot terakhir dan sediakan refresh manual.
- Jangan polling berkala. Daftar room tetap memakai tombol segarkan manual.

### Tahap C — verifikasi dan ukur
- Uji dua akun/perangkat untuk join, ready/unready, leave, reconnect, dan expiry sesi.
- Catat jumlah event, jumlah request `get`, latency, dan error channel; jangan menambah tabel logging atau mencatat setiap frame.
- Pertimbangkan provider eksternal hanya bila metrik menunjukkan batas/latency Supabase tidak memadai.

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
- Perubahan pertama sebaiknya hanya pada alur otorisasi subscription dan coalescing refresh di frontend, setelah akar Unauthorized dikonfirmasi.
- Tidak menambah event duplikat, polling, tabel, Edge Function, provider, atau migration.
- Jangan deploy Production sebelum source, fungsi, dan uji dua akun selesai serta perubahan sesuai keputusan kerja pada branch `main`.

## Status
- [x] Inspeksi listener Realtime Lounge.
- [x] Inspeksi aksi mutasi `racing-lobby`.
- [x] Inspeksi pemanggilan `notifyRoomChanged` pada `racing-game`.
- [x] Temuan dan urutan saran dicatat.
- [ ] Uji browser dua akun/perangkat.
- [ ] Telusuri penyebab private-channel Unauthorized.
- [ ] Coalesce refresh snapshot dan uji reconnect.
- [ ] CI dan review sebelum rilis Production.


---

## Koreksi audit dan pemeriksaan Production — 23 Desember 2026

Bagian awal audit ini memuat dugaan bahwa aksi lobby tidak mengirim event. **Dugaan itu tidak benar untuk Production dan dinyatakan superseded oleh pemeriksaan berikut.** Jangan mengimplementasikan helper Broadcast tambahan di `racing-lobby` berdasarkan dugaan awal tersebut.

### Bukti database Production

Pemeriksaan read-only terhadap katalog PostgreSQL Production menemukan:

- Trigger `racing_room_players_broadcast_changes`: AFTER INSERT OR DELETE OR UPDATE pada `public.racing_room_players`.
- Trigger `racing_rooms_broadcast_changes`: AFTER UPDATE OF `host_player_id, status` pada `public.racing_rooms`.
- Keduanya menjalankan `public.broadcast_racing_room_changes()`.
- Fungsi tersebut memanggil `realtime.send(..., 'room_changed', 'racing-room:' || room_id, true)`.
- Policy private channel `realtime.messages` membatasi SELECT ke anggota room yang cocok dengan `auth.uid()`.
- Jadi perubahan membership/ready/host/status sudah mempunyai jalur event database. Tidak boleh menambahkan event duplikat di Edge Function sebelum bukti baru menunjukkan trigger gagal.

### Bukti log Realtime Production

- Dalam jendela log 24 jam yang diperiksa, ditemukan dua log `Unauthorized` untuk topik room yang sama pada 23 Desember 2026 sekitar 07:39 UTC.
- Pada pemeriksaan database, room terkait berstatus waiting dan memiliki dua membership. Namun, data saat pemeriksaan bukan snapshot historis persis pada waktu log.
- Karena itu, temuan ini membuktikan pernah terjadi penolakan otorisasi channel, tetapi **belum membuktikan penyebab spesifiknya** (misalnya token, waktu subscription, policy evaluation, atau membership berubah saat reconnect).
- Log Realtime juga menunjukkan broadcast HTTP diterima (HTTP 202) pada sesi yang diperiksa; ini menunjukkan jalur pengiriman event aktif, bukan bukti semua subscriber berhasil menerima.

### Beban dan jalur data yang sebenarnya

- Trigger mengirim satu event ringkas setelah mutasi database; payload hanya `roomId`. Tidak ada posisi kart/frame yang disimpan.
- Broadcast dari database menggunakan Realtime dan ikut memakai kuota Realtime. Kuota Free yang dipublikasikan: 2 juta pesan/bulan dan 200 koneksi puncak; biaya pesan tambahan pada paket berbayar tercantum US$2.50 per 1 juta pesan.
- Setiap event yang diterima frontend memanggil `refreshRoom`, yang memanggil Edge Function `racing-lobby?action=get`. Fungsi `getRoom` melakukan beberapa pembacaan terpisah: room, membership, race attempts, profiles, dan data mode tertentu. Event beruntun dapat menimbulkan pembacaan berulang/bersamaan walaupun mutasi awal hanya satu.
- Dependency aplikasi mengunci `@supabase/supabase-js` versi `2.120.1`. Dokumentasi Supabase menyatakan `.send()` sebelum channel disubscribe menggunakan HTTP; `httpSend()` juga secara eksplisit memakai REST. Kode server mengirim dari channel yang tidak disubscribe, sehingga jangan mengasumsikan setiap pemanggilan itu membuka koneksi WebSocket server baru.
- Tidak ada bukti saat ini bahwa Supabase perlu diganti. Mengganti ke penyedia lain akan menambah sistem auth/token, endpoint, konfigurasi, pemantauan, dan potensi biaya.

### Rekomendasi yang menggantikan Tahap A sebelumnya

1. **Jangan menambahkan helper Broadcast lobby.** Trigger Production sudah menangani event yang dibutuhkan.
2. **Periksa dan perbaiki otorisasi channel terlebih dahulu.** Audit alur auth/session pada browser, urutan pemulihan session vs subscribe, private-channel policy, dan cleanup channel ketika membership/room berubah. Jangan mengubah policy menjadi public dan jangan melonggarkan akses ke semua authenticated users.
3. **Kurangi beban refresh:** coalesce/debounce event `room_changed` agar beberapa event dalam satu rentang singkat menghasilkan paling banyak satu `get` aktif dan satu refresh susulan bila masih ada perubahan. Pertahankan snapshot terakhir ketika request gagal.
4. **Jangan polling terus-menerus.** Realtime tetap menjadi invalidation signal; tombol manual menjadi fallback.
5. **Daftar room:** tetap manual dahulu. Jangan menambah global broadcast topic atau provider baru hanya untuk daftar room.
6. **Ukur sebelum optimasi lebih lanjut:** catat jumlah event, request `get`, waktu respons, dan error channel pada uji dua akun. Hindari menyimpan log per frame atau menambah tabel log baru.

### Evaluasi alternatif penyedia

- **Supabase Realtime (pilihan saat ini):** paling sederhana karena room, auth, membership, dan RLS sudah berada di satu sistem. Beban dapat dijaga dengan payload kecil dan refresh yang dikoaleskan.
- **Ably:** menyediakan paket Free (500 MAU, 6 juta pesan/bulan, 500 koneksi bersamaan menurut halaman harga/dokumen yang diperiksa). Namun membutuhkan akun/vendor lain, token auth server-side, pengaturan channel, dan penanganan kegagalan lintas penyedia. Tidak direkomendasikan untuk perbaikan masalah ini.
- **Pusher Channels:** paket Sandbox Free menyebut 200 ribu pesan/hari dan 100 koneksi bersamaan. Batas 100 koneksi kurang memberi ruang untuk pertumbuhan, dan tetap menambah vendor/auth.
- **Cloudflare Durable Objects:** kuota Free mencakup 100 ribu requests/hari dan 13 ribu GB-s/hari, tetapi perlu Worker/DO, WebSocket lifecycle, otorisasi pemain, dan integrasi identitas baru. Lebih cocok bila kelak ada kebutuhan game real-time yang benar-benar intensif, bukan roster waiting room.
- **Polling browser ke Edge Function:** tidak memakai Realtime, tetapi menghasilkan request dan query database berulang bahkan saat tidak ada perubahan. Ini dapat lebih membebani database/function daripada satu event invalidasi. Tidak dipilih.
- **Tidak memakai sinkronisasi otomatis:** paling hemat, tetapi tidak memenuhi UX room bersama; cukup menjadi fallback manual saat Realtime gagal.

**Keputusan:** pertahankan Supabase Realtime untuk saat ini. Jangan migrasi provider atau menambah biaya. Perbaiki otorisasi dan coalescing fetch lebih dahulu. Evaluasi ulang hanya jika pengukuran nyata menunjukkan kuota/latensi tidak memadai.

### Status terbaru
- [x] Periksa trigger dan fungsi broadcast di Production.
- [x] Periksa policy private channel dan membership policy.
- [x] Temukan dua log penolakan otorisasi pada topik room.
- [x] Verifikasi jalur Broadcast database dan dokumentasi cara pengiriman HTTP.
- [x] Koreksi dugaan awal tentang event lobby.
- [ ] Telusuri mengapa subscriber mendapat Unauthorized.
- [ ] Implementasikan coalescing refresh setelah penyebab auth dipastikan.
- [ ] Uji dua akun/perangkat dan ukur jumlah event/request.
- [ ] Tidak ada perubahan schema, deployment, atau provider baru.


### Pengukuran volume event database

Query agregat read-only ke `realtime.messages` Production untuk 24 jam terakhir saat pemeriksaan menghasilkan:
- `room_changed`: **11 pesan**
- topik room berbeda: **3**
- Tidak ditemukan event lain untuk pola `racing-room:%` pada hasil agregat tersebut.

Angka ini adalah jumlah pesan event yang tersimpan, bukan jumlah penerima dan bukan total billing message (Broadcast menghitung pesan keluar serta penerima). Meski demikian, volume event yang teramati sangat kecil dibanding kuota Free 2 juta pesan/bulan. Ini memperkuat keputusan untuk tidak memindahkan sinkronisasi waiting room ke provider eksternal saat ini. Pengukuran ini hanya snapshot 24 jam, bukan jaminan trafik bulan depan.


## Update implementasi frontend — 23 Desember 2026
Audit ini diperbarui setelah patch coalescing diterapkan pada `app/lounge/room.tsx`:
- Debounce invalidasi room selama 120 ms sebelum request snapshot.
- Satu request snapshot aktif; event selama fetch ditandai untuk satu refresh susulan.
- Snapshot terakhir dipertahankan saat request gagal.
- Response/error dari room lama diabaikan setelah room aktif berganti; timer dibersihkan ketika room berubah/unmount.
- Commit kode: `36c44589750afc7d0e1b34f5a453bb7a0999275f`, `e3233fe6416d6206698e9d4ceae1d386a91a77d7`, `106436a569f479c77df7d6736a1d3cdc3035bb6e`.
- Main CI #509 SUCCESS (TypeScript + production build); Code Archive #129 SUCCESS.
- Belum ada browser E2E dua akun atau pengukuran runtime setelah patch. Dua log Unauthorized masih belum memiliki akar penyebab terbukti. Tidak ada perubahan Supabase atau deploy Production.


## Penelusuran token private-channel dan patch — 23 Desember 2026

Pemeriksaan lanjutan mempersempit penyebab dua log Unauthorized:

- Log Production pada 2026-12-23 07:39:18.579 UTC dan 07:39:49.401 UTC untuk topik room yang sama mencatat issuer https://api.supabase.co/v1/projects/zkafqrtlobkelyaprncx/api-keys-jwt-issuer. Itu adalah issuer JWT API key, bukan issuer sesi Auth pemain. Dengan demikian, saat dua pemeriksaan otorisasi itu berlangsung, Realtime tidak menerima identitas pemain pada join private channel.
- Source dependency aplikasi yang tepat, @supabase/supabase-js 2.120.1, telah diperiksa. RealtimeChannel.subscribe() memanggil connect() lalu membentuk join payload dari socket.accessTokenValue. Jalur connect() dapat memulai pemuatan token secara asynchronous; pemanggilan subscribe() tidak menunggu proses tersebut selesai sebelum payload join dibentuk. Bila token pemain belum terpasang, payload join tidak menyertakan access_token dan Realtime memakai API key.
- Ini adalah penjelasan source-supported yang konsisten dengan issuer di log. Namun, dua log historis itu tidak membuktikan semua penolakan sebelumnya berasal dari race yang sama.

### Perbaikan frontend

Pada app/lounge/room.tsx, sebelum channel dibuat dan subscribe() dipanggil, frontend sekarang:
1. Mengambil sesi browser melalui supabase.auth.getSession().
2. Memastikan access token sesi pemain tersedia.
3. Menunggu await supabase.realtime.setAuth(session.access_token).
4. Baru membuat private channel racing-room:<roomId> dan memasang listener yang sudah ada.

Dependency Realtime memiliki callback token bawaan dari Supabase client; pemanggilan ini menjadi bootstrap yang ditunggu sebelum join. Callback token tetap menjadi sumber pembaruan sesi berikutnya. Private channel, policy keanggotaan, chat, trigger, snapshot, dan coalescing tidak diubah.

- Commit patch: 4d292e234c2446b6954720326896b7c29c675e4f.
- Main CI #510 dan Code Archive #143 terdeteksi berjalan setelah push; hasil akhir perlu dikonfirmasi.
- Tidak ada perubahan database, RLS, trigger, Edge Function, schema, atau provider. Tidak ada deploy Production.

### Status gerbang berikutnya

- [x] Periksa implementasi subscribe() dan connect() pada dependency versi aplikasi.
- [x] Cocokkan issuer pada dua log Production dengan jalur fallback API key.
- [x] Pasang dan tunggu JWT pemain sebelum private-channel subscription.
- [ ] Pastikan Main CI #510 sukses.
- [ ] Pastikan Code Archive #143 sukses.
- [ ] Uji browser dua akun/perangkat: join, ready/unready, leave, reconnect, dan channel cleanup.
- [ ] Setelah patch benar-benar dirilis melalui prosedur yang disetujui, periksa log baru untuk memastikan issuer pemain digunakan dan Unauthorized tidak berulang.
- [ ] Jangan deploy Production sebelum validasi kode dan uji dua akun selesai.


## Regresi kontrol Lounge dan perbaikan — 23 Desember 2026

Masukan pengguna melaporkan tidak bisa keluar room/kembali ke daftar room dan tombol SAYA SIAP tidak merespons. Audit CSS menemukan penyebab langsung:
- .lounge-bottom.lounge-game-controls memiliki pointer-events: none agar overlay kontrol gerak tidak menghalangi scene.
- .lounge-control-pad sudah diberi pointer-events: auto, tetapi .lounge-room-bottom-actions (wadah tombol SAYA SIAP, MULAI BALAPAN, dan KELUAR) tidak.
- Akibatnya tombol tampak aktif tetapi klik tidak pernah mencapai tombol. Ini adalah regresi UI, bukan pembatasan membership di server.

Perbaikan:
- .lounge-room-bottom-actions dan tombol di dalamnya kini menerima pointer events.
- Menambahkan tombol navigasi eksplisit "← DAFTAR ROOM" pada topbar; tombol menjalankan action leave server yang sama, lalu kembali ke browser room.
- Indikator pemain di topbar tetap menampilkan jumlah pemain, tetapi gaya badge putih lama dihilangkan; kini berupa badge gelap transparan yang menyatu dengan scene 3D. Titik hijau adalah indikator status/jumlah pemain, bukan mekanik game.
- Fungsi server leave_racing_room diperiksa langsung secara read-only: menghapus membership pemain, mengalihkan host bila host keluar, dan menghapus room jika host terakhir keluar. Tidak ditemukan aturan yang melarang pemain meninggalkan room waiting.

Commit UI: 87c5728f89665c646d599bc11b5c9719002d757b dan d631b723820b9e3a1836edf474f1e7c2fbc0eaa4.
- Main CI #512 dan Code Archive #146 terdeteksi berjalan; hasil perlu dikonfirmasi.
- Tidak ada perubahan database, RPC, RLS, Edge Function, atau deployment Production.

Checklist: CI/build dan Code Archive harus lulus; setelah itu uji browser klik SAYA SIAP (status roster harus berubah), klik DAFTAR ROOM/KELUAR (room browser harus tampil), lalu gabung room lain. E2E browser belum dilakukan dari lingkungan pengembangan ini.

### Hasil validasi regresi kontrol Lounge — 23 Desember 2026
- Main CI #512 SUCCESS pada commit kode d631b723820b9e3a1836edf474f1e7c2fbc0eaa4: TypeScript check dan production build.
- Code Archive #146 SUCCESS pada commit kode yang sama.
- Code Archive #147 SUCCESS pada commit arsip cc23ca3c75c06591412cd66b4598269c4cdb9939.
- Browser E2E tetap belum dijalankan dari lingkungan ini; verifikasi interaktif SIAP/keluar/gabung ulang masih perlu dilakukan sebelum deployment Production.
