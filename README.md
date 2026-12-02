# RupiahPintar AR — Deteksi Tunai & Scan Kartu Cashless Disabilitas (PKM-KI v9)

Website WebAR terpadu berbasis **MindAR.js + A-Frame** dengan sistem **aktivasi kamera aman (`autoStart: false`)** sehingga kamera dan suara otomatis 100% lolos kebijakan izin peramban seluler (Chrome Android & Safari iOS) tepat saat pengguna menekan tombol menu.

## Fitur Utama dalam Satu Website
1. **Pendeteksi Uang & Kartu Cashless:**
   - Memindai uang kertas Rupiah (Emisi 2016, Emisi 2020 HUT RI ke-75, dan Emisi 2022) beserta suara otomatis, pola getaran fisik, dan panduan ciri keaslian **3D**.
   - Memindai **Kartu Cashless Disabilitas (Index 15)** langsung lewat kamera AR untuk mengecek nama pemilik dan sisa saldo melalui suara otomatis.
2. **Hitung Tunai & Top-Up Kartu Cashless:** Menghitung beberapa lembar uang tunai lalu memindahkan nilainya menjadi saldo Kartu Cashless.
3. **Kasir Tunai & Scan Kartu Tanpa PIN:** Di menu Kasir, arahkan **Kartu Cashless** ke kamera (atau gunakan tombol `🪪 Uji Scan Kartu`) lalu konfirmasi pembayaran tanpa PIN dengan perlindungan batas harian dan konfirmasi suara sisa saldo.

## Urutan Unggah 16 Gambar ke *MindAR Image Compiler*
Buka `https://hiukim.github.io/mind-ar-js-doc/tools/compile` dan unggah ke-16 gambar target dengan urutan indeks berikut:
- **Index 0:** `Rp1.000` (Emisi 2016)
- **Index 1:** `Rp1.000` (Emisi 2022)
- **Index 2:** `Rp2.000` (Emisi 2016)
- **Index 3:** `Rp2.000` (Emisi 2022)
- **Index 4:** `Rp5.000` (Emisi 2016)
- **Index 5:** `Rp5.000` (Emisi 2022)
- **Index 6:** `Rp10.000` (Emisi 2016)
- **Index 7:** `Rp10.000` (Emisi 2022)
- **Index 8:** `Rp20.000` (Emisi 2016)
- **Index 9:** `Rp20.000` (Emisi 2022)
- **Index 10:** `Rp50.000` (Emisi 2016)
- **Index 11:** `Rp50.000` (Emisi 2022)
- **Index 12:** `Rp75.000` (Edisi HUT RI ke-75 / Emisi 2020)
- **Index 13:** `Rp100.000` (Emisi 2016)
- **Index 14:** `Rp100.000` (Emisi 2022)
- **Index 15:** **Gambar Tampak Depan Kartu Cashless Disabilitas** (`Rupiah Pintar AR`)

Simpan hasil kompilasi sebagai `assets/targets/targets.mind`.
