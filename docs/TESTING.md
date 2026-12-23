# Strategi Pengujian — status batch Room/Race

Status rinci dan satu sumber kebenaran: [BATCH_REPAIR_STATUS_2026-12-24.md](BATCH_REPAIR_STATUS_2026-12-24.md).

## Validasi otomatis

- [x] Clean migration reset CI #16 sukses untuk migration source saat itu.
- [x] Mini Universe CI #523 sukses untuk perubahan bootstrap JWT kart sebelumnya.
- [x] Supabase Functions CI #44 sukses untuk source Edge Function sebelumnya.
- [ ] Mini Universe CI batch terbaru: menunggu untuk commit comparator ranking dan reload attempt selesai.
- [ ] Supabase Functions CI batch terbaru: menunggu untuk perubahan start_room/resume attempt.
- [ ] Code Archive final batch: jalankan setelah CI terbaru dan seluruh dokumentasi diperbarui.

## Verifikasi browser yang menunggu perangkat

- [ ] Dua akun: create/join → semua SIAP → host mulai → countdown bersama.
- [ ] Lima soal → BOOST → finish → hasil room, poin, leaderboard dan riwayat.
- [ ] Pemain yang selesai lebih awal tetap dapat menunggu hasil pemain lain di Lounge.
- [ ] Reload saat race aktif dapat melanjutkan attempt aktif.
- [ ] Reload setelah attempt selesai kembali ke Lounge, bukan membuka race yang tidak bisa dijawab.
- [ ] Leave saat waiting/race, host transfer, room terakhir terhapus, dan pemain dapat join room lain.
- [ ] Reconnect Realtime kart dan pembaruan room.
- [ ] Regresi visual dan kontrol sentuh HP/desktop.
- [ ] Uji kapasitas 20–100 pemain.

## Aturan hasil uji

CI/build/migration reset memvalidasi kode dan skema, bukan gameplay browser. E2E yang belum dilakukan harus tetap berstatus menunggu, tetapi tidak menghentikan audit source, konsolidasi temuan, perbaikan, atau pembaruan arsip. Jangan menyatakan fitur E2E lulus tanpa hasil uji nyata.

Tidak ada deploy Production atau Preview untuk batch ini.
