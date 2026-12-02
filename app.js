// Data lengkap pecahan Rupiah (Emisi 2022) untuk SD & SMP
const RUPIAH_DATA = [
  {
    index: 0,
    nominal: 1000,
    label: "Rp1.000",
    hero: "Tjut Meutia",
    culture: "Tari Tifa & Banda Neira",
    sdDesc: "Uang kertas Rp1.000 (seribu rupiah). Nol-nya ada 3! Bergambar pahlawan Tjut Meutia dari Aceh.",
    smpDesc: "Tjut Meutia (Pahlawan Nasional dari Aceh). Sisi belakang: Tari Tifa & pemandangan Banda Neira. Warna dominan: Kuning kehijauan.",
    exchange: "Setara dengan 2 koin Rp500 atau 5 koin Rp200.",
    shopSD: "Bisa untuk membeli 1 permen atau 1 penghapus kecil.",
    shopSMP: "Cocok untuk uang kembalian parkir atau ditabung ke celengan harian.",
    audioFile: "./assets/audio/rp1000.mp3"
  },
  {
    index: 1,
    nominal: 2000,
    label: "Rp2.000",
    hero: "Mohammad Hoesni Thamrin",
    culture: "Tari Piring & Ngarai Sianok",
    sdDesc: "Uang kertas Rp2.000 (dua ribu rupiah). Bergambar M. Hoesni Thamrin dari Betawi/Jakarta.",
    smpDesc: "M. Hoesni Thamrin (tokoh pergerakan nasional asal Betawi). Sisi belakang: Tari Piring & Ngarai Sianok, Sumatera Barat.",
    exchange: "Setara dengan 2 lembar Rp1.000 atau 4 koin Rp500.",
    shopSD: "Bisa untuk membeli 1 pensil kayu atau 2 gorengan di kantin.",
    shopSMP: "Jika menabung Rp2.000/hari selama 30 hari, terkumpul Rp60.000!",
    audioFile: "./assets/audio/rp2000.mp3"
  },
  {
    index: 2,
    nominal: 5000,
    label: "Rp5.000",
    hero: "Dr. K.H. Idham Chalid",
    culture: "Tari Gambyong & Gunung Bromo",
    sdDesc: "Uang kertas Rp5.000 (lima ribu rupiah). Bergambar K.H. Idham Chalid dan Gunung Bromo di belakangnya.",
    smpDesc: "Dr. K.H. Idham Chalid (ulama & tokoh bangsa asal Kalimantan Selatan). Sisi belakang: Tari Gambyong & Gunung Bromo.",
    exchange: "Setara dengan 5 lembar Rp1.000, atau 2 lembar Rp2.000 + 1 lembar Rp1.000.",
    shopSD: "Bisa untuk membeli 1 buku tulis atau 1 kotak susu kecil.",
    shopSMP: "Simulasi: Belanja Rp3.500 pakai uang ini → kembalian Rp1.500.",
    audioFile: "./assets/audio/rp5000.mp3"
  },
  {
    index: 3,
    nominal: 10000,
    label: "Rp10.000",
    hero: "Frans Kaisiepo",
    culture: "Tari Pakarena & Taman Nasional Wakatobi",
    sdDesc: "Uang kertas Rp10.000 (sepuluh ribu rupiah). Nol-nya ada 4! Bergambar Frans Kaisiepo dari Papua.",
    smpDesc: "Frans Kaisiepo (Pahlawan Nasional asal Papua, pengusul nama Irian). Sisi belakang: Tari Pakarena & Taman Nasional Wakatobi.",
    exchange: "Setara dengan 2 lembar Rp5.000 atau 5 lembar Rp2.000.",
    shopSD: "Bisa untuk membeli 1 paket alat tulis atau semangkuk bakso kecil.",
    shopSMP: "Simulasi Diskon: Barang Rp12.000 diskon 20% = Rp9.600 (cukup dibayar Rp10.000, kembali Rp400).",
    audioFile: "./assets/audio/rp10000.mp3"
  },
  {
    index: 4,
    nominal: 20000,
    label: "Rp20.000",
    hero: "Dr. G.S.S.J. Ratulangi",
    culture: "Tari Gong & Derawan",
    sdDesc: "Uang kertas Rp20.000 (dua puluh ribu rupiah). Bergambar Dr. Sam Ratulangi dari Sulawesi Utara.",
    smpDesc: "Dr. G.S.S.J. Ratulangi (Gubernur pertama Sulawesi). Sisi belakang: Tari Gong & Kepulauan Derawan, Kalimantan Timur.",
    exchange: "Setara dengan 2 lembar Rp10.000 atau 4 lembar Rp5.000.",
    shopSD: "Bisa untuk membeli 1 tempat pensil atau 1 buku cerita anak.",
    shopSMP: "Alokasi Anggaran 50-30-20: Rp10.000 kebutuhan, Rp6.000 keinginan, Rp4.000 tabungan.",
    audioFile: "./assets/audio/rp20000.mp3"
  },
  {
    index: 5,
    nominal: 50000,
    label: "Rp50.000",
    hero: "Ir. H. Djuanda Kartawidjaja",
    culture: "Tari Legong & Taman Nasional Komodo",
    sdDesc: "Uang kertas Rp50.000 (lima puluh ribu rupiah). Bergambar Ir. H. Djuanda dan Komodo di belakangnya.",
    smpDesc: "Ir. H. Djuanda (pencetus Deklarasi Djuanda tentang wilayah laut Indonesia). Sisi belakang: Tari Legong & TN Komodo.",
    exchange: "Setara dengan 5 lembar Rp10.000, atau 2 lembar Rp20.000 + 1 lembar Rp10.000.",
    shopSD: "Bisa untuk membeli 1 tas sekolah kecil atau 1 kotak pensil warna.",
    shopSMP: "Simulasi Transaksi: Total belanja Rp37.500 → kembalian Rp12.500.",
    audioFile: "./assets/audio/rp50000.mp3"
  },
  {
    index: 6,
    nominal: 100000,
    label: "Rp100.000",
    hero: "Dr. (H.C.) Ir. Soekarno & Drs. Mohammad Hatta",
    culture: "Tari Topeng Betawi & Raja Ampat",
    sdDesc: "Uang kertas Rp100.000 (seratus ribu rupiah). Nol-nya ada 5! Bergambar Proklamator RI Soekarno-Hatta.",
    smpDesc: "Dwi Tunggal Proklamator RI: Soekarno & Moh. Hatta. Sisi belakang: Tari Topeng Betawi & kepulauan Raja Ampat, Papua Barat Daya.",
    exchange: "Setara dengan 2 lembar Rp50.000 atau 5 lembar Rp20.000.",
    shopSD: "Bisa untuk membeli sepasang sepatu sekolah atau perlengkapan belajar lengkap.",
    shopSMP: "Cek Keaslian 3D: Dilihat (benang pengaman), Diraba (tekstur kasar), Diterawang (watermark pahlawan).",
    audioFile: "./assets/audio/rp100000.mp3"
  }
];

