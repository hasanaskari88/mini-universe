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
- **Balapan kart lintas perangkat belum aktif.** Room/ready adalah fondasi lobby, bukan multiplayer gameplay yang selesai.
- Kunci jawaban, validasi, dan reward tetap di server. Integrasi bank soal CBT sumber belum aktif.

## Prinsip
- Database Grisan Universe terpisah dari CBT sumber.
- Realtime untuk event ringan; database adalah sumber kebenaran room, bukan payload browser. Jangan simpan setiap frame gerakan ke PostgreSQL.
- Hindari polling berulang, retry tanpa batas, layanan baru tanpa kebutuhan, dan deployment kecil berulang.
- Kode, migration, dokumentasi, dan arsip harus sinkron.

## Dokumentasi
[Arsip Induk](docs/PROJECT_MASTER.md) · [Arsitektur](docs/ARCHITECTURE.md) · [Database](docs/DATABASE.md) · [API](docs/API.md) · [Keamanan](docs/SECURITY.md) · [Grisan Circuit](docs/GRISAN_CIRCUIT.md) · [Roadmap](docs/ROADMAP.md) · [Pengujian](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Log](docs/DEVELOPMENT_LOG.md) · [Keputusan](docs/DECISIONS.md)

CI/build bukan pengganti uji browser dua akun/perangkat. Vercel Production harus diverifikasi berdasarkan SHA commit; perubahan dikumpulkan dalam satu batch karena kuota Hobby.


Status fondasi room terakhir (22 Desember 2026): Supabase migration 20261222041658 diterapkan, Edge Function racing-lobby v2 ACTIVE, GitHub Actions #331 SUCCESS, dan Vercel Production untuk commit 80c94074579c0dd6781ba501984cabf48c08e208 READY. Uji dua akun dan pemeriksaan Realtime Allow public access masih pending.