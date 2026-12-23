## Prioritas stabilisasi berikutnya — 23 Desember 2026

**Fokus: satukan alur Room → Ready → Start → Race → Finish/Leave sebelum menambah fitur.**

1. Hapus seluruh dependensi runtime kualifikasi secara kolektif; pertahankan attempt lama hanya sebagai histori.
2. Perbaiki pemulihan room kedaluwarsa pada aksi current/get supaya pengguna tidak terjebak di room lama.
3. Jadikan status room, kesiapan anggota, RPC start/leave, dan attempt race sebagai satu kontrak sumber kebenaran.
4. Jalankan CI + migration + Deno check + Code Archive dan browser E2E dua akun.
5. Setelah alur inti lulus, lanjutkan audit regresi fitur Universe lain. Jangan menambah fitur baru atau deploy Production sebelum gerbang ini lulus.

Rincian bukti dan matriks: [ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23](ROOM_FLOW_ROOT_CAUSE_AUDIT_2026-12-23.md).

# Roadmap Grisan Universe

## Hub Game — 23 Desember 2026
- [x] Tambahkan dua game HTML mandiri ke Hub Game.
- [x] Tambahkan navigasi Hub Game di Lounge.
- [ ] Verifikasi akses game desktop dan HP setelah Production deploy.
- [ ] Integrasi skor hanya jika diminta; bukan bagian rilis ini.


## Fokus aktif — 23 Desember 2026 (HUD dan kontrol lintasan)
- [x] Perbaiki keterbacaan HUD dan meter BOOST.
- [x] Tambahkan tap kiri/kanan lintasan, tetap mendukung swipe.
- [x] Sederhanakan kontrol layar menjadi tombol jeda saja.
- [x] Jauhkan obstacle dari gate kuis tanpa mengubah lima checkpoint.
- [ ] CI, deploy Production, uji visual HP/desktop, dan E2E dua akun.


## Status pelaksanaan terbaru — 23 Desember 2026
- [x] Keputusan simplifikasi: hapus kualifikasi room terpisah; room baru memakai posisi start acak otomatis. Alur cukup siap → host mulai → lima soal balapan.
- [x] Migration Production 24/24; `grid_mode` default `random`, waiting room aktif dikonversi ke random.
- [x] Edge Functions Production: racing-game v12 dan racing-lobby v6 ACTIVE; JWT verification tetap aktif.
- [x] Main CI #472, Functions CI #33, Database Migration CI #8, Code Archive #35 SUCCESS.
- [x] Vercel Production READY pada commit `9ed7f2e`; `/lounge` dan `/racing` merespons HTTP 200.
Bagian ini menjadi acuan aktif. Checklist dan snapshot lebih lama tetap disimpan sebagai riwayat; bila berbeda, ikuti bagian ini.

- [x] Lounge room-first, avatar 3D, room membership, room code, ready/unready dan host transfer.
- [x] Grisan Circuit: lima soal server, BOOST, finish, AI, audio, dan reward ledger.
- [x] Multiplayer source: semua pemain siap → host start atomik → posisi acak server → shared countdown → per-player race attempts, kart remote Broadcast dan standings.
- [x] Supabase Production 24/24 migration; Edge Functions aktif admin v6, leaderboard v7, racing-game v12, racing-lobby v6.
- [x] Perbaikan fairness collision: rival contact tidak mengurangi nyawa; pelindung habis tidak mengakhiri attempt.
- [x] BOOST visual: api knalpot, underglow, speed streaks, FOV kamera dan kenaikan speed selama lima detik.
- [x] Keluar room dari Lounge dan layar race; attempt aktif ditutup, host ditransfer, pemain dapat pindah room.
- [x] Lounge: roster dan chat dalam dropdown agar scene 3D lebih lega; chat tertutup secara default.
- [x] Lounge: tombol gerak mendukung sentuh tahan di HP, tanpa menghapus kontrol keyboard desktop.
- [x] Main CI #471, Functions CI #33, Database Migration CI #7, Code Archive #35 SUCCESS; Vercel Production deployment `dpl_5wjKjfDN2u1JXvoMiFjrrAws5wdh` READY.
- [x] Vercel Production READY pada commit `9ed7f2e`.
- [ ] Browser E2E dua akun/perangkat untuk collision, BOOST, leave/host transfer/join room teman dan hasil.
- [ ] Uji fisik HP: dropdown roster/chat, safe-area, sentuh tahan, pelepasan tombol, dan regresi keyboard desktop.
- [ ] Regresi visual desktop/ponsel; setelah dua pemain stabil, uji 5 → 10 → 15 pemain dan ukur Realtime/latency.
- [ ] Integrasi CBT read-only tetap backlog terpisah.