let currentMode = "SD"; // "SD" atau "SMP"
let activeCards = {};   // Menyimpan kartu yang sedang terdeteksi: { index: data }
let lastDetectedIndex = null;
let visualTab = "coin"; // "coin" | "exchange" | "shop"
let currentAudio = new Audio();

// Mulai aplikasi setelah pilih jenjang
function startAR(mode) {
  currentMode = mode;
  document.getElementById("current-mode-label").textContent = mode;
  document.getElementById("mode-screen").classList.add("hidden");
  document.getElementById("hud").classList.remove("hidden");

  if (mode === "SMP") {
    document.getElementById("quiz-box").classList.remove("hidden");
    document.getElementById("quiz-text").innerHTML =
      "Tantangan SMP: Gabungkan 2 kartu uang agar berjumlah <strong>Rp15.000</strong> atau <strong>Rp70.000</strong>!";
  } else {
    document.getElementById("quiz-box").classList.add("hidden");
  }
}

function switchMode() {
  const nextMode = currentMode === "SD" ? "SMP" : "SD";
  startAR(nextMode);
  if (lastDetectedIndex !== null) {
    renderCardInfo(RUPIAH_DATA[lastDetectedIndex]);
  }
}

// Daftarkan event listener MindAR untuk ketujuh kartu uang
document.addEventListener("DOMContentLoaded", () => {
  RUPIAH_DATA.forEach((item) => {
    const targetEl = document.getElementById(`target-${item.index}`);
    if (!targetEl) return;

    targetEl.addEventListener("targetFound", () => {
      activeCards[item.index] = item;
      lastDetectedIndex = item.index;
      visualTab = "coin";
      updateHUD();
    });

    targetEl.addEventListener("targetLost", () => {
      delete activeCards[item.index];
      const remainingKeys = Object.keys(activeCards);
      if (remainingKeys.length > 0) {
        lastDetectedIndex = parseInt(remainingKeys[remainingKeys.length - 1], 10);
      } else {
        lastDetectedIndex = null;
      }
      updateHUD();
    });
  });
});

