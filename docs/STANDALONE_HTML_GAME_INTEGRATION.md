# Panduan Integrasi Game HTML Mandiri — Grisan Universe

Diperbarui: 26 Desember 2026. Dokumen ini adalah jalur onboarding untuk game HTML tunggal yang sudah dimiliki/dibuat terpisah. Game tidak perlu ditulis ulang menjadi Next.js.

## Keputusan arsitektur

Gunakan **wrapper/player Grisan yang sudah ada**, bukan membuat login, database, atau sistem skor baru di dalam game.

Alur standar:

1. Admin mendaftarkan game pada registry `universe_games` (judul, slug, deskripsi, ikon, launch path, paket soal/reward, status aktif).
2. File HTML dan aset statis ditempatkan di `public/games/` dengan nama/path stabil.
3. Tambahkan slug dan path tersebut ke allowlist `launchBySlug` di `app/games/play/[slug]/page.tsx`. Nilai `launch_path` dari registry saja tidak cukup untuk melewati allowlist.
4. Kartu game muncul dari katalog server di `/games`; siswa membuka route wrapper `/games/play/<slug>?launch=<path>`.
5. Wrapper meminta sesi melalui Edge Function `universe-games` action `start`. Sesi terikat ke akun pemain dan snapshot paket soal di server.
6. Wrapper memuat HTML di iframe dan mengirim pesan sesi. HTML memainkan game seperti biasa, tanpa mengurus login atau menulis database.
7. Saat ronde berakhir (menang, kalah, atau selesai lebih awal), HTML mengirim satu ringkasan jawaban ke parent. Parent memanggil action `complete`; RPC `complete_universe_game_session` menghitung poin dari snapshot server dan menulis ledger secara idempotent.
8. Tombol main lagi meminta sesi baru melalui handshake `game-next-round`; jangan memakai ulang session ID yang sudah selesai.
9. Siswa kembali ke Hub Game atau Lounge; riwayat dan Poin Universe tetap memakai akun yang sama.

## Kontrak pesan iframe

Semua pesan harus menggunakan `window.postMessage` dengan target origin sama dengan origin halaman Grisan. Parent sudah memeriksa `event.origin` dan `event.source` terhadap iframe yang benar, serta memvalidasi slug, session ID, request ID, dan bentuk jawaban.

Pesan yang dipakai oleh player saat ini:

- Parent → game: `{ type: "grisan-universe:game-session", slug, sessionId }`
- Game → parent saat selesai: `{ type: "grisan-universe:game-complete", slug, sessionId, answers }`
- Game → parent untuk ronde berikutnya: `{ type: "grisan-universe:game-next-round", slug, sessionId, requestId }`
- Parent → game untuk hasil ronde baru: `{ type: "grisan-universe:game-session", slug, sessionId, requestId }`
- Parent → game jika sesi baru gagal: `{ type: "grisan-universe:game-session-error", requestId }`

Contoh pola kirim hasil dari HTML (sesuaikan fungsi pemanggilnya dengan kondisi Game Over/Victory game):

```js
function submitRound(answers, slug, sessionId) {
  if (!sessionId || !Array.isArray(answers)) return;
  window.parent.postMessage({
    type: "grisan-universe:game-complete",
    slug,
    sessionId,
    answers
  }, window.location.origin);
}
```

Untuk game yang memiliki lima soal pilihan ganda dengan empat opsi, `answers` adalah indeks pilihan per soal (0–3), berurutan sesuai snapshot paket. Ronde yang berakhir lebih awal mengirim hanya prefix jawaban yang sudah dijawab; ronde tanpa jawaban mengirim array kosong. Jangan mengirim skor sebagai sumber kebenaran.

## Batas penting untuk game HTML yang sudah ada

