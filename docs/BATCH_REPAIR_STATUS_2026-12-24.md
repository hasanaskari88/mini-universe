# Batch Repair Status — Grisan Universe
Tanggal: 24 Desember 2026
Branch kerja: `main`
Ruang lingkup batch: alur inti Lounge → Room → Grisan Circuit → hasil → leaderboard.

Dokumen ini adalah **sumber status terkini** untuk batch Room/Race. Jika checklist atau catatan historis di dokumen lain berbeda, ikuti tabel dan status di dokumen ini. Temuan tidak boleh dibuka ulang tanpa bukti regresi atau temuan baru yang spesifik.

## Prinsip kerja batch

1. Kumpulkan temuan yang saling terkait dalam satu audit alur sebelum mengubah kode.
2. Kelompokkan akar masalah, lalu lakukan perubahan yang kompatibel dalam satu batch kode.
3. Jalankan CI/build/migration validation untuk batch; jangan menganggap commit pertama sebagai rilis final ketika commit terkait masih berjalan.
4. Setelah hasil validasi diketahui, perbarui seluruh arsip sekali dengan status final yang sama.
5. E2E yang belum dapat dilakukan dicatat sebagai pending, bukan alasan menghentikan audit source.
6. Tidak deploy Production/Preview secara parsial. Release dilakukan terkoordinasi setelah seluruh batch siap.

## Temuan dan status

| Area | Temuan / akar masalah | Perbaikan di source | Status |
|---|---|---|---|
| Alur room | Runtime masih memiliki jalur qualification/solo-best yang membuat status pemain membingungkan | Room aktif disederhanakan menjadi ready → shared start → random grid → race; data lama dipertahankan sebagai histori | Selesai di source; migration CI #15/#16 sukses |
| Room realtime | Subscribe private channel bisa terjadi sebelum JWT pemain dipasang | Lounge dan Racing menunggu getSession + realtime.setAuth sebelum subscribe | Selesai di source; kart CI #523 sukses |
| Refresh room | Burst event Realtime dapat memicu snapshot get berulang | Debounce 120ms, satu request aktif, satu trailing refresh, abaikan response room lama | Selesai di source |
| Tombol lounge | Parent overlay memakai pointer-events none tanpa mengaktifkan pointer pada action bar | Action bar dan tombolnya pointer-events auto; tombol keluar tersedia di topbar dan bawah | Selesai di source; CI sebelumnya sukses |
| Pemain finish lebih awal | Redirect Lounge → Racing tetap berjalan ketika attempt pemain sudah selesai | Pemain selesai melihat hasil sementara dan menunggu pemain lain di Lounge | Selesai di source; CI sebelumnya sukses |
| Resume race | Reload halaman saat attempt sudah completed/failed dapat membuka layar balapan yang tidak bisa menjawab lagi | Endpoint mengembalikan attemptFinished; halaman mengarahkan pemain kembali ke Lounge | **Baru diperbaiki pada batch ini; CI menunggu** |
| Hasil dan klasemen | Comparator room dan global tidak identik | Keduanya memakai jumlah benar → skor/BOOST → elapsed → nama pemain | **Baru diselaraskan pada batch ini; CI menunggu** |
| Waktu balapan | Countdown dapat tercampur dalam durasi | Ranking memakai elapsed_ms yang dihitung server; fallback historis memakai created_at secara konsisten | Selesai di source |
| Broadcast status | Start room mengirim room_changed manual sekaligus trigger DB mengirim event yang sama | Broadcast manual duplikat dihapus; trigger tetap sumber invalidasi | Selesai di source; CI #521/#44 sebelumnya sukses |
| Expired room | Room waiting kedaluwarsa dapat tersisa sebagai keanggotaan aktif | Cleanup dijalankan pada current/create dan get mengembalikan room null untuk room kedaluwarsa | Selesai di source |
| Attempt lama yatim | Qualification lama dengan room_id NULL dapat menghalangi room baru | Start room menutup attempt qualification aktif milik anggota; practice aktif tidak disentuh | Selesai di source; Migration CI #16 sukses |
| Leave dan host transfer | Pemain perlu bisa keluar di semua fase; host yang keluar harus digantikan | RPC leave menutup attempt race pemain sebagai failed, menghapus membership, transfer host atau menghapus room terakhir, dan menutup room bila semua attempt selesai | Review SQL source selesai; perlu verifikasi skenario E2E |
| Riwayat | Pembersihan room tidak boleh menghapus attempt | FK attempt.room_id ON DELETE SET NULL; riwayat tetap tersimpan | Diperiksa; tidak ada penghapusan histori |

