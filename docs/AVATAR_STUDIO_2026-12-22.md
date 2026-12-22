# Avatar Studio — implementasi dan status 22 Desember 2026

## Tujuan
Menyelesaikan editor avatar sebelum kembali ke gameplay. Alur Login → Lounge/room → Grisan Circuit tidak berubah.

## Implementasi di main
- `app/components/avatar-model.ts` menjadi builder model 3D bersama untuk editor dan Lounge/roster.
- `app/components/avatar-customizer.tsx` mengganti dropdown dengan kartu visual dan swatch warna. Pilihan berubah langsung pada preview 3D.
- Gaya karakter: maskulin/feminin. Keduanya tidak mengunci pilihan item; semua rambut, warna, pakaian, dan aksesori bebas dipadukan.
- Rambut: pendek, keriting, panjang, runcing, bob, kuncir, sanggul.
- Pakaian: kaos, hoodie, jaket, overall.
- Aksesori: tanpa aksesori, topi, kupluk, headphone, kacamata, pita, mahkota, komet, daun, bintang.
- Warna kulit, rambut, mata, atasan, bawahan, sepatu, dan aksesori dipilih melalui swatch.
- `avatar_key` dipertahankan sebagai fallback kompatibilitas akun lama; pilihan utama sekarang visual studio.
- Acak dan Mulai ulang hanya mengubah state editor. Penyimpanan tetap melalui tombol Simpan profil.

## Keseragaman model
Builder bersama dipakai preview dan Lounge agar bentuk karakter dan posisi aksesori tidak berkembang secara terpisah. Bentuk aksesori kepala dibuat mengikuti kepala: topi/kupluk berada di atas rambut, headphone berada di sisi kepala, kacamata di depan mata, dan pita/mahkota berada dekat rambut.

## Database
Migration `20261222153000_expand_avatar_studio_options.sql` diterapkan pada Supabase project `zkafqrtlobkelyaprncx`.
- Constraint allowlist lama diganti dengan allowlist konfigurasi baru.
- Nilai tambahan untuk profil lama diisi dengan default aman.
- Query verifikasi: 3 profil; 3 sudah memiliki `genderStyle`, `outfitStyle`, dan `accessoryColor`; 0 tidak lengkap.
- Server action tetap memvalidasi seluruh pilihan sebelum menyimpan.

## Commit kode
- `845ba087`: Avatar Studio, model bersama, migration, dan validasi.
- `ce00971`: perbaikan import tipe AvatarConfig di halaman profil.
- `b9cb214`: mempertahankan ekspor tipe AvatarConfig untuk konsumen Lounge lama.
- `3363f99`: menjadikan Studio visual sebagai editor utama dan menyembunyikan preset legacy dari UI.

## Pengujian dan batas klaim
- CI #349 gagal karena import type lama di `app/lounge/room.tsx` dan halaman profil. Perbaikan ekspor tipe masuk pada `b9cb214`.
- CI #350 dibatalkan oleh push berikutnya. CI #351 dan #352 perlu dipantau sampai ada hasil final untuk HEAD terbaru.
- Migration database berhasil dan data profil terverifikasi.
- Browser E2E, save/reload, dua akun, tampilan aksesori pada semua sudut, serta desktop/ponsel belum diuji.
- Belum ada klaim bahwa versi Avatar Studio sudah live di Production.

## Checklist penyelesaian Avatar Studio
- [ ] CI TypeScript dan production build sukses pada commit terbaru.
- [ ] Vercel Production READY dan SHA cocok dengan commit main terbaru.
- [ ] Preview berubah langsung saat setiap kartu/swatch dipilih.
- [ ] Simpan, muat ulang profil, dan pastikan semua pilihan tetap ada.
- [ ] Avatar Lounge lokal dan avatar roster menampilkan konfigurasi identik.
- [ ] Topi, kupluk, headphone, kacamata, pita, mahkota, dan aksesori dekoratif tidak clipping.
- [ ] Uji desktop dan ponsel; kontrol tetap mudah digunakan.
- [ ] Akun lama tetap memiliki avatar default yang valid.

## Batas lingkup
Tidak ada perubahan gameplay, room, soal, BOOST, leaderboard, maupun sistem multiplayer race. Tidak menambah SDK avatar SaaS, upload foto, atau aset eksternal.
