# Content Packs — Grisan Universe

Folder ini disiapkan sebagai tempat paket konten statis berversi (JSON) yang akan dikonsumsi game di browser.

## Aturan

- Tidak menyimpan data akun, identitas siswa, password, token, membership room, poin, atau ledger.
- Tidak menyimpan kunci jawaban privat dari sistem CBT.
- Paket harus memakai kontrak `ContentPack<T>` pada `docs/UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md`.
- Gunakan ID stabil, `schemaVersion`, `packId`, dan `packVersion`.
- Paket yang belum divalidasi tidak boleh direferensikan oleh game aktif.
- Perubahan konten ditinjau dan diarsipkan bersama source.
- Browser membaca file statis; tidak melakukan query Supabase untuk mengambil setiap item konten.

## Struktur yang direncanakan

```text
content-packs/
  README.md
  questions/
    <subject-or-game>/<pack-id>.json
  maps/
    <game>/<map-pack-id>.json
```

Direktori subfolder dibuat saat paket pertama benar-benar siap. Tidak perlu menambahkan data contoh kosong atau tabel database hanya untuk menyiapkan struktur.

## Alur kerja

1. Ekspor data yang diizinkan menjadi CSV/JSON.
2. Jalankan `npm run test:content-packs` dan `npm run validate:content-packs` (offline, tanpa kredensial atau koneksi database).
3. Periksa hasil pratinjau dan referensi aset.
4. Simpan JSON tervalidasi ke repository.
5. Jalankan CI dan Code Archive.
6. Game memuat paket lokal saat diperlukan; gameplay tetap berada di browser.

Dokumen arsitektur: [Arsitektur Data Terbagi](../docs/UNIVERSE_DATA_ARCHITECTURE_2026-12-24.md).