## Batch kode terbaru

- `f6d0dd2c6084ff159d1076e859005c5315bb78a7` — respons aman untuk attempt race yang sudah selesai saat halaman dimuat ulang.
- `631ef21b817b442c295a610262f80b21e81c1a21` — halaman race mengembalikan pemain selesai ke Lounge.
- `94f3b5f54992615de88e13b74cc548a42259f6b2` — comparator hasil room disamakan dengan leaderboard global.

**Validasi kode batch terbaru: LULUS.** Mini Universe CI run `51455286889` sukses (TypeScript check + production build), dan Supabase Functions CI run `51455286799` sukses (Deno check racing-lobby/racing-game/leaderboard/admin-player-management). Code Archive final sukses: run `51455524347` dan `51455538275` menyelesaikan generate serta upload standalone HTML archive. Migration CI #16 tetap sukses untuk seluruh migration source.

## Batas verifikasi

- CI/build memvalidasi source, bukan interaksi browser dua akun.
- E2E dua akun/perangkat belum tersedia dan tidak diklaim lulus.
- Belum dilakukan pengujian reconnect, visual HP/desktop, dan beban 20–100 pemain.
- Production masih menggunakan RPC/Edge Functions versi lama. Migration dan Edge Functions source terbaru belum diterapkan ke Production.
- Tidak ada Production DB change, Edge Function deploy, Vercel Production deploy, maupun Preview deploy pada batch ini.

## Gerbang penutupan batch

Batch Room/Race baru boleh dinyatakan siap rilis setelah:
1. Mini Universe CI (TypeScript + production build) sukses untuk source batch terbaru.
2. Supabase Functions CI sukses untuk source batch terbaru.
3. Database Migration CI clean reset sukses untuk migration terbaru.
4. Code Archive sukses setelah semua catatan batch diperbarui.
5. Seluruh catatan utama merujuk dokumen ini dan tidak menyisakan checklist lama yang menyatakan pekerjaan yang sama masih terbuka.

E2E tetap dicatat sebagai verifikasi lapangan tertunda. Ia akan ditanyakan kembali saat perangkat/akun tersedia, tetapi tidak menghalangi pekerjaan statis dan dokumentasi lain.



## Temuan baru — pemulihan room dan kendali pengelola (24 Desember 2026)

- Laporan pemain: pesan koneksi room terputus, tidak berhasil keluar/ganti akun; akun aktif adalah role admin.
- Audit source membuktikan Realtime `CHANNEL_ERROR/TIMED_OUT` hanya menandai koneksi dan mempertahankan snapshot terakhir; tidak otomatis menghapus membership. Tombol leave tersedia, tetapi `leaveRoom()` hanya membersihkan UI setelah server sukses.
- `racing-lobby?action=leave` memuat room lalu mensyaratkan pemain masih ada di snapshot membership sebelum memanggil RPC. Jika snapshot client stale / membership sudah hilang, leave dapat ditolak sebelum RPC. Error RPC/network juga membuat UI tetap di room. Penyebab kasus aktual belum pasti tanpa hasil request dan status membership saat kejadian.
- Lounge room tidak punya logout/ganti akun langsung. Logout di /profile atau /admin tidak otomatis menghapus membership akun lama.
- Halaman admin activity belum punya sort/filter/select/delete history atau room console. Recent history dibatasi 40; lobby list hanya 12 room waiting aktif; tidak ada aksi admin force-close.
- Ini **masuk prioritas batch berikutnya**. Rencana lengkap, temuan source, akar masalah sementara, rancangan dan tes: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).
- Urutan: (1) leave idempotent + force-exit/reconnect + ganti akun; (2) room console + force close server-side atomik dengan histori tetap; (3) sort/filter/select/pagination dan kebijakan retensi riwayat. Audit schema/RPC/constraints dahulu; jangan menghapus ledger/hasil atau menambah tabel/layanan tanpa kebutuhan terbukti.
- Status: audit source selesai, implementasi belum dimulai. Tidak ada perubahan runtime, database, Edge Function, atau deployment.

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
- Migration baru: `20261224011035_add_admin_room_management.sql`. Migration belum diterapkan ke Supabase Production; Edge Function belum dideploy. Validasi otomatis source telah dikonfirmasi: Database Migration CI run 51470364244 SUCCESS (clean migration test), Supabase Functions CI run 51470392866 SUCCESS (Deno check). Mini Universe CI untuk beberapa commit UI perantara sempat cancelled karena ada push berikutnya; validasi penuh source terkini lulus pada run 51471999159. Migration tetap belum diterapkan ke Production dan Edge Function belum dideploy.
- E2E wajib: admin vs akun player, force close waiting/starting/racing, race attempt aktif ditutup, membership hilang dari current room, Realtime room refresh, riwayat attempt dan poin tetap ada, serta penutupan berulang bersifat idempotent.
- Sisa pekerjaan berikutnya: kontrol riwayat aktivitas (filter/sort/pagination dan pilihan data), dengan pemisahan data operasional dari hasil attempt/ledger. Penghapusan riwayat skor/poin tetap tidak boleh menjadi aksi massal tanpa kebijakan retensi dan dampak yang jelas.


