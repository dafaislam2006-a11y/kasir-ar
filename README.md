# KASIR — Web AR Pengenalan Nilai Uang

**KASIR** = *Kartu Augmented Reality untuk Pengenalan Nilai Uang bagi Siswa Berkebutuhan Khusus.*
Kartu fisik (marker) + web AR: saat kartu dipindai kamera HP, muncul tampilan nominal uang yang besar, berwarna, beranimasi, dan bisa bersuara.

Semua file statis (HTML/CSS/JS), tanpa server/backend, tanpa install aplikasi.

## Struktur file

```
web/
├── index.html            Halaman utama: tombol "Mulai AR" & "Lihat Kartu"
├── ar.html               Mode AR (MindAR.js + A-Frame), scan kartu → overlay
├── gallery.html          Mode Galeri tanpa kamera (fallback), geser kiri/kanan
├── cards.html            Halaman cetak 7 kartu marker (A4)
├── compile.html          Pembuat targets.mind langsung di browser
├── assets/
│   ├── targets.mind      Marker AR hasil compile (7 target, sudah jadi & teruji)
│   ├── markers/          Gambar kartu marker-100.png … marker-10000.png
│   ├── css/style.css     Gaya bersama (biru #1a5276 + emas, font Nunito)
│   └── js/
│       ├── data.js       Data 7 denominasi + suara (Web Speech API) + tekstur AR
│       ├── ar.js         Logika AR (deteksi, animasi pop, panel info, suara)
│       └── sound-toggle.js  Tombol 🔊/🔇
├── vendor/               A-Frame 1.4.2 & MindAR 1.2.5 (lokal, MIT License)
├── tools/generate_markers.py  Skrip pembuat gambar kartu (Python + Pillow)
└── .nojekyll             Agar GitHub Pages menyajikan semua file apa adanya
```

Denominasi & urutan target (harus sama di `data.js`, gambar marker, dan `targets.mind`):

| targetIndex | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Uang | Rp 100 | Rp 200 | Rp 500 | Rp 1.000 | Rp 2.000 | Rp 5.000 | Rp 10.000 |

## Fitur

- **Mode AR**: kartu terdeteksi → kartu info muncul di atas kartu fisik dengan efek *pop* + bintang emas berputar, panel bawah menampilkan nominal & nama uang dalam huruf besar, getar singkat (Android), dan suara "Ini uang lima ribu rupiah" (bahasa Indonesia). Deteksi harus stabil 0,35 detik sebelum ditampilkan, supaya kartu yang tertukar sesaat tidak ikut diucapkan.
- **Mode Galeri**: 7 tombol besar; detail berisi gambar uang bergaya, nominal, nama, jenis (koin/kertas), "sama dengan" (mis. Rp 1.000 = 2 koin Rp 500), contoh jajanan kantin, tombol 🔊 Dengar, navigasi ⬅️➡️ / geser / tombol panah keyboard.
- **Suara bisa dimatikan** (🔊/🔇 di pojok kanan atas; tersimpan di perangkat). Untuk siswa tunarungu, semua info tetap tampil secara visual.
- Pesan jelas jika kamera ditolak, browser tidak mendukung, atau dibuka tanpa HTTPS, dengan tombol pindah ke Mode Galeri.

## Menjalankan secara lokal

Kamera browser hanya jalan di **HTTPS** atau **localhost**, dan `ar.html` perlu memuat file `.mind` lewat HTTP (tidak bisa dibuka dengan klik dua kali / `file://`).

```bash
cd web
python3 -m http.server 8000
# buka http://localhost:8000 di laptop (pakai webcam)
```

Alternatif: `npx serve .` atau ekstensi **Live Server** di VS Code.

Untuk mencoba di **HP** saat pengembangan, alamat `http://192.168.x.x:8000` tidak akan bisa membuka kamera (bukan HTTPS). Pakai salah satu:
- deploy ke GitHub Pages (paling mudah, lihat di bawah), atau
- tunnel HTTPS, mis. `npx localtunnel --port 8000` / `cloudflared tunnel --url http://localhost:8000`.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, mis. `kasir-ar` (Public).
2. Upload **isi** folder `web/` ke root repository (Add file → Upload files, seret semua file & folder; atau pakai git):
   ```bash
   cd web
   git init && git add . && git commit -m "KASIR web AR"
   git branch -M main
   git remote add origin https://github.com/<username>/kasir-ar.git
   git push -u origin main
   ```
