# Arah Multiplayer Game Tambahan — 24 Desember 2026

Kontrak fondasi website, game HTML, hasil, sinkronisasi room, dan peta modular kini dipusatkan di [Baseline Platform Game](GAME_PLATFORM_BASELINE_2026-12-24.md). Inventaris seluruh jenis permainan ada di [Inventaris Game Fun First](GAME_INVENTORY_FUN_FIRST_2026-12-24.md).

## Keputusan produk

Grisan Circuit tetap menjadi satu game sederhana di Grisan Universe, bukan seluruh isi pengalaman bermain. Hub Game harus berkembang menjadi kumpulan pengalaman dengan mekanik berbeda agar anak tidak cepat bosan. Game tambahan berikutnya diprioritaskan sebagai co-op/multiplayer, bukan sekadar menambah runner solo lain.

Prinsip wajib:
- Fun First: permainan harus terasa menyenangkan sebelum menambah fitur belajar.
- Anak bermain bersama: ada tujuan bersama, giliran/peran yang saling melengkapi, dan kesempatan berdiskusi.
- Satu mekanik inti yang jelas; variasi jangka panjang berasal dari peta, tantangan, tema, dan materi, bukan sistem teknis yang makin rumit.
- Gameplay dan animasi di browser. Supabase tidak dipanggil per soal, pilihan, frame, gerakan, atau perubahan skor.
- Skor game tambahan bersifat gamifikasi/trust-based; bukan nilai akademik resmi.
- Jangan mengubah alur Grisan Circuit atau membuat backend/room kedua.

## Referensi yang ditinjau

1. Gnomes at Night / cooperative maze — contoh permainan labirin kooperatif untuk 2–4 pemain yang mengandalkan komunikasi dan kerja sama, bukan hanya adu kecepatan. Referensi: REMC Table Top Games for the Classroom, https://sites.google.com/northwested.org/remc2central/table-top-games-for-the-classroom.
2. Cooperative play — permainan kolaboratif membangun tujuan bersama, komunikasi, mendengar, berbagi, dan pemecahan masalah. Contoh yang mudah diadaptasi antara lain Piece by Piece, Team Tower Building, dan Crossing the River. Referensi: Begin Learning, https://www.beginlearning.com/parent-resources/cooperative-games-for-kids/.
3. Autowuzzler / real-time multi-user game — referensi teknis menunjukkan multiplayer real-time memerlukan sinkronisasi state dan penanganan host/authority; pendekatan client-first mudah menjadi tidak konsisten ketika host terputus. Kita tidak menyalin kompleksitas Colyseus/physics server karena kebutuhan awal jauh lebih ringan. Referensi: Smashing Magazine, https://www.smashingmagazine.com/2021/10/real-time-multi-user-game/.
4. Supabase Realtime Broadcast — cocok untuk pesan berlatensi rendah antarpemain dalam channel yang sama; Broadcast dan Presence tidak memerlukan polling database untuk setiap update. Gunakan pesan ringkas, bukan aliran posisi per frame. Referensi: https://supabase.com/docs/guides/realtime/broadcast dan https://supabase.com/docs/guides/realtime/authorization.

## Game tambahan pertama yang direkomendasikan: Misi Pulau (co-op)

Genre: petualangan labirin/puzzle kooperatif.

Tujuan tim: menjelajahi pulau, membuka jalur dengan tantangan ringan, mengumpulkan artefak, lalu mencapai titik pulang bersama.

Loop permainan:
1. Satu sampai lima belas pemain masuk ke room Lounge yang sama; jika hanya satu pemain, core tetap berjalan sebagai solo turn.
2. Host memilih Misi Pulau; semua anggota room menerima peluncuran game yang sama.
3. Peta dibuat dari satu seed/match ID agar seluruh browser melihat susunan yang sama.
4. Pemain bergiliran memilih langkah/arah. Satu aksi diskret dikirim melalui Realtime Broadcast; tidak ada stream posisi/frame.
5. Saat menemukan gerbang/tantangan, pemain yang mendapat giliran menjawab soal. Teman dapat berdiskusi lewat chat room yang sudah ada.
6. Jawaban benar membuka jalur/bonus. Jawaban salah memberi umpan balik dan kesempatan mencoba strategi lain, bukan hukuman yang membuat pemain tersisih.
7. Tim menang bersama ketika artefak terkumpul dan tujuan tercapai. Variasi berikutnya dapat berupa peta, rintangan, tema, serta kategori soal.

