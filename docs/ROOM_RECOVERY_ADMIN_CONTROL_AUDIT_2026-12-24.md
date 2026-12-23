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
