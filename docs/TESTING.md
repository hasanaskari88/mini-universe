# Strategi Pengujian — status batch Room/Race

Status rinci dan satu sumber kebenaran: [BATCH_REPAIR_STATUS_2026-12-24.md](BATCH_REPAIR_STATUS_2026-12-24.md).

## Validasi otomatis

- [x] Clean migration reset CI #16 sukses untuk migration source saat itu.
- [x] Mini Universe CI #523 sukses untuk perubahan bootstrap JWT kart sebelumnya.
- [x] Supabase Functions CI #44 sukses untuk source Edge Function sebelumnya.
- [x] Mini Universe CI run 51461359260 sukses: TypeScript check dan production build untuk batch ledger poin.
- [x] Supabase Functions CI run 51461353094 sukses: Deno check seluruh Edge Functions untuk batch ledger poin.
- [x] Code Archive run 51461499895 sukses setelah audit ledger dan arsip diperbarui; arsip setelah pembaruan status akhir sedang diproses.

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


## Audit konsistensi ledger poin — 24 Desember 2026

- [x] Daftar peserta: ledger dibaca per 1.000 baris sampai habis.
- [x] Profil: seluruh ledger dibaca bertahap; riwayat tampilan dibatasi pada 12 item terbaru.
- [x] Rekap aktivitas: ledger dan riwayat balapan dibaca bertahap tanpa batas buatan 20.000/5.000 baris.
- [x] Mini Universe CI `51461359260` sukses (TypeScript + production build).
- [x] Supabase Functions CI `51461353094` sukses (Deno check seluruh Edge Functions).
- [x] Code Archive `51461499895` sukses setelah arsip diperbarui.
- [ ] Browser E2E, HP/desktop, dan beban belum diuji.
- [ ] Dua game HTML belum mengirim hasil ke ledger/riwayat/leaderboard.
