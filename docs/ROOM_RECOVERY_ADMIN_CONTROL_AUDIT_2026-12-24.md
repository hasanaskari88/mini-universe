# Audit Pemulihan Room dan Kendali Pengelola — 24 Desember 2026

Status: temuan source terkonfirmasi; belum ada perubahan runtime, database, atau deployment. Audit ini menjadi dasar batch perbaikan berikutnya dan harus dibaca bersama [BATCH_REPAIR_STATUS_2026-12-24](BATCH_REPAIR_STATUS_2026-12-24.md).

## Ringkasan masalah yang dilaporkan
- Pemain melihat pesan “Koneksi room terputus. Coba muat ulang room.”
- Pemain tidak berhasil keluar dari room atau berpindah akun; akun yang aktif adalah akun ber-role admin.
- Halaman pengelola belum menyediakan pengurutan/pemilihan/penghapusan riwayat atau aktivitas dan belum memiliki daftar/kontrol room, termasuk force close.

## Temuan source yang terbukti

### 1. Gangguan Realtime dan akses keluar adalah dua hal berbeda
- `app/lounge/room.tsx` menampilkan pesan tersebut ketika private Realtime channel masuk status `CHANNEL_ERROR` atau `TIMED_OUT` (sekitar baris 181–187).
- Error Realtime mengubah indikator koneksi dan pesan UI; kode tidak otomatis menjalankan leave atau menghapus membership. Snapshot terakhir memang dipertahankan saat error jaringan.
- Tombol keluar sebenarnya tersedia di topbar dan action bar; keduanya memanggil `leaveRoom()`.
- `leaveRoom()` hanya mengubah tampilan lokal setelah `racing-lobby?action=leave` sukses. Bila request gagal, room lokal tetap dipertahankan sehingga pemain merasa terkunci.
- Pada `racing-lobby`, aksi `leave` lebih dahulu memuat room dan mensyaratkan user masih tercantum dalam `room.players`. Jika UI menyimpan snapshot lama sementara membership server sudah hilang/berubah, fungsi mengembalikan 403 sebelum RPC leave dipanggil. Bila RPC gagal atau respons jaringan hilang, UI juga tidak mendapat jalur pemulihan lokal yang jelas.
- Karena itu, pesan Realtime sendiri belum membuktikan membership masih aktif atau bahwa server menolak leave. Akar kejadian spesifik akun ini perlu dikonfirmasi dari hasil aksi leave, status membership dan log saat kejadian; jangan menyimpulkan hanya dari pesan channel.

### 2. Pindah akun
- Lounge tidak menyediakan aksi logout/ganti akun secara langsung pada topbar room.
- Halaman `/profile` dan `/admin` memang memiliki form logout, tetapi pemain harus menavigasi keluar dari room terlebih dahulu.
- Role admin pada `game_profiles` tidak otomatis memberikan kendali room. `racing-lobby` mengautentikasi user, lalu memeriksa membership; belum ada aksi admin untuk force-close room.
- Membership melekat pada user ID, bukan pada tab/browser. Logout tidak otomatis menghapus membership room akun sebelumnya. Penggantian akun harus didahului leave yang aman atau mekanisme pemulihan admin.

### 3. Kesenjangan halaman pengelola
- `app/admin/activity/dashboard.tsx` hanya menampilkan ringkasan, peserta, klasemen, sekolah, dan riwayat game.
- Daftar riwayat yang tampil dibatasi menjadi 40 sesi terbaru dari `activity-summary`; belum ada kontrol sort/filter, checkbox/pilih, aksi hapus terpilih, atau pengelolaan room.
- `admin-player-management` saat ini menyediakan `activity-summary` dan pengelolaan peserta/bank soal, tetapi belum ada aksi room list/detail/force-close maupun aksi penghapusan riwayat.
- `racing-lobby?action=list` hanya menampilkan maksimal 12 room berstatus waiting yang belum kedaluwarsa; bukan konsol pengelolaan seluruh room.
- Cleanup otomatis yang ada hanya membersihkan room waiting yang kedaluwarsa. Itu bukan pengganti force close admin.

## Kesimpulan akar masalah sementara
Ada celah pemulihan saat snapshot UI tertinggal atau request leave gagal: UI tetap mengunci tampilan pada room lama, sementara jalur leave mensyaratkan membership masih terbaca. Realtime channel yang putus adalah sinyal konektivitas, bukan bukti bahwa room atau membership masih valid. Belum cukup bukti untuk menentukan apakah kejadian akun ini disebabkan token/session, membership stale, RPC/database, atau jaringan.

