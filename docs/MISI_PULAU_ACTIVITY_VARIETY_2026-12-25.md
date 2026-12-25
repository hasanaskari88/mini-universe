# Variasi aktivitas Misi Pulau — 25 Desember 2026

## Tujuan
Menghilangkan pola berulang berjalan → menyentuh kristal soal → menjawab → mengulang, tanpa mengubah konsep pulau, eksplorasi, 20 soal, room, leaderboard, atau tujuan belajar.

## Alur aktivitas
Setelah menyelesaikan setiap kelompok lima soal, pemain perlu menyelesaikan satu aktivitas lokal sebelum checkpoint soal berikutnya aktif:
1. Setelah soal 5: **Berburu Pecahan Bintang** — dekati dan kumpulkan tiga pecahan di pulau.
2. Setelah soal 10: **Lintasan Gerbang** — lewati tiga gerbang cahaya sesuai urutan.
3. Setelah soal 15: **Harta Karun Terakhir** — kumpulkan tiga permata sebelum menuju portal akhir.
4. Setelah soal 20: portal akhir tetap menjadi tujuan penutup seperti alur sebelumnya.

Tata letak aktivitas deterministik dan sama untuk setiap pemain pada sesi yang sama. Pemain mengaktifkan item/gate dengan mendekatinya; tidak ada kontrol baru atau fisika tambahan. Aktivitas menggunakan gerakan 3D dan objek Three.js yang sudah ada.

## Dampak teknis dan biaya
- Semua pickup, gate progression, dan evaluasi aktivitas berlangsung lokal di browser.
- Tidak ada Edge Function, RPC, query database, atau Realtime message per item/gerakan.
- Room menyimpan progres aktivitas di sessionStorage per pemain, sesuai model progres mandiri yang sudah ada.
- Kontrak RPC checkpoint solo tetap enam field yang sudah ada. Tidak ada migration, schema, RLS, atau perubahan Auth. Akibatnya, jika solo dimuat ulang di tengah aktivitas yang belum selesai, aktivitas tersebut dapat dimulai ulang; progres soal tetap mengikuti checkpoint lama. Ini sengaja dipilih untuk menghindari penambahan beban dan perubahan database pada batch kecil ini.
- Checkpoint soal dan pencatatan hasil akhir tetap menggunakan alur sebelumnya.

## Pengujian
Regression tests mencakup unlock setelah kelompok soal, tiga pickup, urutan gerbang, penolakan ID/urutan yang salah, blokir checkpoint soal selama aktivitas, dan integrasi callback world/HUD/solo/room. PR #39 Mini Universe CI #954 lulus: 4/4 Content Pack tests, 163/163 game/regression tests, Content Pack validation, TypeScript, dan Production build. Main CI #957 juga lulus. Vercel Production deployment `dpl_54GQ16rNZFooZs4cAgbvJs9g9GrC` berstatus READY, alias `https://mini-universe.vercel.app` aktif. Smoke check halaman `/games/misi-pulau` mengembalikan HTTP 200; ini bukan E2E gameplay. Browser dua akun/perangkat tetap pending dan tidak diklaim lulus.

## Batas batch
Tidak menambah mode game, library animasi, jenis soal, sistem poin baru, tabel, atau mekanik fisika. Variasi berikutnya hanya dipertimbangkan setelah batch ini stabil dan sesuai pengalaman nyata.