**Langkah aktif berikutnya:** uji browser dengan dua akun pada alur nyata. Perbaiki hanya temuan yang terbukti, lalu perbarui dokumentasi dan arsip. Jangan memperluas scope sebelum gerbang ini lulus.

Diperbarui: 23 Desember 2026.

## Fokus aktif — stabilisasi Grisan Circuit
- [x] Lounge fullscreen 3D dengan Presence.
- [x] Grisan Circuit solo: kart, lima soal server, BOOST, pause, finish, ledger.
- [x] Audio sintetis dengan tombol efek dan musik terpisah.
- [x] Tombol BOOST manual untuk membuka soal selama balapan.
- [x] AI tanpa teleport, menghindari rintangan, dan menerima penalti tabrakan.
- [x] Pemisahan lapisan HUD, audio, BOOST, dan kontrol arah.
- [ ] Uji end-to-end desktop/ponsel termasuk AI, BOOST, audio, HUD, dan performa WebGL.

## Multiplayer — tahap berikutnya setelah solo stabil
1. Host memulai room setelah anggota siap; server menetapkan countdown/start timestamp.
2. Satu race session dan attempt pribadi per pemain.
3. Supabase Realtime Broadcast untuk snapshot posisi/lajur terbatas (target awal 10–15 update/detik); Presence hanya untuk roster.
4. Ranking berdasarkan lap/checkpoint/progress, bukan posisi layar.
5. Reconnect/grace period; pemain putus digantikan AI setelah batas waktu.
6. Uji dua akun/perangkat dan beban bertahap sampai target 20–100 pemain total.

## Batas arsitektur
- Room, kode, roster, ready/unready, dan private room topic belum berarti multiplayer race.
- Broadcast posisi adalah sinkronisasi visual awal, bukan fisika server-authoritative/anti-cheat penuh.
- Tidak menulis posisi kart per frame ke PostgreSQL.
- Evaluasi Node/Colyseus hanya bila pengukuran membuktikan Broadcast tidak cukup.
- CBT sumber tetap read-only dan belum terintegrasi.


## Penguatan fondasi room — selesai 22 Desember 2026
- [x] Satu pemain hanya memiliki satu membership room pada satu waktu; dijaga oleh unique index dan advisory lock RPC.
- [ ] Uji dua permintaan join bersamaan untuk akun yang sama.
- [ ] Lanjutkan ke countdown/race session setelah kontrak room dan pengujian dua akun terverifikasi.


## Kontrol dan AI — patch implementasi
- [x] Tombol sentuh kiri/kanan besar untuk ponsel; swipe dan keyboard tetap didukung.
- [x] Rival mulai di belakang pemain dan mengejar secara bertahap.
- [x] Deteksi benturan kart pemain–rival dengan cooldown dan knockback.
- [ ] Uji langsung ponsel: tap, swipe, tabrakan kart, penalti nyawa, dan perilaku AI menghindari rintangan.


## Room-first lounge — implementasi awal
- [x] Pemain tanpa room langsung melihat daftar room sebagai halaman awal lounge.
- [x] Buat room dan gabung lewat kode dari halaman daftar.
- [x] Setelah masuk room, tampilkan scene lounge, roster, kode, ready/unready, dan keluar.
- [x] Profil menyediakan empat gaya avatar DiceBear tanpa unggah/unduh.
- [x] Chat sementara per room dan ticker pengumuman dari pesan yang ditandai speaker.
- [ ] Uji dua akun nyata untuk chat, ticker, roster, dan pergantian room.
- [ ] Evaluasi moderasi chat sisi server sebelum penggunaan siswa secara luas.
- [ ] Multiplayer race tetap menunggu solo stabil dan kontrak start bersama.


## Penguatan fondasi sebelum fitur room berikutnya
- [x] Room create + membership host atomik.
- [x] Leave + transfer host + delete room kosong atomik.
- [x] Roster berubah melalui trigger database dan private Broadcast; snapshot server tetap sumber kebenaran.
- [x] Hilangkan global Presence dari scene; peserta 3D dibatasi pada room aktif.
- [x] Tutup jalur Broadcast INSERT dari browser.
- [x] Validasi chat di Edge Function; chat ephemeral tanpa tabel pesan.
- [x] Cleanup room waiting yang kedaluwarsa saat action lobby.
- [ ] Uji dua akun: create/join/ready/leave/host transfer, termasuk aksi hampir bersamaan.
- [ ] Pastikan Realtime Allow public access nonaktif dan uji isolasi antar-room.
- [ ] Uji chat dua arah, nama pengirim tidak dapat dipalsukan, penolakan link/pesan panjang, dan ticker.
- [ ] Pertimbangkan rate limit global/moderasi sebelum chat dipakai luas di sekolah.
- [ ] Baru setelah lobby lolos uji dan Grisan Circuit solo stabil, desain countdown/race session.