Versi awal dibuat kecil: satu peta pendek, giliran sederhana, beberapa tantangan perkalian/pembagian dasar, satu kondisi menang. Jangan mulai dengan dunia terbuka, inventori, crafting, toko, avatar baru, atau sistem level yang kompleks.

## Arsitektur multiplayer paling ringan

- Reuse room Lounge yang sudah ada (racing_rooms, membership, host, leave) dan private topic racing-room:<roomId> yang sudah dipakai.
- Jangan menambah tabel state/log game, Edge Function per aksi, vendor multiplayer, atau service baru. Satu migration policy Broadcast yang sangat terbatas mungkin diperlukan; itu hanya otorisasi, bukan penyimpanan aksi.
- Room tetap berstatus waiting; jangan memanggil racing-game?action=start_room, karena itu khusus Grisan Circuit.
- Host mengirim satu event peluncuran game; seluruh anggota room membuka halaman game yang sama.
- Gunakan Broadcast hanya untuk event diskret: game_start, turn_action, challenge_result, state_sync, game_finish.
- Payload minimum: matchId, seq, actorId, action. Validasi bentuk, ukuran, room ID, dan urutan event di browser; abaikan event duplikat/lama dan aksi di luar giliran.
- Host menjadi koordinator state untuk versi awal. Browser lain menggambar state dan mengirim aksi. Ini mode santai/trust-based, bukan sistem anti-cheat.
- Jika host terputus, game dijeda dan pemain kembali ke room; jangan membuat host migration otomatis pada versi pertama.
- Reconnect meminta snapshot terbaru dari host. Jika snapshot tidak tersedia, kembali ke room secara aman.
- Saat selesai, setiap pemain mengirim satu ringkasan akhir melalui RPC idempoten yang sudah tersedia. Gunakan matchId sebagai runId yang sama untuk semua pemain; idempotensi tetap per akun. Tidak ada pencatatan per giliran.
- Batasi peserta pada kapasitas room yang sudah ada. Uji dua browser/akun dahulu sebelum menguji lebih banyak pemain.

## Mengapa bukan real-time racing/soccer dahulu?

Gerakan kontinu membutuhkan banyak pesan dan sinkronisasi fisika, serta menambah kasus lag, tab tidur, dan host disconnect. Game bergiliran tetap multiplayer nyata karena keputusan satu pemain memengaruhi seluruh tim, tetapi lalu lintasnya hanya satu pesan per aksi. Jika kelak anak menginginkan game aktif berbasis gerakan, audit terpisah dapat menguji batas pesan Realtime dan kemampuan perangkat sebelum diputuskan.

## Tahap pengerjaan

1. [x] Audit katalog, room, private Realtime, dan jalur pencatatan hasil yang sudah ada.
2. [x] Tetapkan keputusan produk dan arsitektur tanpa migration/backend baru.
3. [ ] Implementasikan peluncuran dari room Lounge dan halaman Misi Pulau versi minimum.
4. [ ] Tambahkan sinkronisasi event turn-based, validasi urutan/duplikasi, dan pemulihan snapshot.
5. [ ] Tambahkan satu RPC hasil per pemain di akhir permainan.
6. [ ] CI/build dan Code Archive.
7. [ ] E2E dua akun/perangkat: host mulai, pemain bergiliran, reconnect, host disconnect, hasil masuk ledger dan Hall of Fame.
8. [ ] Setelah dua pemain stabil, uji bertahap sesuai kapasitas room yang sudah ada.

## Batas perubahan

Grisan Circuit tetap berjalan pada alur saat ini: room → host start → countdown → lima soal server → BOOST → finish → hasil. Misi Pulau adalah pilihan game tambahan di room Lounge dan tidak mengganti atau mengubah alur tersebut.

Status pada tanggal dokumen ini: audit dan keputusan arsitektur selesai; implementasi multiplayer Misi Pulau belum dimulai. Tidak ada klaim E2E atau deployment.

## Inventaris dan batas beban — 24 Desember 2026