## Rancangan batch perbaikan berikutnya

### A. Pemulihan pemain (prioritas tertinggi)
1. Sediakan tombol **KELUAR PAKSA / KEMBALI KE LOUNGE** yang tetap bisa digunakan ketika Realtime gagal; bedakan keluar server dan melepas tampilan lokal.
2. Buat leave idempotent: jika membership sudah tidak ada, server mengembalikan sukses `already_left`; jika masih ada, gunakan RPC transaksional yang sama untuk menutup attempt aktif, transfer host bila perlu, dan menghapus membership.
3. Setelah respons sukses atau server mengonfirmasi tidak ada membership, bersihkan snapshot/channel/chat lokal dan arahkan ke daftar room. Jangan menghapus membership hanya di browser ketika server belum mengonfirmasi.
4. Tambahkan aksi **GANTI AKUN** yang menutup channel, melakukan logout Supabase, lalu menuju login. Beri peringatan jika membership server masih aktif dan tawarkan leave terlebih dahulu; logout tidak boleh disalahartikan sebagai leave.
5. Pada error Realtime, sediakan **COBA SAMBUNGKAN** dan **KELUAR** secara terpisah. Jangan menjadikan reload sebagai satu-satunya jalan.

### B. Kendali room di pengelola
1. Tambahkan tab **Room**: daftar semua room (waiting/starting/racing/finished/expired), kode, host, pemain, status, dibuat/kedaluwarsa, serta filter dan urutkan.
2. Detail room menampilkan anggota dan attempt terkait, dengan aksi **Force close room** yang meminta konfirmasi.
3. Force close harus berupa aksi server-only, role admin diverifikasi ulang di Edge Function, dan operasi database atomik: cegah join/start baru, tutup attempt aktif secara konsisten, bersihkan membership, pertahankan histori attempt/ledger, lalu tandai/tutup room menggunakan status/constraint yang benar. Jangan hapus histori pemain.
4. Catat audit actor, waktu, room, alasan, dan jumlah attempt terdampak pada mekanisme log yang sudah tersedia bila ada; hindari tabel baru sebelum diperiksa kebutuhannya.

### C. Riwayat dan aktivitas
1. Tambahkan sort/filter rentang tanggal, pemain/kelas, jenis game, status, serta paginasi.
2. Sediakan pilihan baris dan bulk action yang jelas.
3. Pisahkan **hapus aktivitas operasional** dari **hapus histori hasil/poin**. Default-nya jangan menghapus hasil balapan atau ledger poin; utamakan arsip/penyembunyian atau pembersihan hanya untuk data teknis yang aman.
4. Untuk penghapusan histori yang berdampak pada poin/ranking, tampilkan dampak dan minta konfirmasi; gunakan transaksi server dan aturan retensi yang eksplisit. Jangan melakukan delete langsung dari client.

## Urutan implementasi
- Batch 1: audit schema/RPC status room, constraint status, policy, fungsi leave, dan seluruh alur auth/session. Lalu implementasikan leave idempotent + recovery UI + ganti akun.
- Batch 2: konsol room admin dan force close atomik setelah status/schema dan dampak ke attempt dipastikan.
- Batch 3: sort/filter/select/pagination riwayat dan kebijakan penghapusan/retensi yang aman.
- Kelompokkan Batch 1–3 menjadi satu batch kode hanya jika kontrak dan transaksi database sudah dapat diverifikasi bersama. Jangan membuat patch parsial yang menimbulkan dua sumber kebenaran.

## Verifikasi wajib
- Leave saat waiting, starting, racing, finished, membership sudah hilang, dan saat request timeout.
- Realtime disconnect lalu reconnect tanpa kehilangan snapshot yang valid.
- Keluar lalu ganti akun; pastikan akun baru tidak mewarisi membership akun lama.
- Admin force close room pada seluruh status; pemain tidak dapat join/start kembali; histori attempt dan ledger tetap utuh.
- Sort/filter/select/pagination serta bulk action diuji dengan dataset lebih dari satu halaman.
- Uji dua akun/perangkat dan regresi HP/desktop tetap pending sampai benar-benar dilakukan.

## Batas keamanan dan rilis
- Tidak mengandalkan UI role saja; setiap aksi administratif wajib memverifikasi role admin pada server.
- Tidak menghapus histori/ledger sebagai efek samping force close.
- Tidak menambah polling, tabel, Edge Function, atau migration sebelum audit membuktikan infrastruktur yang ada tidak cukup.
- Tidak ada perubahan Production DB, Edge Function Production, Vercel Production, atau Preview pada audit ini.

