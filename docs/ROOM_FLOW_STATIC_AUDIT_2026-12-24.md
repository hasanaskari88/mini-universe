> **Status terkini batch Room/Race (24 Desember 2026):** gunakan [BATCH_REPAIR_STATUS_2026-12-24.md](BATCH_REPAIR_STATUS_2026-12-24.md) sebagai satu sumber status. Temuan yang sudah ditandai selesai di sana tidak boleh dicatat ulang sebagai pekerjaan terbuka tanpa bukti regresi baru. E2E dua akun masih menunggu perangkat, tetapi audit source dan CI tetap berjalan. Production belum diubah dan tidak ada Preview deployment.

# Audit statis alur Room → Race — 24 Desember 2026

## Tujuan
Memastikan kode aktif konsisten dengan alur tunggal Grisan Universe: room waiting → semua anggota siap → host mulai → countdown bersama → lima soal dan BOOST → finish → hasil/riwayat/leaderboard. Audit statis ini dapat dikerjakan tanpa menunggu dua perangkat; hasilnya tidak menggantikan pengujian runtime.

## Hasil pemeriksaan source

- Lobby aktif tidak lagi membaca attempt qualification/solo-best untuk menentukan status pemain atau kesiapan.
- UI Lounge hanya menampilkan status HOST / SIAP / MENUNGGU; halaman Racing dengan `roomId` masuk ke jalur balapan room bersama.
- RPC `start_racing_room` membuat posisi start acak di server, memeriksa minimal dua anggota dan seluruh anggota siap, lalu membuat satu attempt race per anggota dengan timestamp countdown bersama.
- `racing-game` menggunakan pipeline lima soal yang sama untuk practice dan race room; kunci jawaban tetap disimpan pada data server.
- Ditemukan sisa cabang skor legacy di `racing-game`. Cabang ini dipertahankan kembali pada commit `0b1959f6906ef4f89657b814f969040148284819` agar respons Edge Function konsisten dengan RPC database: attempt `qualification` historis tetap bernilai nol, sedangkan attempt aktif `practice/race` memakai formula jawaban benar × 10 ditambah bonus BOOST. Percobaan penghapusan sementara pada `1dca88b` dibatalkan setelah review RPC.
- Migration tetap mengenali attempt qualification aktif lama hanya untuk menutupnya sebagai `failed` saat room dimulai. Ini merupakan pembersihan kompatibilitas; baris historis tidak dihapus dan tidak menjadi syarat siap/start.
- Kolom `grid_mode` dipertahankan sebagai kompatibilitas skema, bukan sebagai pilihan runtime.
- Cleanup room waiting yang kedaluwarsa dipanggil pada pemulihan `current/create`; `get` mengembalikan room kosong kepada UI agar daftar room dimuat ulang.

## Koreksi sinkronisasi reward legacy

- Review RPC Production menunjukkan `complete_racing_attempt` tetap memberi reward nol pada attempt `qualification` historis.
- Edge Function sempat diubah untuk selalu mengembalikan formula normal, yang berpotensi menampilkan poin berbeda dari ledger untuk attempt legacy yang masih aktif.
- Guard `attempt_type === qualification ? 0 : normalScore` dipulihkan pada commit `0b1959f6906ef4f89657b814f969040148284819`. Ini kompatibilitas data lama, bukan gerbang kualifikasi untuk room baru.

## Audit jalur hasil dan peringkat

- `racing-lobby` membangun hasil per room hanya dari attempt bertipe `race`; histori qualification tidak masuk ke hasil room.
- `leaderboard` sebelumnya mengambil seluruh attempt completed tanpa memfilter `attempt_type`. Akibatnya attempt qualification lama dapat ikut dihitung ulang dengan formula poin race.
- Source `leaderboard` diperbaiki pada commit `68e1758f860bad3d8ea12e937d70db89c2ad22c4`: mode racing hanya mengambil attempt `practice` dan `race`. Mode overall tetap memakai agregasi `player_point_events`.
- RPC `complete_racing_attempt` Production tetap sengaja tidak memberi reward pada attempt legacy `qualification`; behavior ini dipertahankan agar histori lama tidak mendapat poin secara retroaktif. Attempt aktif `practice/race` tetap memakai formula poin normal.
- Dashboard admin `activity-summary` menghitung total poin dari `player_point_events` dan menampilkan attempt terbaru termasuk histori lama; ini sesuai fungsi arsip aktivitas, bukan sumber leaderboard racing.

## Perbedaan source main dan Production (read-only)

