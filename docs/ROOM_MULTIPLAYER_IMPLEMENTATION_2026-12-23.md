# Implementasi Multiplayer Grisan Circuit — 23 Desember 2026

## Status terbaru — 23 Desember 2026
- Source di `main` dan Production kini 23/23 migration; migration leave room terbaru `20261223050000` menutup active qualification/race attempt saat pemain keluar.
- Edge Functions Production aktif admin v6, leaderboard v7, racing-game v11, racing-lobby v5; JWT verification tetap aktif.
- UI menyediakan tombol keluar dari race aktif; host transfer dan cleanup room kosong tetap lewat RPC.
- Uji browser dua akun, reconnect, dan host disconnect tanpa aksi leave belum dilakukan. Bagian historis di bawah merekam tahap implementasi sebelumnya dan tidak menggambarkan status Production saat ini.

## Ringkasan
Implementasi awal terpadu untuk pilihan starting grid, start room atomik, countdown bersama, attempt race, dan kart remote sudah ditulis pada branch `audit/comprehensive-2026-12-22`. Perubahan ini belum menjadi rilis Production.

Dokumen arsitektur induk tetap [ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md](ROOM_ARCHITECTURE_RECONCILIATION_2026-12-23.md). Dokumen ini mencatat status implementasi aktual dan pekerjaan yang masih tertinggal.

## Kode yang berubah

### Database / migration
File baru: `supabase/migrations/20261223040000_unify_room_grid_and_atomic_start.sql`.

- Menambahkan `racing_rooms.grid_mode`: `qualification`, `solo_best`, `random`.
- Menambahkan RPC `set_racing_room_grid_mode`: validasi host/status, ubah mode dan reset semua ready dalam satu transaksi.
- Menambahkan RPC `fail_racing_attempt`: status failed dan elapsed time ditulis atomik pada attempt yang sama.
- Memperbarui `complete_racing_attempt`: qualification tidak memberi reward poin; practice dan race tetap memakai ledger poin yang sama; elapsed time dicatat. Durasi race resmi dihitung dari `racing_rooms.started_at` bersama, bukan waktu attempt dibuat.
- Menambahkan RPC `start_racing_room`: lock room, validasi host/minimum 2/semua ready/mode/attempt aktif, hitung grid server-side, buat seluruh attempt race di `racing_attempts`, simpan posisi grid, dan jadwalkan `started_at` lima detik ke depan dan mengatur `question_started_at` semua pemain pada timestamp yang sama.
- Klik ganda/reconnect pada room berstatus starting/racing mengembalikan attempt yang sudah ada, bukan membuat attempt baru.
- Mode solo-best memakai hasil practice selesai sesuai kelas; pemain tanpa hasil sah mendapat slot fallback acak. Mode random diacak sekali dan posisi disimpan.
- Jika host memilih mode non-kualifikasi, kualifikasi room yang masih aktif ditutup sebagai failed dalam transaksi start; attempt practice aktif tidak disentuh dan tetap memblokir start.

Migration telah lulus pengujian instalasi bersih pada Supabase lokal sementara melalui GitHub Actions. Migration belum diterapkan ke Supabase Production; review rilis tetap wajib.

### Edge Functions
- `racing-lobby`: menyertakan grid mode/timestamp pada snapshot; pilihan mode hanya untuk host saat room waiting; reset ready atomik; ready tidak mewajibkan qualification untuk mode solo-best/random.
- Pembersihan room kedaluwarsa kini hanya berjalan saat create, bukan setiap get/refresh/ready/list.
- `racing-game`: menambah action `start_room` dan `activate_room`; tetap satu pipeline soal/attempt untuk practice, qualification, dan race.
- Start room menghasilkan pertanyaan di server, lalu RPC membuat attempt semua peserta sekaligus.
- Penyelesaian/fail attempt mengubah status room menjadi racing/finished bila waktunya terpenuhi dan seluruh attempt telah terminal.
- Perubahan status/qualification disiarkan melalui private Broadcast; snapshot server tetap sumber kebenaran.

### UI dan scene
- Lounge menyediakan pilihan mode saat membuat room dan perubahan mode oleh host sebelum start.
- Perubahan mode mengatur ulang status siap; UI roster menjelaskan hasil solo atau fallback undian.
- Tombol refresh manual tersedia di room aktif.
- Host dapat memulai balapan saat minimal dua pemain dan seluruh anggota siap.
- Semua anggota diarahkan ke route Grisan Circuit yang sama, menampilkan hitung mundur lokal dari timestamp server yang sama, lalu mengaktifkan balapan tepat setelah waktu start.
- Satu `ThreeRacingScene` dipakai untuk solo dan room. Dalam room, AI rival disembunyikan dan kart remote dirender di scene yang sama.
- Posisi kart dikirim melalui private Supabase Realtime Broadcast, target 4 pesan/detik/pemain; data gerak tidak ditulis ke PostgreSQL. Kart remote yang tidak mengirim pembaruan dihapus dari tampilan setelah 3 detik.

## Verifikasi implementasi awal (snapshot historis)
- Supabase Functions CI #28 SUCCESS pada commit `3b467de8a0c129b36fae1a7de7ead23adc9bbf18`: Deno type-check untuk seluruh Edge Functions.
- Mini Universe CI #443 SUCCESS (TypeScript check dan production build).
- Belum ada uji browser, dua akun/perangkat, uji room 15 peserta, pengukuran Realtime, atau uji reconnect langsung.
- Tidak ada migration Production, deploy Edge Function Production, deploy Vercel, atau perubahan `main`.

