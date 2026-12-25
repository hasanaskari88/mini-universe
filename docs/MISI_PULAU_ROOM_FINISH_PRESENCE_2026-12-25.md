# Batch #45 — Misi Pulau room finish presence recovery

Tanggal: 25 Desember 2026

## Masalah yang ditangani
- Room mengandalkan satu broadcast `player_finished` untuk memperbarui daftar pemain selesai di host.
- Broadcast yang terlewat saat reconnect dapat membuat host tetap menunggu meskipun pemain sudah menyelesaikan misi.
- Presence sebelumnya hanya dipakai untuk daftar pemain online, bukan untuk rekonsiliasi status selesai.

## Perubahan
- Menambahkan helper murni `getFinishedRoomPlayerIds` untuk membaca metadata Presence dengan allowlist roster room.
- Presence sync sekarang merekonsiliasi daftar selesai ke state host; event broadcast tetap dipertahankan sebagai jalur cepat.
- Pemain menandai metadata Presence `finished: true` saat menyelesaikan misi.
- Saat channel tersambung atau tersambung ulang, metadata `finished` dipulihkan dari run lokal dan dikirim kembali melalui Presence.
- Validasi helper memastikan presence key cocok dengan playerId dan player termasuk roster room.

## Batas perubahan dan beban backend
- Tidak ada migration, tabel, RPC, Edge Function, perubahan RLS, dependency, polling, atau Supabase database write baru.
- Menggunakan kebijakan Presence room yang sudah ada dan membatasi publisher pada anggota room terautentikasi.
- Broadcast `player_finished`, penutupan room host-only/idempotent, dan pencatatan hasil akhir tidak diubah.

## Pengujian kode
- Regression test baru mencakup pemulihan setelah broadcast terlewat/reconnect, roster allowlist, metadata palsu, status belum selesai, dan input malformed.
- Security/source regression test memastikan client membaca Presence sync serta memakai policy Presence anggota room yang sudah ada.
- PR CI #971 (run `51782568838`) SUCCESS; Main CI #972 (run `51782681530`) SUCCESS. Suite game/protocol/security/regression: 178/178 lulus; Content Pack tests: 4/4; validator, TypeScript check, dan Production build lulus. PR CI #970 sempat gagal hanya karena assertion source test tidak cocok dengan `channelRef.current`; assertion disesuaikan, lalu seluruh gerbang ulang lulus.

## Deployment dan arsip
- Production READY: `dpl_2ZfrripZbVrRk74vGazyrgb9AQhQ`, source commit `6c03ab4cf9e076fef7c7ac60d2bc9640c4ca5f7b`, alias `https://mini-universe.vercel.app` aktif. Smoke check `/`, `/login`, dan `/games/misi-pulau`: HTTP 200. Runtime error scan 1 jam: tidak ditemukan error.
- Code Archive #1503 SUCCESS: run `51782681498`, artifact `17847920092`, 662,838 byte, SHA-256 `15444fb4ef2d1998b29e355061b4932a162c38deb86d1c0ad1392c7b10eb3362`, source commit runtime `6c03ab4cf9e076fef7c7ac60d2bc9640c4ca5f7b`, retensi sampai 25 Maret 2027.
- Pengujian browser dua akun/perangkat: belum dilakukan; tetap menjadi verifikasi E2E terpisah dan tidak dianggap lulus oleh tes kode.

## Keputusan
Perubahan ini mempertahankan alur awal: setiap pemain menyelesaikan misi, host mengetahui semua status selesai, lalu room ditutup. Presence dipakai sebagai sumber rekonsiliasi ringan tanpa menambah traffic database.