## 2026-12-24 — Riwayat aktivitas admin: filter dan pagination
- Halaman Rekap & Klasemen kini menyediakan pencarian nama/kode peserta, filter status dan jenis sesi, urutan terbaru/terlama/benar terbanyak, serta pagination 20 baris.
- Edge Function `activity-summary` mengembalikan riwayat terfilter beserta jumlah total dan metadata halaman. Ringkasan aktivitas terbaru tetap terpisah.
- Tidak ada aksi hapus. Attempt, hasil, dan ledger poin dipertahankan sebagai rekam evaluasi. Penghapusan hanya dapat dipertimbangkan setelah kebijakan retensi dan dampak relasi disepakati.
- Perubahan source: UI `29eb9b3`, Edge Function `4a783e8`, CSS `76334cf`, penyempurnaan UI `639169b` dan `b847885`.
- Mini Universe CI run `51470890053` **SUCCESS** (TypeScript check + production build); Supabase Functions CI run `51470829739` **SUCCESS** (Deno check); Code Archive run `51470890151` **SUCCESS**. Database Migration CI run `51470364244` **SUCCESS** untuk migration admin room. E2E browser dua akun/perangkat tetap menunggu. Tidak ada migration apply, Edge Function deploy, atau deploy Preview/Production.


## 2026-12-24 — Perbaikan pemuatan awal Rekap & Klasemen
- Audit ulang source menemukan penanda baris efek React tertulis sebagai karakter literal backslash-n pada baris yang sama. Akibatnya pemanggilan useEffect untuk memuat snapshot awal tidak dieksekusi, walaupun build sebelumnya lulus.
- Diperbaiki agar pemuatan awal memanggil load(0) pada baris kode sebenarnya. Commit: 6ee333175161d03431b9b5c407f4c909d87623c6.
- CI untuk commit koreksi ini belum tersedia pada pemeriksaan terakhir; jangan anggap terverifikasi sampai workflow baru selesai. Code Archive terbaru yang sudah terkonfirmasi adalah run 51470890151 untuk commit b847885. Arsip ulang setelah koreksi dan sinkronisasi dokumen masih perlu dikonfirmasi.
- Tidak ada perubahan database/deploy. E2E tetap menunggu.

- Validasi koreksi commit 6ee3331: Mini Universe CI run 51471428749 SUCCESS (TypeScript check + production build); Code Archive run 51471428678 SUCCESS, artifact 17721830406. E2E browser masih menunggu. Archive ini mencakup source yang dikoreksi; perubahan dokumentasi setelahnya menunggu archive berikutnya.


