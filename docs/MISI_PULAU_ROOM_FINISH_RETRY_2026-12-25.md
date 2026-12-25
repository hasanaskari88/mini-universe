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
- PR CI #973 (run `51784480164`) SUCCESS; Main CI #974 (run `51784588029`) SUCCESS. Game/protocol/security/regression: 179/179 lulus; Content Pack tests/validation, TypeScript, dan Production build lulus.
- Production READY: `dpl_4waqnQTBbjfELUGZRpY1dtaf3f5q`, commit `d20245d369bb4c8882c6ac85e4fa509a69950896`, alias `https://mini-universe.vercel.app`. Smoke check `/`, `/login`, `/games/misi-pulau`: HTTP 200; runtime error scan 1 jam tidak menemukan error.
- Code Archive #1508 SUCCESS: run `51784588083`, artifact `17848141665`, 665,009 byte, SHA-256 `c95dcf329f6a6064d90fe3aad85cc20919f794ef720f74c4e1cf2e12ba6a23e5`, retensi sampai 25 Maret 2027.
- Browser E2E dua akun/perangkat tetap pending dan tidak diklaim lulus.

## Tujuan
Menjaga alur tetap sederhana: semua pemain menyelesaikan misi, host menutup room. Bila jaringan bermasalah, host bisa mencoba lagi tanpa mengulang permainan dan tanpa menambah beban Supabase otomatis.