## 2026-12-24 — Room exit recovery and shortcut order
- Source audit confirmed the SQL RPC `leave_racing_room` already handles live-attempt closure, host transfer, and room deletion, but the Edge Function previously fetched and validated the room snapshot before invoking the RPC. A stale/missing membership or unavailable room snapshot could therefore block the exit path before its idempotent SQL handling ran.
- Updated `racing-lobby` so `leave` calls the server RPC directly after validating the room UUID. `left`, `room_deleted`, `not_member`, and `not_found` are now treated as confirmed exit outcomes; transient RPC failures remain errors and do not falsely clear the UI. No score/ledger deletion is performed.
- Reordered Panel Pengelola shortcuts to follow admin workflow: Rekap & Klasemen → Bank Soal → Hub Game. The room-management console remains planned, not represented by a dead shortcut.
- Verification still required: Deno check + CI, then manual two-account/two-device E2E for waiting/starting/racing/finished rooms, stale membership, network failure, and account switching. No database migration or deployment was performed in this batch.

## Verifikasi CI — 2026-12-24
- `Mini Universe CI` untuk perubahan shortcut (`b3aa5c9`) **SUCCESS**: TypeScript check dan production build lulus.
- `Supabase Functions CI` untuk perubahan Edge Function (`614dc80`) **SUCCESS**: pemeriksaan fungsi Supabase lulus.
- `Code Archive` untuk commit dokumentasi terakhir (`089e647`) **SUCCESS**.
- E2E dua akun/perangkat dan uji langsung room tetap **MENUNGGU VERIFIKASI**. Tidak ada deploy Preview/Production atau perubahan database Production.

