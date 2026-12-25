# Penyelarasan database TKA dan Grisan Universe — 25 Desember 2026

## Keputusan

**TKA menjadi sumber utama (source of truth) untuk bank soal dan paket pembelajaran yang diterbitkan. Grisan Universe menggunakan cache/snapshot terkontrol untuk kebutuhan permainan.** Jangan melebur seluruh tabel TKA ke database Grisan dan jangan mengganti tabel inti Grisan dengan tabel TKA.

Ini adalah penyelarasan domain dan sumber data, bukan penyatuan dua aplikasi/database.

## Hasil audit Production read-only

### TKA

- Project Supabase TKA: `twjdguiihtettgfwpivg`, status sebelumnya terverifikasi `ACTIVE_HEALTHY`.
- `public.exams`: 46 paket/ujian terbit dan 7 belum terbit pada snapshot yang diperiksa.
- `public.questions`: 1.912 soal keseluruhan; 1.783 berasal dari paket terbit dan 129 dari paket belum terbit.
- `public.profiles`: 31 siswa dan 9 admin.
- Tabel utama domain CBT: `profiles`, `exams`, `questions`, `answers`, `exam_sessions`, `practice_attempts`, `practice_attempt_answers`, dan tabel pendukung lain.
- Pilihan soal disimpan dalam kolom JSONB `questions.options`, bukan tabel `question_options` pada skema Production yang diperiksa. Jawaban siswa disimpan terpisah dalam `answers` dan tabel percobaan latihan.

### Grisan Universe

- `public.game_profiles`: 2 pemain dan 1 admin. Identitas Auth/profile ini tetap milik Grisan.
- `public.game_classes`: 2 kelas; tidak membuat kelas Guru.
- Domain game tersendiri: `universe_games`, `universe_game_sessions`, `racing_attempts`, `racing_rooms`, `racing_room_players`, `misi_pulau_progress`, `misi_pulau_records`, `player_point_events`, dan `universe_seasons`.
- Cache soal TKA: `universe_question_packages`, `universe_questions`, dan `universe_question_sync_runs`.

### Kecocokan snapshot saat audit

| Pemeriksaan | TKA sumber | Cache Grisan |
|---|---:|---:|
| Paket terbit | 46 | 46 |
| Soal pada paket terbit | 1.783 | 1.783 |
| Paket/soal belum terbit | 7 / 129 | Tidak disalin |
| Data cache aktif | — | 46 paket / 1.783 soal |

Riwayat sinkronisasi Grisan terakhir yang diperiksa berstatus `success`, dengan 46 paket dan 1.783 soal. Seluruh 46 paket dan 1.783 soal pada cache aktif; tidak ditemukan payload kosong atau content hash kosong. Tipe soal cache mencakup multiple choice, complex multiple choice, true/false matrix, essay, flashcard, dan maze game. Perbedaan jumlah total TKA dengan cache adalah disengaja karena cache hanya menerima paket terbit.

## Matriks kepemilikan tabel

| Domain | Tabel otoritatif | Kebijakan |
|---|---|---|
| Akun/login TKA dan data CBT | TKA `profiles`, Supabase Auth TKA | Tetap di TKA; jangan salin password atau Auth UUID ke Grisan |
| Paket dan bank soal | TKA `exams`, `questions` | TKA sumber utama; Grisan menerima snapshot paket terbit |
| Jawaban dan nilai ujian/latihan CBT | TKA `answers`, `exam_sessions`, `practice_attempts`, `practice_attempt_answers` | Tetap di TKA; tidak disalin ke tabel permainan |
| Akun, role, avatar, kelas Grisan | Grisan `game_profiles`, `game_classes` | Tetap di Grisan |
| Salinan soal untuk game | Grisan `universe_question_packages`, `universe_questions` | Cache privat; diperbarui melalui sync yang tervalidasi |
| Riwayat dan hasil permainan | Grisan `universe_game_sessions`, `racing_attempts`, `misi_pulau_records`, `player_point_events`, season dan room tables | Tetap di Grisan; tidak dipindahkan ke CBT |

## Mengapa tidak menyalin seluruh tabel TKA?

1. Struktur berbeda tujuan. `exams/questions/answers/exam_sessions` mengelola ujian CBT, sedangkan tabel Grisan menyimpan room, state permainan, boost, season, dan ledger poin.
2. Auth kedua project memiliki UUID dan sesi masing-masing. Menyalin `profiles` tidak menyatukan identitas Auth dan dapat memecah riwayat.
3. TKA mempunyai data jawaban dan sesi ujian yang tidak dibutuhkan Grisan untuk menjalankan game. Menyalinnya menambah duplikasi, beban, dan permukaan akses data siswa.
4. Snapshot JSONB mempertahankan payload tipe soal yang beragam tanpa memaksa semua bentuk soal menjadi satu skema kaku.
5. Cache lokal Grisan membuat game tidak perlu membaca database TKA pada setiap soal atau setiap frame permainan.

## Kontrak sinkronisasi yang dipertahankan