- Production project `zkafqrtlobkelyaprncx` memiliki **26 migration** pada saat pemeriksaan.
- Edge Functions Production: `racing-lobby v6`, `racing-game v12`, `leaderboard v8`, `admin-player-management v9`; seluruhnya ACTIVE dan `verify_jwt=true`.
- Definisi RPC `start_racing_room` di Production masih membaca `grid_mode`, mode qualification/solo-best, dan guard qualification. Source migration penyatuan room yang ada di `main` belum diterapkan ke Production.
- Dengan demikian, perubahan source penyatuan flow, pembersihan scoring, dan filter leaderboard **belum otomatis aktif di website Production**. Tidak ada deploy atau perubahan Production pada sesi ini.
- Jangan melakukan deploy parsial: perubahan aplikasi, migration, dan Edge Functions perlu diselaraskan sebagai satu rilis setelah CI/source review memadai. Preview deployment juga tidak dibuat.

## Penyelarasan hasil dan tie-break

- Audit lanjutan menemukan urutan peringkat room dan leaderboard global belum identik: room mendahulukan waktu, sedangkan global mendahulukan skor/BOOST.
- `racing-lobby` kini menyusun hasil room dengan urutan: jumlah benar → skor (jumlah benar × 10 + bonus BOOST) → waktu server → posisi grid.
- `leaderboard` kini membaca `elapsed_ms` yang dihitung server dari timestamp start race, bukan selalu menghitung dari `created_at`. Ini mencegah countdown lima detik ikut menjadi penalti waktu pada race room.
- Urutan tie-break global dan room kini sama: jumlah benar → skor → waktu → pemutus seri.
- Commit perubahan: `f0e26191319e6ad47764fcf396fef77f0a33b703` dan `e8b7b59e9afc27d75d07ae6a5b24bc382f4608d0`.
- SQL RPC Production `complete_racing_attempt` memakai `started_at` room untuk mengisi `elapsed_ms`; untuk attempt practice, fallback memakai `created_at`. Pemeriksaan definisi dilakukan read-only.
- Pengecualian legacy qualification di SQL reward tetap dipertahankan agar attempt historis tidak diberi poin secara retroaktif. Runtime aktif hanya practice/race.

## Perbaikan alur pemain yang finish lebih awal

- Review route Lounge → Racing menemukan pemain yang sudah menyelesaikan lima soal tetap diarahkan kembali ke `/racing` selama anggota lain masih berstatus racing. Ini dapat membuat pemain selesai tidak bisa menunggu hasil teman di Lounge.
- `app/lounge/room.tsx` kini memeriksa status attempt pemain sendiri. Pemain dengan attempt `completed/failed` tidak diarahkan kembali; mereka melihat hasil sementara dan pesan menunggu pemain lain. Pemain yang masih active tetap masuk ke race.
- Tombol SIAP/MULAI hanya tampil saat room masih `waiting`; portal tidak dapat memulai ulang room yang sudah `starting/racing/finished`. Tombol keluar tetap tersedia.
- Commit: `6c3c208efea98cd512b502639724a9572f112f93`.
- Ini hasil review source; browser E2E belum dilakukan.

## Perlindungan terhadap attempt qualification yatim

- Pemeriksaan Production read-only menunjukkan FK racing_attempts.room_id memakai ON DELETE SET NULL, sedangkan racing_room_players.room_id memakai ON DELETE CASCADE. Riwayat attempt bertahan saat room dihapus, tetapi membership ikut bersih.
- Snapshot attempt Production saat diperiksa tidak menunjukkan attempt berstatus active.
- Ada risiko kompatibilitas historis: bila room waiting kedaluwarsa dihapus saat attempt qualification lama masih active, room_id menjadi NULL dan attempt dapat tertinggal. RPC start sebelumnya hanya menutup qualification aktif yang room_id-nya sama dengan room baru.
- Migration source kini menutup attempt qualification active milik seluruh anggota room baru, termasuk attempt yang room_id-nya sudah NULL. Attempt practice aktif tidak disentuh dan tetap dapat memblokir start sampai diselesaikan.
- Commit migration: edba3762498b950d7726d8191eab876034512d49. Clean migration CI perlu dijalankan ulang.

## Pengurangan broadcast ganda saat start

- Pemeriksaan trigger Production read-only memastikan trigger racing_rooms_broadcast_changes mengirim room_changed setelah UPDATE host_player_id/status, termasuk saat RPC start mengubah status ke starting.
- racing-game start_room sebelumnya mengirim broadcast manual lagi setelah RPC, sehingga sinyal invalidasi yang sama dapat terkirim dua kali.
- Broadcast manual setelah start dihapus pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea; trigger database tetap menjadi sumber event untuk perubahan status. Jalur notifikasi lain tidak dihapus.
- Tujuan: mengurangi event dan refresh snapshot berlebih tanpa mengubah private channel, policy, atau kontrak room.

## Bootstrap JWT pada channel kart balapan