## Fokus audit dan batch perbaikan — 22 Desember 2026
Fitur baru ditahan sampai temuan audit selesai diperbaiki. Urutan:
1. **Batch 0 — database/migration:** [x] 18 nama/versi migration repository cocok dengan history live; [x] default avatar_config lengkap; [x] privilege game_profiles minimum. [ ] Uji provisioning peserta baru dan edit profil via browser; tinjau index FK bila query plan/volume mendukung.
2. **Batch 1 — Avatar Studio:** [x] builder voxel bersama; [x] rambut spiky dihapus dari pilihan baru dan fallback data lama; [x] outfit badan/lengan/bawahan; [x] tab kategori; [x] tombol Kembali ke Lounge; [x] thumbnail SVG lokal. [ ] Build, browser, simpan/muat ulang, multi-angle, dua akun, desktop/ponsel.
3. **Batch 2 — Grisan Circuit:** [x] gate/obstacle period 250 dan zona aman setelah gate; [x] cooldown hit 1,2 detik; [x] label skor sesi vs poin akun; [x] overlay HUD lebih ringan; [x] BOOST timer dari question_started_at; [x] satu active attempt per pemain; [x] Edge Function v10. [ ] Browser test lima gate, resume, tabrakan, BOOST, finish, dan leaderboard. Respawn/checkpoint dan idempotensi final answer masih perlu penilaian/uji.
4. **Batch 3 — stabilitas:** room refresh retry, admin provisioning, Realtime/chat, CI reproducibility, Deno check, browser E2E desktop/ponsel.
Semua perubahan dikerjakan pada satu branch terkoordinasi dan dirilis setelah verifikasi. Tidak mengubah alur utama dan tidak menambahkan multiplayer race.

## Masukan pengguna — Lounge, starting grid, dan pengelolaan PIN (22 Desember 2026)

### Batch 3A — Lounge/room dan kesiapan balapan
- [ ] Naikkan kapasitas room dari 8 menjadi target 15 pemain. Audit constraint database, validasi Edge Function, UI, dan batas payload/Realtime secara bersamaan; jangan hanya mengganti angka di UI.
- [ ] Jelaskan status room secara nyata: waiting/menunggu berarti room belum dimulai, bukan tombol Siap yang gagal. Tampilkan jumlah siap/total dan syarat mulai.
- [ ] Host dapat memulai sesi ketika minimal 2 pemain berada di room dan semua pemain yang ikut sesi sudah siap; tetapkan aturan untuk pemain yang belum siap (misalnya tidak ikut sesi tersebut atau host menunggu), lalu implementasikan konsisten di server dan UI.
- [ ] Tambahkan countdown/start timestamp server untuk sesi bersama. Jangan menganggap ready/unready saat ini sebagai race start; saat ini ready hanya status roster dan balapan tetap solo.
- [ ] Rancang tahap multiplayer race sebagai satu alur utuh: room → ready → host start → countdown → sesi/attempt per pemain → hasil. Sinkronkan gerak seperlunya dengan Broadcast, bukan PostgreSQL per frame.
- [ ] Sebelum mengunci multiplayer, sediakan satu free qualification run per pemain/sesi untuk mengukur performa dan mengurutkan starting grid. Hasil terbaik mendapat posisi start terdepan, berikutnya berurutan; evaluasi juga opsi acak terbatas jika data kualifikasi seri/tidak tersedia. Kriteria skor, tie-break, dan pencegahan farming ditetapkan di server.
- [ ] Perpanjang lintasan dan atur ulang jarak gate/obstacle sebagai desain lintasan terpadu; pastikan zona aman setelah soal, jarak reaksi cukup, dan durasi race seimbang. Tidak cukup sekadar menambah panjang geometri.
- [ ] Uji room 2, 8, dan 15 pemain, termasuk dua akun/perangkat, start hampir bersamaan, pemain belum siap, reconnect, dan batas kapasitas.

### Batch 3B — Admin peserta dan PIN massal
- [ ] Tambahkan pemilihan banyak peserta untuk reset PIN sekaligus dan cetak ulang kartu PIN dalam satu batch (contoh 30 peserta), bukan satu peserta per operasi.
- [ ] Izinkan admin menetapkan PIN sendiri saat reset atau saat pembuatan massal, dengan opsi PIN otomatis yang mudah dicatat. Validasi format dan duplikasi secara server-side; jangan menampilkan PIN lama atau menyimpan PIN mentah di database.
- [ ] Alur cetak kartu mendukung satu lembar/berkas berisi banyak kartu, nama, kelas, username/kode pemain, dan PIN baru; preview jumlah kartu dan hasil cetak sebelum eksekusi.
- [ ] Periksa apakah reset massal perlu rotasi kredensial Auth, dampak sesi aktif, atomicity, rate limit, serta kegagalan parsial. Sediakan ringkasan sukses/gagal per peserta dan mekanisme retry aman.
- [ ] Pertahankan identitas akun yang sama saat reset PIN agar seluruh riwayat, skor, dan leaderboard tidak terpecah.

