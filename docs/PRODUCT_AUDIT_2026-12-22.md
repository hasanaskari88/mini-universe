# Audit Terpadu Kode dan Sistem Grisan Universe — 22 Desember 2026

## Status audit
**Audit statis repository dan pemeriksaan live Supabase tahap menyeluruh telah dilakukan.** Temuan, risiko, prioritas, dan rencana batch di bawah ini menjadi acuan sebelum perubahan runtime. Tidak ada kode aplikasi, Edge Function, SQL, atau konfigurasi Production yang diubah pada audit ini.

- Repository: `heins14/grisan-universe`
- Branch sumber yang diaudit: `main`
- HEAD sumber: `a883cd6be100938ccd6450005dc7a308eb6add11`
- Branch arsip audit: `audit/comprehensive-2026-12-22`
- Supabase project: `zkafqrtlobkelyaprncx`, status `ACTIVE_HEALTHY`, PostgreSQL 17, region `ap-southeast-1`.
- Browser E2E, dua akun/perangkat, visual desktop/ponsel, dan uji beban belum dilakukan. Audit statis/live-schema bukan pengganti tes tersebut.

## Tujuan produk yang tidak berubah
Login → Lounge/room → Grisan Circuit solo dengan AI rival → lima soal server → BOOST → finish/hasil → leaderboard.
Room/ready/chat adalah waiting room, bukan multiplayer race. Tidak ada sinkronisasi posisi kart lintas perangkat. Integrasi bank soal CBT read-only belum aktif. Target 20–100 pemain masih target uji, bukan kapasitas yang telah dibuktikan.

## A. Temuan prioritas tertinggi

### A1. Default avatar_config tidak sesuai constraint — berisiko memblokir akun baru
Bukti live:
- Constraint `game_profiles_avatar_config_valid` mewajibkan `genderStyle`, `outfitStyle`, dan `accessoryColor` selain field avatar lainnya.
- Default kolom `avatar_config` di database aktif masih JSON versi lama dan **tidak memuat ketiga field tersebut**.
- `admin-player-management` action `bulk-create` membuat row `game_profiles` tanpa mengirim `avatar_config`; ia bergantung pada default kolom.
- Tiga profil yang sekarang ada memiliki semua field lengkap (3 lengkap, 0 tidak lengkap), tetapi itu tidak menguji pembuatan profil baru.

Kesimpulan: insert profil baru dari jalur provisioning saat ini akan menerima default yang tidak memenuhi constraint dan berpotensi gagal. Ini harus diperbaiki sebelum mengandalkan bulk-create lagi.

### A2. Privilege berlebih pada game_profiles
Pemeriksaan privilege efektif PostgreSQL menunjukkan role `authenticated` masih memiliki hak tabel `TRUNCATE`, `TRIGGER`, dan `REFERENCES` pada `public.game_profiles`. INSERT, UPDATE tabel, dan DELETE memang tidak tersedia; update kolom tertentu tetap diberikan untuk kebutuhan profil.

Rencana: migration additive yang mencabut seluruh privilege tabel yang tidak dibutuhkan dari `anon` dan `authenticated`, kemudian memberi ulang hanya SELECT dan UPDATE kolom yang memang dipakai. Pertahankan RLS policy profil sendiri. Verifikasi ulang privilege efektif setelah migration. Jangan mengubah hak service_role.

### A3. Riwayat migration repository berbeda dengan migration history live
Daftar migration live dan nama file repository memiliki enam timestamp berbeda. Perbandingan isi SQL sudah dilakukan: lima migration cocok secara isi (beberapa hanya berbeda komentar/format), tetapi migration add_custom_player_avatar_config berbeda secara material:

| Migration | Versi live Supabase | Versi file repository |
|---|---:|---:|
| lock_profile_writes_to_admin | 20261220140427 | 20261220140500 |
| revoke_anonymous_profile_access | 20261220140436 | 20261220140600 |
| create_private_racing_attempts | 20261221051251 | 20261221012000 |
| prevent_multiple_racing_room_memberships | 20261222035508 | 20261222105500 |
| atomic_racing_completion_and_five_question_limits | 20261222053651 | 20261222122000 |
| add_custom_player_avatar_config | 20261222074925 | 20261222130000 |

Migration `expand_avatar_studio_options` memakai versi `20261222114054` di kedua tempat. Pada database live, `add_custom_player_avatar_config` terjadi pada 07:49 lalu perluasan avatar pada 11:40. Di repository, file penambahan kolom bernomor 13:00 sehingga urutan lokal terbalik. Bila migration lokal dijalankan dari nol berdasarkan urutan nama file, migration perluasan avatar dapat dijalankan sebelum kolom tersedia.

