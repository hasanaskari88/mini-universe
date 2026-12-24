

## Status audit ulang di main — 24 Desember 2026
- Implementasi editor avatar pada dokumen ini sudah menjadi bagian dari `main`; file aktif yang diperiksa: `app/profile/page.tsx`, `app/profile/actions.ts`, `app/components/avatar-customizer.tsx`, `app/components/avatar-model.ts`, dan `app/components/avatar-thumbnail.tsx`. Catatan lama tentang branch audit yang belum digabung adalah status historis per 22 Desember, bukan status saat ini.
- Alur saat ini tetap: profil akun sendiri → edit nama/konfigurasi avatar → pratinjau 3D lokal → Simpan profil melalui server action dengan allowlist → revalidasi `/profile` dan `/lounge`.
- Builder avatar 3D digunakan bersama oleh editor dan Lounge; thumbnail SVG dibuat lokal. Tidak ada upload foto atau layanan avatar eksternal.
- Audit source tidak menemukan mismatch aktif antara opsi rambut di editor dan allowlist server: nilai `spiky` hanya dipertahankan untuk kompatibilitas profil lama dan sengaja tidak ditawarkan sebagai opsi baru. Model dan thumbnail mempertahankan fallback untuk data lama.
- Riwayat poin saat ini membaca ledger milik akun aktif secara berurutan per 1.000 baris agar total poin tetap akurat; belum diubah karena penggantian dengan agregasi server akan memerlukan perubahan backend yang tidak dibutuhkan untuk batch kecil ini.
- Tidak ditemukan bug source yang cukup kuat untuk membenarkan perubahan kode atau database tanpa uji browser. Karena itu batch ini hanya menyelaraskan status dokumentasi, bukan mengubah perilaku yang sudah berjalan.
- Masih perlu uji nyata: simpan/muat ulang profil, avatar tampil sama pada preview/thumbnail/Lounge, fallback WebGL, ukuran layar desktop/HP, serta dua akun di room yang sama. CI tidak menggantikan pemeriksaan tersebut.

# Avatar Studio — implementasi dan status 22 Desember 2026

## Tujuan dan batas
Editor avatar tetap berada dalam alur Login → Lounge/room → Grisan Circuit. Fokusnya satu model karakter yang dipakai lintas pengalaman, tampilan ceria, pilihan sederhana, dan tidak menambah layanan/dependency.

## Arsitektur saat ini
- `app/components/avatar-model.ts` adalah builder 3D bersama yang digunakan preview editor dan scene Lounge.
- Bentuk karakter diperbarui menjadi voxel/kotak dengan BoxGeometry untuk kepala, badan, tangan, lengan, kaki, sepatu, rambut, dan detail aksesori.
- `app/components/avatar-customizer.tsx` mengelompokkan pilihan ke tiga tab: Karakter, Pakaian, Aksesori. Preview tetap di bagian atas.
- `app/components/avatar-thumbnail.tsx` membuat portrait SVG lokal dari konfigurasi avatar untuk header, kartu room, dan roster. Tidak ada request gambar DiceBear eksternal untuk avatar UI tersebut.
- Scene Lounge tetap menggunakan model 3D dari builder bersama; thumbnail SVG adalah representasi ringkas 2D dengan warna dan identitas pilihan yang sama.
- `app/profile/page.tsx` menyediakan tombol eksplisit Kembali ke Lounge.
- Server action `app/profile/actions.ts` tetap memvalidasi allowlist dan menyimpan seluruh konfigurasi melalui Supabase. Tombol Acak/Mulai ulang hanya mengubah state lokal; Simpan profil tetap satu-satunya aksi penyimpanan.

## Pilihan dan kompatibilitas
- Gaya karakter: maskulin/feminin, sebagai variasi kecil proporsi tanpa membatasi pilihan pakaian/aksesori.
- Rambut baru: pendek, keriting, panjang, bob, kuncir, sanggul. Opsi runcing dihapus dari editor.
- Nilai lama `hairStyle: "spiky"` tetap diterima untuk kompatibilitas akun lama, tetapi renderer mengubah tampilannya menjadi rambut pendek kotak. Tidak ada ConeGeometry untuk rambut.
- Pakaian: kaos, hoodie, jaket, overall. Bentuk lengan dan bawahan ikut dibangun; hoodie/jaket/overall memiliki detail visual berbeda.
- Aksesori: tanpa aksesori, topi, kupluk, headphone, kacamata, pita, mahkota, komet, daun, bintang.
- Warna kulit, rambut, mata, atasan, bawahan, sepatu, dan aksesori tetap menggunakan swatch yang tervalidasi.

## Database
- `20261222114054_expand_avatar_studio_options` tetap menjadi migration allowlist Avatar Studio.
- Migration forward-only `20261222124702_fix_avatar_defaults_and_game_profile_privileges` memperbaiki default untuk semua field wajib.
- Profil existing tetap lengkap 3/3. Default baru telah diuji terhadap constraint dalam transaksi yang di-rollback.