### Prinsip identitas pemain
Nickname cepat/random boleh menjadi tampilan atau alias, tetapi jangan membuat akun/identitas baru setiap kali pemain masuk. Gunakan satu identitas pemain stabil di belakang nickname agar track record tetap menyatu. Hindari login rumit; evaluasi kode pemain + PIN sederhana, kartu PIN, dan pemulihan/reset massal oleh admin. Jangan mengorbankan kesinambungan riwayat demi login tanpa identitas.

- [ ] Untuk kapasitas 15, ubah batas `current.slice(0, 12)` di `three-world-scene.tsx` dan desain ulang formasi/kamera agar 15 peserta plus avatar lokal terlihat jelas tanpa beban render berlebihan.

### Status verifikasi Batch 1
- [x] GitHub Actions #355 — TypeScript check dan production build SUCCESS.
- [x] Tidak ada Vercel preview/production deployment dari branch audit.
- [ ] Uji browser visual, simpan/muat ulang, dua akun, multi-angle, desktop/ponsel sebelum rilis.


## Implementasi Batch 3A/3B — 23 Desember 2026

- [x] Source migration untuk kapasitas room baru 15 pemain; existing room mempertahankan kapasitas tersimpan. **Belum diterapkan ke Supabase.**
- [x] Source RPC create room menetapkan kapasitas 15; join tetap divalidasi atomik di database.
- [x] Roster Lounge/scene disiapkan untuk 15 pemain (14 avatar anggota lain + avatar lokal).
- [x] Lounge menampilkan jumlah pemain siap dan menjelaskan bahwa status siap belum memulai balapan bersama.
- [x] Admin: source reset PIN massal semua/peserta pilihan, PIN khusus 6–8 angka, hasil sukses/gagal per pemain, serta cetak banyak kartu.
- [x] PIN khusus tersedia pada pembuatan akun massal.
- [ ] Terapkan migration dan deploy Edge Function admin saat rilis terkoordinasi.
- [ ] CI/build, Deno check, uji browser, reset 30 peserta, dan cetak kartu.
- [ ] Multiplayer start/countdown/session/qualification/grid belum dibuat: solo race belum memiliki session ID bersama dan metrik finish kualifikasi. Jangan menampilkan tombol mulai bersama sebelum kontrak itu tersedia.

Detail: [Batch Lounge dan PIN 23 Desember 2026](LOBBY_AND_PIN_BATCH_2026-12-23.md).


### Perbaikan lanjutan 23 Desember 2026
- [x] Audit RPC join: kapasitas dihitung dari `racing_rooms.max_players`, sehingga mendukung 15 setelah migration.
- [x] PIN massal: validasi kode dan PIN duplikat serta PIN otomatis unik per batch.
- [x] Pintasan Reset PIN dari daftar peserta menuju tab Kartu PIN.
- [ ] Tunggu CI #373, lalu lakukan pemeriksaan final source/migration sebelum jadwal rilis.


## Status verifikasi terakhir
- GitHub Actions #374 **SUCCESS** pada commit kode `e261febe388162360c72de1aee37b67e6a5b4824`: TypeScript check dan Next.js production build berhasil. UI commit `6cd7cda` dan perubahan Edge Function admin `f58b020` + `e261febe` termasuk dalam tree yang diuji; commit setelahnya hanya memperbarui arsip.
- Branch audit terakhir saat pembaruan catatan: `0951fbe0283ef35c191b78950263ca09a7f89158` (dokumen).
- CI tersebut tidak menjalankan Deno check untuk Supabase Edge Functions. Fungsi admin belum dideploy; validasi runtime autentikasi dan reset PIN tetap menunggu pengujian staging/terkontrol.
- Audit skema race: `racing_rooms.started_at` tersedia, tetapi `racing_attempts` belum memiliki `room_id`, jenis attempt, atau durasi finish. Artinya sesi room dan hasil kualifikasi belum dapat dihubungkan secara aman; desain sesi berikutnya perlu mengikat attempt pada room, menyimpan waktu hasil dari server, dan membatasi satu kualifikasi per pemain per room.


