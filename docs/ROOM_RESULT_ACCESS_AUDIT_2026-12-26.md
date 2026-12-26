# Audit akses start/reconnect dan hasil room Circuit — 26 Desember 2026

## Ruang lingkup
Audit lanjutan read-only terhadap racing-game, racing-lobby, RPC Production, indeks racing_attempts, dan kontrak hasil/keluar room. Tujuannya memastikan reconnect tidak membocorkan attempt pemain lain serta hasil tetap konsisten saat pemain selesai, gagal, atau keluar.

## Temuan terverifikasi

1. **Akses start/reconnect dibatasi anggota room.** Edge Function racing-game memeriksa membership berdasarkan room_id dan user.id sebelum memanggil start_racing_room. Pada status waiting, host juga diperiksa. Saat room sudah starting/racing, anggota boleh meminta pemulihan; respons Edge Function hanya mengambil dan mengembalikan ownAttempt milik pemanggil, bukan array attempt seluruh room.
2. **RPC idempoten tidak terbuka untuk client.** Jalur idempoten start_racing_room memang mengumpulkan attempt room untuk kebutuhan server, tetapi hak EXECUTE Production hanya diberikan ke service_role (selain owner database postgres); PUBLIC, anon, dan authenticated dicabut. Karena itu hasil internal RPC tidak menjadi endpoint publik.
3. **Hasil/ranking konsisten.** roomView memberi peringkat hanya pada attempt completed; urutan: jumlah benar terbanyak, skor (jumlah benar + kontribusi BOOST), elapsed paling singkat, lalu nama tampilan sebagai pemutus seri deterministik. Attempt failed tetap terlihat pada daftar hasil dengan rank kosong; pemain yang masih aktif juga tidak diberi rank.
4. **Room selesai berdasarkan seluruh attempt race.** syncRoomRaceStatus menutup room setelah minimal dua attempt tercatat dan semuanya completed atau failed. RPC start mensyaratkan minimal dua anggota. RPC leave menutup attempt aktif pemain sebelum membership dihapus, mempromosikan anggota tertua jika host keluar, dan menyelesaikan room ketika tidak ada attempt race aktif.
5. **Constraint database melindungi duplikasi.** Production memiliki unique partial index satu attempt aktif per pemain, serta unique index satu attempt per kombinasi room/pemain/jenis. Ini mencegah attempt race ganda untuk peserta yang sama pada room yang sama.

## Kesimpulan dan keputusan
Tidak ditemukan bug runtime yang terbukti pada jalur akses reconnect, ranking, finish/fail/leave dalam cakupan audit ini. Temuan awal mengenai cabang idempoten RPC tidak menjadi celah akses: RPC hanya service-role dan Edge Function memeriksa membership serta hanya mengembalikan attempt milik pemanggil. Tidak dilakukan perubahan runtime, migration, database, Auth/RLS, Edge Function Production, atau Vercel.

Ditambahkan regression tests untuk mengunci membership check, pembatasan hasil ke attempt sendiri, privilege RPC, serta urutan ranking dan status rank. Ini validasi kontrak source; bukan simulasi transaksi PostgreSQL atau E2E dua perangkat.

## Status pengujian
- Regression test source: ditambahkan pada scripts/racing-room-lifecycle.test.mjs; menunggu CI PR dan Main.
- Production SQL inspection: selesai read-only pada 26 Desember 2026.
- PostgreSQL concurrency/integration: belum dijalankan.
- E2E dua akun/perangkat, reconnect jaringan, browser close, dan visual WebGL: tetap menunggu uji nyata; tidak diklaim lulus.
- Deployment: tidak diperlukan karena tidak ada runtime/frontend/DB change. Code Archive dijalankan setelah perubahan docs/test digabung ke main.

## Hasil CI dan arsip
- PR #101 merged ke main pada commit d1cf468eb77213c6f344f77e99185645ae1a440c.
- PR CI #51915461766 SUCCESS dan Main CI #51915553338 SUCCESS: 247 game/regression tests, Content Pack tests/validation, TypeScript check, dan Production build lulus.
- Code Archive run #51915553311 untuk commit merge berhasil; artifact 17898749719 (757,711 bytes), SHA-256 5fb3e8c211a7ef72bdf320d3d507e933adee7d24a7afe86b3b584042d74950b7, retensi sampai 26 Maret 2027.
- Tidak ada runtime/frontend/DB change; tidak ada Supabase atau Vercel deployment. PostgreSQL concurrency dan E2E dua perangkat tetap pending.