Inventaris lintas genre, prioritas, dan aturan biaya Supabase dipusatkan pada [GAME_INVENTORY_FUN_FIRST_2026-12-24.md](GAME_INVENTORY_FUN_FIRST_2026-12-24.md). Misi Pulau tetap game multiplayer pertama yang direkomendasikan; game lokal seperti Tantangan Ingatan/Puzzle Kata dapat menyusul tanpa backend.

Koreksi penting tentang beban:
- Broadcast Realtime tidak menulis row database, tetapi tetap memakai kuota Realtime dan koneksi WebSocket. Target gameplay adalah nol query/insert database per langkah, bukan klaim nol penggunaan Supabase.
- Gunakan satu channel private room yang sudah ada. Jangan membuat channel baru per pemain/aksi atau koneksi berulang.
- Private channel saat ini sudah dipakai untuk menerima event room dan chat; chat dikirim melalui Edge Function dengan service role. Itu **belum membuktikan** browser player diizinkan mengirim Broadcast langsung. Audit policy Broadcast `send` untuk anggota room sebelum implementasi; jika tidak tersedia, pilih relay terautentikasi paling tipis tanpa menulis log database, atau ubah pendekatan.
- Presence hanya untuk status online; jangan menggunakannya untuk posisi, giliran, atau state permainan.
- State sementara tidak perlu disimpan ke tabel. Satu RPC hasil di akhir hanya untuk pemain yang memang perlu mendapat poin.
- Jika game hanya latihan lokal dan tidak perlu Hall of Fame, tidak perlu RPC hasil.

Status inventaris: [x] kategori dan prioritas permainan dicatat; [x] target biaya interaksi dicatat; [ ] implementasi Misi Pulau; [ ] audit izin Broadcast send; [ ] E2E dua akun/perangkat.


## Koreksi hasil audit izin Broadcast — 24 Desember 2026

Dokumentasi resmi Supabase mengonfirmasi pendekatan yang lebih sederhana daripada relay Edge Function untuk setiap langkah:
- Client dapat mengirim Broadcast langsung melalui WebSocket.
- Policy RLS Broadcast/Presence dihitung ketika client bergabung ke private channel; tidak perlu query membership pada setiap pesan.
- Broadcast client tidak disimpan secara default. Pesan hanya disimpan jika sender mengaktifkan `persist`; Broadcast dari database adalah jalur yang menyimpan row.
- Dengan policy INSERT yang hanya mengizinkan extension `broadcast` dan memeriksa membership pada topic room, client dapat mengirim event turn tanpa request Edge Function per aksi dan tanpa row log permanen.
- Jangan memberi izin extension `persistence`, jangan memakai `persist`, dan jangan membuat policy global.

Audit source menemukan migration lama secara eksplisit menghapus policy `room members can send room broadcasts`; migration Presence yang aktif hanya mengizinkan extension `presence`. Maka implementasi Misi Pulau memerlukan satu migration policy yang sempit untuk Broadcast send anggota room. Ini bukan tabel baru dan bukan log game. Uji clean migration dan dua akun harus lulus sebelum dipakai.

Referensi resmi: https://supabase.com/docs/guides/realtime/broadcast dan https://supabase.com/docs/guides/realtime/authorization.

## Status fondasi channel setelah audit Chat/Broadcast — 24 Desember 2026
- Chat Lounge yang berjalan saat ini tetap melalui Edge Function untuk memverifikasi keanggotaan room dan mengirim pesan ephemeral; bukan jalur aksi Misi Pulau.
- Untuk Misi Pulau, client tetap dapat memakai private room Broadcast INSERT policy yang dibatasi membership. Gunakan payload kecil, event diskret, dan sequence guard; jangan menulis tiap aksi ke database.
- Global announcement berada pada topic terpisah dan tidak boleh digunakan untuk sinkronisasi state game.
- Tes unit validasi teks dan Deno check telah lulus; E2E authorization/channel dua akun masih pending.

