# Audit kesiapan snapshot Misi Pulau — 24 Desember 2026

## Temuan
Pemain non-host membuat state deterministik lokal ketika halaman room dimuat. Sebelum patch ini, `canPlayMissionRoom` hanya memeriksa status game/room, channel, host presence, dan giliran. Pada timing tertentu, kontrol bisa aktif sebelum snapshot host diterima, sehingga pemain bisa mengirim action memakai sequence atau giliran yang belum otoritatif.

## Perbaikan
- Tambahkan flag `authoritativeStateReady` ke state UI dan kontrak helper `canPlayMissionRoom`.
- Host menganggap state siap setelah state lokal dibuat atau dipulihkan dari sessionStorage yang tervalidasi.
- Non-host menganggap state siap hanya setelah menerima `state_sync` dari host yang lolos validasi room, host, match, roster, struktur state, dan sequence.
- Saat subscribe ulang, non-host kembali menunggu snapshot. Saat channel error, timeout, atau closed, readiness non-host direset.
- Aksi tetap memerlukan channel ready, host online, room `starting`, status game `playing`, dan giliran sah.

## Pengujian
- Regression test mengunci bahwa `authoritativeStateReady: false` menolak aksi.
- TypeScript check memeriksa deklarasi helper dan integrasi client.
- Mini Universe CI #796: 52/52 game/protocol/security/checkpoint tests dan 4/4 Content Pack tests lulus; validator, TypeScript, production build lulus.
- Ini belum membuktikan perilaku private Realtime di browser dua perangkat. E2E tersebut tetap gerbang tersendiri.

## Dampak
Tidak mengubah flow permainan, urutan giliran, payload Broadcast, RPC, database, checkpoint, atau jumlah write. Tidak menambahkan polling atau timer. Host recovery tetap memakai sessionStorage tab yang sama; host migration otomatis tidak ditambahkan.

## Arsip
- Source commit: `f5d82f8d23ea570df967e06367498667dfb32232`.
- Code Archive #1136, artifact `17747249803`, 505.742 byte.
- SHA-256: `08d970f7f77b5bc11c219662c4962ea97ef7ea322aa7980788f79309ef17b911`.
