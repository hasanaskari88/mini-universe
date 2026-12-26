# Batch #112 — Serpentine Snow Course & Memory Render Fix

Tanggal: 26 Desember 2026

## Tujuan
Menindaklanjuti dua masalah visual yang ditemukan pada versi live: Serpentine kurang kontras dan belum bertema salju; Tantangan Ingatan menampilkan layar hitam.

## Perubahan Serpentine 3D
- Mengganti tema taman hijau menjadi arena pegunungan musim dingin: lantai salju, lintasan es, grid biru tua, pegunungan, pinus berlapis salju, bukit salju dan pagar lintasan.
- Ular menggunakan warna jingga/merah hangat agar jelas di atas salju; apel merah terang dan marker tetap dipertahankan.
- Detail lingkungan ditempatkan di luar petak permainan agar tidak menghalangi ular atau target.
- Kontrol, bank soal, gerak, tabrakan, pertumbuhan, skor dan local-only tidak diubah.

## Perbaikan Tantangan Ingatan 3D
- Akar layar hitam: `init()` membuat 16 tile ketika `deck=[]`; `makeTile` membaca `card.text` dan melempar error sebelum `reset()` sempat membuat deck.
- Deck kini diinisialisasi sebelum `init()`; reset tetap mengacak dan membangun ulang 8 pasangan.
- Tambah state error yang terlihat untuk kasus Three.js CDN/WebGL tidak tersedia, bukan membiarkan layar hitam tanpa petunjuk.
- Renderer diberi clear color eksplisit; alur pasangan, langkah, timer, sentuhan dan restart tetap sama.

## Pengujian otomatis
- Serpentine: existing test aturan permainan dan karakter ditambah assertion tema salju, kontras, pegunungan/pinus dan grid es.
- Memory: existing test deck/pair/timer/restart ditambah assertion urutan inisialisasi deck, error state, renderer dan render loop.
- Semua tes termasuk `npm run test:games`.
- Tidak ada panggilan Supabase/backend baru, perubahan database, dependency atau result ledger.

## Referensi
- Three.js: creating a scene — https://threejs.org/manual/pages/creating-a-scene.html
- Three.js: debugging JavaScript — https://threejs.org/manual/pages/debugging-javascript.html
- Three.js WebGLRenderer — https://threejs.org/docs/pages/WebGLRenderer.html
- Referensi estetika snow course stylized — https://najaf-ali-jokhio.itch.io/frosty-pass

## Batas verifikasi
- Browser visual/WebGL pada desktop dan HP masih menunggu uji nyata; kelulusan source tests/CI tidak dianggap bukti visual sempurna.
- Three.js r128 masih menggunakan CDN; koneksi internet diperlukan untuk 3D.
- Rilis hanya setelah PR CI dan Main CI sukses; Production target saja, tanpa Preview.
