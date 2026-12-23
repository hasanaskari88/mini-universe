## Status koreksi alur room — 24 Desember 2026

- [x] Qualification tidak lagi menjadi status/gerbang pada lobby, UI, ready, atau routing room aktif.
- [x] Room waiting kedaluwarsa dibersihkan pada pemulihan current; get mengembalikan room:null untuk UI.
- [x] Start server memeriksa minimal dua anggota dan semua siap, lalu menetapkan grid acak dan countdown bersama.
- [x] Guard reward nol untuk attempt qualification historis dipertahankan di `racing-game` agar sama dengan RPC database; practice/race aktif memakai formula normal. Koreksi sinkronisasi pada commit `0b1959f6906ef4f89657b814f969040148284819`.
- [x] Histori qualification lama tetap disimpan; migration hanya menutup attempt legacy yang masih aktif saat start room.
- [ ] CI baru untuk commit scoring/leaderboard dan Code Archive setelah patch terbaru perlu dikonfirmasi.
- [x] Leaderboard racing source difilter hanya ke attempt practice/race; attempt qualification lama tidak lagi ikut peringkat aktif.
- [x] Urutan hasil room dan leaderboard global disamakan: benar → skor/BOOST → waktu server; race room memakai elapsed_ms agar countdown tidak masuk waktu tempuh.
- [ ] Source `main` belum sama dengan Production: database live 26 migration dan RPC start masih memiliki qualification/solo-best; Edge Functions live racing-lobby v6, racing-game v12, leaderboard v8, admin-player-management v9. Perlu satu rilis terkoordinasi setelah validasi, bukan deploy parsial.
- [x] Pemain yang sudah finish tidak lagi diarahkan balik ke race saat anggota lain masih bermain; Lounge menampilkan hasil sementara dan menunggu room selesai.
- [x] Broadcast manual ganda setelah start room dihapus; trigger racing_rooms tetap mengirim invalidasi status.
- [ ] CI dan E2E untuk bootstrap JWT channel kart baru; source sudah diselaraskan dengan Lounge.
- [ ] Clean migration CI untuk patch penutupan qualification yatim harus lulus sebelum source migration dianggap tervalidasi.
- [ ] Audit leave/host transfer/reconnect masih dikerjakan secara statis.
- [ ] Browser E2E dua akun, reconnect, visual HP/desktop, dan kapasitas tetap menunggu perangkat. Ini bukan alasan menghentikan pekerjaan statis.
- Tidak ada perubahan Production DB, Edge Function Production, atau deployment pada batch audit ini.

Lihat [Audit Statis Room → Race 24 Desember](ROOM_FLOW_STATIC_AUDIT_2026-12-24.md). Bagian diagnosis dan checklist lama di bawah merupakan catatan historis; ikuti status terbaru ini jika isinya berbeda.

# Masalah dan Pekerjaan Terbuka