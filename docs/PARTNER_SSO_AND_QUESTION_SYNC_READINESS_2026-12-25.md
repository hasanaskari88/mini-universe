# Kesiapan SSO pemain dan sinkronisasi bank soal rekanan — 25 Desember 2026

## Keputusan ringkas
- Jangan menyalin password siswa antar-website dan jangan membuat dua akun dengan password yang sama.
- Pilihan utama untuk satu kali login adalah **OpenID Connect (OIDC) Authorization Code + PKCE**. Grisan Universe menjadi OAuth client/relying party; TKA Platform menjadi identity provider. Setelah berhasil, Supabase Auth Grisan membuat sesi lokal sehingga identitas dan foreign key Grisan tetap berada di project Grisan.
- Login kode pemain + PIN Grisan tetap menjadi fallback selama OIDC belum tersedia/diuji. Tidak ada migrasi akun massal atau perubahan login pada batch persiapan ini.
- Bank soal tetap memakai pola server-to-server read-only: Grisan mengambil snapshot dari endpoint resmi rekanan dengan bearer token rahasia di server, lalu menyimpannya ke cache privat Grisan. Kunci jawaban tidak dikirim ke browser.
- Sinkronisasi bank soal dan SSO adalah dua integrasi berbeda. SSO tidak diperlukan untuk mengambil bank soal.

## Hasil audit kedua website (source main saat ini)

### Grisan Universe
- Login sekarang memakai Supabase Auth `signInWithPassword` dengan email internal hasil normalisasi kode pemain, lalu menuju profil.
- Admin Bank Soal sudah memiliki UI untuk melihat cache, riwayat sync, memilih paket per game, dan menekan sinkronisasi.
- Edge Function `admin-player-management` sudah memanggil `TKA_QUESTION_SYNC_URL` + `TKA_QUESTION_SYNC_TOKEN` hanya dari environment server. URL wajib HTTPS dan path tetap `/api/integrations/grisan/questions`; request GET memakai bearer token dan timeout 30 detik.
- Snapshot dibatasi 100 paket dan 5.000 soal; content hash dihitung, lalu disimpan atomik melalui RPC `sync_universe_question_snapshot`. Cache tabel `universe_question_packages` / `universe_questions` / `universe_question_sync_runs` hanya dapat diakses service_role.
- Assignment paket per game disimpan terpisah. Sesi game yang sedang berjalan memakai snapshot, sehingga sinkronisasi baru tidak mengubah permainan yang sedang berlangsung.

### TKA Platform (repository `hasanaskari88/tka-platform`, branch `main`)
- Login saat ini memakai Supabase Auth `signInWithPassword` dengan email internal `<username>@grisan.com`; registrasi siswa juga menggunakan Supabase Auth.
- Source yang diperiksa belum menunjukkan konfigurasi OIDC/authorization server atau route `/api/integrations/grisan/questions` yang diminta Grisan. Jadi SSO dan endpoint bank soal **belum aktif pada source main TKA** saat audit.
- TKA memiliki API admin bank soal, tetapi route admin yang ada bukan endpoint integrasi read-only khusus Grisan dan tidak boleh diekspos langsung ke browser Grisan.

## Rancangan SSO yang disarankan

### Target alur
1. Siswa menekan **Masuk dengan akun TKA** di Grisan.
2. Browser dialihkan ke issuer OIDC TKA melalui Supabase Auth Grisan dengan Authorization Code + PKCE, `state`, dan `nonce`.
3. TKA mengautentikasi siswa dengan cara login yang sudah dimiliki.
4. Grisan memverifikasi respons OIDC (issuer, audience/client ID, signature/JWKS, expiry, nonce, state).
5. Supabase Auth Grisan membuat/mengaitkan identitas eksternal ke user lokal Grisan; aplikasi memakai UUID lokal Grisan sebagai `game_profiles.id`. Jangan memakai username/email sebagai primary key.
6. Profil pemain Grisan dipasangkan dengan identitas eksternal stabil (issuer + subject). Nama dan kode kelas boleh disinkronkan sebagai atribut terbatas; role admin tetap ditetapkan oleh admin Grisan, bukan dari user-editable metadata rekanan.

### Prasyarat dari TKA
- Menyediakan issuer HTTPS dan OIDC discovery `/.well-known/openid-configuration`, authorization endpoint, token endpoint, userinfo bila diperlukan, dan JWKS.
- JWT ditandatangani asymmetric key dengan `kid`, klaim `sub` stabil dan `iss` konsisten; scopes minimum `openid profile` dan email hanya jika memang tersedia/diperlukan.
- Registrasi client Grisan, callback URL resmi Supabase Auth Grisan, client ID/secret, dan aturan logout/session expiry.
- Kebijakan akun siswa: hanya siswa aktif yang boleh login; pencabutan/nonaktif akun harus berlaku sesuai masa token dan kebijakan sesi.

### Mengapa bukan berbagi password atau langsung memakai token sembarang?
- Password TKA tidak boleh dikirim ke Grisan atau disimpan ulang.
- Token internal biasa tidak otomatis menjadi SSO. Perlu standar OIDC/OAuth, verifikasi signature/issuer/audience, state/nonce, expiry, dan PKCE.
- Menggunakan JWT TKA langsung sebagai token API Supabase Grisan memerlukan konfigurasi third-party auth dan penyesuaian claim/RLS serta pemetaan identitas. Untuk skema Grisan yang sudah memiliki `auth.users` dan `game_profiles`, custom OAuth/OIDC provider pada Supabase Auth Grisan lebih sesuai sebagai tahap awal karena mempertahankan sesi/user lokal Grisan.
- Jangan membuat tabel/migration baru sebelum alur OIDC dan aturan pencocokan akun disepakati serta diuji.

