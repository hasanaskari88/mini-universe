# Known Issues — status terkini

Tanggal pembaruan: 24 Desember 2026.

**Sumber status tunggal:** [BATCH_REPAIR_STATUS_2026-12-24.md](BATCH_REPAIR_STATUS_2026-12-24.md). Daftar di bawah hanya memuat hal yang memang belum selesai. Jangan menghidupkan kembali temuan selesai tanpa bukti regresi baru.

## Belum selesai

- [ ] Menunggu Mini Universe CI dan Supabase Functions CI untuk batch kode terbaru: attempt selesai saat reload, redirect ke Lounge, dan comparator ranking room/global.
- [ ] Code Archive final perlu dijalankan setelah CI dan pembaruan dokumen batch selesai.
- [ ] Satu rilis terkoordinasi masih diperlukan karena Production masih menggunakan RPC start dan Edge Functions versi lama. Jangan deploy database/function/UI secara parsial.
- [ ] E2E dua akun/perangkat: create/join, SIAP, countdown bersama, lima soal, BOOST, finish, hasil, leaderboard, leave, dan host transfer.
- [ ] Reconnect dan regresi visual HP/desktop belum diuji di browser.
- [ ] Uji kapasitas 20–100 pemain belum dilakukan.

## Sudah diperbaiki di source

- Alur room baru tidak lagi menggunakan qualification/solo-best.
- Private Realtime Lounge dan kart menunggu JWT pemain siap sebelum subscribe.
- Refresh room dikoaleskan agar burst event tidak membuat banyak snapshot request.
- Tombol SIAP, MULAI, dan KELUAR dapat menerima klik.
- Pemain yang finish lebih awal dapat menunggu hasil sementara di Lounge.
- Hasil room dan leaderboard global diselaraskan pada skor dan tie-break.
- Countdown tidak dihitung sebagai waktu balapan jika elapsed_ms server tersedia.
- Broadcast room_changed duplikat setelah start dihapus.
- Room waiting kedaluwarsa dibersihkan; attempt lama tetap menjadi histori.
- Attempt qualification yatim ditutup saat room dimulai; practice aktif tidak disentuh.
- Leave room dan transfer host ditangani RPC tanpa menghapus histori attempt.

## Batas rilis

- Migration clean reset CI #16 dan CI sebelumnya sudah sukses untuk migration yang ada pada saat itu.
- CI batch terbaru menunggu hasil; jangan menyebutnya sukses sebelum workflow selesai.
- Tidak ada perubahan Production DB, Edge Function Production, Vercel Production, atau Preview deployment.
