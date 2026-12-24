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