## Verifikasi final source — 23 Desember 2026
- GitHub Actions #379 **SUCCESS**: TypeScript check dan Next.js production build.
- Supabase Functions CI #5 **SUCCESS**: Deno type-check untuk `admin-player-management`, `racing-lobby`, `racing-game`, dan `leaderboard`.
- CI Deno sempat menemukan ketidakcocokan tipe join kelas pada Edge Function admin serta tipe client/query pada lobby. Keduanya diperbaiki; empat Edge Function kini lolos Deno check.
- Ini hanya validasi source. Belum ada uji autentikasi langsung, reset PIN akun nyata, atau room 15 pemain. Migration dan Edge Function admin tetap belum diterapkan/deploy.


## Desain sesi race room — 23 Desember 2026
- [x] Tetapkan rancangan hemat untuk satu room = satu event race, kualifikasi gratis satu kali per pemain, starting grid dari hasil server, countdown bersama, lima checkpoint/soal, hasil final per room.
- [x] Pilih Broadcast per checkpoint yang sudah tervalidasi; tidak ada penulisan posisi kart setiap frame.
- [ ] Implementasikan sebagai satu batch migration + RPC/Edge Function + UI, lalu uji 2 dan 15 akun. Belum ada tombol start bersama sampai seluruh alur siap.
- Detail: [RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23](RACE_SESSION_AND_QUALIFICATION_DESIGN_2026-12-23.md).

## Batch 3C — lintasan untuk 15 peserta (23 Desember 2026)
- [x] Lebar jalan dinaikkan dari 15 menjadi 20 unit (sekitar 33% lebih lebar) agar tiga jalur utama memiliki ruang samping lebih lega.
- [x] Jarak pusat jalur diatur ulang dari 4,5 menjadi 5,5 unit; garis pembatas, rintangan, koin, gerbang soal, dan gerbang finish ikut diselaraskan dengan geometri baru.
- [x] Starting grid untuk 15 peserta dirancang sebagai 5 baris × 3 kolom, bukan 15 jalur berdampingan. Ini mempertahankan tiga jalur kendali yang sudah dipakai solo game sekaligus memberi ruang antrean start yang realistis.
- [ ] Validasi visual kamera, tikungan, tabrakan, dan formasi 15 kart dalam browser sebelum rilis.
- [ ] Geometry track saat ini masih lurus; penambahan tikungan/variasi rute dilakukan setelah sistem progres/gate diperbarui agar obstacle dan lima soal tetap sinkron.
- Referensi desain: SuperTuxKart menyarankan track tidak terlalu sempit dan menyebut track perlu tetap playable hingga 20 kart; Game Developer membahas lebar track dan peluang passing; Mario Kart 8 Director menjelaskan track perlu didesain ulang saat jumlah pemain, perilaku kart, dan kamera berubah. Lihat [TRACK_WIDTH_AND_GRID_RESEARCH_2026-12-23.md](TRACK_WIDTH_AND_GRID_RESEARCH_2026-12-23.md).


## Integrasi gameplay — koreksi audit 23 Desember 2026
- Lebar jalan dan tiga lane adalah perubahan geometri pada scene balap yang sudah ada; tidak dibuat engine atau sistem lane baru.
- Room 15 anggota belum berarti 15 kart tampil. Scene balap saat ini masih menampilkan kart lokal + dua rival AI; grid 5×3 masih rancangan.
- Attempt, kualifikasi, dan hasil race selanjutnya harus memakai `racing_attempts` yang sama. Tidak membuat tabel qualification/results paralel.
- Room tetap memakai `racing_rooms` dan `racing_room_players`; countdown memakai `started_at` yang sudah tersedia.
- Temuan integrasi dan batas implementasi: [INTEGRATION_AUDIT_2026-12-23.md](INTEGRATION_AUDIT_2026-12-23.md).
- Rancangan sesi telah direvisi agar memperluas `racing-game` dan `racing_attempts`, bukan membuat jalur attempt kedua.


## Status kualifikasi room — 23 Desember 2026
- [x] Hubungkan portal Lounge ke halaman Grisan Circuit yang sama dengan konteks `roomId` dan kelas room.
- [x] Tambahkan validasi server untuk anggota room, status waiting, kelas, dan satu kualifikasi per pemain-room melalui `racing_attempts` yang sama.
- [x] Pertahankan latihan solo sebagai default; attempt lama tetap `practice`.
- [ ] Tampilkan status kualifikasi pada daftar anggota dan jadikan syarat tombol siap.
- [ ] Implementasikan host start, countdown bersama, grid 5×3, 14 kart remote, serta hasil race pada attempt yang sama.
- [ ] Terapkan migration, deploy Edge Function/Vercel secara terkoordinasi, lalu uji dua akun dan 15 akun.
- Detail: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md). Belum ada perubahan Production.


