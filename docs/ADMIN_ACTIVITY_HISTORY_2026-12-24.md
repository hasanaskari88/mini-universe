# Batch Admin Activity History — 24 Desember 2026

## Tujuan

Mengurangi pembacaan ulang dan pemrosesan riwayat saat pengelola mengganti filter atau halaman, tanpa mengubah alur tampilan, sumber poin, atau penyimpanan hasil pemain.

## Perubahan

1. Ringkasan dashboard dan riwayat halaman kini diminta melalui aksi Edge Function terpisah:
   - `activity-summary` untuk statistik peserta, poin, klasemen, dan aktivitas terbaru.
   - `activity-history` untuk riwayat yang sedang diminta.
2. Aksi riwayat menerapkan filter status, jenis permainan, dan peserta/kelas sebelum mengambil baris riwayat.
3. Untuk urutan terbaru/terlama, query riwayat mengambil kandidat yang dibutuhkan untuk halaman aktif, memakai exact count, dan membaca dalam potongan maksimal 1.000 baris agar tidak bergantung pada batas maksimum respons PostgREST.
4. Urutan “Benar terbanyak” mempertahankan hasil yang akurat dengan membaca seluruh baris yang cocok pada mode sort tersebut; ini memang lebih berat daripada urutan waktu.
5. Mapping riwayat game santai kini mengambil jumlah jawaban benar dari grup regex yang benar. Sebelumnya yang terbaca adalah angka skor, sehingga kolom “Benar” dan sort skor dapat salah.
6. Pagination dibatasi sampai halaman 1.000 agar ukuran query tetap terkontrol.

## Pengujian kode

Regression tests baru `scripts/admin-activity-history.test.mjs` mencakup:
- parsing skor dan jumlah benar yang terpisah;
- fallback teks alasan legacy;
- formula poin riwayat balapan;
- sorting campuran dengan timestamp sama;
- pagination dan batas halaman.

Test baru dimasukkan ke `test:games` dan tersedia sebagai `test:admin-activity-history`. Workflow Supabase Functions CI juga menjalankan `deno check` pada Edge Function pengelola.

## Batasan yang dipertahankan

- Tidak ada perubahan schema, migration, RPC, RLS, Auth, database, atau tabel ledger.
- Tidak ada penulisan database tambahan saat membuka filter/halaman.
- Sumber data poin dan riwayat tetap tabel yang sama.
- UI dan alur pengelola tetap sama.
- Misi Pulau tidak disentuh.

## Verifikasi

- Status CI PR dan hasil Deno/TypeScript/Production build akan dicatat setelah workflow GitHub selesai.
- Browser visual/E2E belum dijalankan oleh batch kode ini dan tidak diklaim lulus.
- Production deployment dan arsip source dilakukan setelah merge dan CI main berhasil.