Rencana: lima file yang isi SQL-nya cocok dapat dipulihkan ke timestamp live setelah verifikasi. File add_custom_player_avatar_config harus diganti dengan SQL yang benar-benar tercatat live dan dipindah ke versi 20261222074925; file 13:00 bukan migration live dan tidak aman dijalankan. Setelah itu tambahkan migration forward-only untuk default avatar dan privilege. Jangan menjalankan db push sampai rekonsiliasi selesai.

### A4. Attempt racing menumpuk dan tidak kedaluwarsa
Bukti live: 15 attempt tersimpan: 8 `active`, 5 `failed`, 2 `completed`. Delapan attempt aktif tersebut berasal dari satu akun. Action `start` selalu membuat row baru; tidak memeriksa atau menutup attempt aktif sebelumnya. Keluar halaman/refresh juga tidak menutup attempt.

Rencana: satu attempt aktif per pemain; start baru menutup attempt lama yang ditinggalkan atau menolak dengan pesan yang jelas. Tambahkan batas kedaluwarsa dan mekanisme cleanup yang ringan. Pertahankan completed/failed untuk rekam hasil. Jangan menghapus histori lama.

## B. Avatar Studio dan profil

1. `avatar-model.ts` masih dominan `SphereGeometry` dan `CapsuleGeometry`; ini bukan gaya voxel/kotak yang diminta.
2. Opsi rambut `spiky` secara eksplisit memakai `ConeGeometry`; inilah sumber tampilan runcing. Hapus opsi ini, jangan hanya mengganti label.
3. Gender style hanya mengubah lebar torso sedikit (0.92 vs 1); bukan variasi karakter yang bermakna.
4. Empat outfit berbagi torso dasar. Sleeve selalu memakai material shirt; bawahan tetap bentuk/material yang sama. Overalls hanya menambah bib/strap. Pakaian tidak menjadi satu set yang utuh.
5. Aksesori dipasang pada koordinat tetap di kepala bulat. Setelah model berubah ke bentuk kotak, anchor aksesori perlu dirancang ulang.
6. `avatar-customizer.tsx` merender semua kategori sekaligus. Tidak ada tab, sehingga halaman memanjang. Kartu pilihan memakai emoji, bukan thumbnail model yang menggambarkan hasil.
7. Profil hanya menyediakan brand link ke Lounge, bukan tombol kembali yang eksplisit dan mudah dikenali.
8. Preview dan Lounge memakai fungsi pembentuk model yang sama, tetapi preview memakai kamera/lampu/scene berbeda. Konsistensi hasil belum dibuktikan dari berbagai sudut.
9. Thumbnail DiceBear di room browser, topbar, dan roster hanya memakai `avatar_key`; tidak memakai `avatar_config`. Jadi gambar avatar kecil dapat berbeda dari karakter 3D yang sudah dikustomisasi.
10. Renderer preview dibangun ulang ketika konfigurasi berubah. Ini sederhana, tetapi perlu diuji agar pergantian pilihan tidak menyebabkan kedipan atau beban WebGL berlebihan.

**Arah batch:** model voxel/kotak yang konsisten; kepala, torso, lengan, tangan, kaki, sepatu, rambut, dan aksesori memakai anchor jelas; outfit lengkap; tab kategori; preview tetap; tombol Kembali ke Lounge; representasi avatar yang konsisten pada Lounge/roster. Pertahankan konfigurasi lama melalui fallback dan jangan mengubah alur login/room/racing.

## C. Grisan Circuit — lintasan, tabrakan, nyawa

### Jarak gerbang dan rintangan
- Obstacle awal diletakkan setiap 25 unit; gerbang soal setiap 216 unit mulai dari 82.
- Setelah memperhitungkan obstacle yang di-reset setiap 225 unit, jarak obstacle terdekat **di depan pemain setelah gerbang** kira-kira: gerbang 1 = 20 unit, gerbang 2 = 4 unit, gerbang 3 = 13 unit, gerbang 4 = 22 unit, gerbang 5 = 6 unit.
- Pada kecepatan 18 unit/detik, jarak 4 unit hanya sekitar 0,22 detik; 6 unit sekitar 0,33 detik. BOOST dapat menaikkan kecepatan menjadi 23 unit/detik sehingga waktu lebih singkat.
- Catatan koreksi audit awal: obstacle yang hanya berjarak 5 unit dari gate pertama berada di sisi yang sudah terlewati saat gate terpicu; itu bukan obstacle berikutnya. Temuan yang lebih penting adalah obstacle terdekat setelah gate 2 dan 5 yang hanya sekitar 4 dan 6 unit.

