# Audit dan Perbaikan Konsistensi Ledger Poin — 24 Desember 2026

Tanggal: 24 Desember 2026  
Branch: `main`  
Cakupan: pengelola peserta, rekap aktivitas, profil pemain, total poin, dan batas integrasi game HTML.

## Ringkasan temuan

Audit statis menemukan pembacaan ledger poin yang tidak konsisten. Klasemen global sudah membaca `player_point_events` per 1.000 baris sampai habis, tetapi daftar pemain di Edge Function pengelola dan halaman profil mengambil seluruh baris dalam satu query. Supabase/PostgREST dapat membatasi hasil query tersebut, sehingga total poin yang terlihat pada dua layar itu bisa terpotong ketika ledger tumbuh melewati batas respons.

Rekap aktivitas pengelola juga memiliki dua batas buatan: pembacaan ledger berhenti pada 20.000 baris dan riwayat balapan dibatasi 5.000 baris. Akibatnya statistik aktivitas jangka panjang berpotensi tidak lengkap.

## Perbaikan dalam satu batch

| Area | Perubahan |
|---|---|
| Pengelola → daftar peserta | Ledger poin sekarang dibaca per 1.000 baris sampai halaman terakhir; total poin tidak lagi bergantung pada satu respons terbatas. |
| Profil pemain | Riwayat poin dibaca bertahap dengan urutan stabil `created_at` + `id`; total poin dihitung dari seluruh halaman, sementara UI tetap hanya menampilkan 12 riwayat terbaru. |
| Profil saat gagal memuat | Jika pembacaan ledger gagal, total ditampilkan sebagai tanda belum tersedia (`—`), bukan angka parsial yang tampak benar. |
| Rekap aktivitas | Ledger poin dan riwayat balapan dibaca bertahap tanpa batas 20.000/5.000 baris buatan. |

## Commit source

- `a9c1e512717324ebf522048c3d983c7903ff24d2` — paginasi ledger pada daftar peserta.
- `ec161080f2031bc7d66c7535787f48cd7678f4e2` — pembacaan riwayat poin bertahap pada profil.
- `b7b1d3c7f4475ed488ce663dbc7b7475d0521660` — paginasi riwayat balapan dan ledger pada rekap aktivitas.
- `e6e0bb360c37ec16a60d464830703760f0b039a2` — cegah total poin parsial ditampilkan saat riwayat gagal dimuat.

## Batas integrasi permainan HTML

Dua game mandiri di `public/games/` masih belum mengirim hasil ke profil, ledger poin, riwayat, atau leaderboard. Keduanya memiliki data hasil lokal pada layar akhir, tetapi belum ada kontrak server untuk menerima hasil permainan. Status ini tetap dinyatakan terbuka; jangan menyebut game HTML sudah masuk klasemen.

Pendekatan lanjutan yang paling ringan adalah mengirim satu ringkasan hasil ketika permainan berakhir, bukan posisi, gerakan, frame, atau timer secara terus-menerus. Sebelum implementasi, kontrak hasil dan aturan poin perlu dipastikan agar data dari browser tidak dianggap sebagai hasil terverifikasi server. Jangan menambah tabel atau layanan baru bila ledger dan infrastruktur hasil yang ada dapat digunakan dengan aman.

## Validasi dan batas rilis

- Audit source dilakukan pada jalur pengelola → ledger → profil → leaderboard.
- Mini Universe CI run `51461359260` SUCCESS (TypeScript + production build).
- Supabase Functions CI run `51461353094` SUCCESS (Deno check seluruh Edge Functions).
- Code Archive run `51461499895` SUCCESS setelah dokumen batch diperbarui.
- Browser E2E, tampilan HP/desktop, dan pengujian beban belum dilakukan.
- Tidak ada perubahan schema/migration, Production DB, Edge Function Production, Vercel Production, atau Preview deployment pada batch ini.

## Prinsip penutupan

Dokumen ini menjadi sumber status untuk audit ledger poin. Jika temuan yang sama muncul pada dokumen lain, ikuti status di sini. Jangan membuka ulang masalah yang sudah diperbaiki tanpa bukti regresi baru.
