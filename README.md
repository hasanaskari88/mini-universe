# Grisan Universe

**Grisan Universe** adalah dunia permainan edukatif. Lounge menjadi ruang tunggu 3D; **Grisan Circuit** adalah game balap kart dengan tantangan matematika.

## Status aktif — 22 Desember 2026
- Repository: `heins14/grisan-universe`, branch `main`.
- Stack: Next.js, TypeScript, Three.js, Supabase.
- Login kode pemain, profil, panel admin, kelas, kartu login, leaderboard, dan Lounge tersedia.
- Lounge room-first: daftar room, kode undangan, roster, ready/unready, host transfer, dan leave dikelola server.
- Create/leave atomik melalui RPC terbatas service_role; trigger database mengirim sinyal roster melalui Realtime privat.
- Global Presence dihapus; avatar 3D hanya menampilkan anggota room aktif selain pemain lokal.
- Chat divalidasi Edge Function dan dikirim sebagai Broadcast sementara; isi pesan tidak disimpan.
- Grisan Circuit saat ini masih solo: kart pemain dan dua rival AI lokal, tiga lajur, lima soal server, BOOST, pause, finish.
- **Balapan kart lintas perangkat belum aktif.** Room/ready adalah fondasi lobby, bukan multiplayer gameplay.
- Kunci jawaban, validasi, dan reward tetap di server. Integrasi bank soal CBT sumber belum aktif.
- Avatar profil kini mengendalikan karakter 3D di lounge; gambar profil akun tetap berupa gambar 2D.

## Status rilis terbaru
- Kustomisasi avatar native sudah tersedia di Profil: warna kulit/rambut/mata, gaya rambut, pakaian, sepatu, aksesori, pratinjau 3D langsung, Acak, dan Atur ulang.
- Penyimpanan `game_profiles.avatar_config` dan propagasi konfigurasi ke roster room telah diterapkan; Edge Function `racing-lobby` v4 aktif.
- GitHub Actions #346 SUCCESS pada commit `24910d19b415fc7314e538bd9ad29e59910e1b3e`, mencakup TypeScript check dan production build untuk editor 3D Profil.
- Vercel Production deployment `dpl_FyKmppx4qTVHMmxDLhaszuEjjm5p` READY pada commit `9d500eca85778824dc6c3105124a4dd3eae3b6f1`; commit setelahnya untuk fallback WebGL masih menunggu CI/deployment.
- Alias produksi: https://grisan-universe-heins14-6684.vercel.app
- CI dan deployment bukan bukti uji browser dua akun atau perangkat nyata.

## Prinsip
- Database Grisan Universe terpisah dari CBT sumber.
- Realtime untuk event ringan; database adalah sumber kebenaran room, bukan payload browser. Jangan simpan setiap frame gerakan ke PostgreSQL.
- Hindari polling berulang, retry tanpa batas, layanan baru tanpa kebutuhan, dan deployment kecil berulang.
- Kode, migration, dokumentasi, dan arsip harus sinkron.

## Dokumentasi
[Arsip Induk](docs/PROJECT_MASTER.md) · [Audit dan Rekonsiliasi Status](docs/STATE_RECONCILIATION_2026-12-22.md) · [Arsitektur](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API](docs/API.md) · [Keamanan](docs/SECURITY.md) · [Grisan Circuit](docs/GRISAN_CIRCUIT.md) · [Roadmap](docs/ROADMAP.md) · [Pengujian](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Log](docs/DEVELOPMENT_LOG.md) · [Keputusan](docs/DECISIONS.md)

CI/build bukan pengganti uji browser dua akun/perangkat. Vercel Production harus diverifikasi berdasarkan SHA commit; perubahan dikumpulkan dalam satu batch karena kuota Hobby.

- Avatar Lounge lokal menghadap sesuai arah gerak WASD/panah; animasi jalan mengayunkan lengan dan kaki. Sinkronisasi gerak pemain remote belum tersedia.

- Profil kini menyediakan kustomisasi avatar native (warna kulit/rambut/mata, gaya rambut, pakaian, sepatu, aksesori) yang disimpan di `game_profiles.avatar_config` dan diterapkan ke avatar 3D Lounge. Validasi browser dan dua akun masih pending.

- Editor Profil kini menampilkan pratinjau avatar 3D langsung; perubahan terlihat sebelum disimpan. Tombol Acak/Atur ulang tidak menyimpan otomatis.
