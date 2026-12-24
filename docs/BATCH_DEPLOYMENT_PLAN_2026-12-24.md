## Batch Lounge Hall of Fame — selesai CI, 24 Desember 2026
- PR #15 merged ke `main`; merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`.
- Code Archive #1337 SUCCESS: run `51581661311`, artifact `17766586138`, 575,585 bytes, SHA-256 `a14efac5fbd83966ed8a1cf0d4ae596886cf2800ec84cd4de029a1121bb5b5ea`; source docs commit `c3014d404732a74912ad02b048f150e9f1b8c873`; retensi sampai 24 Maret 2027.
- Vercel Production READY: deployment `dpl_7Ugo6aF5W88LVfS76p3Rn7iHqQ1d`, URL `https://mini-universe.vercel.app`, source runtime merge commit `d37aa6c6a9e63014c1f43885c3cad3fef2edd650`; alias utama terpasang, `aliasError: null`.
- Perbaikan satu file: mengganti literal `\\n` di antara tombol mode leaderboard dengan baris JSX sebenarnya.
- CI PR run `51581409723` SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build.
- Tidak ada perubahan Misi Pulau, room, gameplay, Supabase, migration, Edge Function, Realtime, atau dependency.
- Deployment Production dan Code Archive dicatat setelah status main terverifikasi; E2E visual desktop/HP masih pending.

## Batch kamera Misi Pulau — selesai Production — 24 Desember 2026
- PR #14 merged ke `main`; runtime source commit `ab584c5b48db8ce9aa857c97e57c63544db355c2`.
- Kamera 3D kini memakai interpolasi posisi `2.8` (sebelumnya `3.8`), dengan dead zone 3,5 unit dan batas follow 4,5 unit/detik.
- Main CI #892 (run `51574093775`) SUCCESS: 98/98 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_ESkE1mZVZYy4dhUgLxUNGJvxVyF8`; source SHA cocok dengan runtime; alias `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` aktif.
- Code Archive #1326 SUCCESS: run `51574093720`, artifact `17762798834`, 573,652 bytes, SHA-256 `7a6d8e1288fcf2b0bbd70ec9a4a0d8c36ccae224793309879da81b7a3079723b`; source SHA cocok dengan runtime; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, migration, schema, RPC, Edge Function, Realtime, atau dependency.
- E2E WebGL desktop/HP, kamera setelah tuning, kontrol sentuh, dan dua akun/perangkat tetap pending; CI/build bukan klaim E2E.

## Batch aktif — sinkronisasi interpolasi kamera Misi Pulau — 24 Desember 2026
- Menurunkan interpolasi posisi kamera 3D dari `3.8` menjadi `2.8` agar follow lebih lembut; dead zone 3,5 unit dan speed cap 4,5 unit/detik tidak berubah.
- Menyelaraskan judul dan assertion regression test agar sesuai konfigurasi aktual.
- Tidak ada perubahan kontrol/avatar, gameplay, backend, Supabase, atau dependency.
- Branch `fix/misi-pulau-camera-interpolation-sync`; gerbang: CI game tests, Content Pack tests/validator, TypeScript, Production build; lalu archive, Production deploy, dan dokumentasi final.
- Uji visual WebGL desktop/HP dan E2E dua perangkat tetap dicatat pending, bukan alasan menghentikan audit/perbaikan otomatis.

## Status batch kamera lebih tenang — selesai Production — 24 Desember 2026
- PR #13 merged; source runtime `2c325b737e5d45838f9cb0cd6494442bf6b482ea`.
- Main CI #890 run `51572738099` SUCCESS: 98/98 game tests, 4/4 Content Pack tests, validator, TypeScript, Production build.
- Code Archive #1316 artifact `17761614235` cocok dengan source runtime (571,899 bytes; SHA-256 `59a7ac4544ccfdc5c05cc4a09217de9f3d3dcc60d8d5a1c2264287a897bda29e`).
- Vercel Production `dpl_2k2iNjYo4SYbLFV24T8Gaf9pq23S` READY pada alias utama. Tidak ada Preview deployment.
- E2E visual WebGL desktop/HP, kontrol sentuh, dan dua akun/perangkat tetap pending; pengembangan otomatis tidak dihentikan karenanya.

## Batch kamera lebih tenang — 24 Desember 2026
- Scope kecil: tambah ruang dead zone kamera Misi Pulau menjadi 3,5 unit dan turunkan batas kecepatan follow menjadi 4,5 unit/detik; haluskan damping dan interpolasi kamera.
- Tidak mengubah gerak avatar, kontrol keyboard/sentuh, orbit manual, checkpoint, bank soal, finish, Supabase, atau dependency.
- Gerbang: `npm run test:games`, Content Pack tests + validator, TypeScript, Production build, Code Archive dari source yang sama; kemudian satu deployment Production jika seluruh CI sukses.
- Visual WebGL desktop/HP dan E2E dua akun/perangkat tetap diverifikasi terpisah; jangan mengklaim lulus dari CI.