## 2026-12-24 — Akses ganti akun dari Lounge
- Menambahkan aksi **GANTI AKUN** pada header Lounge, baik saat berada di daftar room maupun di dalam room.
- Jika ada room aktif, aplikasi mencoba menjalankan leave server-side terlebih dahulu. Jika lobby sedang tidak dapat dihubungi, proses sign-out tetap dilanjutkan agar pemain tidak terkunci pada akun tersebut; membership yang gagal dibersihkan bergantung pada expiry room atau pemulihan admin.
- Setelah sign-out berhasil, pemain diarahkan ke /login. Jika sign-out gagal, sesi tetap ada dan UI menampilkan pesan agar pemain mencoba kembali.
- Source commit: 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3.
- Mini Universe CI run 51471999159 **SUCCESS**: TypeScript check dan production build lulus. Code Archive run 51471999039 **SUCCESS**, artifact 17721975337 (source commit 4a95921d24c6b2069f6a3f1dc5ad7ac3e23be5b3; tersedia sampai 24 Maret 2027).
- Belum ada deploy Preview/Production, perubahan database, atau deploy Edge Function. Uji manual ganti akun dan room recovery tetap menunggu.


## 2026-12-24 — Stabilitas koneksi room dan penyederhanaan start
- Audit project Supabase Production menunjukkan status `ACTIVE_HEALTHY`; tidak ada health warning. Log Realtime mencatat penolakan `Unauthorized` pada private topic room, sedangkan beberapa request `racing-lobby` pada waktu lain tetap merespons HTTP 200. Jadi gangguan bukan bukti bahwa seluruh project Supabase sedang down.
- Policy `room members can receive room broadcasts` dan membership diperiksa. Simulasi read policy dengan role `authenticated`, identitas anggota room, dan topic room yang sama menghasilkan `true`. Namun log Realtime tetap mencatat penolakan join pada kejadian historis; klaim JWT/identitas yang dipakai saat kejadian tidak dapat dikorelasikan dari log yang tersedia. Akar penolakan aktual belum boleh dinyatakan selesai.
- Source Lounge tidak lagi memasang token sesi satu kali secara manual ke Realtime. Supabase Auth client mengelola pembaruan token; setiap status `SUBSCRIBED` (termasuk setelah reconnect) memicu satu pengambilan snapshot room dari server agar event yang terlewat tidak membuat tampilan tertinggal. Tidak ada polling periodik atau retry loop buatan.
- Status Realtime kini ditampilkan sebagai TERHUBUNG/MENYAMBUNG. Ketika Realtime bermasalah, pesan UI menjelaskan bahwa aksi SIAP dan KELUAR tetap dapat dicoba karena aksi tersebut memakai request server terpisah.
- Semua pemain tidak lagi diwajibkan menekan SIAP sebelum host memulai. SIAP menjadi penanda opsional; start tetap mensyaratkan host, minimal dua pemain, kapasitas room, dan tidak ada attempt aktif yang bertentangan. Grid dan soal tetap dibuat server-side.
- Migration baru: `20261224011037_make_room_ready_optional.sql`. Database Migration CI run `51473441190` **SUCCESS** (semua migration diterapkan pada Supabase lokal disposable dari database kosong). Migration belum diterapkan ke Production.
- Permintaan lobby dibatasi waktu 12 detik dan sign-out 10 detik agar tombol tidak terkunci selamanya saat request menggantung. Timeout tidak membatalkan proses server yang mungkin sudah berjalan; aksi leave/start tetap aman dicoba ulang karena RPC terkait idempotent.
- Source commits: `b4a0756` (Realtime token/reconnect snapshot + UI readiness), `a093cc2` (migration), `0a13862` (hapus pesan gate lama), `e0ac730` (timeout request).
- Supabase Functions CI run `51473501497` **SUCCESS**. Mini Universe CI run `51473683161`: TypeScript check **SUCCESS**, production build masih berjalan pada saat catatan ini ditulis. Code Archive run `51473683224` **SUCCESS**, artifact `17722171230` untuk source commit `e0ac73026882a3444c24e806eb4cb83902e71d10` (berlaku sampai 24 Maret 2027).
- E2E dua akun/perangkat dan uji langsung tombol SIAP/keluar saat koneksi putus tetap menunggu. Tidak ada deploy Edge Function, migration apply Production, atau deploy Vercel.


