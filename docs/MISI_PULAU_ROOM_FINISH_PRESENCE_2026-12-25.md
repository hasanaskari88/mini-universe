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
- PR CI, Main CI, TypeScript, dan Production build: menunggu hasil gerbang.

## Deployment dan arsip
- Production deploy dan Code Archive: menunggu PR CI + Main CI lulus.
- Pengujian browser dua akun/perangkat: belum dilakukan; tetap menjadi verifikasi E2E terpisah dan tidak dianggap lulus oleh tes kode.

## Keputusan
Perubahan ini mempertahankan alur awal: setiap pemain menyelesaikan misi, host mengetahui semua status selesai, lalu room ditutup. Presence dipakai sebagai sumber rekonsiliasi ringan tanpa menambah traffic database.