## Room qualification follow-up
- [x] Roster menampilkan hasil/status kualifikasi dan waktu tempuh.
- [x] Syarat siap diperiksa di UI dan server setelah kualifikasi selesai.
- [x] Broadcast pembaruan roster tanpa polling agresif.
- [ ] Susun grid 5×3 berdasarkan benar terbanyak, waktu tercepat, lalu posisi stabil.
- [ ] Host start, countdown bersama, dan satu official race attempt per pemain pada sesi room.
- [ ] Render seluruh 15 kart dan validasi 2 akun lalu 15 akun.
- Arsip: [ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md](ROOM_QUALIFICATION_IMPLEMENTATION_2026-12-23.md).

- [x] Hitung peringkat kualifikasi deterministik (benar terbanyak, waktu tercepat, ID sebagai pemutus seri) dan tampilkan di roster. Ini dasar urutan grid; visual grid 5×3 tetap belum dibuat.


## Starting grid fleksibel dan realtime hemat — keputusan 23 Desember 2026
- [x] Tetapkan mode kualifikasi khusus, hasil solo/practice terbaik, dan acak server-side.
- [x] Tetapkan fallback undian bagi peserta mode hasil solo yang belum memiliki hasil solo valid.
- [x] Tetapkan private Realtime event-driven + snapshot server, dengan refresh manual sebagai cadangan; tanpa polling agresif.
- [ ] Tambahkan mode grid ke kontrak room dan roster.
- [ ] Terapkan aturan kelayakan ready dan host start sesuai mode.
- [ ] Susun grid server-side dan simpan snapshot posisi pada `racing_attempts.grid_position`.
- [ ] Countdown memakai `racing_rooms.started_at`; lanjutkan ke kart remote dan Broadcast terbatas.
- [ ] Ukur beban/latency sebelum mempertimbangkan layanan realtime terpisah.
- Detail: [ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md](ROOM_STARTING_GRID_AND_REALTIME_DECISIONS_2026-12-23.md).


## Re-baseline arsitektur room — 23 Desember 2026
Audit terpadu menggantikan urutan tambal-sulam fitur. Implementasi berikutnya harus satu batch kontrak schema + server + UI + race route + scene:
- [x] Audit source dan Production DB secara read-only; identifikasi gap migration/deploy.
- [x] Tetapkan mode qualification, solo-best, random; fallback undian untuk hasil solo yang tidak tersedia.
- [x] Tetapkan Realtime event-driven + snapshot dan refresh manual, tanpa polling berkala.
- [x] Identifikasi cleanup expired rooms yang saat ini berjalan pada hampir setiap aksi lobby sebagai operasi tulis yang perlu dipindah.
- [ ] Schema terpadu: `grid_mode`, attempt context/type, `grid_position`, elapsed-time backfill, indexes dan RPC atomik/idempotent.
- [ ] Server terpadu: mode eligibility, ready, host start, countdown, create/load race attempts, finish/reward semantics.
- [ ] Lounge UI: mode selection, mode edit host, ready state, refresh manual dan reconnect.
- [ ] Satu race route dan satu scene untuk practice/qualification/official race; remote kart + bounded Broadcast.
- [ ] CI dan regression, dua akun, lalu 15 akun; ukur Realtime sebelum menimbang layanan eksternal.
- [ ] Migration dan Edge Function deploy terkoordinasi; Vercel deploy setelah seluruh alur selesai.
Detail utama: [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md).


## Status implementasi multiplayer terpadu — 23 Desember 2026
- [x] Mode starting grid qualification / solo-best / random pada source branch audit.
- [x] RPC atomik untuk perubahan mode + reset ready, dan start room + grid + seluruh race attempts.
- [x] Countdown memakai `racing_rooms.started_at`; tidak ada polling DB setiap detik.
- [x] Satu `racing_attempts` untuk practice/qualification/race; qualification tidak memberi poin tambahan.
- [x] Kart remote ditampilkan pada satu Three.js scene melalui private Realtime Broadcast terbatas sekitar 4 Hz/pemain; tanpa write posisi ke PostgreSQL.
- [x] Cleanup expired room dipindah dari operasi baca/ready ke create room.
- [ ] Review dan uji SQL migration pada database non-production.
- [x] GitHub Actions Mini Universe CI #447 SUCCESS (TypeScript check + production build).
- [x] Supabase Functions CI #29 SUCCESS (Deno type-check).
- [ ] Uji dua akun/perangkat untuk ketiga mode, countdown, answer/fail, host disconnect, active practice conflict, dan reconnect.
- [ ] Uji 15 peserta dan ukur Realtime messages/latency/reconnect.
- [x] Tampilan standings room dasar dari `racing_attempts` (peringkat, benar, durasi, BOOST).

Status ini hanya berlaku pada branch `audit/comprehensive-2026-12-22`. Production dan `main` belum berubah. Detail: [ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23](ROOM_MULTIPLAYER_IMPLEMENTATION_2026-12-23.md).