Kesimpulan: spacing periodic 25-unit tidak diselaraskan dengan posisi gate. Butuh susunan segmen eksplisit, bukan sekadar menggeser satu obstacle.

### Tabrakan dan nyawa
- Tabrakan obstacle dan rival sama-sama memanggil `loseLife`.
- Nyawa mulai 3; tabrakan hanya mengurangi angka. Tidak ada respawn, checkpoint, knockback pemain, atau zona perlindungan yang terlihat.
- Cooldown 0,9–1,15 detik hanya menahan pengurangan berulang singkat. Ia tidak memberi kesempatan pemulihan.
- Obstacle yang sudah mengenai pemain ditandai `hit`, tetapi obstacle lain/rival masih dapat mengurangi nyawa setelah cooldown.
- Saat nyawa nol, attempt ditandai failed dan pemain harus memulai attempt baru. Progres soal yang sudah dijawab tidak menghasilkan reward ledger pada jalur failed.

**Arah batch:** satu tabrakan → satu nyawa berkurang → pemulihan ke titik aman → perlindungan sementara yang jelas. Jangan menghapus jawaban benar yang sudah tersimpan server. Game over hanya ketika seluruh nyawa habis. Tetapkan aturan reward untuk attempt gagal sebelum mengubah ledger.

## D. HUD, skor, dan BOOST

1. HUD `SKOR` lokal dihitung sebagai `distanceScore + coins * 10 + correct * 200`.
2. Poin akun resmi dihitung server sebagai `10 * correctCount + floor(boost / 10)`; ditulis ke `player_point_events` hanya saat attempt menyelesaikan lima soal dan RPC finalisasi berhasil.
3. Attempt failed tidak menulis reward. Nilai jarak dan koin tidak ikut menjadi poin akun.
4. Leaderboard Total Poin menjumlahkan seluruh event ledger. Leaderboard Racing memakai hasil terbaik per akun (jawaban benar, poin BOOST, waktu). Dua angka tersebut memang punya arti berbeda.
5. HUD berada di z-index 12; kartu soal z-index 30 menggunakan shadow overlay hitam sangat besar. Saat soal terbuka, overlay tersebut menggelapkan HUD di belakangnya. Ini salah satu penyebab HUD tampak tidak terbaca ketika kuis muncul.
6. HUD sengaja disembunyikan pada layar awal sebelum balapan. Saat balapan aktif ia tampil; saat panel kuis muncul ia berada di bawah lapisan gelap. Layout desktop/mobile memakai aturan CSS bertumpuk yang perlu disederhanakan.
7. BOOST charge dapat mencapai 100 dan memberi burst 5 detik. Setelah timer habis, nilai `boost` tetap 100; meter tetap penuh dan kondisi `boost < 100` mencegah burst baru. Perlu keputusan apakah BOOST adalah satu burst per balapan atau meter yang dapat diisi ulang.
8. Waktu untuk menghitung gain BOOST berasal dari selisih waktu sekarang dengan `attempt.updated_at`. Timestamp itu diperbarui pada jawaban sebelumnya, sehingga durasi perjalanan menuju gerbang berikutnya ikut dihitung sebagai waktu menjawab. Ini tidak mengukur waktu respons soal secara murni.
9. Generator soal menerima `grade`, tetapi tidak menggunakannya untuk mengubah tingkat soal. Angka benar hasil perkalian maksimal 100; beberapa pilihan pengecoh dapat lebih dari 100.
10. Jika respons jawaban final hilang setelah RPC sukses, retry dapat menerima status attempt sudah selesai dan UI berisiko tidak bisa memulihkan hasil. Jalur final perlu idempotensi/respons pemulihan yang jelas.

**Arah batch:** pisahkan label Skor Sesi dan Poin Akun; tampilkan definisi keduanya; putuskan apakah koin hanya koleksi visual atau ikut reward; atur ulang overlay HUD agar panel opaque dan kontras tinggi; buat BOOST punya siklus yang jelas; hitung waktu respons sejak soal benar-benar dibuka; tangani retry final secara idempotent.

## E. Lounge, room, dan chat

