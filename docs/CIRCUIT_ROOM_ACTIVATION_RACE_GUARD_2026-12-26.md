# Batch #104 — Guard aktivasi room Circuit terhadap perubahan status bersamaan

## Temuan
Handler `activate_room` membaca room pada status `starting`, lalu melakukan conditional update `starting → racing`. Bila pemain lain menyelesaikan/meninggalkan room sehingga status berubah menjadi `finished` di antara dua operasi tersebut, update mengubah nol baris. Handler sebelumnya hanya memeriksa error SQL, lalu tetap menjawab `activated: true`. Hal ini dapat membuat browser memulai balapan lokal walaupun status room di server sudah berubah.

## Perbaikan
- Setelah conditional update, handler sekarang memeriksa bahwa satu baris benar-benar berubah.
- Jika tidak ada baris yang berubah, handler mengembalikan HTTP 409 dengan pesan bahwa room sudah berubah/selesai; klien tidak akan menganggap aktivasi berhasil.
- Regression test mengunci urutan dan hasil cabang sukses/gagal.
- Tidak mengubah alur game, aturan countdown, schema/migration/RPC, Auth/RLS, sistem poin, atau frontend.

## Verifikasi dan rilis
- PR dan Main CI wajib lulus: game/room regressions, Content Pack tests/validation, TypeScript, Production build, dan Supabase Functions Deno checks.
- Deploy hanya Supabase Edge Function `racing-game` setelah CI lulus; verifikasi source Production pascadeploy.
- Tidak perlu Vercel deploy karena frontend tidak berubah.
- E2E dua akun/perangkat dan simulasi balapan berakhir tepat saat aktivasi tetap pending dan tidak diklaim lulus.
