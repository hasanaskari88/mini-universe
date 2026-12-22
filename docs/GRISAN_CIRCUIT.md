# Grisan Circuit — rancangan dan kontrak implementasi

Diperbarui: 22 Desember 2026.

## Tujuan
Balapan kart edukatif: hindari rintangan, kumpulkan koin, jawab lima soal, isi BOOST, finish, dan peroleh poin akun.

## Scene
- Satu kart pemain dan dua rival AI lokal.
- Tiga lajur, rintangan, koin, lima gerbang soal, pause/resume, BOOST lima detik, finish.
- Lintasan 1.200 unit.
- Soal awal perkalian/pembagian angka 1–10, hasil maksimal 100.
- Jawaban benar, validasi, attempt, dan reward tetap di server.

## Fondasi multiplayer Lounge
- Presence menunjukkan pemain online.
- Room dengan kode undangan enam karakter, daftar room, join, roster, ready/unready, leave.
- Kapasitas awal 8 pemain; room expired 60 menit.
- Room dan membership tersimpan di Supabase.
- Private channel `racing-room:<uuid>` hanya untuk anggota; event `room_changed` hanya sinyal refresh.
- Host berpindah ke anggota berikutnya saat keluar; room dihapus saat kosong.

## Belum termasuk
Belum ada start/countdown serentak, race session, attempt terhubung room, sinkronisasi posisi kart, finish lintas perangkat, atau reconnect. Room/ready adalah fondasi waiting room, bukan multiplayer race yang sudah berfungsi. Tombol Masuk Balapan tetap mode solo.

## Kontrak Racing
- `racing-game.start`: membuat attempt privat dan mengirim soal publik.
- `racing-game.answer`: validasi ronde/pilihan, feedback, BOOST, soal berikutnya, poin.
- `racing-game.fail`: menandai attempt gagal.
Ledger memakai idempotency; formula reward tidak diubah.

## Verifikasi
Migration room telah diterapkan dan tabel/RLS/grants/RPC diperiksa. CI/Production batch lobby dan uji dua akun browser belum diverifikasi.


## Audio balapan
- Efek suara dan musik latar dibuat ringan memakai Web Audio API; tidak memuat paket audio atau file musik eksternal.
- Efek: koin, benturan, gerbang, BOOST, jawaban benar/salah, mulai, dan finish.
- Tombol **Efek ON/OFF** dan **Musik ON/OFF** terpisah di area permainan. Preferensi disimpan lokal pada perangkat/browser pemain.
- Musik hanya berjalan setelah interaksi pemain memulai balapan, berhenti saat jeda/kuis, dan berhenti saat permainan selesai atau komponen ditinggalkan.
- Audio mengikuti kebijakan autoplay browser; jika browser menangguhkan audio, pemain dapat mengaktifkannya lewat tombol audio.
- Audio adalah lapisan presentasi lokal; tidak mengubah validasi soal, skor, attempt, atau komunikasi multiplayer.