- Audit membandingkan private channel Lounge dan kart. Lounge sudah menunggu getSession + realtime.setAuth sebelum subscribe; halaman Racing sebelumnya langsung subscribe.
- Perbedaan ini berisiko membuat join payload private kart channel memakai token yang belum siap, sehingga kart remote tidak terlihat atau channel ditolak.
- app/racing/page.tsx kini menunggu sesi, memanggil realtime.setAuth(session.access_token), lalu membuat dan subscribe channel kart. Broadcast 4 Hz baru dikirim setelah status SUBSCRIBED; timer dan channel dibersihkan saat effect berhenti.
- Commit: 22fb2fa0266c7024b067c150afe6bb336afcdd11. Perlu CI dan E2E dua akun untuk memastikan perilaku runtime.

## Batas hasil audit

- Pemeriksaan ini adalah review source dan migration, bukan pengujian interaktif.
- Clean migration CI #15 sebelumnya SUCCESS; Mini Universe CI #513 dan Supabase Functions CI #38 sebelumnya SUCCESS pada commit penyatuan flow. Perubahan scoring pada commit `1dca88b` harus menunggu hasil CI baru.
- Code Archive #155 SUCCESS untuk dokumentasi/source sebelum commit scoring. Arsip baru harus diperiksa setelah perubahan ini.
- Belum ada bukti browser dua akun/perangkat, reconnect, HP, atau kapasitas. Semua itu tetap berstatus menunggu verifikasi, tetapi tidak menghentikan audit dan perapian kode/dokumen yang dapat dilakukan sekarang.
- Tidak ada perubahan Production database, Edge Function Production, Vercel Production, maupun Preview.

## Pekerjaan lanjutan tanpa menunggu uji perangkat

1. Audit jalur hasil: penyelesaian attempt → poin/ledger → leaderboard Lounge → riwayat /admin/activity.
2. Audit konsistensi kontrak leave/host transfer dan pemulihan room dari source + migration.
3. Periksa registry Hub Game dan batas penyimpanan skor game HTML (tetap terpisah sampai integrasi memang siap).
4. Setelah audit statis dan CI selesai, rapikan daftar pengujian agar hanya memuat alur yang masih berlaku.

## Verifikasi yang tetap ditunda

Saat perangkat/akun tersedia, jalankan satu skenario dua pemain: buat room → pemain kedua join → keduanya SIAP → host mulai → countdown serempak → lima soal/BOOST → finish → periksa hasil, riwayat dan leaderboard → salah satu keluar dan host transfer. Catat hasil nyata, jangan tandai lulus hanya berdasarkan CI.

---


## Validasi source dan arsip — 24 Desember 2026

- Mini Universe CI #521 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea: TypeScript check dan production build.
- Supabase Functions CI #44 SUCCESS pada commit yang sama: seluruh Edge Functions lolos Deno check.
- Code Archive #197 SUCCESS untuk source commit tersebut; Code Archive #204 SUCCESS setelah pembaruan dokumentasi.
- Database Migration CI #15 sebelumnya SUCCESS untuk clean reset seluruh migration pada source main.
- Browser E2E dua akun/perangkat belum dilakukan. Status ini tetap menunggu perangkat; tidak menghentikan audit source dan arsip.
- Tidak ada perubahan Production DB, deploy Edge Function Production, Vercel Production, maupun Preview deployment.


## Validasi terbaru — 24 Desember 2026

- Mini Universe CI #523 SUCCESS pada commit 22fb2fa0266c7024b067c150afe6bb336afcdd11: TypeScript check dan production build.
- Database Migration CI #16 SUCCESS pada commit edba3762498b950d7726d8191eab876034512d49: Supabase lokal disposable berhasil start, seluruh migration berhasil diterapkan dari database kosong, dan stack dihentikan.
- Supabase Functions CI #44 SUCCESS pada commit 9900238b15a18dcd683e4b2a7117c43e0a15fcea.
- Code Archive #220 SUCCESS untuk source kart Realtime; Code Archive #227 SUCCESS setelah pembaruan arsip/dokumentasi.
- Browser E2E dua akun/perangkat masih belum dilakukan; tetap menunggu perangkat dan tidak diklaim lulus.
- Production DB/Edge Functions/Vercel tidak diubah; tidak ada Preview deployment.


## Addendum indikator online dan layout Lounge — 24 Desember 2026
Catatan ini melengkapi audit room dan supersedes klaim visual lama yang menganggap badge Production sudah memakai CSS source terbaru.
- Production deployment aktif masih commit f11ee66b7e27202c3f64bb970a6e7502f0c7be33, sehingga perubahan source main sebelumnya belum terlihat.
- Badge lama memakai jumlah anggota room dan dot statis, bukan Presence.
- RLS belum mengizinkan INSERT extension presence; migration baru menambah policy terbatas pada anggota room.
- Header absolute diganti normal-flow agar action wrap tidak menimpa judul/scene.
- Lihat audit akar masalah dan batch: LOUNGE_ONLINE_INDICATOR_AND_LAYOUT_AUDIT_2026-12-24.md.
- Migration CI, Mini Universe CI, E2E, dan Production release tetap harus diverifikasi terpisah.
