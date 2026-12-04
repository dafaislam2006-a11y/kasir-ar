// Konfigurasi Pemetaan Target Rupiah (Indeks 0 - 14) & Pengaturan Sistem
const RUPIAH_TARGETS = {
  0: {
    nominal: "Rp1.000",
    nilai: 1000,
    emisi: "Emisi 2016",
    pahlawan: "Cut Meutia",
    warna: "#D4E157",
    teksSuara: "Uang seribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Cut Meutia."
  },
  1: {
    nominal: "Rp1.000",
    nilai: 1000,
    emisi: "Emisi 2022",
    pahlawan: "Cut Meutia",
    warna: "#DCE775",
    teksSuara: "Uang seribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Cut Meutia."
  },
  2: {
    nominal: "Rp2.000",
    nilai: 2000,
    emisi: "Emisi 2016",
    pahlawan: "Mohammad Hoesni Thamrin",
    warna: "#CFD8DC",
    teksSuara: "Uang dua ribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Mohammad Husni Thamrin."
  },
  3: {
    nominal: "Rp2.000",
    nilai: 2000,
    emisi: "Emisi 2022",
    pahlawan: "Mohammad Hoesni Thamrin",
    warna: "#B0BEC5",
    teksSuara: "Uang dua ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Mohammad Husni Thamrin."
  },
  4: {
    nominal: "Rp5.000",
    nilai: 5000,
    emisi: "Emisi 2016",
    pahlawan: "Dr. K.H. Idham Chalid",
    warna: "#FFCC80",
    teksSuara: "Uang lima ribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Doktor Kiai Haji Idham Chalid."
  },
  5: {
    nominal: "Rp5.000",
    nilai: 5000,
    emisi: "Emisi 2022",
    pahlawan: "Dr. K.H. Idham Chalid",
    warna: "#FFB74D",
    teksSuara: "Uang lima ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Doktor Kiai Haji Idham Chalid."
  },
  6: {
    nominal: "Rp10.000",
    nilai: 10000,
    emisi: "Emisi 2016",
    pahlawan: "Frans Kaisiepo",
    warna: "#CE93D8",
    teksSuara: "Uang sepuluh ribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Frans Kaisiepo."
  },
  7: {
    nominal: "Rp10.000",
    nilai: 10000,
    emisi: "Emisi 2022",
    pahlawan: "Frans Kaisiepo",
    warna: "#BA68C8",
    teksSuara: "Uang sepuluh ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Frans Kaisiepo."
  },
  8: {
    nominal: "Rp20.000",
    nilai: 20000,
    emisi: "Emisi 2016",
    pahlawan: "Dr. G.S.S.J. Ratulangi",
    warna: "#80CBC4",
    teksSuara: "Uang dua puluh ribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Doktor Sam Ratulangi."
  },
  9: {
    nominal: "Rp20.000",
    nilai: 20000,
    emisi: "Emisi 2022",
    pahlawan: "Dr. G.S.S.J. Ratulangi",
    warna: "#4DB6AC",
    teksSuara: "Uang dua puluh ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Doktor Sam Ratulangi."
  },
  10: {
    nominal: "Rp50.000",
    nilai: 50000,
    emisi: "Emisi 2016",
    pahlawan: "Ir. H. Djuanda Kartawidjaja",
    warna: "#90CAF9",
    teksSuara: "Uang lima puluh ribu rupiah, emisi tahun dua ribu enam belas, gambar pahlawan nasional Insinyur Haji Juanda Kartawijaya."
  },
  11: {
    nominal: "Rp50.000",
    nilai: 50000,
    emisi: "Emisi 2022",
    pahlawan: "Ir. H. Djuanda Kartawidjaja",
    warna: "#64B5F6",
    teksSuara: "Uang lima puluh ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar pahlawan nasional Insinyur Haji Juanda Kartawijaya."
  },
  12: {
    nominal: "Rp75.000",
    nilai: 75000,
    emisi: "Emisi 2020 (75 Tahun RI)",
    pahlawan: "Ir. Soekarno & Drs. Mohammad Hatta",
    warna: "#EF9A9A",
    teksSuara: "Uang peringatan tujuh puluh lima tahun kemerdekaan Republik Indonesia, pecahan tujuh puluh lima ribu rupiah, gambar Proklamator Soekarno dan Mohammad Hatta."
  },
  13: {
    nominal: "Rp100.000",
    nilai: 100000,
    emisi: "Emisi 2016",
    pahlawan: "Ir. Soekarno & Drs. Mohammad Hatta",
    warna: "#E57373",
    teksSuara: "Uang seratus ribu rupiah, emisi tahun dua ribu enam belas, gambar Proklamator Soekarno dan Mohammad Hatta."
  },
  14: {
    nominal: "Rp100.000",
    nilai: 100000,
    emisi: "Emisi 2022",
    pahlawan: "Ir. Soekarno & Drs. Mohammad Hatta",
    warna: "#EF5350",
    teksSuara: "Uang seratus ribu rupiah, emisi tahun dua ribu dua puluh dua, gambar Proklamator Soekarno dan Mohammad Hatta."
  }
};

// PIN Default Portal Orang Tua
const DEFAULT_PARENT_PIN = "1234";