## Status rilis Production Misi Pulau — 24 Desember 2026
- Vercel Production READY: `dpl_B6mbEDpdZwaz92tnzR3JLCvi1gJH`, source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`.
- Alias Production sudah dipindahkan dan diverifikasi: https://mini-universe.vercel.app dan https://grisan-universe-heins14-6684.vercel.app.
- Build Vercel selesai: Next.js compile sukses, TypeScript berjalan, static page generation selesai, dan route `/games/misi-pulau` masuk hasil build.
- Supabase Production migration `20261224094247_misi_pulau_free_roam_records` applied; Edge Function `leaderboard` ACTIVE v11 dengan JWT verification.
- Code Archive #1280 SUCCESS untuk source commit `c0a0dfbadb92830e0bc83de24a6e79e48c51c9de`: artifact `17756391807`, 551,261 byte, SHA-256 `61b1b252360feac34a9377414f123504b1cacff156a60f2d0a646a61e969195e`.
- Verifikasi visual WebGL desktop/HP dan E2E dua akun/perangkat tetap menunggu pengujian nyata; READY/build/CI bukan klaim bahwa E2E sudah lulus.

## Batch Misi Pulau Free-Roam & Speed Run — 24 Desember 2026
- PR #5 merged to `main`; runtime merge commit `f86b756d65c96973446e5aeb47b070e02cac8244`.
- Replaced turn-by-turn movement with continuous Lounge-style avatar controls: held WASD/arrow keys, touch D-pad press-and-hold, animated arms/legs, character-facing rotation, and third-person follow camera.
- Island expanded to 60×60 units with 20 unique multiplication/division checkpoints (factors 1–10, answers ≤100) and an exit portal. Shared HUD includes timer, 12×12 minimap popup, progress, errors, and instructions.
- Multiplayer is no longer serialized by one shared turn/position. Each player has independent movement, question progress, timer, and completion; other avatars are synchronized with ephemeral Realtime Broadcast (~6–7 updates/second). Local movement remains available during reconnect; latest position is resent when the channel subscribes.
- Broadcast RLS allows only a room member to publish their own `player_move` and `player_finished` events for an active Misi Pulau room. No DB write occurs per frame or per movement.
- Solo checkpoint v2 stores resume-critical data at run start and every 3 correct questions; not per movement.
- Scoring: 200 base points + speed bonus `max(0, 200 - floor(elapsed_ms / 5000))` − 5 points per wrong answer. Server computes the award.
- Every completed 20/20 run is stored in `misi_pulau_records` (idempotent per player/run) and contributes to `player_point_events`; Hall of Fame's Misi Pulau tab ranks each player's fastest time. The visible list shows top 7, but completed records and personal rank are retained even outside the top 7.
- Production migration `20261224094247_misi_pulau_free_roam_records` applied successfully. Production `leaderboard` Edge Function deployed ACTIVE v11 with JWT verification.
- CI: Mini Universe CI #865 SUCCESS (79/79 game/protocol/regression tests, content checks, TypeScript, Production build); Supabase Functions CI #118 SUCCESS; Database Migration CI #82 SUCCESS on the same SQL migration before the final migration-file version alignment. The migration filename now matches the applied Production version; the SQL content passed Database Migration CI #82 and the migration is applied in Production.
- Vercel Production READY; lihat detail deployment dan alias di atas. Browser/WebGL visual verification on desktop/HP and two-account/two-device E2E remain pending; CI/build success is not presented as real-device E2E.

## Status Production Misi Pulau full-screen — 24 Desember 2026
- Vercel Production READY: `dpl_DG1LigUW5okcEDtAQM461MCbwNfo`, source commit `f80ed4ba9936550e29b82656943c75a5708e28ec`.
- Alias Production aktif: https://mini-universe.vercel.app dan https://grisan-universe-heins14-6684.vercel.app.
- Vercel build berhasil: compile Next.js, TypeScript, dan generate static pages selesai; route `/games/misi-pulau` masuk hasil build.
- Code Archive #1267 SUCCESS untuk commit yang sama: artifact `17753108250`, 541,194 byte, SHA-256 `14db812ed3e193d998b89b696d7744faaa7eba98f503af4970c3bfc00bac7a6b`.
- E2E browser/WebGL dan dua akun/perangkat tetap menunggu pemeriksaan nyata; status READY/build lulus bukan bukti E2E.

## Batch Misi Pulau — dunia 3D layar penuh dan HUD popup — 24 Desember 2026
- Source digabung ke `main` melalui PR #4; merge commit `05a802261aceb311c3205158e24789190e96571d`.
- Misi Pulau solo dan room kini memakai stage 3D full-viewport, bukan layout dua kolom dengan panel samping. Kamera third-person mengikuti avatar; permukaan pulau tidak lagi menggambar grid 6×6 sebagai papan utama.
- HUD mengambang menampilkan pemain/giliran, progres artefak, kontrol sentuh, dan tantangan gerbang. Ikon membuka popup peta mini, daftar tim, dan petunjuk; popup dapat ditutup tanpa meninggalkan permainan.
- Aturan inti tetap langkah bergiliran pada grid logis 6×6, tiga artefak, gerbang matematika, pintu keluar, sinkronisasi host, checkpoint solo, dan hasil akhir. Ini presentasi 3D bergaya petualangan Roblox sederhana, bukan free-roam fisika penuh.
- Tidak ada migration, tabel, Edge Function, atau penulisan database per langkah/frame baru.
- Mini Universe CI #841 SUCCESS pada source PR commit `9d228410ab22bbe2c8b9d1876e95ad6689fabbc5`: 79/79 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. CI main untuk merge commit berjalan terpisah.
- Verifikasi browser/WebGL visual desktop dan HP serta E2E dua akun/perangkat masih menunggu uji nyata; tidak diklaim lulus.

## Rilis Lounge UX v2 dan Bank Soal Grisan Circuit — 24 Desember 2026
- Production frontend: `dpl_4q8cFMaj3PM3ek9QiVubQdJca9e4` READY pada commit `af58265baa0cfedc77582d9ece7be334b1a0b07a`; alias utama `https://grisan-universe-heins14-6684.vercel.app`.
- Lounge: starfield kontras tinggi, latar pastel berlapis, kontrol game/pilih room dengan grid responsif, warna teks dan tombol diselaraskan; role admin mendapat shortcut Pengelola di topbar.
- Bank Grisan Circuit: migration `20261224200000_seed_grisan_circuit_question_bank.sql` diterapkan dan diverifikasi; 20 soal numerik tersimpan privat di `universe_games.question_pack` (baris registry tidak aktif di katalog publik). Admin dapat mengelola 5–20 soal di Pengelola → Bank Soal.
- Setiap attempt memilih lima soal acak berbeda dari bank, mengacak pilihan, dan menyimpan snapshot privat; soal tidak berulang dalam satu attempt. Edit bank berlaku untuk attempt baru, tidak mengubah balapan yang sedang berjalan.
- Supabase Production mencatat 43 migration; Edge Functions `racing-game v15` dan `admin-player-management v18` ACTIVE.
- Mini Universe CI #812 SUCCESS: 65/65 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. Supabase Functions CI #95 SUCCESS. Database Migration CI #60 SUCCESS.
- Code Archive #1186 SUCCESS untuk source commit `af58265baa0cfedc77582d9ece7be334b1a0b07a`: artifact `17750829282`, 524,789 byte, SHA-256 `d42a57888ff400fc2867ee0630fd4fa0e200095349dda805d0cd10fdc5a1e7dd`.
- Verifikasi browser terautentikasi, tampilan aktual desktop/HP, dan E2E dua akun/perangkat tetap perlu dilakukan secara nyata; tidak diklaim lulus.

