# Rancangan Database

## Status
Belum ada proyek database Mini Universe yang dibuat dan belum ada tabel yang dimigrasikan. Daftar berikut adalah rancangan awal untuk review.

## Kelompok entitas
- Pemain: `game_profiles`, `player_settings`, `avatars`.
- Progres dan ekonomi: `player_progress`, `player_wallets`, `wallet_transactions`, `player_rewards`.
- Item: `game_items`, `player_inventory`.
- Pembelajaran: `question_packages`, `question_cache`, `question_sync_logs`.
- Permainan: `game_rooms`, `matches`, `match_players`, `game_answers`.
- Misi: `quests`, `quest_progress`.
- Administrasi: `admin_settings`, `moderation_logs`.

## Prinsip desain
- Gunakan UUID untuk identitas entitas bila sesuai.
- Relasi pemain harus memiliki aturan kepemilikan dan RLS.
- Wallet dan transaksi harus dapat diaudit.
- Perubahan XP/koin harus melalui server dan transaksi database.
- Simpan metadata sumber soal dan waktu sinkronisasi.
- Jangan menyimpan secret CBT atau token Google Drive di tabel yang dapat diakses klien.
- Hindari menyimpan kunci jawaban pada payload yang dikirim ke browser.

## Pekerjaan sebelum migration
1. Tentukan kebutuhan data per fitur MVP.
2. Buat ERD dan constraint.
3. Tentukan indeks dan strategi penghapusan/retensi.
4. Review RLS dan akses service role.
5. Tulis migration dan uji pada database pengembangan.

Lihat [Arsip Induk](PROJECT_MASTER.md).