// Perbarui total penjumlahan multi-target & panel informasi
function updateHUD() {
  const keys = Object.keys(activeCards);
  let total = 0;
  keys.forEach((k) => {
    total += activeCards[k].nominal;
  });

  document.getElementById("total-amount").textContent = formatRupiah(total);

  const guideEl = document.getElementById("scan-guide");
  const panelEl = document.getElementById("info-panel");

  if (keys.length === 0) {
    guideEl.classList.remove("hidden");
    panelEl.classList.add("hidden");
    stopAudio();
  } else {
    guideEl.classList.add("hidden");
    panelEl.classList.remove("hidden");
    renderCardInfo(RUPIAH_DATA[lastDetectedIndex]);
    checkMultiCardChallenge(total, keys.length);
  }
}

function renderCardInfo(item) {
  if (!item) return;
  document.getElementById("card-tag").textContent = item.label;
  document.getElementById("hero-name").textContent = item.hero;

  const descEl = document.getElementById("edu-desc");
  if (visualTab === "exchange") {
    descEl.textContent = "🔄 Pecahan Setara: " + item.exchange;
  } else if (visualTab === "shop") {
    descEl.textContent =
      "🛒 Simulasi (" + currentMode + "): " + (currentMode === "SD" ? item.shopSD : item.shopSMP);
  } else {
    descEl.textContent = currentMode === "SD" ? item.sdDesc : item.smpDesc;
  }
}

function toggleVisualMode(tab) {
  visualTab = tab;
  if (lastDetectedIndex !== null) {
    renderCardInfo(RUPIAH_DATA[lastDetectedIndex]);
  }
}

function checkMultiCardChallenge(total, count) {
  if (currentMode !== "SMP") return;
  const quizText = document.getElementById("quiz-text");
  if (count >= 2 && (total === 15000 || total === 70000)) {
    quizText.innerHTML = `🎉 <strong>Hebat!</strong> Gabungan ${count} kartu kamu pas berjumlah <strong>${formatRupiah(total)}</strong>!`;
  } else if (count >= 2) {
    quizText.innerHTML = `Gabungan ${count} kartu terdeteksi = <strong>${formatRupiah(total)}</strong>. Coba susun kombinasi lain!`;
  }
}

// Pemutar Audio Narasi (dengan fallback Text-to-Speech browser jika file mp3 belum diisi)
function playCurrentAudio() {
  if (lastDetectedIndex === null) return;
  const item = RUPIAH_DATA[lastDetectedIndex];
  stopAudio();

  currentAudio = new Audio(item.audioFile);
  currentAudio.play().catch(() => {
    // Fallback otomatis ke suara browser (Bahasa Indonesia) jika file mp3 belum tersedia
    if ("speechSynthesis" in window) {
      const text = currentMode === "SD" ? item.sdDesc : item.smpDesc;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "id-ID";
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  });
}

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
