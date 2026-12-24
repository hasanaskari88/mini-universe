# Batch Deployment Plan — Grisan Universe

Tanggal pembaruan: 24 Desember 2026  
Branch acuan: `main`  
Source baseline: `cf0b684588b3b2667f8d48b6d2e3c7d44b5fd3c1`

Dokumen ini menjaga jarak antara source `main`, validasi, dan Production tetap pendek. Setiap batch harus kecil, dapat diuji sendiri, memiliki arsip source, dan tidak mencampur perubahan yang belum siap.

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
- Jangan mengaktifkan room multiplayer Misi Pulau di Production sebelum private-channel Broadcast RLS dan E2E dua akun diverifikasi.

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

Status source: hardening checkpoint sudah lulus clean reset CI #52; file pada main sama dengan file yang diuji. Migration Misi Pulau baru belum boleh dianggap terpasang di Production hanya karena CI lulus.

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

Audit ini adalah pemeriksaan source, bukan bukti perilaku Realtime di browser. Broadcast private-channel policy, reconnect nyata, dan dua akun/perangkat tetap perlu E2E.

## Status verifikasi dan arsip baseline

- Mini Universe CI #779: SUCCESS — 47/47 game/protocol/checkpoint tests, 4/4 Content Pack tests, validator, TypeScript, production build.
- Database Migration CI #52: SUCCESS — seluruh migration berhasil diterapkan pada disposable local Supabase dari database kosong.
- Code Archive #1092: SUCCESS — artifact source cocok dengan `main` pada baseline sebelumnya.
- Tidak ada deployment Production atau migration Production sebagai bagian dari pembaruan dokumen ini.

Tautan bukti:
- [Mini Universe CI #779](https://github.com/heins14/grisan-universe/actions/runs/51525720968)
- [Database Migration CI #52](https://github.com/heins14/grisan-universe/actions/runs/51525619567)
- [Code Archive #1092](https://github.com/heins14/grisan-universe/actions/runs/51525965121)

## Batch kerja berikutnya

1. Tambahkan regression coverage untuk lifecycle room Misi Pulau: host refresh, host tab hilang, non-host reconnect, duplicate finish, dan hasil RPC retry.
2. Periksa kebijakan RLS private Broadcast secara statis dan melalui migration tests; jangan menganggap policy send/receive sudah benar hanya karena channel dapat dibuat oleh service role.
3. Setelah perubahan tersebut lulus CI, buat arsip baru dan verifikasi SHA terhadap main.
4. Siapkan batch deployment DB → Edge Functions → Vercel yang sempit; jangan menggabungkan perubahan lain yang tidak terkait.
