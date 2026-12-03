# RupiahPintar - WebAR Edukasi Uang & Dompet Suara SLB

Aplikasi web inklusif untuk membantu murid Sekolah Luar Biasa (SLB) mengenali uang tunai Rupiah melalui teknologi Augmented Reality (MindAR) + suara (*Text-to-Speech*), serta bertransaksi *cashless* menggunakan verifikasi wajah & suara dengan kontrol Top Up dan monitoring oleh orang tua.

## Struktur Folder
- `index.html` — Antarmuka utama (Scan Uang AR, Bayar Cashless, Pendaftaran Biometrik, Portal Orang Tua).
- `styles.css` — Desain kontras tinggi dan ramah aksesibilitas.
- `config.js` — Pemetaan Indeks `0` sampai `14` sesuai urutan file kompilasi `targets.mind` Anda.
- `app.js` — Logika WebAR, pemindai QR, sensor wajah & suara, serta manajemen saldo orang tua.
- `assets/targets.mind` — **PENTING:** Salin file `targets.mind` hasil kompilasi Anda ke dalam folder `assets/` ini!

## Cara Menjalankan Agar Kamera & Mikrofon Berfungsi
Browser modern (Chrome/Edge/Safari) memblokir kamera dan mikrofon jika file HTML dibuka langsung menggunakan `file://`. Gunakan salah satu cara berikut:

1. **Menggunakan VS Code (Paling Mudah):**
   - Buka folder `RupiahPintar` di Visual Studio Code.
   - Pastikan file `targets.mind` Anda sudah ditaruh di dalam folder `assets/targets.mind`.
   - Klik kanan pada `index.html` lalu pilih **Open with Live Server**.
2. **Menggunakan Terminal / Node.js:**
   - Jalankan perintah `npx serve .` di dalam folder proyek, lalu buka alamat `http://localhost:3000` di Google Chrome.
3. **Deploy Online Gratis (HTTPS):**
   - Unggah folder ini ke GitHub Pages, Vercel, atau Netlify agar bisa langsung dibuka dari HP Android/iOS dengan koneksi HTTPS aman.

## PIN Portal Orang Tua
- PIN Default: `1234`
- Format isi QR Code untuk pengujian pembayaran *cashless*: `NamaMerchant|Nominal` (contoh: `Kantin Sekolah|15000`), atau cukup angka nominal saja (contoh: `15000`).
