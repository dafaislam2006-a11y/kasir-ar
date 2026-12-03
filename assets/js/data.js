// RupiahPintar AR v9 — Currency & Card Data

const CURRENCY_DATA = [
  {
    index: 0, nominal: 1000, label: "Rp1.000", emisi: "2016",
    pahlawan: "Tjut Meutia",
    deskripsi: "Uang kertas Rp1.000 Emisi 2016, menampilkan pahlawan nasional Tjut Meutia dari Aceh.",
    warna: "#4A90D9",
    vibrate: [100],
    setara: ["10 keping Rp100", "2 keping Rp500"],
    keaslian: {
      dilihat: "Terdapat gambar saling isi (rectoverso) berbentuk ornamen di sudut kanan bawah.",
      diraba: "Angka '1000' dan gambar pahlawan terasa kasar saat diraba karena dicetak timbul.",
      diterawang: "Gambar tersembunyi (watermark) Tjut Meutia tampak jika diterawang ke cahaya."
    }
  },
  {
    index: 1, nominal: 1000, label: "Rp1.000", emisi: "2022",
    pahlawan: "Tjut Meutia",
    deskripsi: "Uang kertas Rp1.000 Emisi 2022, desain lebih cerah dengan fitur keamanan diperbarui.",
    warna: "#4A90D9",
    vibrate: [100],
    setara: ["10 keping Rp100", "2 keping Rp500"],
    keaslian: {
      dilihat: "Terdapat gambar saling isi (rectoverso) dan benang pengaman berkilau.",
      diraba: "Angka dan gambar terasa timbul karena teknik cetak intaglio.",
      diterawang: "Watermark Tjut Meutia dan angka '1000' tampak jelas saat diterawang."
    }
  },
  {
    index: 2, nominal: 2000, label: "Rp2.000", emisi: "2016",
    pahlawan: "Mohammad Hoesni Thamrin",
    deskripsi: "Uang kertas Rp2.000 Emisi 2016, menampilkan pahlawan M.H. Thamrin dari Jakarta.",
    warna: "#7B68EE",
    vibrate: [100, 100, 100],
    setara: ["2 lembar Rp1.000", "4 keping Rp500"],
    keaslian: {
      dilihat: "Benang pengaman tertanam bergeser dari abu ke hijau jika dilihat dari sudut berbeda.",
      diraba: "Angka '2000' dan gambar pahlawan terasa timbul saat diraba.",
      diterawang: "Watermark M.H. Thamrin dan lambang BI tampak saat diterawang."
    }
  },
  {
    index: 3, nominal: 2000, label: "Rp2.000", emisi: "2022",
    pahlawan: "Mohammad Hoesni Thamrin",
    deskripsi: "Uang kertas Rp2.000 Emisi 2022, warna abu keunguan dengan keamanan ditingkatkan.",
    warna: "#7B68EE",
    vibrate: [100, 100, 100],
    setara: ["2 lembar Rp1.000", "4 keping Rp500"],
    keaslian: {
      dilihat: "Benang pengaman bergeser warna dan gambar saling isi di tepi kanan.",
      diraba: "Permukaan angka dan gambar terasa kasar/timbul.",
      diterawang: "Watermark pahlawan dan angka nominal tampak jelas."
    }
  },
  {
    index: 4, nominal: 5000, label: "Rp5.000", emisi: "2016",
    pahlawan: "Idham Chalid",
    deskripsi: "Uang kertas Rp5.000 Emisi 2016, menampilkan K.H. Idham Chalid, ulama dan pahlawan nasional.",
    warna: "#2E8B57",
    vibrate: [200],
    setara: ["5 lembar Rp1.000", "2 lembar Rp2.000 + Rp1.000"],
    keaslian: {
      dilihat: "Tinta optis berubah warna dari hijau ke kuning pada angka '5000' di sudut kanan bawah.",
      diraba: "Gambar, angka, dan huruf Braille terasa timbul saat diraba.",
      diterawang: "Watermark Idham Chalid dan lambang BI tampak bila diterawang cahaya."
    }
  },
  {
    index: 5, nominal: 5000, label: "Rp5.000", emisi: "2022",
    pahlawan: "Idham Chalid",
    deskripsi: "Uang kertas Rp5.000 Emisi 2022 dengan fitur keamanan terkini.",
    warna: "#2E8B57",
    vibrate: [200],
    setara: ["5 lembar Rp1.000", "2 lembar Rp2.000 + Rp1.000"],
    keaslian: {
      dilihat: "Benang pengaman dan tinta OVI berubah warna dari dua sudut pandang.",
      diraba: "Cetakan timbul pada angka nominal dan gambar pahlawan.",
      diterawang: "Watermark dan angka '5000' tampak saat diterawang."
    }
  },
  {
    index: 6, nominal: 10000, label: "Rp10.000", emisi: "2016",
    pahlawan: "Frans Kaisiepo",
    deskripsi: "Uang kertas Rp10.000 Emisi 2016, menampilkan Frans Kaisiepo, pahlawan dari Papua.",
    warna: "#D2691E",
    vibrate: [200, 100, 200],
    setara: ["10 lembar Rp1.000", "2 lembar Rp5.000"],
    keaslian: {
      dilihat: "Tinta OVI berubah warna merah ke kuning pada angka '10000'. Ada gambar saling isi.",
      diraba: "Angka, gambar, dan kode tunanetra terasa kasar saat diraba.",
      diterawang: "Watermark Frans Kaisiepo dan lambang garuda tampak saat diterawang."
    }
  },
  {
    index: 7, nominal: 10000, label: "Rp10.000", emisi: "2022",
    pahlawan: "Frans Kaisiepo",
    deskripsi: "Uang kertas Rp10.000 Emisi 2022, warna ungu kemerahan dengan keamanan diperbarui.",
    warna: "#D2691E",
    vibrate: [200, 100, 200],
    setara: ["10 lembar Rp1.000", "2 lembar Rp5.000"],
    keaslian: {
      dilihat: "Benang pengaman bergeser warna dan gambar saling isi di tepi.",
      diraba: "Cetakan timbul pada gambar dan angka nominal.",
      diterawang: "Watermark Frans Kaisiepo tampak jelas saat diterawang ke cahaya."
    }
  },
  {
    index: 8, nominal: 20000, label: "Rp20.000", emisi: "2016",
    pahlawan: "G.S.S.J. Ratulangi",
    deskripsi: "Uang kertas Rp20.000 Emisi 2016, menampilkan Dr. G.S.S.J. Ratulangi dari Sulawesi.",
    warna: "#DAA520",
    vibrate: [300],
    setara: ["20 lembar Rp1.000", "4 lembar Rp5.000", "2 lembar Rp10.000"],
    keaslian: {
      dilihat: "Tinta OVI berubah warna pada angka '20000'. Benang pengaman berkilau.",
      diraba: "Gambar pahlawan dan angka terasa timbul jelas.",
      diterawang: "Watermark Dr. Ratulangi tampak saat diterawang cahaya."
    }
  },
  {
    index: 9, nominal: 20000, label: "Rp20.000", emisi: "2022",
    pahlawan: "G.S.S.J. Ratulangi",
    deskripsi: "Uang kertas Rp20.000 Emisi 2022 dengan warna lebih cerah dan fitur keamanan baru.",
    warna: "#DAA520",
    vibrate: [300],
    setara: ["20 lembar Rp1.000", "4 lembar Rp5.000", "2 lembar Rp10.000"],
    keaslian: {
      dilihat: "Tinta OVI dan benang pengaman diperbarui dengan kilau lebih jelas.",
      diraba: "Cetakan intaglio timbul pada seluruh gambar utama.",
      diterawang: "Watermark dan angka '20000' tampak saat diterawang."
    }
  },
  {
    index: 10, nominal: 50000, label: "Rp50.000", emisi: "2016",
    pahlawan: "I Gusti Ngurah Rai",
    deskripsi: "Uang kertas Rp50.000 Emisi 2016, menampilkan pahlawan I Gusti Ngurah Rai dari Bali.",
    warna: "#4169E1",
    vibrate: [300, 100, 300],
    setara: ["50 lembar Rp1.000", "10 lembar Rp5.000", "5 lembar Rp10.000"],
    keaslian: {
      dilihat: "Tinta OVI berubah dari merah muda ke kuning emas pada angka '50000'.",
      diraba: "Angka, gambar, dan kode tunanetra sangat terasa timbul.",
      diterawang: "Watermark I Gusti Ngurah Rai dan lambang garuda tampak jelas."
    }
  },
  {
    index: 11, nominal: 50000, label: "Rp50.000", emisi: "2022",
    pahlawan: "I Gusti Ngurah Rai",
    deskripsi: "Uang kertas Rp50.000 Emisi 2022 dengan keamanan tingkat lanjut.",
    warna: "#4169E1",
    vibrate: [300, 100, 300],
    setara: ["50 lembar Rp1.000", "10 lembar Rp5.000", "5 lembar Rp10.000"],
    keaslian: {
      dilihat: "Benang pengaman Color Shift Thread dan tinta OVI berkilau jelas.",
      diraba: "Cetakan intaglio timbul pada semua elemen utama.",
      diterawang: "Watermark tampak jelas bila diterawang ke sumber cahaya."
    }
  },
  {
    index: 12, nominal: 75000, label: "Rp75.000", emisi: "2020",
    pahlawan: "Soekarno & Mohammad Hatta",
    deskripsi: "Uang kertas Rp75.000 Emisi Khusus 2020, diterbitkan untuk memperingati 75 tahun Kemerdekaan RI.",
    warna: "#8B0000",
    vibrate: [100, 100, 100, 100, 100],
    setara: ["75 lembar Rp1.000", "15 lembar Rp5.000", "1 lembar Rp50.000 + Rp25.000"],
    keaslian: {
      dilihat: "Benang pengaman Color Shift Thread dan tinta OVI merah-hijau berubah warna.",
      diraba: "Gambar dwi tunggal dan angka '75000' terasa timbul.",
      diterawang: "Watermark Soekarno-Hatta tampak saat diterawang cahaya."
    }
  },
  {
    index: 13, nominal: 100000, label: "Rp100.000", emisi: "2016",
    pahlawan: "Soekarno & Mohammad Hatta",
    deskripsi: "Uang kertas Rp100.000 Emisi 2016, pecahan terbesar, menampilkan Proklamator RI.",
    warna: "#B8860B",
    vibrate: [400],
    setara: ["100 lembar Rp1.000", "20 lembar Rp5.000", "10 lembar Rp10.000", "2 lembar Rp50.000"],
    keaslian: {
      dilihat: "Tinta OVI berubah dari merah ke kuning pada angka '100000'. Benang pengaman berkilau kuat.",
      diraba: "Gambar, angka, dan kode tunanetra sangat terasa timbul.",
      diterawang: "Watermark Soekarno-Hatta dan lambang garuda tampak jelas."
    }
  },
  {
    index: 14, nominal: 100000, label: "Rp100.000", emisi: "2022",
    pahlawan: "Soekarno & Mohammad Hatta",
    deskripsi: "Uang kertas Rp100.000 Emisi 2022, desain diperbarui dengan fitur keamanan terkini.",
    warna: "#B8860B",
    vibrate: [400],
    setara: ["100 lembar Rp1.000", "20 lembar Rp5.000", "10 lembar Rp10.000", "2 lembar Rp50.000"],
    keaslian: {
      dilihat: "Benang pengaman Color Shift Thread tiga warna dan tinta OVI diperbarui.",
      diraba: "Cetakan intaglio sangat terasa pada semua elemen utama.",
      diterawang: "Watermark dan angka '100000' tampak sangat jelas saat diterawang."
    }
  }
];

const CARD_DATA = {
  index: 15,
  nama: "Ahmad Hidayat",
  id: "RP-DIS-0024",
  jenis: "Kartu Transaksi Inklusif",
  saldoAwal: 150000,
  batasTransaksiHarian: 50000,
  warna: "#1A237E",
  vibrate: [200, 100, 200, 100, 200],
  deskripsi: "Kartu Cashless Disabilitas untuk kemudahan transaksi tanpa PIN di lingkungan inklusif."
};