## 2026-12-24 — Admin Room Management (implementasi awal)
- Ditambahkan halaman `/admin/rooms` dan shortcut Panel Pengelola pada urutan: Rekap & Klasemen → Pengelolaan Room → Bank Soal → Hub Game.
- Daftar room membaca semua status (waiting, starting, racing, finished, cancelled), 50 data per halaman, filter status, pencarian kode/host/pemain pada halaman aktif, ringkasan anggota dan attempt.
- Force close hanya tersedia untuk room waiting/starting/racing. Edge Function memverifikasi sesi dan role admin; RPC `force_close_racing_room` memverifikasi admin lagi di database, mengunci room, menandai attempt aktif sebagai failed, mengubah status room menjadi cancelled, menghapus membership aktif, dan menyimpan event admin beserta alasan.
- Riwayat attempt dan ledger poin tidak dihapus. Room cancelled tetap tersimpan untuk pemeriksaan. Room finished tidak dapat dipaksa tutup.
- Migration baru: `20261224100000_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. Validasi otomatis source telah dikonfirmasi: Database Migration CI run 51470364244 SUCCESS (clean migration test), Supabase Functions CI run 51470392866 SUCCESS (Deno check). Mini Universe CI untuk beberapa commit UI perantara sempat cancelled karena ada push berikutnya; validasi penuh source terkini lulus pada run 51471999159. Migration tetap belum diterapkan ke Production dan Edge Function belum dideploy.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## Status lanjutan — 24 Desember 2026
- Bagian implementasi konsol room di atas sudah terealisasi pada source: /admin/rooms, room-list, room-force-close, dan RPC transaksional; migration belum diterapkan ke Production dan Edge Function belum dideploy.
- Riwayat game admin kini memiliki pencarian peserta, filter status/jenis, sort, dan pagination 20 baris. Attempt/ledger tidak dihapus.
- Audit pasca-implementasi menemukan pemuatan awal /admin/activity tidak berjalan akibat literal escaped newline pada efek React. Source diperbaiki pada commit 6ee3331; CI dan browser check masih pending.
- Archive run 51470890151 successful untuk source sebelumnya (b847885); archive yang mencakup commit koreksi belum terkonfirmasi.

- Koreksi source 6ee3331 sudah tervalidasi oleh Mini Universe CI run 51471428749 dan Code Archive run 51471428678 (artifact 17721830406). Pengujian browser awal dan E2E dua akun/perangkat masih pending.


## 2026-12-24 — Aksi ganti akun saat koneksi room terganggu
- Menambahkan tombol GANTI AKUN pada header Lounge, termasuk ketika pemain berada di daftar room.
- Aksi mencoba leave melalui Edge Function sebelum sign-out. Jika leave gagal karena lobby tidak tersedia, sign-out tetap diperbolehkan sehingga pemain dapat masuk dengan akun lain; room yang masih menyimpan membership akan dibersihkan oleh expiry atau admin room console.
- Sign-out gagal tidak menghapus sesi dan menampilkan pesan untuk mencoba kembali.
- Commit source: 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3.
- Mini Universe CI run 51471999159 **SUCCESS** (TypeScript check + production build); Code Archive run 51471999039 **SUCCESS**, artifact 17721975337 untuk source commit 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3. E2E tetap menunggu.


## 2026-12-24 — Investigasi koneksi Realtime dan pemulihan aksi room
- Project Production `zkafqrtlobkelyaprncx` terdeteksi `ACTIVE_HEALTHY`; health checks tidak menunjukkan warning. Log Realtime memuat penolakan `Unauthorized` pada private topic room. Pada sebagian timestamp yang berdekatan, request Edge Function `racing-lobby` tetap mendapat HTTP 200; pada timestamp lain terdapat 401. Ini memisahkan masalah koneksi WebSocket/private-channel dari request HTTP/Auth.
- Policy database untuk menerima broadcast dan membership room diperiksa. Uji simulasi policy dengan role authenticated dan user yang memang menjadi anggota menghasilkan true. Karena log Realtime tidak menyediakan klaim `sub` token pada kejadian tersebut, penyebab spesifik mismatch identitas saat join channel belum dapat dipastikan.
- Lounge sebelumnya memanggil `getSession()` lalu memasang access token secara manual ke Realtime. Source kini mengandalkan sinkronisasi token oleh Supabase Auth client. Saat channel kembali `SUBSCRIBED`, aplikasi langsung mengambil satu snapshot room server-side. Tidak ditambahkan polling berkala atau retry buatan yang berpotensi membentuk loop.
- Realtime diposisikan sebagai notifikasi pembaruan, bukan syarat aksi. Tombol SIAP, MULAI, KELUAR, dan GANTI AKUN tetap memakai request server terpisah. Pesan koneksi menjelaskan hal ini.
- Semua pemain tidak lagi wajib menekan SIAP untuk memulai; SIAP menjadi penanda opsional. Host dapat memulai ketika minimal dua pemain ada di room. Pemeriksaan host, kapasitas, attempt aktif, soal dan grid server-side tetap dipertahankan.
- Ditambahkan timeout request 12 detik untuk aksi lobby dan 10 detik untuk sign-out agar UI tidak terus terkunci. Timeout hanya melepas UI; request yang telah diterima server mungkin masih selesai. Leave dan start menggunakan jalur server idempotent.
- Migration `20261224120000_make_room_ready_optional.sql` lulus clean migration CI run `51473441190`. Supabase Functions CI run `51473501497` SUCCESS. Mini Universe CI run `51473683161` TypeScript SUCCESS; build masih berjalan saat audit diperbarui. Code Archive run `51473683224` SUCCESS, artifact `17722171230`.
- Migration ledger Production belum mencatat migration `20261223140000`, `20261224100000`, dan `20261224120000`. Tidak ada migration apply atau deploy Production dalam batch ini.
- E2E dua akun/perangkat tetap wajib sebelum klaim stabilitas final.


### Hasil CI batch koneksi room — 24 Desember 2026
- Mini Universe CI run 51473683161 **SUCCESS** (TypeScript + production build).
- Database Migration CI run 51473441190 **SUCCESS** (semua migration pada database lokal kosong).
- Supabase Functions CI run 51473501497 **SUCCESS**.
- Code Archive run 51473683224 **SUCCESS**, artifact 17722171230 untuk source commit e0ac730.
- Browser E2E dua akun/perangkat belum dilakukan. Belum ada perubahan Production.


## Koreksi autentikasi private channel — 24 Desember 2026
- Source Supabase JS 2.120.1 menegaskan realtime.setAuth tetap diperbarui otomatis oleh event Auth. Bootstrap realtime.setAuth(session.access_token) sebelum subscribe tidak menonaktifkan pembaruan token SDK.
- Log Unauthorized yang tersedia terakhir pada 23 Desember 2026 pukul 23:35 UTC. WebSocket Production terbaru pada 24 Desember 2026 pukul 00:16 UTC merespons HTTP 101; ini belum membuktikan private channel diotorisasi.
- Source 606825a mengembalikan bootstrap token sebelum subscribe, memvalidasi kecocokan session.user.id dengan pemain aktif, dan tetap mengandalkan SDK untuk token refresh berikutnya.
- Migration ledger Production masih sampai 20261223125137. Migration baru belum diterapkan; source belum dideploy. E2E tetap pending.