### Validasi final batch room — 24 Desember 2026
- Mini Universe CI run 51473683161 **SUCCESS**: TypeScript check dan production build lulus untuk source commit e0ac730.
- Database Migration CI run 51473441190 **SUCCESS**: seluruh migration lulus diterapkan pada database lokal disposable yang kosong.
- Supabase Functions CI run 51473501497 **SUCCESS**: pemeriksaan Edge Function lulus.
- Code Archive run 51473683224 **SUCCESS**, artifact 17722171230 untuk source commit e0ac730 (berlaku sampai 24 Maret 2027). Sinkronisasi arsip terakhir setelah pembaruan dokumen ini akan dijalankan melalui commit source komentar dokumentasi.


## Koreksi audit autentikasi Realtime — 24 Desember 2026
- Pemeriksaan source Supabase JS 2.120.1 menunjukkan SupabaseClient menyediakan accessToken callback dan juga memperbarui Realtime melalui onAuthStateChange/_handleTokenChanged. Memanggil realtime.setAuth(session.access_token) sebelum subscribe merupakan bootstrap yang kompatibel dengan pembaruan token otomatis; tidak tepat menyebut pemanggilan itu otomatis mematikan pembaruan token.
- Log Realtime Production menunjukkan penolakan Unauthorized terakhir yang ditemukan terjadi pada 23 Desember 2026 pukul 23:35 UTC. Log WebSocket terbaru pada 24 Desember 2026 pukul 00:16 UTC mendapat HTTP 101, tetapi HTTP 101 hanya membuktikan handshake WebSocket, bukan keberhasilan otorisasi private topic.
- Source commit 606825a sekarang mengambil sesi, memastikan user id sesuai pemain yang sedang aktif, memasang token dengan realtime.setAuth, lalu membuat dan subscribe channel. SDK tetap menangani pembaruan token berikutnya. Jika sesi tidak ada/tidak cocok, channel tidak dibuat.
- Production migration ledger masih berhenti pada 20261223125137; migration admin-room dan readiness-optional belum diterapkan. Tidak ada perubahan Production pada audit ini.
- Mini Universe CI dan Code Archive untuk commit 606825a sedang berjalan saat catatan ini ditulis. Uji browser dua akun/perangkat tetap menjadi bukti yang diperlukan untuk menyatakan private channel stabil.


## Batch indikator online dan layout Lounge — 24 Desember 2026
Audit akar masalah lengkap: [LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md](LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md).
- Production Vercel aktif masih commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33 (23 Desember 2026 12:52 UTC), sehingga perubahan UI/CSS di main belum tampil pada situs aktif.
- Source sebelumnya menampilkan jumlah membership room sebagai online count dan dot hijau statis. RLS Production hanya memiliki SELECT untuk anggota room, belum ada INSERT Presence.
- Batch A: Presence pada private topic yang sama; track setelah SUBSCRIBED, sync online keys, hitung irisan dengan roster server, tanpa polling/heartbeat.
- Batch B: migration 20261224011039_add_room_presence_tracking_policy.sql menambahkan INSERT policy khusus extension presence untuk anggota room. Belum diterapkan ke Production.
- Batch C: header kembali ke normal flex flow, badge dipindah ke action group, scene tidak lagi tertutup header multi-baris, browser room padding diperbaiki.
- Source: room.tsx 9b2c657; CSS 0506cb1; migration 670bf9b; audit docs 816a208.
- Code Archive run 51475186502 SUCCESS, artifact 17722782630 (source 670bf9b). Database Migration CI 51475186457 dan Mini Universe CI 51475186482 masih berjalan saat catatan ini dibuat.
- Tidak ada Production migration apply/deploy. E2E dua akun/perangkat dan responsive visual test masih pending.


### Koreksi media query akhir — 24 Desember 2026
- Audit pasca-patch menemukan override responsif lama yang masih mengembalikan padding browser 100px dan posisi judul 74px. Sudah diperbaiki pada CSS commit 361b09b.
- Database Migration CI run 51475186457 SUCCESS (seluruh migration berhasil diterapkan pada database lokal kosong, stack lokal dihentikan).
- Mini Universe CI 51475534686 dan Code Archive 51475534420 untuk CSS final sedang berjalan.
- Production masih commit f11ee66; tidak ada apply/deploy Production atau E2E.


