# Audit Kode Menjelang Pengujian — 22 Desember 2026

Audit statis mencakup login, profil/admin, lounge/room, Edge Functions lobby/game/leaderboard, scene Three.js, migrasi database, CI, dan dokumentasi. Audit bukan pengganti uji browser, dua akun, perangkat, audio, atau performa.

## Alur aktif
1. Login kode pemain/password melalui Supabase Auth.
2. Lounge menampilkan room list atau waiting room berdasarkan membership.
3. Edge Function racing-lobby mengatur create/join/ready/leave/chat; roster dibaca dari server.
4. Grisan Circuit berjalan solo dengan lima ronde soal yang dinilai server; rival lokal adalah AI.
5. Leaderboard membaca hasil attempt dan ledger poin.

## Temuan dan status
- [x] Leaderboard racing sebelumnya menyebut 8 soal, sekarang 5 sesuai gameplay.
- [x] Finalisasi attempt dan pencatatan reward sebelumnya terpisah, sekarang dilakukan dalam satu transaksi RPC `complete_racing_attempt`.
- [x] Constraint attempt diselaraskan menjadi 5 ronde dan maksimal 5 jawaban benar. Pemeriksaan sebelum migration: 12 attempt, tidak ada nilai di luar batas.
- [ ] Query profil/anggota pada getRoom/listRooms masih perlu meneruskan error inti agar roster tidak tampak parsial.
- [ ] CI masih sebatas TypeScript check dan production build; belum ada unit/integration/browser E2E test.
- [ ] Workflow menggunakan npm install; lockfile tidak terlihat pada branch yang diaudit. Tinjau apakah perlu package-lock untuk reproducibility.

## Perbaikan hasil racing
Migration `20261222122000_atomic_racing_completion_and_five_question_limits` berhasil diterapkan. RPC mengambil row attempt dengan FOR UPDATE, memvalidasi pemilik/status/ronde, memperbarui attempt dan menulis reward ledger dalam transaksi yang sama. Jika salah satu operasi gagal, seluruh transaksi rollback. RPC hanya dapat dieksekusi service_role. Edge Function racing-game v9 dan leaderboard v6 aktif dengan JWT verification.

## Pengujian manual tetap diperlukan
1. Dua akun: create/join, roster, ready/unready, host transfer.
2. Isolasi room dan private Realtime; pastikan Allow public access nonaktif.
3. Chat dua arah, ticker, batas 120 karakter, larangan tautan, dan pesan ephemeral.
4. Lima soal sampai finish; cocokkan poin dan leaderboard.
5. Desktop/ponsel: layout, kontrol sentuh, audio, WebGL dan performa.

Belum memulai kart multiplayer. Room/lobby dan gameplay solo harus lolos pengujian dasar lebih dahulu.
