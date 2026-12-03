# RupiahPintar AR v9fix

Asisten transaksi berbasis WebAR untuk siswa berkebutuhan khusus di SLB.
Proyek KASIR — PKM-KI · SLB ABCD Tunas Kasih Donoharjo, Kabupaten Sleman.

## Perbedaan v9fix vs v9

- Fix: Izin kamera diminta eksplisit sebelum AR dimulai (penting di HP Android/iOS)
- Fix: Loading overlay saat MindAR sedang memuat
- Baru: Mode Simulasi otomatis muncul jika targets.mind belum ada — semua fitur bisa didemo tanpa kamera
- Fix: Safe area inset untuk notch HP
- Fix: Meta tags mobile-web-app-capable

## Fitur

| Fitur | Deskripsi |
|---|---|
| Pendeteksi Uang & Kartu | Scan uang → nama, nominal, pahlawan, ciri keaslian |
| Hitung Tunai & Top-Up | Scan beberapa lembar, jumlahkan, top-up ke kartu cashless |
| Kasir & Scan Kartu | Hitung kembalian tunai atau bayar pakai kartu tanpa PIN |
| Mode Simulasi | Tombol virtual per nominal jika targets.mind belum ada |

## Struktur File

```
rupiahpintar_v9fix/
+-- index.html
+-- ar.html
+-- assets/
|   +-- css/style.css
|   +-- js/
|   |   +-- data.js       (data 15 uang + kartu cashless)
|   |   +-- wallet.js     (saldo localStorage)
|   |   +-- app.js        (logika AR + simulasi)
|   +-- targets/
|       +-- targets.mind  <-- WAJIB DIISI SENDIRI
+-- README.md
```

## LANGKAH WAJIB: Menyiapkan targets.mind

1. Siapkan 16 foto uang (JPG/PNG, min 300x200px, background terang, posisi datar):
   - Rp1.000 Emisi 2016  (index 0)
   - Rp1.000 Emisi 2022  (index 1)
   - Rp2.000 Emisi 2016  (index 2)
   - Rp2.000 Emisi 2022  (index 3)
   - Rp5.000 Emisi 2016  (index 4)
   - Rp5.000 Emisi 2022  (index 5)
   - Rp10.000 Emisi 2016 (index 6)
   - Rp10.000 Emisi 2022 (index 7)
   - Rp20.000 Emisi 2016 (index 8)
   - Rp20.000 Emisi 2022 (index 9)
   - Rp50.000 Emisi 2016 (index 10)
   - Rp50.000 Emisi 2022 (index 11)
   - Rp75.000 Emisi 2020 (index 12)
   - Rp100.000 Emisi 2016 (index 13)
   - Rp100.000 Emisi 2022 (index 14)
   - Kartu Cashless (index 15)

2. Buka: https://hiukim.github.io/mind-ar-js-doc/tools/compile
3. Upload 16 gambar dalam urutan yang tepat (index 0-15)
4. Klik Compile, tunggu selesai
5. Download targets.mind → letakkan di assets/targets/targets.mind

## Cara Menjalankan

### Laptop (lokal):
```bash
cd rupiahpintar_v9fix
python3 -m http.server 8000
# Buka http://localhost:8000
```

### HP Android/iOS (butuh HTTPS):
1. Upload folder ke GitHub sebagai repository
2. Settings → Pages → Branch: main → Save
3. Akses: https://<username>.github.io/<repo>/

## Troubleshooting Kamera

- Pastikan diakses via HTTPS (bukan HTTP)
- Jika ditolak: Pengaturan Browser → Izin Situs → Kamera → Izinkan
- Chrome Android: ketuk ikon gembok/info di address bar → Izin → Kamera → Izinkan
- Jika targets.mind belum ada, app otomatis masuk Mode Simulasi

## Teknologi
- MindAR.js v1.2.5 — AR image tracking
- A-Frame v1.4.2 — WebVR/WebXR
- Web Speech API — TTS Bahasa Indonesia
- Vibration API — Haptic feedback
- localStorage — Saldo kartu cashless

## Tim
PKM-KI KASIR · SLB ABCD Tunas Kasih Donoharjo, Sleman
Dosen Pendamping: Ratih Dianingtyas Kurnia, Ph.D.