## Batch Lounge UX + Grisan Circuit question bank — 24 Desember 2026
- Scope: high-contrast starfield and responsive Lounge controls; admin shortcut in topbar; admin-managed 5–20 question bank for Grisan Circuit; five unique randomized questions snapshotted per attempt.
- Architecture: existing `universe_games.question_pack`, no new table, no per-question DB write, no question payload/key in browser until question delivery, active attempts retain their original private snapshot.
- Release gates: regression tests for selection/advance/validation, Supabase migration seed, Edge Function bundle/deploy, GitHub CI and Code Archive, then one Production frontend deployment.
- Real device visual/E2E verification remains a separate pending check.

## Batch visual Lounge — 24 Desember 2026
- Tujuan: menghilangkan kesan latar polos tanpa mengubah layout atau alur Lounge.
- Implementasi: overlay CSS-only dengan pola titik/konstelasi dan glow lembut; `pointer-events:none`, konten di layer atas, tidak ada dependency atau request gambar baru, reduced-motion dihormati.
- Gerbang: regression test CSS ditambahkan ke `test:games`, lalu Mini Universe CI (tests, validator, TypeScript, production build) dan Code Archive pada source commit yang sama.
- Deployment: satu deployment Production dari `main` setelah CI sukses; tidak membuat Preview.
- E2E/visual: desktop dan HP perlu dilihat setelah rilis; ini tidak menghalangi verifikasi kode otomatis.

# Batch Deployment Plan — Grisan Universe

Tanggal pembaruan: 24 Desember 2026  
Branch acuan: `main`  
Source baseline: `00d0845ded275a7c274578175e2b4b6453f50af1`

Dokumen ini menjaga jarak antara source `main`, validasi, dan Production tetap pendek. Setiap batch harus kecil, dapat diuji sendiri, memiliki arsip source, dan tidak mencampur perubahan yang belum siap.

## Status rilis batch 24 Desember 2026

- **Batch database: selesai di Production.** Keenam migration diterapkan berurutan; ledger kini 41 migration. Query pasca-rilis mengonfirmasi `game_slug`, `active_match_id`, checkpoint table, registrasi Misi Pulau, dan empat policy Broadcast yang diperlukan.
- **Batch Edge Functions: selesai di Production.** `racing-lobby v8`, `racing-game v14`, `admin-player-management v17`, `universe-games v2`, dan `universe-broadcast v1` ACTIVE; `leaderboard v10` tetap aktif.
- **Batch frontend: selesai.** Satu deployment Production `dpl_6okXHhcR2zcNCvtF6ae8jYPMYhk6` READY pada alias `https://grisan-universe-heins14-6684.vercel.app`, commit kode `f93d8c5793c4d4ee80cb16ab14e6e7b1ce38cc9b`. Tidak ada Preview atau deployment kecil-kecilan.
- **Regression yang ditemukan sebelum rilis:** policy Broadcast luas yang lama juga dibutuhkan Grisan Circuit untuk event `kart_position`. Migration diperketat dengan policy khusus anggota room Circuit aktif dan payload playerId milik akun sendiri; test regresi ditambahkan sebelum penerapan.
- **Validasi:** migration berhasil diterapkan; Supabase function bundling/deploy berhasil; query verifikasi skema/policy berhasil. Mini Universe CI #799 sebelumnya lulus 56 game/protocol/security/checkpoint tests, 4 Content Pack tests, validator, TypeScript, dan build. Mini Universe CI #807 SUCCESS pada commit `4ccd005e636d05e37184c658a6452a5da6a60859`: 58/58 game/protocol/security/checkpoint/regression tests, 4/4 Content Pack tests, validator, TypeScript, dan production build lulus. Code Archive #1172 SUCCESS untuk commit yang sama; artifact `17750062345`, SHA-256 `93a71dab886454693bde15cb354eddf8874feaf0353cd744304d09765e207fb1`.
- **Belum diklaim lulus:** E2E dua akun/perangkat, reconnect/host disconnect, tampilan fisik desktop/mobile, dan uji beban 20–100 pemain. Ini tetap pekerjaan verifikasi lapangan, bukan alasan menunda batch rilis yang sudah lolos pemeriksaan kode.

## Prinsip rilis

1. Satu batch = satu kelompok perubahan yang punya tujuan dan gerbang uji jelas.
2. Setelah batch kode selesai: jalankan game tests, Content Pack tests/validator, TypeScript, production build, Deno check untuk Edge Functions, serta clean migration reset bila SQL berubah.
3. Arsipkan source dari commit yang sama dengan hasil CI. Cocokkan SHA arsip terhadap HEAD `main`.
4. Deployment Production hanya dilakukan setelah batch siap dan ada persetujuan eksplisit. Jangan membuat Preview hanya untuk menguji source.
5. E2E dua akun/perangkat tetap wajib dicatat sebagai belum diverifikasi; tetapi tidak menghentikan audit statis, regression tests, dan pekerjaan kode yang dapat dibuktikan otomatis.

## Batch aktif dan urutan

### Batch A — Misi Pulau client + protokol room