3. Repository → **Settings → Pages** → *Source: Deploy from a branch* → Branch `main`, folder `/ (root)` → **Save**.
4. Tunggu 1–2 menit, situs aktif di `https://<username>.github.io/kasir-ar/`.
5. Buat QR code dari alamat itu dan tempel di kartu/poster kelas agar siswa tinggal memindai.

## Mencetak kartu

Buka `cards.html` → tombol 🖨️ → kertas A4, skala 100%. Ukuran kartu ±63 × 88 mm.
Tips agar mudah terdeteksi: kertas tebal **matte** (tidak mengkilap), laminasi doff, cahaya kelas cukup, kartu tidak terlipat.

## Mengganti desain kartu (compile marker sendiri)

`assets/targets.mind` sudah disediakan dan cocok dengan gambar di `assets/markers/`. Jika desain kartu diganti:

1. Siapkan 7 gambar kartu dengan rasio **5:7** (potret), urut 0–6 sesuai tabel di atas.
2. Buka `compile.html` (lewat localhost/GitHub Pages) → **Pilihan B** → pilih 7 gambar (beri nama `0-…`, `1-…` dst. agar urut) → tunggu selesai → **Unduh targets.mind**.
   Bisa juga pakai [MindAR Image Compiler](https://hiukim.github.io/mind-ar-js-doc/tools/compile) dengan urutan yang sama.
3. Simpan sebagai `assets/targets.mind` (ganti yang lama), lalu upload ulang.
4. Kalau rasio gambar bukan 5:7, ubah `height` kartu overlay di `assets/js/ar.js` (`1.4` = 7/5).

**Penting supaya kartu tidak tertukar:** MindAR mengambil target pertama yang "cocok". Saat diuji, kartu yang memakai teks/tata letak yang sama persis (mis. judul "KASIR", "Rp", "000" dengan huruf yang sama) membuat Rp 200 terbaca sebagai Rp 100. Karena itu kartu bawaan memakai **huruf berbeda, posisi panel berbeda, dan pola acak unik** per kartu. Ikuti prinsip ini untuk desain baru: buat tiap kartu berbeda jelas (ilustrasi/warna/pola berbeda), banyak detail dan kontras tinggi, hindari area polos dan pola berulang.

Untuk membuat ulang kartu bawaan: `python3 tools/generate_markers.py` (butuh Pillow), lalu compile ulang lewat `compile.html` → **Pilihan A**.

## Mengubah isi/teks

Semua data uang ada di `assets/js/data.js` (nama, warna, jenis, "sama dengan", contoh jajanan). Kalimat suara diatur di fungsi `sayDenom`. Contoh jajanan hanya ilustrasi; sesuaikan dengan harga di kantin sekolah.

## Catatan teknis

- MindAR 1.2.5 untuk A-Frame memakai berkas `mindar-image-aframe.prod.js` (bukan `mindar-image.prod.js`, yang merupakan ES module untuk compiler/three.js). Keduanya sudah ada di `vendor/` sehingga aplikasi tetap jalan tanpa CDN. Versi CDN tercantum di komentar `ar.html` dan `compile.html`.
- Ukuran `targets.mind` ±4 MB (dimuat sekali per kunjungan). `compile.html` otomatis memperkecil gambar ke lebar 600 px sebelum compile.
- Suara memakai Web Speech API dengan `lang="id-ID"`. Jika HP tidak punya suara bahasa Indonesia, browser memakai suara bawaan. Di iOS, suara baru keluar setelah ada sentuhan pertama di halaman.
- Diuji otomatis di Chrome headless dengan kamera simulasi: ketujuh kartu terdeteksi dengan benar, termasuk kartu miring 25° dan sedikit buram. Uji dengan HP dan kartu cetak asli tetap perlu dilakukan.

## Lisensi pihak ketiga

- [A-Frame](https://aframe.io) 1.4.2 — MIT License
- [MindAR](https://github.com/hiukim/mind-ar-js) 1.2.5 — MIT License
- Font [Nunito](https://fonts.google.com/specimen/Nunito) — SIL Open Font License (dimuat dari Google Fonts)
