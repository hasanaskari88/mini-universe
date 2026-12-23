## Prioritas aktif — 24 Desember 2026

**Fokus sekarang: audit hasil balapan dan sinkronisasi arsip, bukan menunggu pengujian manual.**

- [x] Satukan alur room: semua siap → host mulai → grid acak server → countdown → lima soal/BOOST.
- [x] Hapus qualification dari status lobby, ready guard, UI aktif, dan routing room.
- [x] Bersihkan pemulihan room waiting yang kedaluwarsa pada jalur current/get.
- [x] Pertahankan attempt qualification lama sebagai histori; tidak menghapus catatan.
- [x] Selaraskan guard reward legacy di Edge Function dengan RPC database; qualification historis tetap nol poin, practice/race aktif memakai formula normal (commit 0b1959f).
- [x] Mini Universe CI #521, Supabase Functions CI #44, Code Archive #197 dan #204 SUCCESS untuk source serta arsip terbaru.
- [ ] Siapkan satu rilis terkoordinasi setelah source stabil: migration penyatuan room + Edge Functions + aplikasi. Production saat ini masih 26 migration dan RPC start lama; jangan deploy parsial.
- [x] Audit jalur hasil source: complete attempt → player_point_events → overall leaderboard/admin activity.
- [x] Selaraskan filter attempt aktif dan tie-break leaderboard racing dengan hasil room; gunakan elapsed_ms server agar countdown tidak dihitung.
- [x] Perbaiki loop navigasi pemain yang finish lebih awal: pemain selesai dapat menunggu hasil teman di Lounge; pemain active tetap diarahkan ke race.
- [x] Hilangkan broadcast room_changed duplikat setelah start room; gunakan trigger status database yang sudah ada.
- [x] Samakan bootstrap JWT private channel kart dengan Lounge; subscribe hanya setelah getSession + realtime.setAuth.
- [x] Harden cleanup qualification historis: start room menutup attempt qualification aktif milik anggota, termasuk attempt yatim yang room_id-nya sudah NULL.
- [x] Review source SQL leave/host transfer: attempt race ditutup sebagai failed, membership dihapus, host dipindah atau room terakhir dihapus, dan room selesai bila tidak ada attempt aktif.
- [ ] Pengujian browser dua akun/perangkat tetap menunggu ketersediaan perangkat; bukan blocker pekerjaan audit dan dokumentasi.
- [ ] Rilis Production hanya setelah perubahan kode/backend yang memang perlu dirilis sudah diverifikasi. Tidak ada Preview deployment.

Status batch otoritatif: [BATCH_REPAIR_STATUS_2026-12-24](BATCH_REPAIR_STATUS_2026-12-24.md). Detail teknis: [ROOM_FLOW_STATIC_AUDIT_2026-12-24](ROOM_FLOW_STATIC_AUDIT_2026-12-24.md).

# Roadmap Grisan Universe