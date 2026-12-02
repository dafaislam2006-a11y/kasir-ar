# WebAR Uang Rupiah Asli (Tanpa Cetak Kartu) — SD & SMP

Aplikasi WebAR berbasis **MindAR.js + A-Frame** untuk memindai **uang kertas Rupiah asli** secara langsung melalui browser HP siswa (tanpa perlu mencetak kartu maupun menginstal aplikasi).

---

## Pembaruan pada Versi Ini (`v2`)
- **Tanpa Cetak Kartu:** Seluruh antarmuka dan alur scan ditujukan langsung untuk uang kertas Rupiah asli.
- **Anti-Getar (*Smoothing*):** Ditambahkan filter stabilisasi (`filterMinCF: 0.0001; filterBeta: 0.001`) di `index.html` agar objek 3D tetap stabil di atas kertas uang yang tipis.
- **Bingkai Panduan Proporsional:** Kotak panduan di layar disesuaikan dengan rasio persegi panjang uang kertas Rupiah.

---

## Cara Menyiapkan File `targets.mind` (Hanya 1x oleh Developer)
Siswa tidak perlu melakukan pengaturan apa pun—cukup buka web dan arahkan kamera ke uang asli. Anda sebagai pembuat aplikasi hanya perlu menyiapkan file referensi `targets.mind` satu kali dengan cara berikut:

1. Unduh gambar desain uang kertas Rupiah (sisi depan/pahlawan, bersih & datar) untuk 7 pecahan:
   - Index 0: `Rp1.000`
   - Index 1: `Rp2.000`
   - Index 2: `Rp5.000`
   - Index 3: `Rp10.000`
   - Index 4: `Rp20.000`
   - Index 5: `Rp50.000`
   - Index 6: `Rp100.000`
   *(Tips: Gunakan gambar desain digital resmi agar titik fiturnya tajam, bukan foto uang lecek).*
2. Buka compiler MindAR di browser: `https://hiukim.github.io/mind-ar-js-doc/tools/compile`
3. Unggah ke-7 gambar uang secara berurutan (dari Rp1.000 hingga Rp100.000), klik **Start**, lalu klik **Download compiled**.
4. Ubah nama file unduhan menjadi `targets.mind` dan simpan di `assets/targets/targets.mind`.

---

## Tips Penggunaan di Kelas (Saat Scan Uang Asli)
- **Ratakan Uang:** Jika uang dari saku siswa terlipat atau lecek, minta siswa meratakannya di atas meja terlebih dahulu.
- **Hindari Pantulan Lampu:** Jika lampu kelas tepat berada di atas meja dan menimbulkan kilau putih pada uang, miringkan sedikit sudut HP saat memindai.
- **Mode Gabung (Multi-Target):** Letakkan 2 atau 3 lembar uang berbeda secara bersebelahan (tidak saling menumpuk) agar aplikasi otomatis menjumlahkan total nominalnya di layar.
