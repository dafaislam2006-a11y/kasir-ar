# RupiahPintar AR v9

Asisten transaksi berbasis WebAR untuk siswa berkebutuhan khusus di SLB.  
Proyek KASIR — PKM-KI · SLB ABCD Tunas Kasih Donoharjo, Kabupaten Sleman.

---

## Fitur

| Fitur | Deskripsi |
|---|---|
| Pendeteksi Uang & Kartu | Scan uang -> nama nominal, tahun emisi, pahlawan, ciri keaslian, konversi setara |
| Hitung Tunai & Top-Up | Scan beberapa lembar, jumlahkan, lalu top-up ke kartu cashless |
| Kasir & Scan Kartu | Hitung kembalian tunai atau bayar langsung pakai kartu tanpa PIN |

## Aksesibilitas
- Text-to-Speech Bahasa Indonesia (id-ID)
- Pola getaran unik per nominal
- Dompet digital tersimpan di browser (localStorage)
- Batas transaksi harian kartu: Rp50.000

## Struktur File

```
rupiahpintar_v9/
+-- index.html
+-- ar.html
+-- assets/
|   +-- css/style.css
|   +-- js/
|   |   +-- data.js
|   |   +-- wallet.js
|   |   +-- app.js
|   +-- targets/
|       +-- targets.mind  <-- WAJIB DIISI SENDIRI
+-- README.md
```

## LANGKAH WAJIB: Menyiapkan targets.mind

File targets.mind adalah kamus gambar untuk MindAR mengenali uang.
File ini TIDAK disertakan karena harus dibuat dari foto uang asli.

### Cara membuat targets.mind:

1. Siapkan 16 gambar (JPG/PNG, min 300x200px, background terang):
   - Rp1.000 Emisi 2016, Rp1.000 Emisi 2022  (index 0, 1)
   - Rp2.000 Emisi 2016, Rp2.000 Emisi 2022  (index 2, 3)
   - Rp5.000 Emisi 2016, Rp5.000 Emisi 2022  (index 4, 5)
   - Rp10.000 Emisi 2016, Rp10.000 Emisi 2022 (index 6, 7)
   - Rp20.000 Emisi 2016, Rp20.000 Emisi 2022 (index 8, 9)
   - Rp50.000 Emisi 2016, Rp50.000 Emisi 2022 (index 10, 11)
   - Rp75.000 Emisi 2020                       (index 12)
   - Rp100.000 Emisi 2016, Rp100.000 Emisi 2022 (index 13, 14)
   - Foto desain Kartu Cashless                (index 15)

2. Buka MindAR Image Targets Compiler:
   https://hiukim.github.io/mind-ar-js-doc/tools/compile

3. Upload 16 gambar dalam urutan yang tepat (sesuai indeks 0-15)

4. Klik Compile, tunggu selesai

5. Download targets.mind dan letakkan di:
   assets/targets/targets.mind

## Cara Menjalankan

### Di Laptop:
```bash
cd rupiahpintar_v9
python3 -m http.server 8000
# Buka http://localhost:8000
```

### Di HP (butuh HTTPS):
1. Upload ke GitHub sebagai repository
2. Aktifkan GitHub Pages: Settings > Pages > Branch: main > Save
3. Akses via https://<username>.github.io/<repo-name>/

## Teknologi
- MindAR.js v1.2.5
- A-Frame v1.4.2
- Web Speech API (TTS Bahasa Indonesia)
- Vibration API
- localStorage

## Tim
Proyek PKM-KI - KASIR
SLB ABCD Tunas Kasih Donoharjo, Kabupaten Sleman
Dosen Pendamping: Ratih Dianingtyas Kurnia, Ph.D.