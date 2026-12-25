# Validasi kontrak snapshot TKA → Grisan — 25 Desember 2026

## Tujuan
Mencegah snapshot bank soal yang tidak kompatibel mengubah cache privat Grisan. Batch ini hanya memperkuat penerima yang sudah ada; tidak mengubah alur permainan, login, profil, atau Hall of Fame.

## Validasi sebelum database
- Versi kontrak harus tepat `1`.
- Paket dan soal harus memakai UUID valid karena kolom `source_package_id` dan `source_question_id` pada cache Grisan bertipe UUID.
- Paket harus memiliki ID, judul, dan sedikitnya satu soal.
- Tipe soal wajib berupa teks nonkosong; `sort_order` harus integer bila tersedia.
- Metadata paket diperiksa tipenya; timestamp publikasi harus valid bila tersedia.
- ID paket duplikat dan ID soal duplikat dalam paket yang sama ditolak.
- Batas payload 8 MiB, 100 paket, dan 5.000 soal diperiksa sebelum RPC.

## Perilaku gagal
- Respons jaringan gagal: pencatatan gagal dan cache lama tidak disentuh.
- HTTP error, JSON tidak valid, versi tidak dikenal, UUID invalid, payload terlalu besar, atau kontrak invalid: ditolak sebelum RPC.
- Hanya snapshot valid yang diteruskan ke `sync_universe_question_snapshot`, yang melakukan pembaruan atomik. Jika RPC gagal, transaksi mempertahankan cache lama.

## Pengujian
- `npm run test:tka-question-snapshot` memeriksa snapshot valid, versi/root/paket invalid, UUID, duplikasi, metadata, sort order, dan seluruh batas ukuran/jumlah.
- Tes baru juga dimasukkan ke `npm run test:games`.
- Uji dua akun/perangkat dan permintaan live TKA masih perlu dilakukan setelah endpoint provider diaktifkan; belum diklaim lulus.