## Implementasi core Misi Pulau — 24 Desember 2026
- Ditambahkan modul murni `lib/games/misi-pulau-core.mjs` sebagai fondasi aturan permainan, tanpa UI, koneksi Realtime, atau penulisan database.
- Versi awal memakai satu pion tim yang digerakkan bergiliran, dua variasi peta 6×6 deterministik dari matchId, tiga artefak, tiga gerbang soal perkalian/pembagian, dan satu titik pulang.
- Event lokal memiliki `matchId`, `seq`, `actorId`, `actionId`, dan aksi terbatas `move`/`answer`. Reducer menolak match salah, event lama/lompat, pemain bukan giliran, payload terlalu besar, gerakan keluar peta/menabrak tembok, dan aksi saat tantangan belum selesai.
- Tantangan menghasilkan soal deterministik dari matchId dan gerbang. Jawaban salah mempertahankan giliran dan tantangan; jawaban benar membuka gerbang lalu meneruskan giliran.
- Tes Node mencakup validasi jumlah/keunikan pemain, layout deterministik, ukuran dan urutan event, giliran, batas peta, tembok, tantangan benar/salah, immutability, kondisi menang, dan keterjangkauan semua artefak/titik pulang pada kedua layout.
- Ini baru core lokal yang dapat diuji. Belum ada peluncuran dari Lounge, adapter Broadcast, UI permainan, pemulihan snapshot, atau RPC hasil. Jangan aktifkan di katalog/Production sebelum integrasi dan CI selesai.


## Kontrak pesan room Misi Pulau — 24 Desember 2026
- Menambahkan helper murni `lib/games/misi-pulau-room-protocol.mjs` untuk membatasi pesan aksi turn dan snapshot state sebelum adapter WebSocket dipasang.
- Pesan aksi diikat ke room dan melewati validator event core yang sama: match, sequence, aktor giliran, bentuk aksi, dan ukuran payload.
- Snapshot hanya diterima jika room, host, match, roster berurutan, sequence, ukuran, peta, artefak, gerbang, tantangan, dan status sesuai kontrak versi 1.
- Helper ini adalah validasi sisi browser untuk protokol permainan santai, bukan pengganti RLS atau autentikasi pengirim. Broadcast masih memerlukan private channel dan otorisasi anggota room.
- Belum ada UI, adapter Realtime, launch event, result RPC, deployment, atau E2E. Tahap berikutnya menghubungkan helper ke satu channel room yang sudah ada.

### Verifikasi tes protokol room
- CI #663 SUCCESS pada commit `c9df036ba764753fe3d591d0d3135e959320df62`: 23 tes gabungan, ContentPack tests/validation, TypeScript, dan production build.
- Snapshot sequence yang sama sengaja diterima agar client dapat meminta snapshot host setelah reconnect; sequence yang lebih lama tetap ditolak.
- Adapter Realtime dan UI belum diintegrasikan. Status E2E, deploy, dan hasil ledger tetap pending.

## Lounge room multi-game — 24 Desember 2026
- Satu daftar room dan satu membership backend tetap dipakai untuk semua game room. Game dipilih host sebelum room dibuat, lalu metadata game ikut dikembalikan pada snapshot/list room.
- Kartu room menampilkan game, kode, host, jumlah pemain, dan status agar pemain tahu apakah membuat room baru atau bergabung.
- Hanya Grisan Circuit yang selectable saat ini. Misi Pulau nonaktif sebagai pilihan room sampai integrasi co-op selesai; jangan mengizinkan room Misi Pulau diluncurkan oleh `racing-game`.
- Kolom `game_slug` memiliki default Grisan Circuit agar room lama tetap terbaca. RPC baru menerima slug eksplisit dan Edge Function lobby memvalidasi game yang aktif.
- Migration dan Edge Function tersimpan di repo, belum diterapkan/deploy ke Production. CI database, functions, frontend, dan arsip adalah gerbang berikutnya.

### Verifikasi room multi-game
- Satu sumber metadata room dipusatkan di `lib/games/room-catalog.json`; UI dan Edge Function menggunakan katalog yang sama.
- Create dan join server menolak game yang belum aktif. Start/activate balapan memiliki guard game slug, sehingga room masa depan tidak salah masuk ke Grisan Circuit.
- Mini Universe CI #688, Supabase Functions CI #84, dan Database Migration CI #33 lulus. Code Archive #842 cocok dengan commit source yang diuji.
- Misi Pulau masih disabled sampai adapter/UI/hasil co-op terintegrasi. Migration belum diterapkan Production dan belum ada E2E/deployment.