1. Room/roster/ready/chat melalui Edge Function dan private Realtime. Ready hanya status menunggu; belum ada tombol start bersama. Balapan tetap solo.
2. Ketika `refreshRoom` gagal mengambil snapshot, client menganggap room tidak ada, mengosongkan state room dan kembali ke daftar. Kegagalan jaringan sementara tidak sama dengan membership hilang; pemain dapat terlihat keluar padahal masih menjadi anggota.
3. Room browser tidak menerima pembaruan otomatis saat tidak berada dalam room; daftar diperbarui saat refresh manual atau masuk ulang.
4. Chat tidak disimpan, dibatasi 120 karakter, menolak tautan dan memakai rate limit best-effort per instance Edge Function. Belum ada moderasi atau pelaporan; untuk penggunaan anak sekolah perlu ditinjau sebelum dibuka luas.
5. Avatar thumbnail room memakai DiceBear dari `avatar_key`, bukan konfigurasi kustom.
6. Scene menggerakkan avatar lokal; avatar remote di roster tetap idle karena tidak ada sinkronisasi transform. Ini batas yang disengaja, bukan bug yang harus diatasi dengan menulis koordinat per frame ke PostgreSQL.

**Arah batch:** pertahankan room sebagai waiting room; bedakan error jaringan dari room kosong; pertahankan snapshot terakhir dan sediakan retry; jangan membuat multiplayer race sebagai bagian perbaikan ini.

## F. Admin, leaderboard, route lain

- Admin mendukung tambah massal (maksimal 100), edit nama, penempatan kelas, reset PIN, dan cetak kartu. Belum ada tindakan nonaktifkan akun; untuk mempertahankan histori, nonaktifkan lebih aman daripada menghapus jika fitur itu kelak diperlukan.
- Bulk create memproses pemain satu per satu melalui panggilan Auth + insert profile; batch 100 berpotensi lama dan perlu uji batas waktu.
- Leaderboard membatasi pembacaan profil/kelas hingga 1000 row, tetapi tidak mem-paginate dua query itu. Ini cukup untuk skala kecil awal, bukan tanpa batas.
- Profile dan admin menjumlahkan event poin dengan query yang tidak dipaginasi; masih sederhana untuk data kecil, perlu pemantauan.
- `app/play/page.tsx` adalah demo tamu dengan tiga soal hard-coded, tanpa autentikasi/penyimpanan poin; tidak termasuk alur Lounge aktif. Putuskan apakah dihapus/redirect atau diberi label demo agar tidak membingungkan.
- `ThemePicker` dan sebagian CSS lama tidak tampak menjadi bagian alur room-first aktif yang diaudit. Ada aturan CSS lama/duplikat yang menambah kompleksitas; rapikan hanya setelah selector yang benar-benar aktif diverifikasi.

## G. Database, security, dan operasi live

### Kondisi live yang diperiksa
- 3 profil; ketiganya memiliki field avatar_config lengkap.
- 2 kelas; 2 point events.
- 15 racing attempts: 8 active, 5 failed, 2 completed.
- 1 room waiting; 2 memberships.
- Empat Edge Functions aktif dengan `verify_jwt=true`: admin-player-management v5, racing-game v9, racing-lobby v4, leaderboard v6.
- RLS aktif pada semua tabel aplikasi yang diperiksa.
- RLS `racing_attempts` tanpa policy adalah desain server-only; tidak ada privilege anon/authenticated, hanya service_role.
- Policy Realtime SELECT membatasi anggota room; policy INSERT client tidak ada. Setting dashboard **Allow public access** belum dapat diverifikasi lewat pemeriksaan ini.
- Supabase Issues: Leaked Password Protection nonaktif (warning); satu FK `racing_rooms.host_player_id` belum memiliki index; dua index dilaporkan unused saat ini. Jangan menghapus index hanya karena data masih kecil.

### Security follow-up
- Aktifkan Leaked Password Protection melalui Auth settings setelah menilai dampaknya terhadap PIN siswa; pastikan PIN numerik sederhana tidak ditolak atau rancang kebijakan PIN yang sesuai.
- Verifikasi Realtime Allow public access nonaktif melalui dashboard dan uji isolasi dua akun.
- Revoke privilege berlebih pada game_profiles.
- Pertahankan service role hanya di Edge Functions.
- Chat perlu moderasi/pelaporan sebelum penggunaan sekolah skala luas.

## H. CI dan verifikasi

- CI #354 sukses untuk source commit `c27d0374775fc30b9ad905d602521ab1e5dea04d`; pemeriksaan hanya `npm run typecheck` dan `npm run build`.
- Repo tidak memiliki `package-lock.json`; workflow memakai `npm install`, sehingga dependency resolution tidak sepenuhnya terkunci.
- Tidak ada script test otomatis, Deno check/lint untuk Edge Functions, test migration/RLS, atau browser E2E dalam workflow saat ini.
- Workflow memakai Node 22; baseline lokal terdahulu memakai Node 24. Samakan versi runtime atau catat dukungan versi yang disengaja.
- CI tidak berjalan untuk docs-only commit karena paths-ignore; itu sesuai workflow saat ini.
- Vercel status success tercatat untuk source code commit c27; deployment READY bukan bukti visual/browser E2E.

