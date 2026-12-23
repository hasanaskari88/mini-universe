## Prioritas aktif — 24 Desember 2026

**Fokus: sambungkan alur belajar tanpa mengganggu Grisan Circuit. Paginasi profil/kelas sudah diperbaiki dan tervalidasi.**

- [x] Audit terpadu admin, Lounge, Hub Game, bank soal, hasil, dan leaderboard.
- [x] Satu batch paginasi profil/kelas pada admin activity, daftar peserta/kelas, reset PIN massal, dan leaderboard; Mini Universe CI 51462469809 + Supabase Functions CI 51462469871 SUCCESS.
- [ ] Endpoint integrasi CBT rekanan belum tersedia pada branch main; assignment belum dapat diaktifkan dengan aman.
- [x] Audit statis kedua game HTML: hasil hanya dihitung/ditampilkan di browser, tanpa submit ke server atau Supabase.
- [ ] Game HTML tetap standalone sampai tersedia kontrak sesi dan validasi server yang dapat memakai infrastruktur yang ada; jangan memberi poin dari payload browser.
- [ ] E2E dua akun/perangkat, reconnect, visual HP/desktop, dan beban tetap menunggu perangkat; bukan alasan menghentikan audit statis.
- [ ] Rilis Production hanya setelah gerbang rilis terkoordinasi. Tidak ada Preview deployment.

Detail temuan dan urutan batch: [Audit Terpadu Admin, Lounge, Hub Game, dan Hasil](UNIVERSE_SUPPORT_FLOW_AUDIT_2026-12-24.md). Status Room/Race: [BATCH_REPAIR_STATUS_2026-12-24](BATCH_REPAIR_STATUS_2026-12-24.md). Status ledger: [POINT_LEDGER_AUDIT_2026-12-24](POINT_LEDGER_AUDIT_2026-12-24.md).

# Roadmap Grisan Universe


## Prioritas berikutnya — pemulihan room dan alat kendali pengelola

- [x] Audit source pesan Realtime terputus, jalur leave, logout/ganti akun, dan halaman admin activity.
- [ ] Batch prioritas: leave idempotent + pemulihan tampilan room stale + tombol keluar paksa yang tetap berfungsi saat Realtime putus.
- [ ] Tambahkan aksi ganti akun/logout yang mudah dijangkau dari room; logout tidak boleh dianggap menghapus membership server.
- [ ] Konsol room admin: daftar semua status, sort/filter, detail anggota/attempt, force close server-side atomik; histori hasil dan ledger tetap dipertahankan.
- [ ] Admin activity: sort/filter, pilih baris, paginasi, dan bulk action dengan kebijakan retensi/hapus yang eksplisit; jangan menghapus histori poin secara tidak sengaja.
- Detail audit dan urutan implementasi: [ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24](ROOM_RECOVERY_ADMIN_CONTROL_AUDIT_2026-12-24.md).