## Batas yang masih terbuka
1. Migration sudah lulus instalasi bersih pada Supabase lokal ephemeral. Sebelum rilis, tetap review RPC, constraint, JSONB question validation, grants, dan jalur upgrade dari schema Production.
2. Reconnect mengembalikan attempt/soal/score/BOOST tersimpan, tetapi pemulihan penuh posisi lintasan dan state visual balapan yang sedang berjalan masih perlu diuji dan disempurnakan.
3. UI standings room dasar sudah menampilkan peringkat, jawaban benar, durasi, dan BOOST dari ledger; uji visual dan integrasi hasil ke leaderboard global masih terbuka.
4. Perlu uji 2 akun untuk tiga mode, klik start ganda, host leave/disconnect, qualification gagal/ditinggalkan, active practice conflict, countdown, answer/fail, dan reconnect.
5. Baru setelah 2 akun stabil, uji 15 akun serta ukur pesan/latency/reconnect dan kuota Realtime.
6. Jangan menganggap target 15 pemain atau 20–100 pemain sudah terbukti hanya karena kapasitas database/UI tersedia.

## Aturan rilis
Branch audit tetap menjadi tempat integrasi. `main`, Supabase Production, dan Vercel Production tidak diubah. Rilis hanya setelah migration dan source lengkap ditinjau bersama, CI lulus, lalu pengujian dua akun dan 15 peserta dilakukan bertahap.


### Revisi lanjutan — 23 Desember 2026
- RPC start mengunci seluruh baris roster sebelum memeriksa kesiapan. Ini mencegah perubahan ready/keluar room bersamaan dengan transaksi start.
- RPC leave kini menutup attempt race pemain yang keluar saat status starting/racing sebagai failed, mencatat durasi dari timestamp start bersama, mempertahankan attempt untuk standings, dan menyelesaikan room jika seluruh attempt sudah terminal.
- Roster hasil mengambil profil berdasarkan seluruh attempt race, sehingga nama pemain yang keluar tetap terlihat di hasil.
- RPC baru/diubah memakai `search_path = ''` dan seluruh tabel dirujuk dengan schema `public`; akses execute dibatasi ke `service_role`.
- Supabase Functions CI #29 SUCCESS setelah perubahan Edge Function. Catatan ini adalah snapshot sebelum pengujian lokal; hasil terbaru tercatat pada bagian verifikasi final di bawah.
- Quotation Supabase untuk development branch: **US$0.01344 per jam**. Branch belum dibuat dan tidak ada biaya yang dimulai; perlu persetujuan eksplisit sebelum membuatnya.


### Kebijakan pengujian tanpa biaya — 23 Desember 2026
- Tidak menggunakan Supabase Development Branch, project cloud kedua, atau layanan eksternal berbayar untuk testing.
- Validasi schema/RPC dijalankan pada PostgreSQL ephemeral di GitHub Actions; setelah selesai, container dibuang.
- Uji UI dan dua akun memakai browser/dev server lokal dengan backend test lokal/ephemeral; tidak mengubah data Production.
- Hanya pengujian kapasitas/latensi yang benar-benar membutuhkan layanan realtime remote yang boleh dipertimbangkan kemudian, dan tidak dibuat sebelum ada bukti kebutuhan serta persetujuan biaya.

### Pembaruan implementasi pengujian gratis — 23 Desember 2026
- Ditambahkan `supabase/config.toml` untuk menjalankan stack lokal terisolasi.
- Ditambahkan `.github/workflows/database-migrations.yml`: GitHub Actions menjalankan stack Supabase lokal sementara, menerapkan seluruh migration dari database kosong (`supabase db reset --local`), lalu menghentikan dan membuang stack.
- Repository bersifat public; job berjalan pada runner GitHub Actions, bukan membuat instance cloud Supabase. Tidak ada secret Production, tidak ada koneksi ke DB Production, dan tidak ada deploy.
- Run pertama: [Database Migration CI #1](https://github.com/heins14/grisan-universe/actions/runs/51255402529) — status saat pencatatan: queued. Belum boleh disebut lulus sampai job selesai.
- Tujuan test adalah menjalankan migration asli dan seluruh schema project, bukan mock schema atau backend tiruan.

- Hasil run pertama #1: gagal pada validasi konfigurasi CLI karena opsi `inbucket` lama tidak didukung versi Supabase CLI terbaru; kegagalan terjadi sebelum stack/database dimulai dan belum menguji migration. Konfigurasi diperbaiki dengan memakai default SMTP lokal. Run kedua #2 sedang queued saat pembaruan ini; tunggu hasilnya sebelum menyatakan migration lulus.


### Hasil CI final pembaruan ini — 23 Desember 2026
- [x] Database Migration CI #2 SUCCESS pada commit `19a33287a7099fac7f50a51ceb266a05e7e00309`: start stack lokal, apply seluruh migration dari database kosong, stop/discard stack.
- [x] Mini Universe CI #451 SUCCESS pada commit yang sama: TypeScript check dan production build.
- Run database: https://github.com/heins14/grisan-universe/actions/runs/51255474510
- Run build: https://github.com/heins14/grisan-universe/actions/runs/51255474484
- Kedua hasil ini menggantikan catatan historis sebelumnya yang menyatakan migration belum dapat diuji. Pengujian tersebut berjalan di runner GitHub Actions dengan stack Supabase lokal ephemeral, bukan pada Production atau Development Branch cloud.
- Tidak ada Supabase cloud development project, secret Production, perubahan DB Production, atau deployment.
- Deno type-check Edge Functions sudah lulus pada Supabase Functions CI #29. Dua akun/browser dan kapasitas 15 pemain tetap pending; CI migration/build bukan pengganti tes tersebut.