### Hasil final batch Lounge online dan layout — 24 Desember 2026
- Mini Universe CI run 51475534686 **SUCCESS** pada source CSS final 361b09b: TypeScript check dan production build.
- Database Migration CI run 51475186457 **SUCCESS**: seluruh migration berhasil diterapkan pada database Supabase lokal kosong; stack disposable dihentikan.
- Code Archive run 51475613557 **SUCCESS**, artifact terbaru 17722652443 untuk main commit 7cfa5fd; ukuran 365,221 byte, berlaku sampai 24 Maret 2027.
- Source final UI: room.tsx 9b2c657, CSS 361b09b, migration Presence 670bf9b. Audit: LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.
- Production Vercel masih commit f11ee66; migration Presence belum diterapkan di Production. Tidak ada deploy. E2E dua akun dan visual mobile/desktop belum dilakukan.


## Audit gap Production dan rekonsiliasi migration — 24 Desember 2026
- Pemeriksaan baca-saja pada Supabase Production `zkafqrtlobkelyaprncx` menunjukkan project ACTIVE_HEALTHY, tetapi skema belum selaras dengan source `main`.
- `start_racing_room` Production masih memuat gate SIAP dan qualification/solo-best. Migration admin-room serta Presence belum diterapkan: tabel `racing_room_admin_events`, fungsi `force_close_racing_room`, dan policy INSERT Presence tidak ditemukan.
- Tabel question cache/assignment sudah ada, tetapi migration ledger Production mencatat versi `20261223124703` dan `20261223125137`, sedangkan source saat ini memakai `20261223130000` dan `20261223140100`. Jangan apply ulang hanya berdasarkan ketidakcocokan nomor versi; rekonsiliasi isi SQL, objek, privilege, dan RLS terlebih dahulu.
- Rilis aman: rekonsiliasi ledger → apply migration yang benar-benar belum ada → deploy Edge Functions yang sesuai → deploy Vercel Production → E2E dua akun/perangkat. Tidak ada tindakan Production pada audit ini.
- Detail bukti dan urutan rilis: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


## Koreksi rekonsiliasi migration question-cache — 24 Desember 2026
- Pemeriksaan membandingkan `statements` yang tersimpan pada `supabase_migrations.schema_migrations` Production dengan isi file source. Kedua migration cocok byte-for-byte (`exactMatch=true`), termasuk seluruh SQL dan privilege.
- Karena itu, ketidaksamaan sebelumnya hanya pada timestamp/nama file, bukan isi migration. Dua file source telah diganti nama tanpa mengubah SQL agar cocok dengan ledger Production: `20261223124703_universe_question_sync_cache.sql` dan `20261223125137_universe_game_question_assignments.sql`.
- Kedua migration tersebut bukan gap dan tidak perlu dijalankan ulang. Setelah penyelarasan nama, gap migration aktual yang tersisa adalah `20261224011034_unify_room_gameplay_without_qualification.sql`, `20261224011035_add_admin_room_management.sql`, `20261224011037_make_room_ready_optional.sql`, dan `20261224011039_add_room_presence_tracking_policy.sql`.
- Production tidak diubah. Database Migration CI `51476736155`, Mini Universe CI `51476736211`, dan Code Archive `51476736057` dipicu untuk commit penyelarasan; hasil masih menunggu.


## Rilis Production selesai — 24 Desember 2026
- Empat migration diterapkan berurutan ke Supabase Production dengan versi ledger aktual 20261224011034, 20261224011035, 20261224011037, 20261224011039.
- File migration source diganti nama agar timestamp sama dengan ledger; SQL tidak diubah. Question cache/assignment tetap pada versi ledger asli 20261223124703 dan 20261223125137.
- Verifikasi DB: Presence INSERT policy ditemukan; force_close_racing_room tersedia; start_racing_room tidak memiliki gate ready/qualification dan tetap menjaga minimal dua pemain.
- Edge Functions Production ACTIVE dan source sama persis: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh READY pada commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e; enam route diperiksa HTTP 200.
- CI migration run 51476736155 SUCCESS; Mini Universe CI run 51476736211 SUCCESS; Code Archive run 51476832674 SUCCESS (artifact 17723726246).
- E2E dua akun dan visual desktop/mobile belum dilakukan; rilis tidak ditahan untuk itu. Lihat [audit rilis](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.