## Kontrak endpoint bank soal TKA yang perlu dibuat
- Method: `GET`; path tetap `/api/integrations/grisan/questions`.
- Auth: bearer token server-to-server, token khusus Grisan, rotasi dapat dilakukan, tidak pernah dikirim ke browser.
- Output: hanya paket yang statusnya published/active dan soal yang memang boleh dipakai; setiap paket menyertakan ID stabil, judul, subtest, activity type, target mode, status hasil, published_at, serta array soal dengan ID stabil, question_type, sort_order, dan payload yang telah dinormalisasi.
- Untuk tipe soal yang memiliki kunci privat, kunci hanya dikirim melalui endpoint terautentikasi ini dan hanya disimpan di cache privat Grisan; jangan memakai endpoint publik/student.
- Snapshot harus lengkap dan konsisten. Jika gagal/format invalid/kosong, Grisan mempertahankan cache lama. Jangan menghapus paket lama hanya karena request gagal atau hasil parsial.
- Versi kontrak dan skema payload perlu diuji dengan semua tipe soal yang dipakai; jangan mengubah tipe matriks/kompleks/esai menjadi pilihan ganda secara diam-diam.
- Batasi jumlah paket/soal, ukuran respons, timeout, rate, dan catat hasil sync tanpa menyimpan token atau isi kunci di log.

## Batch implementasi yang aman
1. **Batch persiapan (dokumen saja):** selesai melalui dokumen ini. Belum mengubah login, Auth provider, schema, atau endpoint rekanan.
2. **Batch API soal rekanan:** implementasi route read-only di TKA, validator kontrak dan test untuk published-only, auth token, pagination/batas, payload setiap tipe, serta respons error. Setelah siap, baru pasang secret server Grisan dan uji sync manual.
3. **Batch SSO:** setelah issuer OIDC TKA tersedia, konfigurasi custom OAuth/OIDC provider di Supabase Auth Grisan, callback allowlist, tombol login, mapping identitas stabil, profil siswa lokal, fallback login lama, logout dan uji akun uji. Jangan migrasi password.
4. **Batch pemakaian soal:** mapping tipe soal ke mode permainan dilakukan bertahap. Grisan Circuit tetap memakai lima soal dengan validator server yang ada; game santai mengikuti kontrak ringan dan menyimpan satu hasil saat selesai. Jangan mencampur skor latihan dengan nilai CBT resmi.

## Checklist sebelum mengaktifkan Production
- [ ] Pemilik TKA menyetujui Grisan sebagai client dan menetapkan issuer/client/callback.
- [ ] OIDC discovery, JWKS rotation, PKCE, state/nonce, audience, expiry, logout, dan akun nonaktif diuji.
- [ ] Pemetaan siswa tidak membuat duplikasi user/history; username berubah tidak memecah identitas.
- [ ] Admin/teacher TKA tidak otomatis menjadi admin Grisan.
- [ ] Endpoint soal hanya membaca paket published, memerlukan bearer token, dan tidak mengembalikan secret.
- [ ] Uji snapshot lengkap, parsial, kosong, duplikat, hash sama, perubahan kunci, dan rollback mempertahankan cache lama.
- [ ] RLS dan akses cache privat diperiksa; tidak ada service_role di browser.
- [ ] CI, Deno check, Supabase test, dan browser E2E dua akun selesai sebelum mengaktifkan siswa.

## Referensi teknis
- Supabase Custom OAuth/OIDC Providers: https://supabase.com/docs/guides/auth/custom-oauth-providers
- Supabase Custom OIDC third-party auth: https://supabase.com/docs/guides/auth/third-party/custom-oidc
- Supabase Auth signInWithOAuth: https://supabase.com/docs/reference/javascript/auth-signinwithoauth
- Integrasi ini belum diaktifkan. Source audit bukan bukti bahwa endpoint/issuer telah tersedia.


## Hasil batch persiapan dan rilis
- PR #31 merged; runtime commit `29c6e9c9d06fdde1c2087d406d0810f31cab2180`.
- Pengelola Peserta sekarang memuat daftar kelas sekali per mount. Pencarian, pagination, edit nama, dan assign kelas hanya meminta daftar peserta; daftar kelas dimuat ulang otomatis jika fetch awal gagal. Kelas baru ditambahkan ke cache lokal setelah berhasil dibuat.
- PR CI #930 dan Main CI #931 SUCCESS: Content Pack, game/protocol/regression suite (termasuk `admin-player-manager-cache`), validator, TypeScript, dan Production build.
- Vercel Production READY: `dpl_7ynrmh7iYYJ1sPNfwigparwvgNKH`; source SHA cocok; alias `https://mini-universe.vercel.app` aktif, `aliasError:null`. Smoke check login/root/admin HTTP 200; admin tanpa sesi tetap meminta login.
- Code Archive #1410 SUCCESS: run `51713236407`, artifact `17820132738`, ukuran 609,758 bytes, SHA-256 `4987dbc82cf5ab3759a3f66ea85d9bd4bdb846968435f58fc71f97d07a658f8e`, source commit runtime cocok; retensi sampai 25 Maret 2027.
- Tidak ada perubahan login/Auth provider, endpoint TKA, Supabase schema/migration/RPC/RLS, secrets, atau dependency. Misi Pulau tidak disentuh.
- Pengujian CI dan smoke HTTP lulus; browser visual dan admin E2E dengan sesi nyata masih pending. SSO dan endpoint API soal rekanan belum diaktifkan.
