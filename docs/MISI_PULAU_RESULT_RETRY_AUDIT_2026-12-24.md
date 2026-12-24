# Audit hasil Misi Pulau per sesi — 24 Desember 2026

## Temuan
State penyimpanan hasil pada mode solo sebelumnya menggunakan satu boolean global (savedResultRef). State tersebut tidak terikat pada identitas petualangan. Jika hasil run A masih menunggu respons ketika pemain memulai run B, respons run A dapat mengubah indikator UI run B. Boolean yang sama juga tidak secara eksplisit mengunci hasil berdasarkan run yang sedang aktif.

## Perbaikan
- Gunakan savedResultRunIdRef dan matchId sebagai identitas hasil yang sudah tersimpan.
- Cegah pengiriman ulang hanya untuk run yang sama; run baru tetap dapat menyimpan hasilnya.
- Respons sukses hanya memperbarui indikator dan poin UI bila stateRef.current.matchId masih sama dengan run yang mengirim permintaan.
- Reset indikator hasil dan angka poin saat memulai petualangan baru, tanpa menghapus idempotensi run sebelumnya.
- Tambahkan regression test pada scripts/misi-pulau-checkpoint.test.mjs untuk guard per-run dan perlindungan terhadap respons kedaluwarsa.

## Dampak dan batasan
- Alur permainan, checkpoint, jumlah panggilan Supabase, payload RPC, dan skema database tidak berubah.
- Tidak menambah polling, timer, atau penyimpanan per langkah.
- RPC hasil akhir tetap menjadi satu pencatatan saat menang; retry tetap memakai matchId yang sama sehingga perlindungan idempotensi server tetap berlaku.
- Ini adalah audit dan regression test kode, bukan klaim uji browser nyata atau dua perangkat.

## Gerbang batch
1. Mini Universe CI terbaru harus lulus: game/protocol/security/checkpoint tests, Content Pack tests, validator, TypeScript, dan production build.
2. Code Archive harus sukses dan source SHA harus sama dengan main.
3. Database Migration CI tidak perlu diulang karena tidak ada perubahan SQL.
4. Tidak melakukan Production migration, Edge Function deploy, atau Vercel deploy pada batch ini.
5. Uji private Realtime dua perangkat tetap menjadi gerbang terpisah sebelum multiplayer Misi Pulau diaktifkan.

### Gerbang akhir pada main — 24 Desember 2026
- Mini Universe CI #793 (run 51531305051) SUCCESS pada commit fea5069eb0cce147e1ad27e502459e8b75f3326a. Game/protocol/security/checkpoint tests: 52/52 lulus; Content Pack tests: 4/4 lulus; validator, TypeScript, dan production build lulus.
- Code Archive #1128 (run 51531307107) SUCCESS untuk source commit yang sama. Artifact 17744663471, ukuran 503.489 byte, SHA-256 d26b0f3a914fce5bc2656960aaff7346b6c1b5bc4da66ce9136e7e78bd1f7c99.
- Tidak ada perubahan SQL atau deploy Production. E2E private Realtime dua perangkat tetap tertunda.

### CI dan arsip kode final — 24 Desember 2026
- Mini Universe CI #794 (run 51531520642) SUCCESS pada commit 5d59de9969a520e9365d31219cc1e84cad5440da: 52/52 game/protocol/security/checkpoint tests, 4/4 Content Pack tests, validasi Content Pack, TypeScript, dan production build lulus.
- Code Archive #1131 (run 51531520536) SUCCESS pada source commit yang sama, artifact 17744968803, ukuran 504.649 byte, SHA-256 3fb86bf219d1cd96cfe7f1a7a970c8622738e694ace67755a6e64c3a3ad7e2aa.
- Snapshot arsip setelah pembaruan dokumentasi dibuat terpisah; verifikasi source SHA dilakukan terhadap main terakhir.