## Status terbaru 23 Desember 2026 — urutan berikutnya
Source audit untuk tiga mode grid, atomic start, countdown, kart remote, standings, refresh manual, roster lock, dan leave/fail saat race sudah selesai; CI #447 dan Supabase Functions CI #29 SUCCESS. Checklist implementasi awal pada bagian historis di atas dianggap selesai pada level source.

Urutan yang tersisa:
1. Dapatkan persetujuan biaya development branch Supabase (quotation US$0.01344/jam), atau pilih lingkungan PostgreSQL non-production lain tanpa biaya.
2. Terapkan migration secara berurutan dan uji RPC/constraint/grants di lingkungan non-production.
3. Uji browser dengan dua akun pada tiga mode, start ganda, countdown, answer/fail, leave, dan reconnect.
4. Uji 5 → 10 → 15 pemain dan ukur Realtime/latency.
5. Baru siapkan release terkoordinasi ke Production dan Vercel; main tetap tidak berubah sebelum semua gate lulus.


## Fondasi Pengelola dan Universe — 23 Desember 2026
- [x] Dashboard dinamis /admin/activity dari server Grisan.
- [x] Rekap peserta, poin, jumlah sesi, kelas/sekolah, aktivitas terakhir, dan riwayat Grisan Circuit.
- [x] Source klasemen Lounge: Universe/global, sekolah, dan kelas.
- [x] Source registry game HTML agar game baru cukup ditambahkan sebagai file + satu entri katalog.
- [ ] Main CI #491 dan deploy Production untuk klasemen Lounge + registry game.
- [ ] Uji browser admin, lounge, klasemen tiga scope, dan perangkat HP.
- [ ] Integrasi bank soal rekanan: API read-only khusus, sinkronisasi terkontrol, cache privat, sync log, dan validator tipe soal.
- [ ] Adapter hasil untuk game HTML agar skor server tercatat pada identitas pemain yang sama.

Rincian dan keputusan keamanan: [ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23](ADMIN_FOUNDATION_AND_UNIVERSE_ROADMAP_2026-12-23.md).


## Sinkronisasi soal rekanan — 23 Desember 2026
- [x] Source cache privat paket/soal dan sync log.
- [x] RPC server-only untuk menyimpan snapshot atomik, batas 100 paket/5.000 soal.
- [x] Source Edge Function action question-list dan question-sync.
- [x] Halaman pengelola /admin/questions.
- [x] Endpoint read-only rekanan disiapkan pada branch feat/grisan-readonly-question-sync.
- [ ] Database Migration CI #11 SUCCESS dan apply migration Production.
- [ ] Deploy Edge Function v8 setelah migration aktif.
- [ ] Merge/deploy endpoint rekanan setelah build dan schema diverifikasi.
- [ ] Set TKA_QUESTION_SYNC_URL dan TKA_QUESTION_SYNC_TOKEN sebagai secret server.
- [ ] Uji sync read-only, cek jumlah paket/soal, checksum, serta kunci tetap privat.


## Update setelah implementasi per-game question settings — 23 Desember 2026
- [x] Tabel assignment paket soal per game, RLS aktif dan hanya service_role.
- [x] Halaman /admin/questions dapat menyimpan pilihan paket untuk Grisan Circuit dan game pada registry.
- [x] Migration CI #13 SUCCESS dan migration Production diterapkan.
- [x] Edge Function admin-player-management v9 dan leaderboard v8 ACTIVE.
- [x] Main CI #506 SUCCESS, Code Archive #98 SUCCESS, Vercel Production READY.
- [ ] Merge/deploy endpoint read-only TKA dan konfigurasi secret.
- [ ] Sinkronisasi paket pertama dan verifikasi checksum serta private answer keys.
- [ ] Adapter runtime untuk membaca assignment, menyajikan soal, memvalidasi jawaban di server, dan mencatat hasil.


## Arah penyederhanaan yang disetujui — 23 Desember 2026
Fokus berikutnya disusun ulang agar tidak menambah kompleksitas backend:
1. Pertahankan `main` sebagai satu-satunya jalur kerja; jangan membuat branch fitur baru.
2. Rapikan dokumentasi status dan katalog game HTML. Game tetap berjalan lokal dan mengirim ringkasan hasil satu kali setelah selesai.
3. Pilih satu game HTML yang paling cocok untuk diadaptasi menjadi multiplayer berbasis room yang sudah ada. Jangan membuat layanan atau tabel baru. Bila integrasi realtime tidak sederhana, pertahankan versi solo dahulu.
4. Sederhanakan rekap skor agar game HTML dapat mengirim hasil akhir ke riwayat pemain memakai jalur aplikasi yang sudah tersedia.
5. Periksa opsi SSO CBT → Grisan yang paling sederhana. Tidak menyalin password; jangan mengimplementasikan integrasi sebelum kontrak login dari CBT dapat dipastikan.
6. Bank soal rekanan dan fitur admin lanjutan ditunda sampai alur utama game, akun, dan rekap hasil sederhana serta stabil.