Cakupan:
- Client Misi Pulau solo dan room.
- State reducer, action sequence, host snapshot, reconnect, sessionStorage host recovery.
- Validasi roster 1–15 pemain, map, artifacts, gates, challenge, dan finish state.
- Penyimpanan progres solo yang jarang (milestone / setiap lima aksi), tanpa polling.
- Satu hasil akhir per pemain per match melalui RPC idempoten.

Gerbang:
- `npm run test:games`
- TypeScript check dan production build.
- Audit payload Broadcast: ukuran, room/match binding, sequence, roster, dan state.
- E2E dua akun untuk host/non-host, duplicate/stale action, reconnect, host refresh/disconnect, dan hasil akhir.

Catatan batasan:
- Host adalah koordinator state untuk v1. Bila host benar-benar berhenti, room dijeda; tidak ada host migration otomatis.
- Snapshot host di sessionStorage hanya membantu refresh pada tab/browser yang sama.
- Broadcast bersifat ephemeral, tetapi tetap memakai kuota Realtime. Tidak ada polling atau write DB per langkah.
- Policy private-channel sudah diterapkan dan dibatasi melalui migration; E2E dua akun tetap wajib diverifikasi sebelum menyatakan perilaku multiplayer terbukti di lapangan.

### Batch B — Database Misi Pulau

Cakupan:
- Migration game-aware room `20261224120000_add_selected_game_to_racing_rooms.sql`.
- Migration checkpoint solo `20261224170000_add_misi_pulau_solo_checkpoints.sql`.
- Hardening checkpoint `20261224180000_harden_misi_pulau_checkpoint_validation.sql`.

Gerbang:
- Seluruh migration harus lolos pada disposable Supabase kosong, bukan hanya database yang sudah memiliki objek.
- Uji RLS, fungsi RPC, autentikasi, validasi payload 512 byte, satu row per player, dan akses anon/authenticated.
- Cocokkan migration ledger Production dengan seluruh file source sebelum menerapkan migration.
- Terapkan hanya setelah Batch A siap dan disetujui.

Status source: hardening checkpoint sudah lulus clean reset CI #52; file pada main sama dengan file yang diuji. Enam migration telah diterapkan ke Production pada batch 24 Desember; statusnya diverifikasi kembali melalui ledger dan query skema.

### Batch C — Supabase Edge Functions

Cakupan:
- `racing-lobby`: create/join/start/finish untuk game slug yang dipilih.
- `racing-game`: tetap khusus Grisan Circuit; jangan mengubah flow lima soal/BOOST/finish.
- Validasi status room dan role/host di server.

Gerbang:
- Deno check seluruh Edge Functions.
- Audit race condition start/finish, room full, room expired, membership stale, dan retry idempoten.
- Deploy setelah migration yang diperlukan sudah terpasang dan diverifikasi.

### Batch D — Vercel frontend

Cakupan:
- Hub/Lounge pemilihan game.
- Misi Pulau solo dan room.
- Wrapper penyimpanan hasil akhir.
- Admin/leaderboard hanya bila perubahan batch memang menyentuhnya.

Gerbang:
- CI TypeScript + production build.
- Smoke test HTTP untuk route utama dan auth guard.
- Deploy Production setelah Batch B dan C yang dibutuhkan siap.
- Verifikasi visual desktop/mobile dan E2E setelah deploy; jangan mengklaim lulus sebelum hasil nyata tersedia.

## Audit statis sinkronisasi yang telah dilakukan

- Host memulihkan snapshot lokal hanya jika valid untuk room, host, match, dan roster yang sedang dimuat.
- Host memproses action secara berurutan; sequence yang salah, aksi bukan giliran, room/match yang salah, dan payload terlalu besar ditolak.
- Pemain non-host menerima snapshot host dengan validasi map, roster, artifacts, gates, challenge, status, dan sequence.
- Host reconnect mempublikasikan snapshot; pemain yang reconnect meminta sinkronisasi.
- Host offline membuat permainan dijeda untuk pemain lain. Host dapat membantu giliran pemain yang tidak hadir; tidak ada polling.
- Hasil akhir ditulis per akun dengan `matchId` sebagai run ID. RPC idempoten mencegah retry menghasilkan poin ganda.
- `finish_misi_pulau` mengubah status room secara bersyarat dari `starting` ke `finished`; retry pada room yang sudah `finished` diterima sebagai duplikat aman.
- Batas 1–15 pemain konsisten pada core, snapshot protocol, dan validasi start Misi Pulau di lobby.
- Batch tambahan memperketat snapshot: bentuk objek pesan/state harus tepat, posisi/artifact tidak boleh membawa field asing, dan challenge hanya boleh berisi `gateId` serta teks soal. Ini mencegah field internal seperti kunci jawaban ikut tersisip ke snapshot.

Audit ini adalah pemeriksaan source, bukan bukti perilaku Realtime di browser. Broadcast private-channel policy, reconnect nyata, dan dua akun/perangkat tetap perlu E2E.

## Status verifikasi dan arsip

- Mini Universe CI #780: SUCCESS pada commit `00d0845ded275a7c274578175e2b4b6453f50af1` — game/protocol/regression tests, Content Pack tests, validator, TypeScript, dan production build lulus.
- Regression test baru memastikan snapshot menolak field tambahan dan challenge tidak dapat membawa properti jawaban.
- Database Migration CI #52: SUCCESS — seluruh migration berhasil diterapkan pada disposable local Supabase dari database kosong. Tidak ada perubahan SQL pada batch ini.
- Code Archive #1094: SUCCESS — artifact `17742934528`, 495.141 byte, source SHA sama dengan commit di atas, kedaluwarsa 24 Maret 2027.
- HEAD `main` diverifikasi identik dengan source commit arsip.
- Status deployment terkini diringkas pada bagian Status rilis batch di atas.