## I. Rencana batch perubahan — jangan pecah menjadi tambalan lepas

### Batch 0 — rekonsiliasi database dan fondasi (P0)
1. Bandingkan statement migration live dengan file repository.
2. Selaraskan nama/versi file migration yang sudah diterapkan tanpa mengubah isi SQL historis.
3. Buat migration forward-only: default avatar_config lengkap, privilege game_profiles minimum, index FK host bila sesuai.
4. Verifikasi schema, default, check constraint, effective privileges, RLS, RPC execute grants, dan Supabase Issues.
5. Uji provisioning satu akun uji baru; pastikan rollback/cleanup akun uji dilakukan dengan aman.

### Batch 1 — Avatar Studio dan navigasi (P1)
1. Model voxel/kotak yang satu gaya; hilangkan spiky/kerucut.
2. Outfit utuh, termasuk lengan dan bawahan.
3. Hair/accessory anchor konsisten dan diuji dari depan/samping/belakang.
4. Tab kategori, pilihan visual berbentuk kotak, preview tetap, tombol kembali Lounge dan simpan jelas.
5. Samakan representasi avatar kustom di preview, Lounge, room roster, dan thumbnail.
6. Simpan/muat ulang, dua akun, desktop/ponsel.

### Batch 2 — Grisan Circuit, nyawa, HUD, skor (P1)
1. Susun lintasan per segmen aman: gate/quiz → zona pemulihan → obstacle berikutnya.
2. Tambahkan respawn/checkpoint dan invulnerability window; tiga nyawa benar-benar memberi tiga kesempatan.
3. Jangan menghapus progres soal server yang sudah dijawab; tetapkan kebijakan reward attempt gagal.
4. Pisahkan Skor Sesi vs Poin Akun; definisikan koin.
5. Atur BOOST agar meter, durasi, dan reward konsisten; ukur waktu respons sejak soal dibuka.
6. HUD opaque/kontras, tidak tertutup overlay kuis, aman pada desktop/ponsel.
7. Retry final idempotent; tutup attempt yang ditinggalkan.

### Batch 3 — Stabilitas room/admin dan pengujian (P2)
1. Pertahankan snapshot room saat refresh gagal; tampilkan retry.
2. Uji room create/join/ready/leave, Realtime private, chat dan dua akun.
3. Uji provisioning 1/100 akun, reset PIN, edit nama, kelas, dan kegagalan parsial.
4. Putuskan demo `/play` dan kebutuhan nonaktifkan akun.
5. Tambah lockfile dan pemeriksaan Edge Function minimal tanpa menambah toolchain berat.
6. Jalankan browser test alur lengkap serta viewport desktop/ponsel.

### Urutan rilis
- Kerjakan semua perubahan pada satu branch terkoordinasi.
- Migration DB diterapkan dan diverifikasi sebelum code yang bergantung padanya.
- Deploy Edge Functions yang berubah, kemudian satu commit/merge ke main untuk satu Production deployment.
- Cocokkan source SHA CI dan Vercel.
- Jangan tandai checklist selesai tanpa bukti pengujian.

## J. Batas audit
Audit statis repository dan live database selesai pada tahap ini. Hal yang masih harus diuji langsung: pembuatan akun baru, simpan/muat ulang avatar, visual voxel/aksesori, dua akun room, Realtime private setting, semua lima ronde, collision/respawn, retry jawaban, HUD desktop/mobile, dan leaderboard. Jangan mengklaim semua fitur sudah beres sebelum tes tersebut lolos.

## Tindak lanjut Batch 2 — hasil implementasi
- Jarak gate dan period obstacle kini 250 unit; obstacle pertama setelah gate diposisikan agar memberi zona aman sekitar 28 unit.
- Cooldown tabrakan 1,2 detik; aturan tiga nyawa dijelaskan di layar game over.
- HUD membedakan koin/skor sesi dari poin akun dan overlay kartu soal lebih transparan.
- BOOST dihitung dari question_started_at; Edge Function racing-game v10 aktif.
- Satu attempt active per pemain dijamin partial unique index. Delapan attempt aktif lama ditutup sebagai failed, tanpa penghapusan baris.
- Pengujian browser dan final answer retry masih pending.