**Tidak menjadi prioritas:** anti-cheat kompleks untuk game hobi, penambahan Edge Function hanya untuk game HTML, database terpisah per game, sinkronisasi gerakan per frame, dan deployment berulang untuk perubahan kecil.


## Stabilisasi Lounge/Waiting Room dengan beban minimal — 23 Desember 2026
- [x] Verifikasi Production: trigger database sudah mengirim private `room_changed`; tidak perlu helper event duplikat pada Edge Function lobby.
- [x] Pemeriksaan log: dua penolakan `Unauthorized` pada private topic room perlu ditelusuri.
- [x] Pengukuran 24 jam: 11 event `room_changed` tersimpan untuk 3 topik room; ini bukan total billing message karena penerima ikut dihitung.
- [x] Keputusan arsitektur: tetap gunakan Supabase Realtime; jangan menambah Ably/Pusher/Cloudflare Worker, polling, tabel, migration, atau Edge Function baru untuk fitur waiting room.
- [ ] Telusuri mengapa channel subscriber ditolak oleh policy private room; pastikan session/access token tersedia sebelum subscribe dan tetap valid.
- [x] Implementasi frontend coalescing: debounce 120 ms, satu request snapshot aktif, satu refresh susulan bila event datang saat fetch; snapshot terakhir dipertahankan saat error. Source commit `36c4458`.
- [ ] Uji dua akun/perangkat untuk join, ready/unready, leave, reconnect, dan pergantian sesi.
- [ ] Ukur event, request snapshot, latency, serta error setelah perbaikan.
- [ ] Telusuri penyebab `Unauthorized` dan validasi lifecycle session/token; belum ada bukti akar masalah.
- [x] Main CI #509 SUCCESS (TypeScript + production build) dan Code Archive #129 SUCCESS pada commit kode terakhir.
- [ ] Uji dua akun/perangkat, reconnect, serta ukur request snapshot/latency.
- [ ] Jangan deploy Production sampai auth dan coalescing lulus uji browser; dokumentasi-only commit tidak memicu Vercel deploy.

Detail: [LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md](LOUNGE_WAITING_ROOM_SYNC_AUDIT_2026-12-23.md). Rekap utama dan peta sistem: [PROJECT_MASTER.md](PROJECT_MASTER.md); keputusan, testing, dan riwayat: [DECISIONS.md](DECISIONS.md), [TESTING.md](TESTING.md), [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md).


## Fokus stabilisasi aktif — 23 Desember 2026

- Menyelesaikan satu alur Room → Ready → Start → Race → Finish/Leave tanpa kualifikasi runtime.
- Luluskan CI migration reset, Deno check, TypeScript/build, dan Code Archive.
- Uji browser dua akun/perangkat sampai hasil dan klasemen.
- Setelah alur inti lulus, lanjut audit regresi fitur Universe lainnya. Tidak menambah fitur baru selama stabilisasi.


## Catatan validasi CI — 23 Desember 2026

- Mini Universe CI #513: **SUCCESS** (TypeScript check dan production build).
- Supabase Functions CI #38: **SUCCESS** (Deno check untuk Edge Functions, termasuk racing-lobby dan racing-game).
- Code Archive #150 (commit kode) dan #151 (commit dokumentasi): **SUCCESS**.
- Database Migration CI #14: percobaan pertama gagal pada langkah **Start disposable local Supabase stack**; langkah `supabase db reset` tidak berjalan. Ini kegagalan infrastruktur sebelum migrasi diuji, bukan laporan SQL migration gagal. Percobaan ulang job sedang berjalan saat catatan ini dibuat.
- Browser E2E dua akun/perangkat tetap belum dilakukan. Belum ada deployment Production.

Jadi validasi kode dan Edge Function sudah lulus, tetapi validasi migration reset dan gameplay end-to-end belum boleh dinyatakan selesai.


## Pembaruan Database Migration CI — 23 Desember 2026

Percobaan ulang Database Migration CI #14 juga gagal pada langkah `Start disposable local Supabase stack`; langkah penerapan migrasi tidak dijalankan. Jadi belum ada hasil yang menyatakan SQL migration lulus atau gagal. Jangan deploy migration ke Production sampai ada lingkungan disposable yang berhasil menjalankan seluruh `supabase db reset`. TypeScript/build, Deno check, dan Code Archive tetap sukses. Browser E2E belum dilakukan.