## Perubahan kode pada branch audit
- Builder 3D voxel bersama.
- Editor tab Karakter/Pakaian/Aksesori dengan preview persisten di atas.
- Thumbnail SVG lokal untuk header, room card, dan roster.
- Tombol Kembali ke Lounge eksplisit.
- Tidak mengubah gameplay, kapasitas room, multiplayer, soal, BOOST, leaderboard, atau autentikasi.
- Tidak menambah package/dependency, SDK avatar, upload foto, atau layanan eksternal.

## Verifikasi yang belum dilakukan
- [ ] TypeScript check dan production build untuk branch perubahan.
- [ ] Simpan/muat ulang profil melalui browser.
- [ ] Uji dua akun di room yang sama.
- [ ] Inspeksi aksesori dan rambut dari depan/samping/belakang.
- [ ] Uji desktop/ponsel dan fallback WebGL.
- [ ] Cocokkan visual thumbnail SVG dengan model 3D Lounge.
- [ ] Uji performa renderer preview saat pilihan diganti berulang kali.

Branch audit belum digabung ke main dan belum di-deploy ke Vercel. Jangan menganggap kode siap produksi sebelum checklist penerimaan selesai.

## CI terbaru
- GitHub Actions #355 pada branch audit: TypeScript check dan production build SUCCESS.
- Belum ada deployment Vercel untuk branch audit; belum ada verifikasi browser/visual.

## Pembaruan variasi Avatar Studio — 24 Desember 2026

Bagian status dan checklist historis di atas disupersesi oleh pembaruan ini.
- PR #17 merged ke `main` melalui commit `f87ce585ff00bba27587789350a4a7c17eeeab2f`.
- Model rambut baru: Afro, Mohawk, Belah Samping, dan Dua Sanggul. Model pakaian baru: Varsity, Gaun, Baju Astronot, dan Jubah.
- Editor, builder 3D bersama (preview dan Lounge), thumbnail SVG, serta allowlist server telah diperbarui bersama. Nilai lama `spiky` tetap diterima untuk profil terdahulu.
- CI PR #896 SUCCESS: Content Pack tests, game/protocol/regression tests, validator, TypeScript, dan Production build lulus.
- Tidak ada migration, perubahan schema/RLS, RPC, Edge Function, dependency, atau perubahan alur penyimpanan. Pilihan tetap disimpan satu kali melalui aksi Simpan profil.
- Belum ada klaim uji browser visual/WebGL, perangkat desktop/HP, atau konsistensi tampilan saat runtime; pemeriksaan nyata tetap pending.

## Putar pratinjau & aksesori dua slot — 24 Desember 2026
- PR #18 merged ke `main`; source commit `0a8a5de8c6c809e1269a295a9fd26c5fd12df93d`.
- Pratinjau avatar 3D dapat diputar dengan drag pointer/touch horizontal, tombol putar kiri/kanan 45°, dan reset tampak depan. Sudut putaran tetap saat konfigurasi berubah; putaran otomatis kecil dihilangkan agar inspeksi bentuk lebih jelas.
- Slot aksesori dipisah: aksesori kepala/wajah lama tetap ada, ditambah slot kedua yang dapat dipakai bersamaan: syal, ransel, sayap, kalung, gelang lengan, sabuk alat.
- Editor, builder 3D bersama (preview dan Lounge), thumbnail SVG, hidden form, dan server allowlist diselaraskan. `wearable` opsional di tipe agar profil lama tetap tampil; server menerima form lama tanpa field tersebut dengan default `none`.
- Ditambahkan `scripts/avatar-studio.test.mjs` ke `npm run test:games` untuk memeriksa sinkronisasi opsi editor/model/server/thumbnail, drag/pointer capture/cancel/reset, dan kompatibilitas config lama.
- CI PR #901 dan Main CI #902 SUCCESS: Content Pack tests, game/protocol/regression (termasuk Avatar Studio), validator, TypeScript, Production build.
- Vercel Production READY: `dpl_6ZyajMjJKNuDDWkuLst5wsx5kX4m`, source commit sama, alias utama `https://mini-universe.vercel.app`, `aliasError: null`.
- Code Archive #1355 SUCCESS: run `51594473850`, artifact `17772330571`, 581,226 bytes, SHA-256 `27d77a1b9f691880d082208e30678578ac07e9dbb7e514aa73946dcdd62dce4a`, source commit sama, retensi sampai 24 Maret 2027.
- Tidak ada perubahan Supabase, schema, migration, RPC, Edge Function, atau dependency. Save profile tetap satu kali.
- Uji visual browser/WebGL, pointer drag di mouse dan layar sentuh, penyimpanan lalu muat ulang, serta kesesuaian Lounge desktop/HP tetap pending; CI bukan pengganti E2E.