## Misi Pulau — integrasi room runtime (24 Desember 2026)
- Tetap memakai Lounge, `racing_rooms`, `racing_room_players`, dan private topic `racing-room:<roomId>`; tidak ada backend room baru atau tabel aksi/game-state.
- Host memulai lewat Edge Function lobby. Server mengunci room, menulis `active_match_id` sekali, lalu mengirim `game_start`. Anggota yang kembali dapat membuka pertandingan melalui activeMatchId dari room snapshot.
- Broadcast client: `turn_action` hanya jika actorId = auth.uid() dan akun masih anggota room; `sync_request` hanya anggota; `state_sync` hanya host. RLS menghapus policy insert Broadcast umum. Room metadata mendapat SELECT read-only terbatas anggota untuk pemeriksaan policy.
- Snapshot host ada di sessionStorage tab host; reconnect meminta snapshot terbaru. Host offline mem-pause permainan, tanpa host migration. Host dapat membantu giliran anggota yang tidak hadir.
- Hasil kemenangan menggunakan RPC ledger yang sudah ada satu kali per akun, runId = matchId. Tidak ada penulisan DB per langkah.
- Misi Pulau aktif di katalog room dan Hub, tetapi Hub mengarah ke Lounge, bukan standalone quiz wrapper.
- Mini Universe CI #731 dan Supabase Functions CI #90 SUCCESS; Database Migration CI #44 menunggu hasil clean reset. Belum ada Production migration, deployment, atau E2E dua perangkat.

## Mode solo dan checkpoint Misi Pulau (24 Desember 2026)
- Satu core reducer mendukung 1–15 pemain. Mode solo menggunakan satu playerId dan tidak membuat room atau channel Realtime; mode room memakai Lounge room 1–15 anggota.
- Hub menawarkan dua pilihan eksplisit: MAIN BERSAMA dan JELAJAH SENDIRI.
- Mode solo menyimpan satu checkpoint terbaru per akun melalui RPC. Payload ringkas: matchId, posisi, artefak terkumpul, gerbang terbuka, dan status. Tidak ada event log, sequence, jawaban, atau riwayat langkah.
- Save dipanggil saat artefak/gate/win milestone dan setiap lima aksi valid. Jika save sedang berjalan, checkpoint terbaru diantrikan; tidak ada polling atau write per langkah.
- Saat resume, peta dibangun ulang secara deterministik dari matchId dan state ringkas dipulihkan. Challenge aktif tidak disimpan; checkpoint sebelumnya tetap menjadi titik kembali.
- Circuit solo sudah mempunyai dua AI rival lokal di Three.js. Mereka berjalan di browser, tidak punya akun, tidak memakai Realtime, dan disembunyikan saat race room memakai pemain sungguhan.
- Migration checkpoint berada di repo dan sudah lulus clean local reset CI; belum diterapkan ke Production.


## Koreksi keputusan: solo dan room satu pemain — 24 Desember 2026
- Misi Pulau memiliki dua cara masuk: JELAJAH SENDIRI dari Hub tanpa room/Realtime, atau room Lounge yang sama dengan 1–15 anggota.
- Bila room berisi satu anggota, host tetap dapat memulai; core menerima satu playerId dan giliran otomatis kembali ke pemain tersebut. Dua sampai lima belas anggota bergiliran memakai pawn tim.
- Checkpoint solo hanya menyimpan satu snapshot terakhir per akun (matchId, posisi, status, artefak, gerbang). Snapshot ditulis saat milestone atau setiap lima aksi valid, bukan setiap gerakan. Tidak ada polling, heartbeat, atau event log.
- Circuit solo sudah memakai dua rival AI lokal di browser. Mereka hanya visual/gameplay AI, bukan akun palsu; pada race room, AI disembunyikan dan peserta asli digunakan.
- RPC pada halaman solo dan multiplayer diperbaiki agar konteks Supabase tetap terikat. Tes regresi memastikan kedua jalur menggunakan binding yang benar.
- Mini Universe CI #765 SUCCESS dan Code Archive #1027 SUCCESS pada commit 4419df90eb3ea0c20df6cf71f4266c56dbbf1ccd. Production migration/deployment dan E2E masih pending.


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
