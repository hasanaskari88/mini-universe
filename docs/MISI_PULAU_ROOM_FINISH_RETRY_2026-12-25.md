# Batch #46 — pemulihan ringan saat host gagal menutup room

Tanggal: 25 Desember 2026

## Temuan
Jika pemanggilan `finish_misi_pulau` gagal sementara, client sebelumnya mengisi error halaman utama. Akibatnya layar petualangan yang sudah selesai tergantikan, dan tidak ada aksi retry khusus untuk menutup room.

## Perbaikan
- Kegagalan penutupan room sekarang disimpan sebagai pesan khusus, bukan error fatal halaman.
- Layar kemenangan tetap tampil dan host mendapat satu tombol manual `COBA TUTUP ROOM LAGI`.
- Tidak ada retry otomatis, interval, polling, atau backoff berulang. Satu klik menghasilkan satu pemanggilan Edge Function.
- Jika server berhasil, status room lokal langsung diperbarui menjadi `finished`; jika respons sebelumnya ambigu tetapi server sebenarnya sudah selesai, retry aman karena aksi server idempotent.

## Batas backend
- Tidak ada migration/schema/RPC/RLS/Auth/dependency baru.
- Tidak ada database write baru selain update status room yang memang sudah menjadi aksi finish normal.
- Tidak ada Realtime tambahan; notifikasi `room_changed` yang sudah ada tetap dipakai.

## Pengujian
- Regression/source test memastikan kegagalan sementara tidak mengubah layar menjadi fatal, tombol retry tersedia, dan sukses memperbarui status lokal.
- PR CI, Main CI, TypeScript, seluruh game regression suite, Content Pack validation, dan Production build menunggu gerbang.
- Browser E2E dua akun/perangkat tetap pending dan tidak diklaim lulus.

## Tujuan
Menjaga alur tetap sederhana: semua pemain menyelesaikan misi, host menutup room. Bila jaringan bermasalah, host bisa mencoba lagi tanpa mengulang permainan dan tanpa menambah beban Supabase otomatis.