Tautan bukti:
- [Mini Universe CI #780](https://github.com/heins14/grisan-universe/actions/runs/51527464284)
- [Database Migration CI #52](https://github.com/heins14/grisan-universe/actions/runs/51525619567)
- [Code Archive #1094](https://github.com/heins14/grisan-universe/actions/runs/51527464271)
- [Source commit](https://github.com/heins14/grisan-universe/commit/00d0845ded275a7c274578175e2b4b6453f50af1)

## Batch kerja berikutnya

1. Tambahkan regression coverage untuk lifecycle room Misi Pulau: host refresh, host tab hilang, non-host reconnect, duplicate finish, dan hasil RPC retry.
2. Periksa kebijakan RLS private Broadcast secara statis dan melalui migration tests; jangan menganggap policy send/receive sudah benar hanya karena channel dapat dibuat oleh service role.
3. Setelah perubahan tersebut lulus CI, buat arsip baru dan verifikasi SHA terhadap main.
4. Siapkan batch deployment DB → Edge Functions → Vercel yang sempit; jangan menggabungkan perubahan lain yang tidak terkait.

## Pembaruan batch room lifecycle + checkpoint SQL — 24 Desember 2026

Source saat audit: `0e1fda3957bf6bc99b55e7cf1073981edc318673`.

- Room Misi Pulau kini mengunci aksi pemain ketika status room bukan `starting`; koneksi dan status host tetap menjadi syarat, giliran offline masih dapat dibantu host.
- Aturan aksi dipindahkan ke helper murni yang diuji dan memiliki deklarasi TypeScript.
- Regression tests memeriksa room `finished`, room `waiting`, koneksi/host offline, giliran pemain, dan host assist.
- Audit menemukan fragmen SQL yatim setelah grant pada migration checkpoint. Fragmen dibuang; migration sekarang hanya satu fungsi utuh, satu assignment `match_value`, dan berakhir tepat pada grant authenticated.
- UUID checkpoint diperiksa panjang 36 karakter serta pola UUID; payload tetap maksimal 512 byte dan hanya lima field yang diizinkan.
- Mini Universe CI #? — run `51528990282`: SUCCESS pada source `0e1fda3957bf6bc99b55e7cf1073981edc318673`; Content Pack, game/protocol/security/checkpoint tests, validator, TypeScript, dan production build lulus.
- Code Archive run `51528990271`: SUCCESS, artifact `17745051540`, 495.732 byte, source SHA sama dengan commit di atas.
- Database Migration CI run `51528990320` masih berada pada langkah start disposable Supabase stack pada pemeriksaan terakhir; clean reset untuk versi migration yang sudah dibersihkan ini belum boleh diklaim lulus.
- Tidak ada migration Production, Edge deployment, atau Vercel deployment.

Gerbang deployment: Batch A code gate lulus; Batch B menunggu clean reset migration versi terbaru. Private Realtime dan dua akun/perangkat tetap memerlukan E2E sebelum aktivasi room Misi Pulau di Production.

## Hasil gerbang Batch B — 24 Desember 2026

- Database Migration CI #56 (run `51528990320`) SUCCESS: stack Supabase disposable berhasil start dan seluruh migration berhasil diterapkan dari database kosong.
- Migration hardening yang diuji adalah versi pada source `0e1fda3957bf6bc99b55e7cf1073981edc318673`; file migration pada commit dokumentasi ini tidak berubah. Compare commit membuktikan hanya lima file dokumentasi yang berubah setelah pengujian tersebut.
- Mini Universe CI #787 (run `51528990282`) SUCCESS: game/protocol/security/checkpoint tests, Content Pack tests, validator, TypeScript, dan production build.
- Code Archive #1112 (run `51529314654`) SUCCESS, artifact `17743204893`, 497.380 byte, source SHA `92fc5e5b33ced0e4dc877d990a08c644c59124a7`.
- Gerbang kode dan clean migration reset untuk batch ini lulus. Production migration, Edge deploy, Vercel deploy, private Realtime E2E, dan dua perangkat masih belum dilakukan.

## Audit kebijakan Realtime dan arsip dokumentasi

- Audit statis migration Realtime: SELECT room Broadcast dibatasi pada anggota room; INSERT generik anggota room dihapus; `turn_action` mengikat actor ke `auth.uid()` dan room Misi Pulau berstatus `starting`; `sync_request` hanya anggota room; `state_sync` hanya host terautentikasi. Presence tetap memakai policy terpisah.
- Database Migration CI #56 telah lulus clean reset untuk migration yang sama dengan source sebelum pembaruan dokumentasi.
- Code Archive #1113: artifact `17745365974`, 498.246 byte, source `ec8666b964bfb19e82a05d19891515569720ef44`.
- Arsip setelah commit dokumentasi ini akan diverifikasi kembali terhadap HEAD `main`.
- Audit ini bersifat source/migration review; perilaku private Realtime antar dua browser masih menunggu E2E.

## Regression result idempotency dan room finish — 24 Desember 2026

- Ditambahkan regression tests yang membaca kontrak migration ledger dan RPC hasil akhir: unique `reference_key`, key per player+run, `ON CONFLICT DO NOTHING`, serta deteksi duplikat melalui row count.
- Ditambahkan regression tests untuk `finish_misi_pulau`: hanya host, finish retry aman ketika sudah `finished`, dan update bersyarat dari `starting`.
- Mini Universe CI #788 (run `51529764189`) SUCCESS: 51/51 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, dan production build.
- Code Archive run `51529764222` SUCCESS, artifact `17743913790`, 499.540 byte, source `ec6ff5fa563227e91fed9a71df642c936ea2d971`.
- Tidak ada SQL/function code berubah pada batch test ini; DB Migration CI #56 tetap menguji migration SQL terbaru. Tidak ada Production deploy.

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


## Batch E — Antrean checkpoint solo (24 Desember 2026)

Cakupan:
- Serialisasi write checkpoint yang jarang, tanpa polling atau write per langkah.
- Setiap pemanggil menunggu checkpoint yang dijadwalkannya selesai.
- Kegagalan write tidak memblokir checkpoint berikutnya atau retry manual.

Gerbang:
- Regression tests: write pertama tertahan, checkpoint kedua menunggu, urutan write, dan queue tetap hidup setelah error.
- Mini Universe CI #797: game/protocol/security/checkpoint tests, Content Pack tests/validator, TypeScript, dan production build.
- Arsip source harus sama dengan HEAD main; tidak ada migration karena SQL tidak berubah.

Source code batch: 8bfdb6518423fd5a5c37ce3f28260ef610de521b.
Code Archive #1139: artifact 17746594195, 509.770 byte, SHA-256 50e10253fbf2066dd467c6a0a9973e0ed563fed2bb2309253adbebd76e44063b.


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


## Batch koreksi keterbacaan Lounge — 24 Desember 2026
- Scope runtime hanya app/globals.css: mengganti pola starfield bergerak menjadi dot texture statis yang jarang; latar biru muda/lavender/krim; header navy-teal; kartu putih; tipografi gelap konsisten.
- Perbaikan target: empty-state room dan link avatar/profil diberi permukaan putih, teks gelap, ukuran/line-height nyaman, serta focus-visible.
- Regression test: scripts/lounge-background.test.mjs memeriksa overlay, reduced motion, palet final, empty-state, dan link profil.
- Tidak ada perubahan gameplay, room protocol, Supabase, Edge Functions, atau struktur database.
- Gerbang rilis: Mini Universe CI lengkap + Code Archive pada source commit yang sama; satu Production deployment setelah CI sukses. Visual browser desktop/HP dan E2E nyata tetap dicatat terpisah.


## Hasil batch koreksi keterbacaan Lounge — 24 Desember 2026
- **Source/runtime:** df7fe4042c6dedfacd63689ac50ddb124e28bbc2.
- **Production:** dpl_GHX5GZzsVidpVc6LmdXCvh4veyRv READY, alias https://grisan-universe-heins14-6684.vercel.app.
- **CI:** Mini Universe CI #816 SUCCESS; 68/68 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, production build.
- **Archive:** Code Archive #1200 SUCCESS; artifact 17751312639, 528,534 bytes, SHA-256 1d4701bb01cf619ed5d6899fcdffd468a44977ef2eb9c7ee5392adf89051b048; 186 files.
- **Backend:** tidak ada migration atau deploy Edge Function. Gameplay/room protocol tidak berubah.
- **Pemeriksaan tersisa:** lihat tampilan aktual di desktop dan HP; login admin; alur room dengan dua akun/perangkat. CI bukan pengganti E2E browser.

 
## Batch Misi Pulau 3D + reconnect — 24 Desember 2026
- **Visual runtime:** komponen baru `app/games/misi-pulau/world.tsx` membangun pulau 3D Three.js dengan avatar Universe, tile terrain 3D, pohon, artefak, gerbang, dan portal finish. Room + solo menggunakan scene yang sama.
- **Kontrol:** WASD/panah diteruskan ke event `move` pada core lama; tombol arah tetap tersedia untuk sentuh. Aturan peta, tantangan matematika, koleksi, giliran, dan result tidak berubah.
- **Realtime:** presence host tidak menjadi syarat aktivasi setelah snapshot tersedia. Guest meminta snapshot berulang setiap 2.5 detik sampai sinkron, dan satu aksi tertunda dicoba ulang otomatis setiap 2.5 detik sampai sequence-nya dikonfirmasi host. Host mengirim snapshot ulang ketika menerima `sync_request` dan retry sekali jika ACK terlambat.
- **Biaya/backend:** tidak ada migration atau Edge Function deploy; tidak ada write database per langkah. Hasil dan solo checkpoint mengikuti desain lama.
- **Test gate:** `scripts/misi-pulau-world.test.mjs` masuk ke `test:games`. CI lengkap, TypeScript, dan production build wajib lulus sebelum satu batch Production deploy.
- **E2E manual belum diklaim:** perlu desktop/HP WebGL dan dua akun/perangkat untuk uji start, move, challenge, reconnect, dan finish.

- Aksi host untuk giliran offline menggunakan `actorId` host + `turnPlayerId` pemilik giliran; protocol menolak delegasi dari non-host. Pastikan tes core, room protocol, dan RLS/security suite lulus.


## Hasil batch Production — Misi Pulau 3D
- Source runtime: `61e6f3a92dfe1fac2a653710e27582fe14d436a4`.
- CI #838: SUCCESS, 77/77 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, Production build.
- Production: `dpl_5dzV8o8V2DktBcYFPEPJBEoJz1xF` READY; alias utama `mini-universe.vercel.app`.
- Code Archive #1255: artifact `17752643966`, 536,445 bytes, 188 file.
- E2E visual dan dua perangkat tetap sebagai pemeriksaan lanjutan; deployment tidak menunggu tes nyata yang tidak tersedia.


## Batch hemat kuota Realtime Misi Pulau — 24 Desember 2026
- Audit menemukan sinkronisasi posisi sebelumnya mengirim Broadcast sekitar 6–7 kali/detik per pemain. Karena setiap Broadcast dihitung satu pesan terkirim ditambah satu pesan untuk setiap subscriber, room 15 pemain dapat menghasilkan sekitar 1.500 delivery events/detik hanya dari gerakan.
- Perubahan batch: gerakan avatar tetap sepenuhnya lokal dan render tetap 3D mulus; sinkronisasi posisi antar-avatar melalui Supabase dihapus. Room tetap multiplayer sebagai sesi bersama: roster/online presence terlihat, setiap pemain punya progres dan timer sendiri, dan satu event `player_finished` dikirim saat selesai untuk status room. Tidak ada tabel/log gerakan atau write DB per frame.
- Snapshot posisi lokal diperlambat menjadi paling banyak sekali per detik untuk state browser; tidak memengaruhi animasi atau kontrol gerak.
- Checkpoint solo dihemat dari setiap 3 menjadi setiap 5 jawaban benar; checkpoint akhir tidak lagi ditulis terpisah karena RPC hasil akhir sudah mencatat penyelesaian.
- Tidak ada migration, tabel, Edge Function, atau service baru. Target: menurunkan Realtime messages/egress secara material dan menjaga jalur hasil akhir idempoten.
- Verifikasi otomatis dan Code Archive dijalankan pada commit batch; uji browser visual dan E2E dua akun tetap dicatat terpisah.


## Rilis hemat kuota Realtime — Production — 24 Desember 2026
- PR #6 merged ke `main`; merge commit `4c79710c39419836a59f5ea828bb104eb31a455e`.
- Mini Universe CI #871 SUCCESS: Content Pack tests, 79 game/protocol/regression tests, validator, TypeScript, dan production build lulus.
- Vercel Production `dpl_6QyaHi5M55T26Mawt2i2ha979HsK` READY dari commit yang sama; alias utama `https://mini-universe.vercel.app` dan `https://grisan-universe-heins14-6684.vercel.app` sudah terpasang.
- Tidak ada migration, perubahan tabel, RPC, Edge Function, atau deployment backend Supabase pada batch ini. Gerakan avatar multiplayer sekarang lokal; Realtime hanya untuk presence dan event selesai, sedangkan hasil disimpan melalui RPC idempoten.
- Uji visual WebGL desktop/HP dan E2E dua akun/perangkat masih menunggu pemeriksaan nyata. CI/build lulus tidak menggantikan E2E.


## Batch kamera nyaman Misi Pulau — 24 Desember 2026
- Mengacu pada prinsip third-person camera Cinemachine: dead zone, soft follow/damping, dan batas gerak kamera. Referensi: Unity Cinemachine Position Composer (https://docs.unity.cn/Packages/com.unity.cinemachine%406.6/manual/CinemachinePositionComposer.html) dan Unreal Engine camera lag (https://www.unrealengine.com/tech-blog/six-ingredients-for-a-dynamic-third-person-camera).
- Kamera tidak lagi menempel langsung pada koordinat avatar. Anchor kamera memiliki dead zone 2,2 unit; setelah avatar keluar dari area tersebut kamera mengejar bertahap dengan damping dan batas kecepatan 5,5 unit/detik.
- Rotasi kamera mengejar arah avatar secara bertahap, dengan batas 1,6 radian/detik dan interpolasi posisi kamera lebih lembut. Gerakan avatar, kecepatan, kontrol keyboard/sentuh, checkpoint, dan alur 20 soal tidak diubah.
- Implementasi memakai helper murni tanpa dependency/layanan baru. Tes mencakup dead zone, batas kecepatan, lintasan sudut terpendek, delta waktu ekstrem, dan integrasi kamera 3D.
- Pengujian visual WebGL desktop/HP dan E2E dua perangkat tetap perlu verifikasi nyata setelah rilis.


## Rilis kamera nyaman Misi Pulau — Production — 24 Desember 2026
- PR #7 merged ke main; merge commit `e4dd1a5a3139215ec02a59e2921a2ee090f5d415`.
- Mini Universe CI #873 pada PR dan CI #874 setelah merge: SUCCESS. Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build seluruhnya lulus.
- Vercel Production `dpl_8Xb5tE5x3gj7GAEzagBJKa4XYAW6` READY dari commit yang sama; alias utama `https://mini-universe.vercel.app` sudah terpasang.
- Code Archive #1285 SUCCESS, artifact ID `17756444764`, ukuran 556.419 byte, SHA-256 `0a5aeb2d8100c394b1366ed44705b61087ce230ad6ed3170632b34f78d2b39b2`, retensi sampai 24 Maret 2027. Arsip ini memuat kode hasil merge; pembaruan dokumentasi rilis ini akan memicu arsip dokumentasi terbaru berikutnya.
- Tidak ada perubahan Supabase, migration, tabel, RPC, Edge Function, atau dependency baru pada batch kamera ini.
- Uji visual WebGL desktop/HP dan E2E dua akun/perangkat tetap belum dilakukan; jangan disamakan dengan CI/build yang lulus.


## Batch kendali arah + jeda + audio — 24 Desember 2026

Scope:
- Kunci heading kamera ke view awal; kamera hanya melakukan positional follow dengan dead zone yang sudah ada.
- Gerak keyboard/panah dihitung dalam basis kamera sehingga maju/kiri/kanan konsisten terhadap layar; avatar menghadap arah geraknya.
- Tambahkan tombol jeda/simpan dan resume. Timer dibekukan; solo memakai RPC checkpoint yang sudah ada, room memakai sessionStorage.
- Tambahkan SFX dan musik sintetis lokal (Web Audio API) dengan tombol mute; tidak ada media remote atau Supabase traffic.
- Tidak mengubah 20 soal, skor, room flow, leaderboard, atau mekanik finish.

Gerbang:
1. Tes helper arah pada beberapa sudut dan input diagonal/netral.
2. Tes pause timing, checkpoint callback, dan room local persistence.
3. Tes kontrak audio lokal; seluruh test:games, Content Pack, validator, TypeScript, dan Production build.
4. Code Archive harus cocok dengan commit yang diuji.
5. Deploy Production hanya setelah CI dan arsip sukses; visual/audio browser dan dua perangkat tetap dicatat sebagai E2E pending.


### Hasil deployment batch kendali arah/jeda/audio — 24 Desember 2026
- PR #8 + hotfix PR #9 merged ke main; source `1c83c04d371fd6f0d03e37dfc023b7ceced64987`.
- CI #879 (PR hotfix) dan #880 (main) SUCCESS. Main: 90/90 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, production build.
- Vercel Production READY `dpl_5GJUWrYfxno4YQxLKXatvSGnUMUi`, alias utama `https://mini-universe.vercel.app`.
- Code Archive #1292 SUCCESS; artifact `17759012072`, 560,964 bytes, SHA-256 `f0669a9b3a8f5f60e4111d29a0ba4a69ee28591129eaf5cf3ca76c851ee2c633`.
- No Supabase migration/schema/Edge/Realtime changes. Real-device E2E remains pending.


### Hasil batch arah/kamera/pemicu soal — 24 Desember 2026
- PR #10 merged: `8dc39609e9b67135f541d3982d5e4c38ec1a835a`.
- PR CI #882 dan main CI #883 SUCCESS: 94/94 game/protocol/regression tests, 4/4 Content Pack tests, validator, TypeScript, Production build.
- Vercel Production READY `dpl_FBYTvmhEu1PTKLBXuSqfn6C2UBuN`; alias `https://mini-universe.vercel.app`.
- Code Archive #1298: artifact `17758464093`, 562,990 bytes, SHA-256 `cbc8c03f4b2c87f3779e69bbc7385e5d00ef6268cbf627d3c555c126fd779717`.
- Supabase untouched: zero schema/RPC/Edge/Realtime changes and zero additional backend writes.
- Visual desktop/mobile and full 20-checkpoint E2E remain pending.

## Batch koreksi kiri-kanan + kamera manual — 24 Desember 2026

Scope runtime:
- Balik tanda sumbu lateral pada helper gerak berbasis kamera; pertahankan pemetaan maju/mundur dan normalisasi diagonal.
- Tambahkan tombol kamera putar kiri/kanan dengan langkah 45°, transisi halus yang dibatasi kecepatan, dan reset sudut awal.
- Pastikan basis gerak membaca arah kamera yang sedang tampil, termasuk saat kamera sedang berputar.
- Pertahankan D-pad, checkpoint re-arm, 20 soal, scoring, finish, room, dan beban backend.

Gerbang verifikasi:
1. Uji unit arah kiri/kanan dan maju/mundur pada heading dasar dan heading berputar.
2. Uji kontrak UI kamera: dua arah putar, reset, easing, dan tidak mengubah input/rotasi avatar.
3. Jalankan seluruh game/protocol tests, Content Pack, validator, TypeScript, dan Production build.
4. Arsipkan source commit yang diuji dan cocokkan SHA/artefak.
5. Production deploy hanya setelah CI dan arsip sukses. Uji visual WebGL desktop/HP dan E2E perangkat dicatat terpisah, tidak dianggap lulus dari CI.

## Rilis Production — koreksi kiri-kanan dan kamera manual Misi Pulau — 24 Desember 2026
- PR #11 merged ke `main`; source commit `7e9c13955acfb4683ef2d03f55b9347ea433f14a`.
- CI PR #885 dan Main CI #886 SUCCESS. Main: 95/95 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript check, dan Production build lulus.
- Vercel Production READY: `dpl_9Pi5qoxHcqGBg1HGAiQ1VjCSqacc`; alias utama `https://mini-universe.vercel.app` dan alias `https://grisan-universe-heins14-6684.vercel.app`.
- Code Archive #1304 SUCCESS: artifact `17760501633`, 566,193 bytes, SHA-256 `13f01f7be5cff4bf720af4efb646d3765b8513bd85b6bc38107ed29eb79bc1c4`, source commit sama dengan Production; retensi sampai 24 Maret 2027.
- Arsip dokumentasi pascarilis #1321 SUCCESS: run `51573040534`, artifact `17761669224`, 573,174 bytes, SHA-256 `0578cdf491b837845160e9e4a0cad553abb22fbc511ba0a6bebcb370d43483a1`, source docs commit `2c393bb000793ad73cd90b4bc992ebf47f7f2368` (retensi sampai 24 Maret 2027).
- Supabase tidak berubah: tanpa migration, schema, RPC, Edge Function, Realtime, dependency, atau write tambahan.
- E2E WebGL desktop/HP, rasa orbit kamera, kontrol sentuh, dan siklus misi penuh masih perlu pemeriksaan nyata; tidak diklaim lulus dari CI.

## Batch HUD poin sementara + panduan gerbang — 24 Desember 2026
Scope:
1. Tampilkan preview poin berdasarkan elapsed time + wrong answers, menggunakan helper scoring yang sama dengan hasil akhir dan SQL.
2. Perbarui preview setiap detik seiring HUD timer; saat pause/win waktu berhenti/final.
3. Setelah 20/20 benar, tampilkan tombol panduan yang membuka peta dan mengarahkan kamera ke gerbang (0,27); tidak teleport atau menyelesaikan misi otomatis.
4. Jangan menambah panggilan Supabase, migration, RPC, Edge Function, Realtime, atau dependency.

Gerbang: regression score parity + boundary, exit bearing, UI visibility condition, seluruh game tests, Content Pack tests/validator, TypeScript, Production build, source archive; deploy Production hanya setelah seluruh pemeriksaan otomatis sukses. Visual WebGL desktop/HP dan E2E perangkat tetap dicatat terpisah.

## Rilis Production — HUD poin sementara dan panduan gerbang Misi Pulau — 24 Desember 2026
- PR #12 merged ke `main`; runtime source commit `02d607ff90df750861c8bbcd47bad4b7ad3ff7f2`.
- Main CI #888 (run `51570600442`) SUCCESS: 97/97 game/protocol/regression tests, 4/4 Content Pack tests, Content Pack validator, TypeScript, dan Production build lulus.
- Vercel Production READY: `dpl_VkwWVHyYZXjHP8QoncAy8cSFL8U4`; alias `https://mini-universe.vercel.app`, `https://grisan-universe-heins14-6684.vercel.app`, dan git-main alias aktif.
- Code Archive #1310 SUCCESS: artifact `17760763150`, 569,534 bytes, SHA-256 `ab6383b8a23744a1f56273a4e41d047ee8721cbd18b95ea6e89427082d409c7d`; source SHA sama dengan commit Production; retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase: fitur poin sementara dan panduan gerbang dihitung/dioperasikan di client; tanpa migration, schema, RPC, Edge Function, Realtime, query/write baru, atau dependency.
- Verifikasi browser WebGL nyata, layout desktop/HP, arah kamera ke gerbang pada posisi berbeda, dan siklus finish lengkap masih menunggu uji perangkat; tidak diklaim lulus dari CI.
