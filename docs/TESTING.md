## Batch #112 — Snow Course & Memory Render Fix
- [x] Serpentine: soal, gerak, batas, tabrakan, pertumbuhan, skor, kontras ular-jalur salju, pegunungan/pinus 3D, grid es, dekorasi di luar petak permainan.
- [x] Memory: deck 16 kartu/8 pasangan, matching, timer, restart cleanup, deck tersedia sebelum `init()`, renderer clear color, error overlay WebGL/CDN, raycaster dan animasi ubin.
- [x] Tes terdaftar dalam `npm run test:games`.
- [ ] Browser visual/WebGL desktop dan HP tetap pending; jangan klaim sebagai lulus hanya dari tes kode.
- [x] PR CI #51938938390 SUCCESS: 281/281 game/regression tests, 4/4 Content Pack tests, validator, TypeScript dan Production build.
- [x] Main CI #51939056527 SUCCESS dengan gerbang yang sama.
- [x] Vercel Production `dpl_4rddTGJz8NyxuKtX5z6FsAzDi8B3` READY; alias `https://mini-universe.vercel.app`.
- [x] Code Archive #51939221073 SUCCESS; artifact `17907754056`, SHA-256 `9baa2216930466ee2a483f7f4129a57e25fb38f7d6cfdd388da882711e1bb1b2`.
- [x] Code Archive untuk commit merge dan arsip final sesudah pembaruan dokumen dicatat melalui workflow di bawah.
- Detail: [laporan Batch #112](BATCH_112_SNOW_AND_MEMORY_FIX_2026-12-26.md).

## Batch #111 — Visual refresh Serpentine dan Tantangan Ingatan 3D
- [x] Serpentine: soal, pilihan, gerak, batas, tabrakan, pertumbuhan, skor, karakter kepala/mata/lidah, tubuh bersegmen, apel, pedestal, marker, dan local-only.
- [x] Tantangan Ingatan: deck 8 pasangan, aritmetika, shuffle, matching, timer, mismatch timer cleanup, Three.js renderer, BoxGeometry, CanvasTexture, raycaster, pointer interaction, animasi reveal, dan local-only.
- [x] Kedua test terdaftar di `npm run test:games`.
- [ ] Browser visual/WebGL smoke test desktop dan HP masih pending; tidak diklaim lulus.
- [x] PR CI #51936557707 dan Main CI #51936665904 SUCCESS: 279/279 game/regression tests, 4/4 Content Pack tests, validator, TypeScript, Production build.
- [x] Vercel Production deployment `dpl_8vQZnJuZtWzVTiVziU7sXG5cwQMY` READY.
- [x] Code Archive #51936747926 SUCCESS; artifact `17908091122`, SHA-256 `c5654001096fa1c0d5ab96ece99e90f4c58b1446735a83c8d339a40c2664e90f`. Arsip final setelah update catatan batch dibuat otomatis.
- Detail: [laporan Batch #111](3D_VISUAL_REFRESH_2026-12-26.md).

## Tarik Tambang 3D — Batch #110
- [x] Unit tests bank soal, aritmetika, pilihan unik, state ronde, rebutan, validasi tim, jawaban benar/salah, kesempatan mencuri, perpindahan tali, dan kondisi menang.
- [x] Integration source test katalog, renderer Three.js, kontrol sentuh/keyboard, dan ketiadaan backend calls.
- [ ] Browser smoke test visual desktop/HP, WebGL, dan interaksi dua tim satu perangkat.
- [ ] E2E lintas perangkat tidak termasuk cakupan game local-only.
- [x] PR CI #51933344568 SUCCESS; Main CI #51933467824 SUCCESS: 277/277 tests, Content Pack validation, TypeScript, dan Production build.
- [x] Vercel Production deployment `dpl_ZXZQEvY5uV1NWeSRNY97d6H1dXzB` READY.
- [x] Code Archive run #51933467818 SUCCESS; artifact `17906571272`, SHA-256 `ba7b3a9751c4b08161fa60c99aa8536be164f59acfaffd98a1703a2d9794175e`.


Detail: [laporan Tarik Tambang 3D](TARIK_TAMBANG_3D_2026-12-26.md).

## Serpentine 3D — Batch #109
- [x] Regression test logika soal, aritmetika, pilihan jawaban, gerak, batas arena, tabrakan, pertumbuhan, dan skor lokal ditambahkan ke `test:games`.
- [x] CI PR #51932109520 SUCCESS dan Main CI #51932232066 SUCCESS: 269/269 game/regression tests, Content Pack tests/validation, TypeScript check, dan Production build.
- [ ] Browser smoke test visual pada desktop dan HP/WebGL nyata.
- [ ] E2E dua pemain/perangkat tidak berlaku untuk mode solo local-only.

Detail: [laporan Serpentine 3D](SERPENTINE_3D_2026-12-26.md).

# Strategi Pengujian — status Production dan verifikasi lanjutan

Sumber status: [Batch Room/Race](BATCH_REPAIR_STATUS_2026-12-24.md) dan [Audit Rilis Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).

## Validasi yang sudah lulus

- [x] Mini Universe CI: TypeScript check dan production build SUCCESS.
- [x] Database Migration CI: seluruh migration berhasil diterapkan pada disposable local Supabase database kosong.
- [x] Supabase Functions CI: Deno check Edge Functions SUCCESS.
- [x] Supabase Production: 30/30 migration source cocok dengan ledger; objek room/admin/Presence terverifikasi.
- [x] Edge Functions Production: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10 ACTIVE dan source cocok persis.
- [x] Vercel Production deployment `dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh` READY; route utama yang diperiksa memberi HTTP 200.
- [x] Auth guard smoke test: GET `/admin/rooms` tanpa sesi menampilkan login, bukan dashboard admin. Ini bukan login valid.
- [x] Code Archive workflow aktif pada setiap push ke `main`; artefak untuk commit terbaru diperiksa melalui [riwayat workflow](https://github.com/heins14/grisan-universe/actions/workflows/code-archive.yml).

## Arsitektur data terbagi — 24 Desember 2026

- [x] Domain akun/profil/room/season/ledger dibedakan dari konten statis, state sesi browser, dan event Realtime.
- [x] Kontrak ContentPack JSON berversi dan prinsip pengolahan offline terdokumentasi.
- [ ] Validator schema: ID unik/stabil, versi schema, referensi aset, dan validitas isi paket.
- [ ] Uji fallback saat paket lokal hilang/tidak kompatibel; game lokal tidak boleh membuat query berulang.
- [ ] Uji bahwa tool pengolah konten berjalan tanpa kredensial Supabase dan hanya menghasilkan file JSON tervalidasi.

Detail: [Arsitektur Data Terbagi](UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).

## Baseline platform multi-game — 24 Desember 2026

- [x] Inventaris game dan kontrak arsitektur HTML-first terdokumentasi.
- [x] Katalog menandai `playMode`, `launchMode`, dan `resultPolicy` untuk setiap game aktif.
- [x] Kontrak Map Pack modular ditetapkan untuk peta statis yang dapat diperluas melalui chunk/area lokal.
- [ ] Implementasi runtime Map Pack dan adapter peluncuran room.
- [ ] Audit/migration policy Broadcast send terbatas untuk anggota room; clean migration dan uji otorisasi dua akun wajib.
- [ ] E2E Misi Pulau dua akun: host launch, giliran, event duplikat/lama, reconnect, host disconnect, hasil akhir idempoten.
- [ ] Verifikasi anggaran Realtime dengan pengukuran; Broadcast ephemeral tidak membuat row database bila persistence tidak diaktifkan, tetapi tetap memakai kuota Realtime.

Detail: [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md) dan [Inventaris Game](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).

## Validasi source UX Lounge — 24 Desember 2026

- [x] Identitas akun aktif memakai `game_profiles.username` dan `display_name` yang sudah dibaca saat inisialisasi Lounge.
- [x] Portal Lounge mengambil seluruh game aktif dari katalog `app/games/catalog.ts`, bukan daftar duplikat.
- [x] Hall of Fame memakai mode `overall` (ledger poin) dan `racing` (attempt balapan selesai); tidak ada skor browser yang dipercaya.
- [x] Browser room tidak lagi memakai nested scroll container.
- [x] Mini Universe CI run `51483317613` SUCCESS: TypeScript check + production build, termasuk koreksi placeholder akun.
- [x] Code Archive run `51483601729` SUCCESS untuk HEAD dokumentasi `e291dc71bd1a434c2318301de1a6d2ac25d43fb0`; artifact `17725319180` (378,181 bytes), berlaku sampai 24 Maret 2027.
- [x] Vercel Production deployment `dpl_H9cRpPWdu64ZHKskGG81q3mheMsp` READY dari main runtime commit `fb6c262b9aa6febed529aa215a5c5497e3e60d4b`.
- [x] HTTP smoke test `/lounge`, `/games`, `/leaderboard`: 200 OK; SSR Lounge memuat markup akun aktif dan portal game. Nilai nama akun di SSR masih placeholder sebelum client mengambil profil; identitas aktual diisi dari sesi Supabase saat hydration.

## Verifikasi browser yang masih menunggu

- [ ] Dua akun: create/join → SIAP opsional → host mulai → countdown bersama.
- [ ] Lima soal → BOOST → finish → hasil room, poin, leaderboard dan riwayat.
- [ ] Pemain yang selesai lebih awal tetap dapat menunggu hasil pemain lain di Lounge.
- [ ] Reload saat race aktif dapat melanjutkan attempt aktif; reload setelah attempt selesai kembali ke Lounge.
- [ ] Leave pada fase waiting/racing, host transfer, room terakhir terhapus, dan pemain dapat join room lain.
- [ ] Reconnect Realtime room dan kart; status online mengikuti Presence.
- [ ] Admin force-close waiting/starting/racing; attempt aktif ditutup, histori/ledger tetap utuh, dan aksi berulang aman.
- [ ] Regresi visual dan kontrol sentuh HP/desktop.
- [ ] Uji kapasitas bertahap sampai target awal 20–100 pemain.

## Aturan hasil uji

CI/build/migration reset memvalidasi source dan skema, bukan gameplay browser. Jangan menyatakan E2E lulus tanpa hasil nyata. Selama menunggu perangkat/akun, lanjutkan audit statis, perbaikan terbukti, CI, dokumentasi, dan arsip. Tidak perlu membuat Preview deployment untuk pemeriksaan ini.

---

## Audit konsistensi ledger poin — 24 Desember 2026

- [x] Daftar peserta: ledger dibaca per 1.000 baris sampai habis.
- [x] Profil: seluruh ledger dibaca bertahap; riwayat tampilan dibatasi pada 12 item terbaru.
- [x] Rekap aktivitas: ledger dan riwayat balapan dibaca bertahap tanpa batas buatan 20.000/5.000 baris.
- [x] Mini Universe CI `51461359260` sukses (TypeScript + production build).
- [x] Supabase Functions CI `51461353094` sukses (Deno check seluruh Edge Functions).
- [x] Code Archive `51461499895` sukses setelah arsip diperbarui.
- [ ] Browser E2E, HP/desktop, dan beban belum diuji.
- [x] Audit source Dikejar Macan dan Charlie Sirkus 3D: skor/hasil lokal di browser; tidak ditemukan submit ke server/Supabase.
- [ ] Game HTML belum mengirim hasil ke ledger/riwayat/leaderboard; tidak ada sesi/validator server, sehingga jangan menerima skor browser sebagai poin.


## Audit alur pendukung — 24 Desember 2026

- [x] Audit statis akses admin, pengelolaan pemain, rekap aktivitas, leaderboard Lounge, bank soal, katalog Hub Game, dan dua game HTML.
- [x] Konfirmasi bahwa assignment paket soal belum dibaca runtime dan game HTML belum memiliki submit hasil server.
- [x] Identifikasi query profil/kelas yang belum dipaginasi pada admin activity, daftar peserta, reset massal, dan leaderboard.
- [ ] Perbaiki paginasi profil/kelas secara kolektif pada satu batch kode.
- [ ] Sambungkan assignment paket ke runtime server dengan kunci jawaban tetap privat.
- [x] Tetapkan keputusan sementara: game HTML tetap standalone; tidak ada patch client-only untuk menulis skor.
- [ ] Jika integrasi dilanjutkan, audit reuse endpoint/RPC yang ada untuk membuat sesi dan validasi server sebelum menerima satu ringkasan hasil.
- [ ] E2E browser dua akun/perangkat, reconnect, visual HP/desktop, dan beban 20–100 pemain.

Detail: [Audit Terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md). Audit statis bukan bukti E2E. Tidak ada deploy Production/Preview pada audit ini.


## Validasi batch paginasi profil/kelas — 24 Desember 2026

- [x] Paginasi profil/kelas di admin activity, daftar pemain/kelas, reset PIN massal, dan leaderboard memakai halaman 1.000 baris serta urutan stabil.
- [x] Mini Universe CI run 51462469809 SUCCESS (TypeScript check + production build).
- [x] Supabase Functions CI run 51462469871 SUCCESS (Deno check seluruh Edge Functions).
- [x] Code Archive run 51462469892 SUCCESS; artifact ID 17716734281.
- [ ] Integrasi assignment paket soal ke runtime server.
- [ ] Kontrak sesi dan validasi hasil game HTML.
- [ ] Browser E2E dua akun/perangkat, reconnect, HP/desktop, dan beban 20–100 pemain.

Detail: [UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md). Tidak ada migration atau deployment Production/Preview.


## Audit hasil game HTML — 24 Desember 2026

- [x] Periksa `public/games/dikejar-macan.html`: QUIZ_DATA, evaluasi jawaban, skor, koin, dan layar hasil berjalan lokal.
- [x] Periksa `public/games/sirkus-3d.html`: QUIZ_DATA, evaluasi jawaban, skor, koin, dan layar hasil berjalan lokal.
- [x] Periksa Hub `/games`: kedua game dinyatakan belum masuk ke riwayat/leaderboard.
- [x] Tidak ditemukan submit hasil ke server, Supabase client, atau kontrak sesi server pada kedua HTML.
- [x] Keputusan: tidak membuat insert client-only ke ledger dan tidak memberi poin dari payload browser.
- [ ] Jika dibutuhkan, rancang sesi/validasi server dengan reuse infrastruktur yang sudah ada; kirim ringkasan akhir saja.

Tidak ada perubahan runtime, schema, database, Edge Function, atau deployment pada audit ini.


## Ketergantungan integrasi bank soal — 24 Desember 2026

- [x] Memeriksa cache privat, tabel assignment, aksi admin, dan kontrak URL yang dipanggil Grisan.
- [x] Memeriksa recursive tree branch main repositori CBT rekanan; endpoint app/api/integrations/grisan/questions/route.ts dan alternatif yang cocok belum ditemukan.
- [x] Menetapkan fallback: Grisan Circuit tetap memakai generator soal server; tidak menebak format payload atau memberi akses DB lintas proyek yang terlalu luas.
- [ ] Menyediakan endpoint read-only resmi di CBT rekanan atau menyepakati format snapshot aman.
- [ ] Setelah sumber tersedia, validasi payload, filter tipe soal yang didukung, dan aktifkan assignment di runtime.

Koneksi repo rekanan saat ini read-only. Tidak ada perubahan pada repo rekanan, database, atau deployment.



## Pengujian batch berikutnya — recovery room dan admin

- [ ] Leave idempotent ketika membership masih ada, sudah hilang, room dihapus, dan request timeout.
- [ ] Realtime disconnect / reconnect: snapshot valid dipertahankan; pemain dapat keluar tanpa reload.
- [ ] Ganti akun dari room: channel dibersihkan, logout terjadi, akun baru tidak mewarisi membership akun lama.
- [ ] Admin force close pada waiting/starting/racing/finished; join/start ditolak sesudah close; attempt dan ledger historis tetap utuh.
- [ ] Admin room list/detail sort/filter dan riwayat sort/filter/select/pagination/bulk action diuji lintas halaman.
- [ ] Dua akun/perangkat dan HP/desktop; jangan klaim lulus sebelum tes nyata.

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


## 2026-12-24 — Riwayat aktivitas admin
- [x] Source menyediakan pencarian nama/kode peserta, filter status dan jenis attempt, urutan terbaru/terlama/benar terbanyak, dan pagination 20 data.
- [x] Endpoint mengirim total hasil dan halaman aktif; ringkasan terbaru tidak ikut berubah oleh filter.
- [x] Tidak ada aksi hapus terhadap attempt maupun ledger poin.
- [x] Mini Universe CI run `51470890053` SUCCESS (TypeScript check + production build).
- [x] Supabase Functions CI run `51470829739` SUCCESS (Deno check).
- [x] Code Archive run `51470890151` SUCCESS; archive berhasil dibuat dari commit source terbaru saat workflow berjalan.
- [ ] Uji browser filter, pencarian, sort, pagination, lintas halaman, dan sesi admin/player.
- [ ] E2E room recovery/force close dua akun/perangkat.

Catatan: validasi source/CI bukan bukti E2E. Tidak ada deployment Production/Preview.


## Koreksi pemuatan awal admin activity — 24 Desember 2026
- [x] Audit menemukan dan memperbaiki baris efek pemuatan awal yang sebelumnya berisi karakter literal backslash-n.
- [ ] CI TypeScript + production build untuk commit 6ee3331.
- [ ] Code Archive yang mencakup koreksi ini.
- [ ] Uji browser awal /admin/activity: data harus dimuat otomatis tanpa klik Segarkan.

- [x] Mini Universe CI run 51471428749 SUCCESS: TypeScript check + production build untuk commit 6ee3331.
- [x] Code Archive run 51471428678 SUCCESS, artifact 17721830406 (source commit 6ee3331).


## Ganti akun dari Lounge — 24 Desember 2026
- [x] Tombol GANTI AKUN tersedia pada header daftar room dan room aktif.
- [x] Leave server-side dicoba sebelum sign-out; gangguan lobby tidak memblokir perpindahan akun.
- [x] Mini Universe CI run 51471999159 SUCCESS: TypeScript check + production build.
- [x] Code Archive run 51471999039 SUCCESS; artifact 17721975337 (source commit 4a95921).
- [ ] Uji browser/manual ganti akun saat room normal dan saat koneksi lobby gagal.
- [ ] Pastikan membership yang tertinggal saat outage dapat dipulihkan melalui expiry/admin room console.
- Tidak ada deployment Preview/Production atau perubahan database.


## Koneksi room dan start sederhana — 24 Desember 2026
- [x] Supabase project status ACTIVE_HEALTHY; pemeriksaan health tidak menunjukkan warning.
- [x] Simulasi policy private room dengan role authenticated, membership yang benar, dan topic room menghasilkan true.
- [x] Source mengandalkan Supabase Auth untuk sinkronisasi token Realtime; tidak ada setAuth token satu kali dari room component.
- [x] Status SUBSCRIBED mengambil snapshot room server-side sekali; tidak ada polling berkala.
- [x] Tombol SIAP menjadi penanda opsional; host dapat memulai jika minimal dua pemain tersedia.
- [x] Timeout request lobby 12 detik dan sign-out 10 detik.
- [x] Database Migration CI run 51473441190 SUCCESS (migrasi dari database lokal kosong).
- [x] Supabase Functions CI run 51473501497 SUCCESS.
- [x] Mini Universe CI run 51473683161 TypeScript check SUCCESS; production build masih berjalan saat catatan ini ditulis.
- [x] Code Archive run 51473683224 SUCCESS; artifact 17722171230.
- [ ] Uji browser dua akun/perangkat dan kondisi jaringan terputus/pulih.
- [ ] Verifikasi log private Realtime pada sesi browser baru untuk memastikan join authorization berjalan dengan identitas yang benar.
- Tidak ada deploy Edge Function, migration apply Production, Preview, atau Production.


### Hasil akhir CI — 24 Desember 2026
- [x] Mini Universe CI 51473683161 — TypeScript check SUCCESS, production build SUCCESS.
- [x] Database Migration CI 51473441190 — SUCCESS, seluruh migration dari database kosong.
- [x] Supabase Functions CI 51473501497 — SUCCESS.
- [x] Code Archive 51473683224 — SUCCESS, artifact 17722171230.
- [ ] E2E dua akun/perangkat, reconnect, SIAP opsional, start, leave, dan ganti akun saat jaringan terganggu.


### Realtime auth bootstrap — 24 Desember 2026
- [x] Source memvalidasi session user id terhadap pemain aktif sebelum subscribe.
- [x] Source memasang JWT pemain dengan realtime.setAuth() sebelum subscribe.
- [x] Pembaruan token setelah bootstrap tetap dikelola Supabase Auth SDK.
- [ ] Pastikan private channel benar-benar menerima status SUBSCRIBED pada browser nyata. HTTP 101 hanya handshake WebSocket.
- [ ] Uji dua akun/perangkat dan reconnect.
- Production migration ledger belum sampai migration terbaru; tidak ada deploy.


### Batch indikator online dan layout Lounge — 24 Desember 2026
- [x] Static audit menemukan badge lama menghitung membership, bukan online presence.
- [x] Static audit menemukan RLS INSERT Presence belum tersedia.
- [x] Source menambahkan Presence tracking hanya setelah SUBSCRIBED dan menggunakan sync; tidak ada polling.
- [x] Source layout memindahkan header ke normal flow dan menghindari overlay pada scene.
- [ ] Database Migration CI 51475186457.
- [ ] Mini Universe CI 51475186482.
- [ ] Setelah migration dan deploy pada gerbang rilis, uji dua akun: count online, leave, reconnect, dan desktop/mobile.
- Catatan: Production deployment masih commit f11ee66; tidak ada perubahan Production dalam batch ini.


### Hasil verifikasi final Lounge online/layout — 24 Desember 2026
- [x] Mini Universe CI 51475534686 — TypeScript check SUCCESS, production build SUCCESS (source CSS 361b09b).
- [x] Database Migration CI 51475186457 — SUCCESS, seluruh migration clean database.
- [x] Code Archive 51475613557 — SUCCESS, artifact 17722652443 untuk main 7cfa5fd.
- [ ] E2E dua akun: join, leave, reconnect, presence count.
- [ ] Uji visual pada desktop dan mobile setelah deploy di gerbang rilis.
- Production belum diubah.


## Pemeriksaan Production baca-saja — 24 Desember 2026
- [x] Project Supabase Production `zkafqrtlobkelyaprncx` ACTIVE_HEALTHY.
- [x] Migration ledger dan objek question cache/assignment diperiksa; versi ledger tidak identik dengan nama file source.
- [x] `start_racing_room` Production masih memakai gate SIAP dan qualification lama.
- [x] Admin room force-close dan policy INSERT Presence belum tersedia di Production.
- [ ] Rekonsiliasi migration history sebelum apply; setelah persetujuan, apply database → deploy Edge Functions → deploy Vercel Production.
- [ ] E2E dua akun/perangkat dan visual desktop/mobile.
- Detail: [Audit Rekonsiliasi Supabase Production](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md). Pemeriksaan ini baca-saja; tidak ada perubahan Production.


### Koreksi migration ledger — 24 Desember 2026
- [x] Dua migration question-cache/assignment cocok byte-for-byte dengan ledger Production; nama file source sudah diselaraskan tanpa perubahan SQL.
- [ ] Empat migration room/admin/Presence tetap menunggu gerbang rilis.
- [ ] Migration CI untuk rename dan clean reset masih berjalan pada run `51476736155`.


## Rilis Production — hasil verifikasi 24 Desember 2026
- [x] Supabase Production menerima empat migration terbaru; start_racing_room tanpa gate SIAP/qualification, minimal dua pemain tetap diwajibkan, force-close function tersedia, dan Presence INSERT policy tersedia.
- [x] Empat Edge Functions Production ACTIVE dan file terpasang cocok persis dengan source: racing-lobby v7, racing-game v13, leaderboard v9, admin-player-management v10.
- [x] Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh READY, commit 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- [x] HTTP 200: /, /login, /games, /leaderboard, /admin/rooms, /lounge.
- [ ] E2E dua akun/perangkat: room join/leave, presence count, SIAP opsional, host start, countdown, lima soal, BOOST, finish, klasemen, admin force-close.
- [ ] Visual desktop/mobile dan interaksi browser terautentikasi.
- Build/HTTP/DB verification tidak disamakan dengan E2E. Detail: [PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md](PRODUCTION_RELEASE_GAP_AUDIT_2026-12-24.md).


### Pembaruan final sinkronisasi rilis — 24 Desember 2026
- HEAD main untuk rilis: 8a8cde8a9042dcabde5e4951afdec2bdb0b79c0e.
- Vercel Production deployment dpl_7qq5i4gD6HWXR8QYhNvPBxa6JsXh berstatus READY dan menggunakan alias grisan-universe-heins14-6684.vercel.app.
- Code Archive run 51480406250 SUCCESS, artifact 17723879395 (371,277 byte), berlaku sampai 24 Maret 2027.
- Database Migration CI 51480235129 SUCCESS; Mini Universe CI 51480235141 SUCCESS.


## Smoke test auth guard Production — 24 Desember 2026
- [x] GET /admin/rooms tanpa sesi menampilkan halaman login, bukan konten konsol admin.
- [x] Halaman login merender field kode pemain, password/PIN, dan tombol submit.
- [x] Route publik /, /login, /games, /leaderboard, /admin/rooms, /lounge merespons HTTP 200.
- [ ] Uji login valid dan interaksi dashboard membutuhkan sesi akun uji; tidak diklaim lulus dari smoke test anonim.


## UX Lounge dan audit integrasi Hub — 24 Desember 2026
- [ ] Mini Universe CI untuk Lounge playful refresh dan TypeScript/build.
- [ ] HTTP smoke /lounge, /games, /leaderboard setelah Production deploy.
- [ ] Pemeriksaan visual desktop: Hall of Fame tampil di kolom kanan dan proporsional.
- [ ] Pemeriksaan visual mobile: layout satu kolom, dropdown dan pagination mudah disentuh.
- [ ] Sinkronisasi paket CBT, assignment per game, sesi server, validasi jawaban, event ledger, dan verifikasi Hall of Fame belum selesai; jangan tandai sebagai lulus.
- Catatan DB read-only: 0 paket aktif, 0 soal aktif, 0 assignment; 2 event ledger keduanya grisan_racing.


## Verifikasi rilis UX Lounge — 24 Desember 2026
- Mini Universe CI run 51486069602 SUCCESS: TypeScript check dan production build.
- Code Archive run 51486069568 SUCCESS; artifact 17727216578 (381,587 byte), source commit c02d5c7353922ca2fdb3c1b4c0d1c9442867ff60, berlaku sampai 24 Maret 2027.
- Vercel Production deployment dpl_BEP7EcBwFgTeoaQ7GAf5j4yiWVvC READY, alias grisan-universe-heins14-6684.vercel.app, source commit c02d5c7353922ca2fdb3c1b4c0d1c9442867ff60.
- Build logs mengonfirmasi kompilasi, TypeScript, static generation, dan finalisasi route selesai. HTTP smoke dari runtime ini tidak dapat dilakukan; login/E2E dan pemeriksaan visual perangkat nyata tetap belum diverifikasi.
- Rilis ini hanya mengubah UX Lounge; tidak ada perubahan Supabase Production. Status integrasi Hub Game tetap sebagaimana audit data: paket/soal/assignment kosong dan skor HTML belum masuk ledger.


## Season Hall of Fame — 24 Desember 2026
- Ditambahkan `universe_seasons` dengan satu season aktif; season lama diarsipkan, bukan dihapus. Season 1 dibentuk sebagai wadah untuk seluruh poin dan attempt historis yang sudah ada.
- `player_point_events` dan `racing_attempts` kini memiliki `season_id`. Trigger database otomatis memasang season aktif pada attempt baru dan event baru; event reward Grisan Racing mewarisi season dari attempt asal.
- Fungsi `leaderboard` hanya menghitung poin dan hasil balapan pada season aktif, serta mengirim nama season kepada Hall of Fame.
- Admin > Hall of Fame & Season menyediakan riwayat season, ringkasan peserta/poin/game selesai, dan aksi dua tahap untuk memulai season baru. Memulai season baru mengarsipkan season berjalan dan memulai klasemen baru tanpa menghapus histori.
- Fungsi admin memvalidasi peran admin sebelum membaca/memulai season; RPC database juga memvalidasi `auth.uid()` dan mengunci rotasi season agar hanya ada satu season aktif.
- Migration Production tercatat `20261224015819_add_universe_seasons_and_season_scoped_points`. Pemeriksaan read-only: tepat 1 season aktif, 0 event tanpa season, 0 attempt tanpa season. Belum ada season arsip karena ini season awal.
- Edge Functions aktif: `leaderboard` v10 dan `admin-player-management` v12.
- Belum ada E2E login admin untuk memulai season kedua atau pengujian end-to-end hasil season setelah rotasi; tidak mengklaim itu lulus.


## Penguatan akses Season — 24 Desember 2026
- RPC rotasi season diperketat pada migration `20261224020100_restrict_season_rotation_to_service_role`: hanya `service_role` yang dapat mengeksekusi SECURITY DEFINER RPC. Edge Function memverifikasi role admin dan mengirim ID admin sebagai argumen; database memeriksa ulang ID tersebut terhadap `game_profiles`.
- Supabase security lint setelah perubahan tidak lagi melaporkan SECURITY DEFINER season RPC yang dapat dipanggil role authenticated. Satu peringatan lama yang tidak terkait tetap ada: Leaked Password Protection Auth belum diaktifkan.
- Edge Function `admin-player-management` aktif v13; `leaderboard` aktif v10.


## Rilis Season Hall of Fame — 24 Desember 2026
- Vercel Production deployment `dpl_Dv84PmMZakgMx5DBwqZu5mNo8HNC` READY pada alias `grisan-universe-heins14-6684.vercel.app`, source `efe3a7e2a2428148eba720a774e01769ed816265`.
- Build Production: kompilasi Next.js sukses, TypeScript selesai tanpa error, static page generation selesai, seluruh route app berhasil difinalisasi.
- Supabase migration season: `20261224015819_add_universe_seasons_and_season_scoped_points` dan `20261224020100_restrict_season_rotation_to_service_role` tercatat.
- Edge Functions aktif: `leaderboard` v10 dan `admin-player-management` v13. Supabase Functions CI run `51487590206` SUCCESS. Frontend Mini Universe CI sempat dibatalkan oleh antrean push berturut-turut; validasi TypeScript + production build tetap sukses melalui Vercel build.
- Pemeriksaan DB: satu Season 1 aktif; 2 event poin dan 17 attempt historis sudah memiliki season_id; tidak ada event atau attempt tanpa season. RPC rotasi hanya dapat dipanggil service_role (anon/authenticated ditolak).
- Security linter: peringatan SECURITY DEFINER season RPC sudah tidak muncul. Peringatan tersisa yang tidak terkait fitur season: Leaked Password Protection Auth belum aktif.
- E2E login admin untuk membuat Season 2 dan verifikasi permainan → ledger → Hall of Fame setelah rotasi belum dijalankan karena tidak tersedia sesi akun penguji; jangan dianggap lulus.


## Bank soal mini-game dasar — 24 Desember 2026
- Memperbarui lima soal pada Dikejar Macan dan lima soal pada Charlie Sirkus 3D agar konsisten dengan materi awal: perkalian dan pembagian dasar, bilangan pengali/pembagi 1–10, hasil maksimal 100.
- Setiap game berisi campuran tiga soal perkalian dan dua soal pembagian. Teks pilihan, indeks jawaban benar, dan penjelasan diselaraskan; mekanik runner, ring/obstacle, skor lokal, serta alur finish tidak diubah.
- Commit source: Dikejar Macan `325b2cc761d9324bd290ffbe00990dc0b76eeb4a`; Charlie Sirkus 3D `4d5052ed71ebe763a9f03e2b12077331c0a10f08`.
- Batasan tetap: skor dua game masih lokal di browser dan belum menjadi poin resmi/riwayat Hall of Fame. Jangan mengirim skor browser ke ledger; integrasi menunggu sesi soal dan validasi server.
- Verifikasi browser gameplay belum dilakukan. Perubahan konten soal tidak membuktikan E2E, visual, atau integrasi poin.


## Verifikasi rilis mini-game — 24 Desember 2026
- Vercel Production deployment `dpl_42PopDHvaVKSBivgXWESyvRnJL53` READY, alias utama `https://grisan-universe-heins14-6684.vercel.app`, source commit `b66cb58f1051226e2cfa941573b5fa7fc501f43a`. Build Next.js selesai dalam 23 detik; kompilasi dan TypeScript berhasil.
- Mini Universe CI run `51488755243` SUCCESS (TypeScript check + production build) pada source runtime `4d5052ed71ebe763a9f03e2b12077331c0a10f08`.
- Code Archive run `51488810458` SUCCESS untuk commit `b66cb58f1051226e2cfa941573b5fa7fc501f43a`; artifact `17727982960` (391,067 bytes).
- Pemeriksaan statis kedua bank soal: masing-masing 5 soal, 4 pilihan per soal, 5 indeks jawaban dalam rentang 0–3, 5 penjelasan; campuran perkalian/pembagian dasar dan seluruh hasil benar tidak melebihi 100.
- Pengujian gameplay browser, kontrol, animasi, dan alur submit poin belum dilakukan. Skor HTML tetap bukan poin resmi Hall of Fame.


## 24 Desember 2026 — Fondasi integrasi game Universe dinamis
- Menambahkan registry data-driven `universe_games` dan sesi privat `universe_game_sessions`; dua game awal didaftarkan melalui bank soal server.
- Menambahkan Edge Function generik `universe-games` v1 (JWT wajib): `catalog`, `start`, `check`, `complete`. Jawaban diperiksa dari snapshot server; satu submit akhir menghitung ulang skor dan memberi poin ke ledger season aktif. Aksi `check` tidak menulis row jawaban berulang.
- RPC `complete_universe_game_session` hanya dapat dieksekusi service_role, mengunci sesi, dan membuat ledger reference unik agar submit ulang tidak menggandakan poin.
- Edge Function `admin-player-management` v14 mendapat aksi admin `game-list` dan `game-save`; statistik Season juga menghitung sesi game Universe.
- Database Production sudah memiliki 2 game terdaftar; belum ada sesi atau poin game karena halaman HTML belum dihubungkan ke API. Hub/Lounge masih memakai katalog frontend statis; UI pengelolaan game belum dibuat.
- Grisan Circuit, tabel attempt balapan, dan rumus poin balapan tidak diubah. Integrasi penuh menunggu bridge HTML, katalog dinamis pada UI, dan E2E.


## Integrasi katalog game dinamis — 24 Desember 2026
- [x] Kode Hub Game memanggil `universe-games` dengan action `catalog` melalui browser Supabase client.
- [x] Katalog hanya menampilkan data aktif dari server; path tautan dibatasi ke path relatif satu-origin.
- [x] Tampilan memuat, error, dan katalog kosong tersedia.
- [ ] Mini Universe CI run `51495317886` untuk commit `4c01d286591c389168d8edc67292da7391f29404` — MENUNGGU HASIL.
- [ ] Code Archive run `51495317764` untuk commit tersebut — MENUNGGU HASIL.
- [ ] Uji browser terautentikasi: dua game muncul dari registry, tautan membuka file yang benar, akun tanpa akses menerima error yang sesuai.
- [ ] Bridge sesi dan scoring belum terhubung; jangan menguji/menilai poin Hall of Fame dari skor HTML lokal.

## Koreksi clean migration CI — 24 Desember 2026
- [x] Akar kegagalan run Database Migration CI `51490391143` ditemukan: migrasi duplikat `20261224040100_restrict_season_rotation_to_service_role.sql` menghapus signature `admin_start_universe_season(text)` yang sudah tidak ada.
- [x] File duplikat dihapus dari `main`; migrasi canonical `20261224020100_restrict_season_rotation_to_service_role.sql` tetap menjadi satu-satunya perubahan privilege season.
- [ ] Database Migration CI run `51495176534` — MENUNGGU hasil clean stack dan penerapan semua migrasi.
- [ ] Jika gagal lagi, periksa log migrasi berikutnya; jangan mengubah Production untuk memperbaiki CI.


### Hasil final — katalog dinamis dan clean migration (24 Desember 2026)
- [x] Mini Universe CI run `51495317886` SUCCESS: TypeScript check dan production build.
- [x] Database Migration CI run `51495176534` SUCCESS: stack lokal berhasil dijalankan, seluruh migration dari database kosong berhasil diterapkan, dan stack dibersihkan.
- [x] Code Archive run `51495317764` SUCCESS; artifact `17730658372` (400,449 byte), source commit `4c01d286591c389168d8edc67292da7391f29404`.
- [ ] Browser E2E Hub dengan akun player belum dilakukan.
- [ ] Bridge HTML → sesi server → validasi jawaban → penyelesaian → ledger → Hall of Fame belum dilakukan.
- Tidak ada deployment Vercel Production/Preview pada batch ini. Keberhasilan CI tidak dianggap sebagai E2E.


## Fun First lightweight result bridge — 24 Desember 2026
- [x] RPC `record_universe_game_result` diuji sebagai role `authenticated` dengan claim pemain valid dalam transaksi rollback.
- [x] Uji retry memakai runId yang sama menghasilkan satu row ledger (count = 1); transaksi dibatalkan agar data uji tidak menetap.
- [x] RPC mengambil player ID dari `auth.uid()`, bukan dari payload; skor dibatasi maksimum 5.000 poin per run.
- [x] Tidak ada request server per soal; dua game mengirim satu pesan hasil saat game over/finish.
- [x] Edge Function `admin-player-management` v15 aktif; statistik Season menghitung ledger `universe_game`.
- [ ] Mini Universe CI / Functions CI / Migration CI / Archive untuk commit akhir — MENUNGGU.
- [ ] E2E browser login, game selesai, poin tampil, dan retry simpan — MENUNGGU.
- Skor game tambahan adalah gamifikasi trust-based; bukan nilai akademik resmi. Tidak ada deploy frontend pada tahap ini.


### Hasil CI jalur ringan — 24 Desember 2026
- [x] Mini Universe CI #605 (`51497325383`) SUCCESS: TypeScript check dan production build pada commit `91437c417143d206f21a1522eb47bbb774e31708`.
- [x] Database Migration CI #31 (`51496749050`) SUCCESS untuk migration `record_universe_game_result_lightweight` dan perbaikan idempotensi.
- [x] Supabase Functions CI #63 (`51496910497`) SUCCESS setelah pembaruan statistik Season; Edge Function admin v15 aktif.
- [x] Code Archive #600 artifact `17732271195` dan #601 artifact `17731058214` SUCCESS.
- [ ] Browser E2E game → RPC → ledger → Hall of Fame belum diuji. Tidak ada deploy Vercel pada batch ini.


## Rekap game santai dan Hall of Fame — 24 Desember 2026
- [x] Pemeriksaan source memastikan mode Poin Universe menjumlahkan `player_point_events` pada season aktif, termasuk `activity_type=universe_game`.
- [x] Pemeriksaan source memastikan rekap admin menggabungkan event game santai ke total sesi, aktivitas terbaru, dan riwayat game; poin game dibaca dari ledger.
- [ ] Browser E2E terautentikasi untuk Dikejar Macan dan Charlie Sirkus 3D belum dilakukan.
- [ ] Tampilan langsung Hall of Fame dan riwayat admin belum diverifikasi di browser.
- Catatan: hasil game santai bersifat trust-based; ini bukan validasi jawaban akademik.


## Kriteria pengujian game Fun First dan beban Supabase — 24 Desember 2026

- [ ] Game lokal HTML dapat dimulai, dimainkan, diulang, dan ditutup tanpa request Supabase selama gameplay.
- [ ] Jika hasil dicatat, hanya satu RPC hasil di akhir; retry memakai runId sama dan tidak menggandakan ledger.
- [ ] Game multiplayer memakai satu channel room; uji Broadcast send/receive hanya setelah policy private channel diverifikasi.
- [ ] Selama gameplay tidak ada insert/update database per soal, giliran, gerakan, timer, atau skor sementara.
- [ ] Pesan multiplayer diskret, payload kecil, sequence/duplicate guard aktif; tidak ada polling, heartbeat buatan, atau streaming posisi/frame.
- [ ] Uji reconnect dan host disconnect; kondisi gagal harus jeda/kembali ke Lounge tanpa mengunci akun/room.
- [ ] Catat jumlah event Realtime pada sesi uji; jangan mengklaim bebas kuota hanya karena tidak menulis row database.
- Inventaris dan target biaya: [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).


## Verifikasi private Broadcast client — 24 Desember 2026

- [ ] Migration policy hanya mengizinkan `extension='broadcast'` untuk anggota topic `racing-room:<roomId>`.
- [ ] Pastikan tidak ada policy INSERT untuk extension `persistence`; client tidak mengirim opsi `persist`.
- [ ] Dua akun anggota room berhasil subscribe dan saling menerima Broadcast; akun non-anggota ditolak saat join/send sesuai policy.
- [ ] Pesan tidak menjadi row permanen; tidak ada penggunaan Broadcast from Database untuk aksi game.
- [ ] Setelah SUBSCRIBED, kirim aksi bergiliran langsung lewat WebSocket tanpa Edge Function/query database per aksi.
- [ ] Reconnect membuat satu proses authorization/join baru; tidak membuat channel ganda.
- Referensi perilaku: dokumentasi Supabase Broadcast dan Realtime Authorization.


## ContentPack validator — 24 Desember 2026
- [x] Tes Node bawaan menerima paket valid.
- [x] Tes menolak metadata wajib yang hilang dan timestamp tidak valid.
- [x] Tes menolak ID item duplikat dan ID yang tidak sesuai format.
- [x] Tes menolak source tidak didukung dan `items` bukan array.
- [x] CI menjalankan `npm run test:content-packs` dan `npm run validate:content-packs`.
- [ ] Tambahkan tes referensi aset/struktur Map Pack setelah format paket konkret tersedia.
- [ ] Belum ada browser E2E atau paket konten produksi pada batch ini.


## Chat Room dan Broadcast Universe — 24 Desember 2026
- [x] Audit policy Production `realtime.messages` sebelum membuka pengiriman client Broadcast.
- [x] Verifikasi policy global SELECT dan room INSERT terpasang pada Production.
- [ ] E2E dua akun dalam room sama: pesan chat terlihat oleh anggota room.
- [ ] E2E dua room: chat room A tidak terlihat di room B.
- [ ] E2E lintas route: broadcast admin diterima saat halaman Lounge, Hub Game, dan halaman lain terbuka.
- [ ] Pastikan pemain biasa tidak dapat mengirim broadcast global dan endpoint menolak role selain admin.
- [ ] Uji batas panjang pesan, larangan tautan, rate limit, logout, dan pembersihan channel.
- [ ] Belum ada klaim browser E2E atau deploy dari batch ini.

## Pengujian Chat Room dan Broadcast — audit 24 Desember 2026
- [x] Helper validasi pesan dipakai bersama oleh `racing-lobby` dan `universe-broadcast`.
- [x] Tes otomatis: input non-string/kosong, normalisasi spasi dan karakter kontrol, batas 120/160 karakter, serta URL dengan variasi huruf.
- [x] CI Supabase Functions menjalankan tes Node sebelum Deno check.
- [x] Deno check untuk racing-lobby dan universe-broadcast serta fungsi lain lulus pada CI #75.
- [x] Audit read-only memastikan kolom profil yang dipakai broadcast tersedia di Production.
- [ ] Dua akun dalam room sama menerima pesan chat.
- [ ] Dua room berbeda tidak saling menerima chat.
- [ ] Broadcast admin diterima pada Lounge, Hub Game, dan route lain yang sedang terbuka.
- [ ] Akun player ditolak saat mencoba mengirim broadcast global; admin berhasil.
- [ ] Uji logout, pergantian akun, token refresh, reconnect, rate limit, dan kegagalan jaringan.
- Catatan: tes unit dan Deno check tidak menggantikan E2E WebSocket dua akun/perangkat. Jangan menyatakan fitur live sampai frontend dan Edge Function dideploy.

## Misi Pulau core — 24 Desember 2026
- [x] Jumlah pemain 2–8, ID unik, dan matchId valid.
- [x] Determinisme state/layout dari matchId.
- [x] Penolakan event malformed, payload >512 karakter, match salah, sequence lama/lompat, dan aktor bukan giliran.
- [x] Penolakan arah gerak tidak dikenal, gerakan keluar peta, dan gerakan ke tembok tanpa mengubah sequence.
- [x] Pergantian giliran, tantangan gerbang, gerakan saat tantangan pending, jawaban salah, dan jawaban benar.
- [x] Transisi state immutable, game selesai, dan target peta tetap terjangkau pada kedua layout.
- [ ] Uji adapter Realtime dua akun dan isolasi antar-room.
- [ ] Uji host disconnect/reconnect dan snapshot.
- [ ] Uji satu kali RPC hasil idempoten per pemain.
- Catatan: tes core Node tidak menguji WebSocket atau otorisasi RLS; jangan menyamakan keduanya.

### Bukti CI Misi Pulau core
- Mini Universe CI #650: SUCCESS pada commit `74ef07863c38aace5c3384e5c7b3e3777c1c05ee`; 17 tes gabungan game/chat, Content Pack tests, validasi ContentPack, TypeScript, dan production build lulus.
- Tes awal menemukan satu mismatch kontrak kunci jawaban; tes diperbaiki agar jawaban benar dicari melalui checker, bukan dibaca dari prompt/state.
- Code Archive #743 berhasil dan SHA arsip cocok dengan `main` pada saat pemeriksaan. Perubahan dokumentasi setelah pemeriksaan memerlukan arsip ulang.


## Misi Pulau room protocol — 24 Desember 2026
- [x] Event aksi terikat pada room dan divalidasi oleh kontrak event core.
- [x] Penolakan pesan malformed, oversized, room/match salah, aktor bukan giliran, dan sequence tidak valid.
- [x] Snapshot host memeriksa room, host, match, urutan roster, sequence monotonik, ukuran payload, posisi/peta, artefak, gerbang, tantangan, dan status.
- [ ] Adapter WebSocket dua akun, isolasi room, reconnect, host disconnect, dan hasil idempoten masih belum diuji.
- Catatan: tes protokol hanya menguji data lokal dan tidak membuktikan identitas pengirim Broadcast atau izin RLS.

### Verifikasi CI protokol room Misi Pulau — 24 Desember 2026
- Mini Universe CI #663 (run `51512345985`) **SUCCESS** pada source commit `c9df036ba764753fe3d591d0d3135e959320df62`.
- Seluruh 23 tes gabungan validasi pesan, core Misi Pulau, dan protokol room lulus; Content Pack tests, validasi paket, TypeScript check, dan production build juga SUCCESS.
- Tes protokol mencakup pengikatan room/match, aktor giliran, batas payload, host snapshot, roster, map deterministik, artefak, gerbang/tantangan, status finish, serta penerimaan snapshot sequence yang sama untuk pemulihan reconnect.
- Code Archive #777 (run `51512346094`) **SUCCESS**, artifact `17738141191`, 455.385 byte, source commit `c9df036ba764753fe3d591d0d3135e959320df62`.
- Belum ada adapter Realtime, UI/launch room, result RPC Misi Pulau, perubahan Supabase Production, deployment, atau E2E dua akun. Arsip setelah pembaruan dokumentasi ini harus dicocokkan lagi dengan HEAD terbaru.

## Room berbasis pilihan game — 24 Desember 2026
- [x] Unit test katalog: slug stabil/unik, game aktif, game mendatang nonaktif, dan slug tidak dikenal.
- [x] Lobby Edge Function menolak slug yang tidak aktif sebelum membuat room.
- [x] Room list/get menyertakan `game_slug`; data room lama aman melalui default `grisan-circuit`.
- [x] Racing Edge Function memeriksa `game_slug` pada start dan activate agar room game lain tidak masuk ke alur balapan.
- [ ] Clean database migration reset dan Deno type-check untuk import katalog bersama.
- [ ] E2E dua akun: pilihan game tersimpan, room list menunjukkan game dan host, join code tetap bekerja, room lain terisolasi.
- Catatan: migration belum diterapkan di Production dan Edge Function/frontend belum dideploy.

### Bukti CI Lounge room multi-game — 24 Desember 2026
- [x] 26 tes Node lulus, termasuk tiga tes katalog room: hanya game dengan launch room aktif yang dapat dipilih; game mendatang tetap nonaktif; slug unik/stabil.
- [x] Content Pack tests dan validation lulus.
- [x] TypeScript check dan production build lulus pada Mini Universe CI #688, run `51515658862`.
- [x] Deno check semua Edge Functions lulus pada Supabase Functions CI #84, run `51515210166`.
- [x] Clean local database migration reset lulus pada Database Migration CI #33, run `51514553421`.
- [ ] E2E dua akun/perangkat: pilihan game tersimpan, daftar room menunjukkan game dan host, join code tetap bekerja, pemain dari room lain tidak dapat masuk, start mengarah ke game yang benar.
- Catatan: unit/CI tidak membuktikan browser WebSocket, RLS Production, atau UX nyata. Migration dan deployment Production masih pending.

## Misi Pulau — integrasi room (24 Desember 2026)
- [x] Core deterministic map, artefak, gerbang matematika, giliran, win condition, roster maksimum 15.
- [x] Protocol test untuk turn_action, snapshot host, roster, ukuran pesan, sequence, map, artefak, challenge, dan finish state.
- [x] Security regression test memeriksa penghapusan izin Broadcast umum, turn action terikat auth.uid, sync_request anggota, state_sync host, dan akses room metadata read-only.
- [x] Mini Universe CI #731 (run `51518069687`) SUCCESS: seluruh langkah test, TypeScript, dan production build.
- [x] Supabase Functions CI #90 (run `51517556499`) SUCCESS: Deno check seluruh Edge Functions.
- [ ] Database Migration CI #44 (run `51518069715`) masih menunggu clean reset seluruh migration; jangan tandai lulus sebelum job selesai.
- [ ] E2E dua akun/perangkat: validasi event Broadcast dan RLS aktual, host disconnect/reconnect, anggota offline, dan pencatatan hasil idempoten.
- Catatan: tidak ada migration Production atau deployment pada tahap ini.

## Mode solo Misi Pulau (24 Desember 2026)
- [x] Core menerima 1 pemain dan tetap menjaga giliran pemain tunggal; room multiplayer tetap diuji sampai 15 pemain.
- [x] Checkpoint serializer hanya menyimpan matchId, posisi, artefak, gerbang, dan status; tidak menyimpan seq, daftar pemain, atau challenge.
- [x] Restore memvalidasi UUID, posisi 0–5, ID artefak/gerbang, duplikasi, dan status.
- [x] Cadence test memastikan save tidak dipanggil setiap langkah: milestone atau setiap lima aksi valid.
- [x] SQL regression test memeriksa RLS, auth.uid, RPC grants, satu row per player, dan validasi payload.
- [x] Circuit AI regression test memeriksa dua rival lokal di solo dan penggunaan remote players di room.
- [ ] Mini Universe CI terbaru harus lulus tests, typecheck, dan production build.
- [ ] Database Migration CI harus lulus clean reset semua migration.
- [ ] E2E tetap pending: refresh/resume solo, checkpoint retry, kemenangan, serta dua perangkat multiplayer.


## Misi Pulau solo dan room 1–15 pemain — 24 Desember 2026
- Regression tests memeriksa mode solo pada core reducer, restore checkpoint, data checkpoint minimum, cadence save, validasi payload SQL, status kemenangan, posisi pada tembok, dan pengikatan konteks Supabase RPC.
- Room Misi Pulau sekarang menerima roster 1–15 pemain di Edge Function dan UI; core/protocol menguji roster tunggal serta maksimum 15.
- Circuit solo memakai dua AI lokal di Three.js; regression test memastikan AI disembunyikan pada race room yang memakai pemain sebenarnya.
- Mini Universe CI #765 (run 51522490388) SUCCESS pada commit 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd: 45/45 game/protocol/regression tests, 4/4 Content Pack tests, validasi Content Pack, TypeScript, dan production build.
- CI #761 sebelumnya gagal karena ekspresi regex regression test tidak valid; diperbaiki dengan pemeriksaan string literal. CI #765 lulus setelah perbaikan.
- Code Archive #1027 (run 51522490335) SUCCESS, artifact 17741539513, 479.998 byte, source SHA 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd.
- Belum ada E2E dua akun/perangkat. Migration checkpoint dan room multi-game belum diterapkan ke Production; tidak ada deployment pada batch ini.


### Verifikasi koreksi roster satu pemain — 24 Desember 2026
- Snapshot Realtime kini menerima roster 1–15 pemain; regression test baru memastikan room satu pemain dapat memulihkan snapshot host.
- Mini Universe CI #770 (run 51523016788) SUCCESS pada commit c2627d7efcdf97417e1c0318d68e234592cb4a76: 46/46 game/protocol/regression tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Code Archive #1040 (run 51523016830) SUCCESS, artifact 17741869121, 482.371 byte, source SHA c2627d7efcdf97417e1c0318d68e234592cb4a76.
- Ini verifikasi kode dan build, bukan E2E. Migration Production, deployment, dan pengujian dua perangkat masih pending.


### Hardening checkpoint database — 24 Desember 2026
- Migration `20261224180000_harden_misi_pulau_checkpoint_validation.sql` membatasi payload checkpoint maksimal 512 byte dan tepat lima field resume-critical; objek posisi harus tepat dua koordinat.
- Database menolak status kemenangan yang tidak berada di exit (2,2) atau belum mengumpulkan tiga artefak, serta menolak state bermain yang sebenarnya sudah memenuhi kondisi finish.
- Regression suite kini 47/47 game/protocol/checkpoint tests dan 4/4 Content Pack tests; TypeScript serta production build lulus pada Mini Universe CI #773 (run `51524950403`, commit `aef63e4b6262ae9125fd8b56ca513c29e202ec1a`).
- Database Migration CI #49 (run `51524932582`) masih berjalan pada pemeriksaan terakhir; hasil clean reset belum diklaim. Migration tidak diterapkan ke Production.
- Code Archive #1054 (run `51525023344`) SUCCESS untuk source commit `aef63e4b6262ae9125fd8b56ca513c29e202ec1a`; arsip pasca-pembaruan dokumentasi akan dibuat berikutnya.


### Koreksi hasil migration CI — 24 Desember 2026
- Database Migration CI #49 menemukan sintaks SQL terpotong pada pemeriksaan koordinat di migration hardening (bagian `pos->>'x'`). Ini berasal dari penyusunan teks migrasi, bukan masalah Supabase Production.
- SQL diperbaiki pada commit `577ffb3ddae0cf850e735cb72b89edd49ae4e9d0`; validasi x dan y kini masing-masing lengkap dan regression test #775 memeriksa keduanya secara eksplisit.
- Database Migration CI #50 (run `51525228114`) sedang mengulang clean reset; pada pembaruan ini stack Supabase lokal masih dalam tahap start, jadi hasil migrasi belum diklaim lulus.
- Mini Universe CI #773 SUCCESS dengan 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, TypeScript, dan production build. Mini Universe CI #775 sedang berjalan untuk commit test koordinat terbaru.
- Tidak ada migration Production atau deployment yang dilakukan.


### Verifikasi setelah perbaikan SQL — 24 Desember 2026
- Mini Universe CI #775 (run `51525258038`) SUCCESS pada commit `332b8652fb9bee4d2de94ef673912957320fb77e`: 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Regression tests kini memastikan kedua ekspresi koordinat x/y tidak terpotong dan tetap membatasi nilai ke 0–5.
- Database Migration CI #50 (run `51525228114`) masih berada pada tahap menyalakan stack Supabase lokal; belum masuk ke langkah penerapan migration. Jadi status SQL clean reset masih pending, bukan lulus.
- Perbaikan migration telah diarsipkan di Code Archive #1063 pada commit `577ffb3ddae0cf850e735cb72b89edd49ae4e9d0`; arsip dokumentasi terbaru akan dibuat setelah catatan ini.


### Hasil akhir validasi migration checkpoint — 24 Desember 2026
- Database Migration CI #52 (run `51525619567`) berhasil melewati `Start disposable local Supabase` dan `Apply every migration from a clean database` pada commit `0d2f2fb11bd3a764c4bae586e0f08a561c70ea79`.
- SHA file migration hardening pada commit yang diuji identik dengan file di main saat ini (`1759948feccdb83a42edb1f9ecf4b298c04d615b`); migration yang diuji adalah fungsi tunggal 89 baris tanpa fragmen duplikat.
- Mini Universe CI #779 (run `51525720968`) SUCCESS pada commit `2ea401daf7a469816eedb3adb39e373bc8c4310c`: 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, validasi paket, TypeScript, dan production build lulus.
- Code Archive #1084 (run `51525720788`) SUCCESS, artifact `17742263978`, 490.192 byte, source SHA `2ea401daf7a469816eedb3adb39e373bc8c4310c`. Archive #1085 berasal dari workflow_run CI sebelumnya; gunakan #1084 sebagai arsip push untuk source commit ini.
- Dengan demikian, kode terbaru dan seluruh migration telah lulus pemeriksaan otomatis di lingkungan lokal disposable. Ini bukan penerapan Production atau E2E dua perangkat.

### Pemeriksaan kode room lifecycle dan migration checkpoint — 24 Desember 2026
- Mini Universe CI run `51528990282` SUCCESS pada source `0e1fda3957bf6bc99b55e7cf1073981edc318673`: game/protocol/security/checkpoint tests, Content Pack tests, validator, TypeScript, dan production build lulus.
- Regression baru mengunci aksi setelah room selesai dan memastikan offline host/channel menghentikan aksi, tanpa menghapus fitur host assist untuk giliran pemain offline.
- Migration checkpoint dibersihkan dari SQL fragment yatim. Test tambahan memastikan satu definisi fungsi dan satu assignment match UUID.
- Code Archive run `51528990271` SUCCESS, artifact `17745051540`, 495.732 byte, SHA source sama dengan commit.
- Database Migration CI run `51528990320` belum menyelesaikan start disposable Supabase stack. Jangan menganggap clean reset versi SQL terbaru sudah lulus sampai workflow melewati langkah apply migrations.
- E2E dua perangkat, private Realtime runtime, dan Production migration/deploy tetap pending.

### Hasil validasi migration terbaru — 24 Desember 2026
- Database Migration CI #56 (run `51528990320`) SUCCESS; seluruh migration berhasil diterapkan pada disposable Supabase dari database kosong.
- Mini Universe CI #787 (run `51528990282`) SUCCESS untuk test game/protocol/security/checkpoint, Content Pack, validator, TypeScript, dan production build.
- Source setelah pembaruan dokumentasi hanya berbeda pada lima dokumen; file migration tidak berubah dari versi yang diuji.
- Code Archive #1112 (run `51529314654`) SUCCESS, artifact `17743204893`, 497.380 byte, SHA sama dengan commit source terbaru.
- Tidak ada migration Production atau deployment; E2E private Realtime dua perangkat tetap pending.

### Audit kebijakan Realtime — 24 Desember 2026
- Source policy membatasi SELECT Broadcast untuk anggota room; INSERT generik dihapus dan diganti event-specific policy untuk turn_action, sync_request, dan state_sync yang memvalidasi identitas, membership, game slug, serta status room.
- Presence memiliki policy terpisah. E2E private Realtime dua akun masih belum diverifikasi.
- Code Archive #1113 artifact `17745365974` cocok dengan source `ec8666b964bfb19e82a05d19891515569720ef44`.

### Hasil regression idempotensi — 24 Desember 2026
- 51/51 game/protocol/security/checkpoint tests dan 4/4 Content Pack tests lulus pada Mini Universe CI #788 (run `51529764189`).
- Test baru mengunci kontrak idempotensi RPC hasil akhir per pemain+run serta finish room host-only dan retry-safe.
- TypeScript, validator Content Pack, dan production build lulus.
- Code Archive run `51529764222` artifact `17743913790` cocok dengan source `ec6ff5fa563227e91fed9a71df642c936ea2d971`.
- Database Migration CI #56 sudah lulus untuk migration SQL; tidak ada perubahan SQL pada batch test ini.

### Perbaikan hasil Misi Pulau per sesi — 24 Desember 2026
- Audit menemukan state hasil solo sebelumnya memakai satu boolean global. Jika pemain memulai petualangan baru sebelum respons penyimpanan hasil lama selesai, respons lama berpotensi menandai sesi baru sebagai sudah tersimpan.
- Diganti menjadi identitas matchId per run: hasil yang sudah tersimpan hanya berlaku untuk run tersebut; respons lama hanya memperbarui UI bila run yang sama masih aktif; poin tampilan direset saat memulai petualangan baru.
- Ditambahkan regression test yang memeriksa guard per-run dan mencegah state respons lama diterapkan pada run baru.
- CI untuk perubahan kode awal berjalan pada commit 551ed318ee4588b0867d7988cc4d1e9142fa601d; hasil final setelah test tambahan harus diverifikasi pada CI commit terbaru sebelum batch dinyatakan lulus.
- Tidak ada perubahan SQL, RPC, skema, atau alur permainan. Tidak ada deploy Production. Uji browser dua perangkat tetap menunggu.

### Verifikasi final batch hasil per-run — 24 Desember 2026
- Mini Universe CI #792 (run 51531059125) SUCCESS pada commit 1a6cdb372c8d43de204b42de0b93e10b5a1a104e: 52/52 game/protocol/security/checkpoint regression tests lulus, 4/4 Content Pack tests lulus, validator Content Pack, TypeScript, dan production build lulus.
- Regression test baru untuk penyimpanan hasil per-run ikut dijalankan dalam CI; 0 gagal.
- Code Archive #1125 (run 51531059164) SUCCESS, artifact 17745399044, ukuran 502.366 byte, SHA-256 ed809969d663f460f16548dd10d4c3a4a460704b7649519700bd2f44c71de268; source SHA sama dengan commit main 1a6cdb372c8d43de204b42de0b93e10b5a1a104e.
- Perubahan sesudahnya hanya pembaruan dokumentasi batch; arsip final dibuat kembali dari commit dokumentasi berikutnya.
- Tidak ada perubahan SQL, tidak ada Production migration/deploy, dan E2E private Realtime dua perangkat tetap tertunda.

### Gerbang akhir pada main — 24 Desember 2026
- Mini Universe CI #793 (run 51531305051) SUCCESS pada commit fea5069eb0cce147e1ad27e502459e8b75f3326a. Game/protocol/security/checkpoint tests: 52/52 lulus; Content Pack tests: 4/4 lulus; validator, TypeScript, dan production build lulus.
- Code Archive #1128 (run 51531307107) SUCCESS untuk source commit yang sama. Artifact 17744663471, ukuran 503.489 byte, SHA-256 d26b0f3a914fce5bc2656960aaff7346b6c1b5bc4da66ce9136e7e78bd1f7c99.
- Tidak ada perubahan SQL atau deploy Production. E2E private Realtime dua perangkat tetap tertunda.

### CI dan arsip kode final — 24 Desember 2026
- Mini Universe CI #794 (run 51531520642) SUCCESS pada commit 5d59de9969a520e9365d31219cc1e84cad5440da: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validasi Content Pack, TypeScript, dan production build lulus.
- Code Archive #1131 (run 51531520536) SUCCESS pada source commit yang sama, artifact 17744968803, ukuran 504.649 byte, SHA-256 3fb86bf219d1cd96cfe7f1a7a970c8622738e694ace67755a6e64c3a3ad7e2aa.
- Snapshot arsip setelah pembaruan dokumentasi dibuat terpisah; verifikasi source SHA dilakukan terhadap main terakhir.

### Batch sinkronisasi snapshot otoritatif Misi Pulau — 24 Desember 2026
- Audit menemukan pemain non-host dapat mengaktifkan kontrol setelah channel tersambung tetapi sebelum menerima snapshot host; state lokal awal belum tentu sama dengan progres room yang sebenarnya.
- Ditambahkan `authoritativeStateReady` sebagai syarat `canPlayMissionRoom`. Host menandai state siap setelah memulihkan/membuat state lokal; pemain non-host baru siap setelah menerima snapshot valid dari host.
- Saat non-host reconnect atau channel error/timeout/closed, readiness direset dan kontrol tetap terkunci sampai snapshot valid diterima kembali. Channel readiness, host presence, room status, dan giliran tetap menjadi syarat yang sudah ada.
- Regression test helper memeriksa bahwa state belum otoritatif tidak dapat memainkan room; TypeScript memastikan properti baru terhubung ke client dan deklarasi tipe.
- Mini Universe CI #796 (run `51536237246`) SUCCESS pada commit `f5d82f8d23ea570df967e06367498667dfb32232`: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1136 (run `51536237271`) SUCCESS untuk source commit yang sama; artifact `17747249803`, ukuran 505.742 byte, SHA-256 `08d970f7f77b5bc11c219662c4962ea97ef7ea322aa7980788f79309ef17b911`.
- Tidak ada perubahan SQL, RPC, atau frekuensi penyimpanan; tidak ada deploy Production. Private Realtime E2E dua perangkat masih belum diverifikasi.


### Batch antrean checkpoint Misi Pulau — 24 Desember 2026
- Audit menemukan pemanggil checkpoint dapat selesai ketika save sebelumnya masih berlangsung dan checkpoint terbaru hanya menunggu antrean latar. Ini berisiko bila halaman ditinggalkan sebelum write berikutnya berjalan.
- Ditambahkan antrean serial createSerialSaveQueue: setiap pemanggil menunggu write miliknya, urutan write dipertahankan, dan kegagalan satu write tidak memblokir retry berikutnya.
- Regression tests memeriksa penantian terhadap write aktif, urutan checkpoint terbaru, serta kelanjutan antrean setelah kegagalan.
- Mini Universe CI #797 (run 51537174159) memeriksa game/protocol/security/checkpoint tests, Content Pack tests, validator, TypeScript, dan production build. Status akhir dicatat setelah seluruh job selesai.
- Code Archive #1139 (run 51537174216) mengambil source commit 8bfdb6518423fd5a5c37ce3f28260ef610de521b, artifact 17746594195, 509.770 byte, SHA-256 50e10253fbf2066dd467c6a0a9973e0ed563fed2bb2309253adbebd76e44063b.
- Tidak ada perubahan skema/RPC, cadence checkpoint, atau deploy Production. E2E browser dua perangkat tetap menunggu verifikasi nyata.

- Catatan CI awal: run 51537174159 meluluskan 54/54 game/regression tests dan Content Pack tests, tetapi TypeScript menemukan deklarasi tipe helper .mjs belum tersedia dan narrowing ref nullable. Keduanya diperbaiki pada commit lanjutan sebelum gerbang batch dinyatakan lulus.


### Verifikasi final batch antrean checkpoint — 24 Desember 2026
- Mini Universe CI #798 (run 51537425147) SUCCESS pada source commit e5af921be6db8b6c5bdaa911031ce47b9e757b65.
- 54/54 game/protocol/security/checkpoint tests lulus; 4/4 Content Pack tests lulus; validator Content Pack, TypeScript, dan production build lulus.
- Code Archive #1142 (run 51537425267) SUCCESS, artifact 17746903986, ukuran 511.303 byte, SHA-256 e51f46151a1226e3303236fe3e04e6f57d67868f56224834949ea922ec81eb03. Arsip source commit e5af921be6db8b6c5bdaa911031ce47b9e757b65.
- CI #797 sebelumnya menangkap dua masalah integrasi TypeScript (deklarasi .d.mts dan ref nullable); keduanya diperbaiki sebelum CI #798, bukan diabaikan.
- Tidak ada perubahan SQL/RPC, deploy Production, atau klaim E2E. Uji private Realtime dua perangkat tetap pending.


### Verifikasi tambahan lifecycle hasil akhir — 24 Desember 2026
- Mini Universe CI #799 (run 51537764787) SUCCESS pada source commit 74244ea7e3746d383bac2b60568c637783c698a3.
- 56/56 game/protocol/security/checkpoint tests lulus, termasuk dua regression tests baru: retry hasil Misi Pulau tetap memakai match ID yang sama; dua game HTML hanya melaporkan completion sekali; wrapper mengulang hasil pending yang identik dan memeriksa origin serta sumber iframe.
- 4/4 Content Pack tests, validator, TypeScript, dan production build lulus.
- Code Archive #1145 (run 51537764805) SUCCESS, artifact 17746884984, 513.105 byte, SHA-256 ba96f29c773aa057b62115b9d5078c665f826c869a872241739c02a51904fd42. Source SHA sama dengan commit kode yang diuji.
- Belum ada deploy Production atau perubahan DB. E2E private Realtime dua perangkat tetap dicatat sebagai pending, bukan dianggap lulus.


## Audit akses reconnect dan hasil room Circuit — 26 Desember 2026

- [x] Production read-only: membership check pada start_room, host-only saat waiting, serta hasil reconnect dibatasi ke attempt milik pemanggil.
- [x] Production read-only: RPC start_racing_room hanya dapat dieksekusi service_role (dan owner database); tidak dapat dieksekusi anon/authenticated.
- [x] Production read-only: unique indexes satu attempt aktif per pemain dan satu attempt per room/pemain/jenis.
- [x] Source audit: ranking completed-only dengan tie-break benar → skor → elapsed → nama; failed tampil tanpa rank.
- [x] Source audit: room selesai setelah semua attempt race terminal; leave menutup attempt sebelum menghapus membership.
- [x] PR #101 CI #51915461766 dan Main CI #51915553338 SUCCESS: 247 game/regression tests, Content Pack tests/validation, TypeScript, Production build.
- [ ] PostgreSQL concurrency/integration serta E2E dua akun/perangkat, browser close, dan reconnect jaringan tetap pending.

Audit statis dan query Production read-only bukan bukti uji transaksi paralel atau E2E. Tidak ada deployment pada batch audit ini.


## Batch #102 — Pengaman rollback start Misi Pulau (26 Desember 2026)
- Audit room lifecycle menemukan rollback ketika broadcast game_start Misi Pulau gagal hanya difilter oleh room_id dan status starting. Berbeda dengan Hub Game, filter itu belum mengikat rollback ke active_match_id dan host yang memulai sesi.
- Perbaikan: rollback kini mensyaratkan room_id, status=starting, active_match_id=matchId dan host_player_id=userId. Respons gagal dari sesi lama tidak dapat mengembalikan sesi baru atau sesi setelah perpindahan host ke status waiting.
- Regression test memastikan start menyimpan match ID dan rollback memeriksa match ID serta host yang sama.
- Dampak terbatas pada Supabase Edge Function racing-lobby; tidak ada perubahan gameplay, UI, database schema, migration, Auth/RLS, atau Vercel frontend.
- Validasi CI dan deployment Edge Function dilakukan hanya setelah tes PR dan Main lulus. E2E dua perangkat/reconnect tetap pending dan tidak diklaim lulus.

- [x] PR CI #51917283935 dan Main CI #51917385254 SUCCESS: seluruh game/room regression tests, Content Pack tests/validation, TypeScript, Production build.
- [x] Supabase Functions CI #51917283886 dan #51917385209 SUCCESS: Deno type-check Edge Functions termasuk racing-lobby.
- [x] Supabase Production racing-lobby versi 16 ACTIVE; source guard active_match_id + host diverifikasi.
- [x] Code Archive #51917385252 artifact 17898899997, 760.402 byte, SHA-256 4bbcb6754ad6f530fdc8d92e34212ed59ccae9e7f99937a5c19ce3c79dca8e04.
- [ ] E2E dua akun/perangkat, broadcast nyata, perpindahan host bersamaan, browser close, dan reconnect tetap pending.


## Batch #103 — Pengaman rollback start Hub Game (26 Desember 2026)
- [x] Regression test memeriksa rollback gagal broadcast mengunci room, status starting, active_match_id, dan host pemulai.
- [x] PR Mini Universe CI #51917940805 SUCCESS dan Supabase Functions CI #51917940737 SUCCESS.
- [x] Main Mini Universe CI #51918025293 SUCCESS dan Supabase Functions CI #51918025414 SUCCESS: game/room regression tests, Content Pack tests/validation, TypeScript, Production build, dan Deno checks.
- [x] Supabase Production racing-lobby versi 17 ACTIVE; source pascadeploy diverifikasi memuat host guard dan match ID pada rollback Hub Game. Bundle SHA-256 `5617e4c571b1eab102553544e90ce1945b5de08f6e7c44ef7b62acfe4fe373a1`.
- [x] Code Archive #51918025340 artifact `17900775711`, 762.521 byte, SHA-256 `c57a21cd8253cd349c3194a9fa9f4b2cca433009f2e019162849bd3fb4cb059f`.
- [ ] E2E dua akun/perangkat, broadcast gagal nyata, host handoff bersamaan, browser close, dan reconnect tetap pending.


## Batch #104 — Guard aktivasi room Circuit
- [x] Regression test memastikan conditional update status starting wajib mengembalikan row sebelum handler melaporkan activated.
- [x] PR Mini Universe CI #51918617054 dan Supabase Functions CI #51918617038 SUCCESS.
- [x] Main Mini Universe CI #51918705949 dan Supabase Functions CI #51918705922 SUCCESS: 237 game/room regression tests, Content Pack tests/validation, TypeScript, Production build, dan Deno checks.
- [x] Supabase Production racing-game ACTIVE v25; source pascadeploy diverifikasi memuat pemeriksaan `!updated` dan HTTP 409. Bundle SHA-256 `3a0f710d9d0a9fc3d95faf4b1e1c10378dea70a54134e2f6e0210d74710bbbf1`.
- [x] Code Archive merge commit run #51918705901 SUCCESS, artifact `17899464750`, 765.007 byte, SHA-256 `64eb54c301a1893f178c473fca7e3d581ec68d2ac50ddd22887dd41891d74025`.
- [ ] E2E dua akun/perangkat dan simulasi leave/finish bersamaan dengan aktivasi tetap pending.


## Batch #105 — Validasi attempt sebelum aktivasi room Circuit (26 Desember 2026)
- Audit menemukan jalur `activate_room` idempoten mengembalikan sukses ketika room sudah `racing` tanpa memeriksa apakah attempt milik pemanggil masih aktif.
- Handler kini memuat attempt berdasarkan `room_id`, `player_id` terautentikasi, dan `attempt_type = race`; hanya attempt berstatus `active` yang boleh melewati aktivasi atau retry idempoten. Lookup error menghasilkan 500; attempt hilang/terminal menghasilkan 409 dan klien tidak memulai game lokal.
- Regression test baru mengunci scope lookup dan memastikan validasi berjalan sebelum kedua jalur sukses.
- Tidak ada perubahan UI, gameplay, schema/migration/RPC, Auth/RLS, atau data. Tidak ada Vercel deployment yang diperlukan.
- PR #105 merged ke `main`, commit `d34f5ad8936aa31f8e9b7d41535b05c81f2d6d27`.
- PR CI: Mini Universe #51919281675 SUCCESS dan Supabase Functions #51919281734 SUCCESS. Main CI: Mini Universe #51919378193 SUCCESS dan Supabase Functions #51919378129 SUCCESS.
- Main CI menjalankan 251 game/room/regression tests: 251 lulus, 0 gagal; Content Pack tests/validation, TypeScript, Production build, dan seluruh Supabase Edge Function Deno/type checks juga lulus.
- Supabase Production `racing-game` ACTIVE v26. Source pascadeploy diverifikasi memuat lookup attempt terikat ke room/pemain dan guard status `active`. Bundle SHA-256 `2e5a83eed2d5e6f34c9f75d5c7b33fb063b91a1c68ee0b4b413f743a50660a37`.
- Code Archive otomatis untuk merge commit: run #51919378177 SUCCESS, artifact `17900149946`, 768.107 byte, SHA-256 `487e42fc59793afe34b4afd6dcd5a36320d3539e2aaa7a55c467b34c3040eb9e`, retensi sampai 26 Maret 2027. Arsip final setelah pembaruan catatan batch ini akan dibuat pada commit dokumentasi berikutnya.
- Tidak ada Vercel deployment, perubahan frontend, schema/migration/RPC, Auth/RLS, atau data. E2E dua akun/perangkat dan uji sesi paralel nyata tetap pending; tidak diklaim lulus.


## Batch #106 — Audit konsistensi finish/fail/leave room (26 Desember 2026)
- Audit kode dan definisi RPC Production: completion mengunci row attempt, mensyaratkan status active + ronde yang diharapkan, menyimpan ledger poin secara idempoten, dan tidak mengunci row room setelah row attempt. Leave mengunci row room, menutup attempt yang masih active sebelum menghapus membership, lalu menandai room finished hanya bila tidak ada attempt race aktif. Sync Edge Function hanya mengakhiri room dengan minimal dua attempt terminal dan memeriksa error query/update.
- Tidak ditemukan race condition baru yang terbukti pada jalur finish/fail/leave. Karena itu tidak mengubah runtime, SQL, schema, RPC, Edge Function, frontend, Auth/RLS, atau data. Batch ini memperkuat regression tests untuk mengunci urutan lock, idempotensi ledger, dan conditional status reconciliation.
- Audit read-only Production tidak menemukan room pada saat pemeriksaan; hasil query agregasi kosong. Tidak ada simulasi transaksi paralel live dan E2E dua perangkat masih pending.
- PR/CI dan Code Archive dicatat setelah pemeriksaan selesai. Tidak ada deployment Production yang diperlukan untuk batch test/docs-only.


## Batch #106 — hasil CI dan arsip
- PR #106 merged ke `main`, commit `1fb58566e075bd0dd7ae5a9581d940063a4b3bf0`; [PR #106](https://github.com/heins14/grisan-universe/pull/106).
- PR CI [#51919898284](https://github.com/heins14/grisan-universe/actions/runs/51919898284) SUCCESS dan Main CI [#51919997551](https://github.com/heins14/grisan-universe/actions/runs/51919997551) SUCCESS. Content Pack tests, game core/room protocol/regression tests (termasuk dua tes baru), Content Pack validation, TypeScript check, dan Production build seluruhnya lulus.
- Code Archive [#51919997563](https://github.com/heins14/grisan-universe/actions/runs/51919997563) SUCCESS; artifact `17901386198`, 771.921 byte, SHA-256 `dbea427718c7202aa5d7d9b962e695abc66f613090f1b28e6310cefba1a061d4`, retensi sampai 26 Maret 2027.
- Tidak ada deployment Production karena batch test/docs-only. Tidak ada perubahan runtime, frontend, Supabase Edge Function, DB/schema/migration/RPC, Auth/RLS, atau data. E2E dua akun/perangkat dan simulasi transaksi paralel live tetap pending.


## Batch #107 — room expiry cleanup
- Regression coverage memeriksa cleanup hanya menghapus room waiting yang expired, join/start mengunci row room sebelum memproses expiry, dan penghapusan room mempertahankan attempt history melalui `ON DELETE SET NULL`.
- Tes ini memeriksa kontrak source/migration; bukan simulasi transaksi paralel PostgreSQL atau E2E dua perangkat.


## Batch #108 — Tantangan Ingatan
- `scripts/tantangan-ingatan.test.mjs` memeriksa jumlah/keunikan kartu, hasil operasi, rentang operand/hasil, shuffle deterministik, validasi pasangan, format timer, integrasi katalog Lounge, dan tidak adanya panggilan backend.
- Tes dijalankan sebagai bagian `npm run test:games`; browser visual/E2E tetap perlu diperiksa manual.


## Hasil CI dan rilis Batch #108
- PR CI #51925378639 dan Main CI #51925513595 SUCCESS. Game/regression suite 262/262 lulus; Content Pack tests 4/4, Content Pack validation, TypeScript, dan Production build lulus.
- Production Vercel deployment `dpl_B6ZwPaeHewNqK1FGbWNNwaqA6fxN` READY. E2E browser/visual QA perangkat nyata tetap pending.
