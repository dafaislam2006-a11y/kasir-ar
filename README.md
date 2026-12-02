# Proyek WebAR Kartu Uang Rupiah (SD & SMP)

Paket kode dasar WebAR berbasis **MindAR.js + A-Frame** yang dirancang untuk memindai kartu bergambar uang Rupiah (Rp1.000 hingga Rp100.000) dengan fitur:
- **Pemilihan Jenjang (Mode SD 6–12 Thn & Mode SMP 12–15 Thn)**
- **Animasi 3D di atas kartu**
- **Edukasi Interaktif** (Audio narasi otomatis + tombol Pecahan Setara & Simulasi Belanja)
- **Mode Gabung (Multi-Target Tracking)** untuk menjumlahkan 2–3 kartu uang yang diletakkan bersebelahan secara otomatis.

---

## Struktur Folder
```text
webar_rupiah_revisi/
├── index.html          # Halaman utama WebAR & scene A-Frame
├── style.css           # Tampilan antarmuka (HUD) responsif untuk HP
├── app.js              # Logika Mode SD/SMP, audio, & penjumlahan multi-kartu
├── README.md           # Panduan penggunaan & kompilasi target
└── assets/
    ├── targets/        # Letakkan file targets.mind di sini
    ├── audio/          # Letakkan file narasi rp1000.mp3 s/d rp100000.mp3 (opsional)
    └── models/         # Letakkan model 3D (.glb) kustom Anda di sini (opsional)
```

---

## Langkah Menjalankan & Menguji Coba

### 1. Siapkan Gambar Kartu Uang & Kompilasi ke `targets.mind`
1. Siapkan 7 desain kartu bergambar uang Rupiah (sisi depan/pahlawan) yang diberi **bingkai warna berbeda** di tiap pecahan agar pelacakan kamera lebih akurat:
   - Index 0: `Rp1.000`
   - Index 1: `Rp2.000`
   - Index 2: `Rp5.000`
   - Index 3: `Rp10.000`
   - Index 4: `Rp20.000`
   - Index 5: `Rp50.000`
   - Index 6: `Rp100.000`
2. Buka compiler resmi MindAR di browser: `https://hiukim.github.io/mind-ar-js-doc/tools/compile`
3. Unggah ke-7 gambar secara berurutan (dari Rp1.000 sampai Rp100.000), klik **Start**, lalu klik **Download compiled**.
4. Ubah nama file hasil unduhan menjadi `targets.mind` dan simpan di dalam folder `assets/targets/targets.mind`.

### 2. Jalankan Melalui Server Lokal / HTTPS
Kamera browser (`getUserMedia`) hanya bisa diakses melalui **HTTPS** atau `localhost`.
- Jika menggunakan **VS Code**: Klik kanan pada `index.html` → pilih **Open with Live Server**.
- Jika ingin langsung dicoba di HP siswa: Unggah folder ini ke layanan hosting gratis berbasis HTTPS seperti **GitHub Pages**, **Vercel**, atau **Netlify**, lalu bagikan tautan/QR Code-nya.

### 3. Catatan Audio & Model 3D
- **Audio Narasi:** Jika file `.mp3` di folder `assets/audio/` belum diisi, aplikasi sudah dilengkapi fitur *Text-to-Speech* otomatis berbahasa Indonesia sebagai cadangan saat tombol **🔊 Dengar** ditekan.
- **Model 3D Kustom:** Di `index.html`, objek 3D saat ini menggunakan primitif ringan A-Frame (`<a-box>`, `<a-cylinder>`). Anda dapat menggantinya dengan model `.glb` menggunakan tag `<a-gltf-model src="./assets/models/nama_model.glb"></a-gltf-model>`.