- **Game kuis/edukasi dengan pilihan jawaban:** paling cocok untuk jalur yang tersedia. Paket soal dan kunci berada di server; browser mengirim indeks jawaban.
- **Game arcade murni dengan skor bebas** (misalnya jarak, waktu, koin, atau combo yang dihitung lokal): bisa dibuka sebagai HTML, tetapi belum otomatis layak memberi poin leaderboard. Jangan percaya nilai `score` dari browser. Sebelum memberi reward, tentukan aturan skor yang bisa diverifikasi server atau gunakan reward partisipasi tetap yang ditetapkan server. Buat adapter khusus hanya bila benar-benar diperlukan.
- Jangan memasukkan Supabase service key, password, atau secret apa pun ke file HTML.
- Jangan membuat request database per frame/per soal untuk menyimpan skor. Satu submit pada akhir ronde.
- Jangan menggunakan kembali session ID setelah complete; setiap replay harus meminta sesi baru.
- Jangan mengandalkan `launch_path` dari database sebagai satu-satunya validasi. Tambahkan path eksplisit ke allowlist wrapper.
- Room multiplayer yang tersedia adalah shared-room/simultaneous-start untuk game yang sudah diizinkan: pemain mulai bersama, tetapi masing-masing menjalankan ronde sendiri. Ini bukan sinkronisasi posisi/physics realtime.

## Checklist saat game baru diserahkan

- [ ] File utama HTML, CSS/JS, gambar, audio, dan font dapat berjalan dari path relatif di `public/games/<nama-game>/` atau path aset yang sudah disepakati.
- [ ] Game dapat dimainkan tanpa login internal dan tanpa mengakses Supabase langsung.
- [ ] Game menerima `game-session` sebelum mengirim hasil.
- [ ] Game mengirim `game-complete` tepat sekali saat ronde berakhir; retry parent tetap aman karena sesi idempotent.
- [ ] Hasil parsial dan ronde 0 jawaban ditangani sesuai desain permainan.
- [ ] Tombol replay menunggu `game-session` baru sebelum mereset ronde.
- [ ] Slug/path terdaftar pada registry dan allowlist; tidak menerima URL arbitrer dari query string.
- [ ] Tombol kembali menuju Hub Game/Lounge yang benar.
- [ ] Tes mencakup pesan dari origin/source salah, slug/session salah, jawaban di luar rentang, submit ganda, submit parsial, sesi kedaluwarsa, replay, dan kegagalan simpan/retry.
- [ ] Smoke route dan file HTML di Production; verifikasi akun dan hasil pada perangkat nyata tetap dicatat terpisah.

## Batch integrasi paling kecil

**Batch A — onboarding statis:** audit HTML/aset, cek lisensi/sumber aset, jalankan lokal, rapikan path relatif dan ukuran layar. Tidak ada DB/deploy.

**Batch B — wrapper dan registry:** tambahkan file ke `public/games/`, allowlist slug/path, registry entry dan konfigurasi paket/reward yang sesuai. Tambahkan regression tests. Hindari migration bila tabel/kolom yang ada sudah cukup.

**Batch C — validasi hasil:** sambungkan event selesai/replay ke kontrak pesan di atas; uji validasi parent dan server/RPC, idempotensi, hasil parsial, dan kegagalan jaringan. Ubah Edge Function/SQL hanya jika kontrak yang ada memang tidak mencukupi.

**Batch D — rilis dekat main:** PR kecil → seluruh CI (game tests, TypeScript, production build, migration reset bila relevan) → merge → Code Archive → smoke Production. Deploy Production hanya jika runtime berubah dan seluruh gerbang lulus. Tidak membuat Preview deployment.

**Batch E — verifikasi lapangan:** uji login siswa, satu ronde, replay, hasil di riwayat/leaderboard, kembali ke Lounge; untuk room, uji minimal dua akun/perangkat. Catat sebagai pending sampai benar-benar dijalankan.

## Titik kode yang menjadi fondasi

- Katalog: `app/games/page.tsx` dan Edge Function `universe-games` action `catalog`.
- Wrapper dan validasi pesan: `app/games/play/[slug]/page.tsx`.
- Sesi, ownership, paket soal, complete: `supabase/functions/universe-games/index.ts`.
- File HTML dan aset: `public/games/`.
- RPC/ledger: `complete_universe_game_session` dan `player_point_events`.
- Room start: `racing-lobby` dan room Lounge yang sudah ada.

## Status

Jalur wrapper, sesi server, submit hasil parsial, idempotensi, replay dengan sesi baru, registry Hub Game, dan shared-room start sudah digunakan oleh game HTML yang ada (Dikejar Macan dan Charlie Sirkus 3D). Dokumen ini menggeneralisasi proses tersebut untuk game HTML baru; ini bukan klaim bahwa setiap game HTML arbitrary dapat langsung memperoleh skor kompetitif tanpa adapter. E2E dua akun/perangkat dan verifikasi hasil akun siswa tetap harus dilakukan di lapangan.
