# Avatar Studio — implementasi dan status 22 Desember 2026

## Tujuan
Menyelesaikan editor avatar sebelum kembali ke gameplay. Alur Login → Lounge/room → Grisan Circuit tidak berubah.

## Implementasi
- `app/components/avatar-model.ts` menjadi builder model 3D bersama untuk editor dan Lounge/roster.
- `app/components/avatar-customizer.tsx` menggunakan kartu pilihan visual dan swatch warna, bukan dropdown teks.
- Gaya karakter maskulin/feminin; keduanya tidak mengunci pilihan item.
- Rambut: pendek, keriting, panjang, runcing, bob, kuncir, sanggul.
- Pakaian: kaos, hoodie, jaket, overall.
- Aksesori: tanpa aksesori, topi, kupluk, headphone, kacamata, pita, mahkota, komet, daun, bintang.
- Warna kulit, rambut, mata, atasan, bawahan, sepatu, dan aksesori memakai swatch.
- `avatar_key` dipertahankan untuk kompatibilitas akun lama; editor visual adalah jalur utama.
- Acak dan Mulai ulang hanya mengubah state lokal. Simpan profil tetap satu-satunya aksi penyimpanan.

## Model 3D dan aksesori
Builder bersama dipakai preview dan Lounge agar bentuk tidak berkembang secara terpisah. Topi/kupluk berada di atas rambut, headphone di sisi kepala, kacamata di depan mata, pita dan mahkota dekat rambut. Model pakaian memiliki variasi bentuk sederhana.

## Database
Migration `20261222114054_expand_avatar_studio_options.sql` sudah diterapkan pada Supabase project `zkafqrtlobkelyaprncx`.
- Constraint allowlist lama diganti dengan allowlist baru.
- Default tambahan diterapkan pada data profil lama.
- Query verifikasi: 3 profil; 3 lengkap; 0 tidak lengkap.
- Server action memvalidasi pilihan sebelum menyimpan.

## Commit kode
- `845ba087`: Studio visual, model bersama, migration, dan validasi.
- `ce00971`: import tipe AvatarConfig di halaman profil.
- `b9cb214`: mempertahankan ekspor tipe AvatarConfig untuk komponen Lounge.
- `3363f99`: menjadikan Studio visual sebagai editor utama.
- `c27d037`: menyelaraskan nama file migration dengan versi yang diterapkan di Supabase.

## Verifikasi
- GitHub Actions #354 pada `c27d037`: **SUCCESS** — TypeScript check dan production build.
- Vercel Production `dpl_6WMt6pan4yKJYd2spT6MjndacZLF`: **READY**, source SHA cocok dengan `c27d037`.
- Migration terverifikasi pada 3 profil.
- Belum ada uji browser save/reload, dua akun, visual aksesori dari semua sudut, atau desktop/ponsel.
- Deployment READY dan CI SUCCESS bukan bukti pengujian visual end-to-end.

## Checklist penyelesaian
- [ ] Preview berubah langsung saat setiap kartu/swatch dipilih.
- [ ] Simpan dan muat ulang Profil; semua pilihan tetap ada.
- [ ] Avatar Lounge lokal dan roster menampilkan konfigurasi identik.
- [ ] Topi, kupluk, headphone, kacamata, pita, mahkota dan aksesori dekoratif tidak clipping.
- [ ] Desktop dan ponsel: editor nyaman digunakan, preview tidak terpotong.
- [ ] Akun lama tetap tampil dengan avatar default.
- [ ] Fallback WebGL tetap memberi akses ke kontrol dan penyimpanan.

## Batas lingkup
Tidak mengubah gameplay, room, soal, BOOST, leaderboard, atau multiplayer race. Tidak menambah SDK avatar SaaS, upload foto, atau aset eksternal.