- Sumber TKA menyediakan snapshot versi 1 untuk paket yang diterbitkan, dengan ID sumber yang stabil.
- Grisan memvalidasi versi, UUID, metadata, duplikasi, tipe soal, urutan, batas ukuran dan jumlah sebelum menulis.
- RPC `sync_universe_question_snapshot` memperbarui cache secara atomik; kegagalan transaksi tidak mengganti cache lama.
- Cache memakai `source_key = 'tka-platform'`, `source_package_id`, `source_question_id`, dan content hash untuk pemetaan/upsert.
- Cache soal dan log sinkronisasi RLS aktif, akses tabel langsung untuk `anon` dan `authenticated` dicabut; jalur tulis server menggunakan `service_role`.
- Sinkronisasi dilakukan oleh admin sesuai kebutuhan, bukan setiap pemain membuka game dan bukan per soal.
- Paket belum terbit tidak masuk daftar game. Jangan mengubah status publikasi TKA dari Grisan.

## Dampak pada identitas dan kelas

- Username siswa TKA dapat digunakan sebagai identifier saat provisioning akun Grisan setelah rekonsiliasi duplikasi, tetapi password dan sesi tetap terpisah.
- Jangan mengimpor admin TKA sebagai pemain atau otomatis mengubah role.
- Kelompok `VIA` dan `VIB` adalah kelompok siswa yang dipetakan ke kelas Grisan.
- Kelompok `GURU` adalah kelompok akun admin, bukan kelas siswa. Jangan membuat kelas `GURU`.
- Akun pemain Grisan yang sudah ada dan riwayatnya harus dipertahankan sampai identitas pemiliknya dikonfirmasi.

## Batas perubahan dan verifikasi

- Audit ini read-only pada kedua database Production; tidak ada INSERT/UPDATE/DELETE, migration, perubahan RLS, Auth, secrets, atau deployment.
- Hasil sinkronisasi dan jumlah baris dicocokkan melalui query agregat, tanpa membaca atau menampilkan isi jawaban siswa, password, atau identitas siswa individual.
- Pemeriksaan ini membuktikan kesesuaian jumlah paket/soal dan status cache pada saat audit; bukan bukti bahwa semua bentuk soal sudah cocok secara visual di setiap game.
- E2E multiakun/perangkat dan pemeriksaan render setiap tipe soal masih perlu dilakukan pada tahap integrasi game; tidak diklaim lulus.
- Pengujian kode receiver/snapshot yang sudah ada tetap menjadi bagian CI. Perubahan dokumen ini tidak mengubah runtime.

## Batas keamanan mode latihan Misi Pulau

- Cache database tetap privat (RLS aktif; tabel tidak dapat dibaca langsung oleh anon/authenticated), tetapi endpoint game sengaja mengirim `answerIndex` dan pembahasan pada paket soal yang dipilih.
- Tes `scripts/misi-pulau-tka.test.mjs` mengunci perilaku ini: payload berisi key index, jawaban diperiksa lokal, dan tidak ada request Edge Function per jawaban.
- Konsekuensinya, pemain yang memeriksa Network/JavaScript dapat melihat kunci sebelum menjawab. Ini hanya dapat diterima untuk paket yang memang disetujui sebagai bahan latihan/game dan bukan soal rahasia/ujian resmi.
- Ujian dan penilaian resmi tetap dilakukan di TKA. Jangan menggunakan skor Misi Pulau sebagai nilai ujian resmi.
- Jika suatu saat perlu melindungi kunci untuk mode kompetitif/penilaian, rancang mode server-authoritative tersendiri dan ukur biaya request/Realtime sebelum mengaktifkannya; jangan mengubah jalur game ringan tanpa keputusan.

## Langkah implementasi paling sederhana

1. Pertahankan dua database dan kontrak snapshot yang sudah berjalan.
2. Pakai hanya paket TKA terbit sebagai bank soal game; pilih paket/tipenya di konfigurasi game Grisan.
3. Grisan Circuit saat ini masih memakai `universe_games.question_pack` milik konfigurasi game, bukan langsung memakai seluruh cache TKA. Jika bank soal Circuit diselaraskan, buat adapter/penyaringan server-side dari cache TKA khusus soal aritmetika empat opsi; jangan mengubah format sumber TKA dan jangan membuka kunci jawaban ke browser.
4. Misi Pulau **sudah** memakai adapter TKA: Edge Function membaca cache privat, menyaring `multiple_choice`, lalu mengirim prompt, opsi, `answerIndex`, dan pembahasan agar jawaban dapat diperiksa lokal tanpa request per soal. Pertahankan batas bahwa paket harus disetujui untuk mode latihan/game; jangan gunakan soal rahasia atau penilaian resmi. Uji tipe baru per tipe.
5. Jangan menyatukan akun/riwayat, memindahkan tabel CBT, atau menambah sinkronisasi otomatis/polling tanpa kebutuhan terukur.

**Kesimpulan:** gunakan TKA sebagai master konten akademik dan Grisan sebagai runtime game + cache konten + identitas/riwayat game. Ini sudah sebagian besar diterapkan dan merupakan jalur paling kecil risikonya.
