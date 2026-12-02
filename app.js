const RUPIAH_BY_NOMINAL = {
  1000: {
    nominal: 1000,
    label: "Rp1.000",
    spokenNominal: "seribu rupiah",
    special: false,
    vibratePattern: [120],
    hero: "Tjut Meutia",
    profileDesc: "Uang kertas Rp1.000 bergambar Pahlawan Nasional Tjut Meutia (Aceh), dengan latar belakang Tari Tifa dan Banda Neira.",
    auth3D: "Dilihat: Warna dominan kuning kehijauan & logo BI. Diraba: Terasa kasar pada angka 1000 dan gambar utama. Diterawang: Tanda air Tjut Meutia & rectoverso logo BI.",
    exchange: "Setara dengan 2 koin Rp500 atau 5 koin Rp200."
  },
  2000: {
    nominal: 2000,
    label: "Rp2.000",
    spokenNominal: "dua ribu rupiah",
    special: false,
    vibratePattern: [120, 80, 120],
    hero: "Mohammad Hoesni Thamrin",
    profileDesc: "Uang kertas Rp2.000 bergambar Mohammad Hoesni Thamrin (Betawi/Jakarta), dengan sisi belakang Tari Piring dan Ngarai Sianok.",
    auth3D: "Dilihat: Warna dominan abu-abu & benang pengaman tertanam. Diraba: Cetak intaglio terasa kasar pada tulisan Bank Indonesia. Diterawang: Tanda air M. Hoesni Thamrin.",
    exchange: "Setara dengan 2 lembar Rp1.000 atau 4 koin Rp500."
  },
  5000: {
    nominal: 5000,
    label: "Rp5.000",
    spokenNominal: "lima ribu rupiah",
    special: false,
    vibratePattern: [250],
    hero: "Dr. K.H. Idham Chalid",
    profileDesc: "Uang kertas Rp5.000 bergambar Dr. K.H. Idham Chalid (Kalimantan Selatan), dengan sisi belakang Tari Gambyong dan Gunung Bromo.",
    auth3D: "Dilihat: Warna dominan cokelat kekuningan & kode tunanetra (blind code) 3 pasang garis di tepi. Diraba: Angka 5000 & blind code terasa menonjol. Diterawang: Tanda air K.H. Idham Chalid.",
    exchange: "Setara dengan 5 lembar Rp1.000, atau 2 lembar Rp2.000 + 1 lembar Rp1.000."
  },
  10000: {
    nominal: 10000,
    label: "Rp10.000",
    spokenNominal: "sepuluh ribu rupiah",
    special: false,
    vibratePattern: [250, 100, 250],
    hero: "Frans Kaisiepo",
    profileDesc: "Uang kertas Rp10.000 bergambar Frans Kaisiepo (Papua), dengan sisi belakang Tari Pakarena dan Taman Nasional Wakatobi.",
    auth3D: "Dilihat: Warna dominan ungu & kode tunanetra 2 pasang garis di tepi kertas. Diraba: Cetak timbul pada wajah pahlawan & angka 10000. Diterawang: Tanda air Frans Kaisiepo.",
    exchange: "Setara dengan 2 lembar Rp5.000 atau 5 lembar Rp2.000."
  },
  20000: {
    nominal: 20000,
    label: "Rp20.000",
    spokenNominal: "dua puluh ribu rupiah",
    special: false,
    vibratePattern: [400],
    hero: "Dr. G.S.S.J. Ratulangi",
    profileDesc: "Uang kertas Rp20.000 bergambar Dr. G.S.S.J. Ratulangi (Sulawesi Utara), dengan sisi belakang Tari Gong dan Kepulauan Derawan.",
    auth3D: "Dilihat: Warna dominan hijau & ornamen bunga anggrek hitam yang berubah warna saat dimiringkan. Diraba: Blind code 2 garis di tepi terasa kasar. Diterawang: Tanda air Dr. Sam Ratulangi.",
    exchange: "Setara dengan 2 lembar Rp10.000 atau 4 lembar Rp5.000."
  },
  50000: {
    nominal: 50000,
    label: "Rp50.000",
    spokenNominal: "lima puluh ribu rupiah",
    special: false,
    vibratePattern: [400, 100, 400],
    hero: "Ir. H. Djuanda Kartawidjaja",
    profileDesc: "Uang kertas Rp50.000 bergambar Ir. H. Djuanda (pencetus Deklarasi Djuanda), dengan sisi belakang Tari Legong dan Taman Nasional Komodo.",
    auth3D: "Dilihat: Warna dominan biru & benang pengaman berpendar jika digoyang. Diraba: Blind code 1 pasang garis di tepi & angka 50000 terasa kasar. Diterawang: Tanda air Ir. H. Djuanda.",
    exchange: "Setara dengan 5 lembar Rp10.000, atau 2 lembar Rp20.000 + 1 lembar Rp10.000."
  },
  75000: {
    nominal: 75000,
    label: "Rp75.000 (Edisi HUT RI ke-75)",
    spokenNominal: "tujuh puluh lima ribu rupiah",
    special: true,
    vibratePattern: [200, 80, 200, 80, 400],
    hero: "Soekarno & Moh. Hatta (UPK 75 Tahun RI)",
    profileDesc: "Uang Peringatan Kemerdekaan 75 Tahun RI (Emisi 2020). Sah sebagai alat pembayaran resmi (legal tender) di seluruh wilayah NKRI.",
    auth3D: "Dilihat: Gambar bunga anggrek dengan tinta berubah warna (OVMI) & benang pengaman tenun. Diraba: Angka 75000 & potret Soekarno-Hatta terasa kasar. Diterawang: Tanda air Soekarno-Hatta.",
    exchange: "Setara dengan 1 lembar Rp50.000 + 1 lembar Rp20.000 + 1 lembar Rp5.000."
  },
  100000: {
    nominal: 100000,
    label: "Rp100.000",
    spokenNominal: "seratus ribu rupiah",
    special: false,
    vibratePattern: [500, 120, 500],
    hero: "Dr. (H.C.) Ir. Soekarno & Drs. Mohammad Hatta",
    profileDesc: "Uang kertas Rp100.000 bergambar Dwi Tunggal Proklamator RI Soekarno & Moh. Hatta, dengan sisi belakang Tari Topeng Betawi dan Raja Ampat.",
    auth3D: "Dilihat: Warna dominan merah, benang pengaman berpola dinamis & tinta berubah warna. Diraba: Cetak timbul sangat terasa pada potret Proklamator & angka 100000. Diterawang: Tanda air Soekarno-Hatta.",
    exchange: "Setara dengan 2 lembar Rp50.000, atau 1 lembar Rp75.000 + Rp20.000 + Rp5.000."
  }
};

// INDEX 0..14 UNTUK UANG RUPIAH + INDEX 15 UNTUK KARTU CASHLESS DISABILITAS
const TARGET_MAP = {
  0:  { nominal: 1000,   emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  1:  { nominal: 1000,   emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  2:  { nominal: 2000,   emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  3:  { nominal: 2000,   emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  4:  { nominal: 5000,   emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  5:  { nominal: 5000,   emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  6:  { nominal: 10000,  emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  7:  { nominal: 10000,  emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  8:  { nominal: 20000,  emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  9:  { nominal: 20000,  emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  10: { nominal: 50000,  emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  11: { nominal: 50000,  emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  12: { nominal: 75000,  emission: "Emisi 2020 (HUT RI ke-75)", spokenEmission: "Emisi tahun dua ribu dua puluh, edisi khusus ulang tahun kemerdekaan RI ke tujuh puluh lima" },
  13: { nominal: 100000, emission: "Emisi 2016", spokenEmission: "Emisi tahun dua ribu enam belas" },
  14: { nominal: 100000, emission: "Emisi 2022", spokenEmission: "Emisi tahun dua ribu dua puluh dua" },
  15: {
    isCard: true,
    nominal: 0,
    holderName: "Ahmad Hidayat",
    cardId: "RP-DIS-0024",
    emission: "Kartu Cashless Inklusif",
    vibratePattern: [180, 80, 180, 80, 280]
  }
};

const PRESET_ITEMS = [
  { name: "Input Tagihan Bebas / Manual", price: 15000 },
  { name: "Paket Makan Siang & Minum", price: 18000 },
  { name: "Belanja Warung / Sembako Mini", price: 25000 },
  { name: "Alat Tulis & Buku Catatan", price: 12000 },
  { name: "Transportasi / Ojek Lokal", price: 10000 }
];

let currentFeature = "DETEKSI"; // 'DETEKSI' | 'SALDO' | 'KASIR'
let autoVoiceEnabled = true;
let activeTargets = {};
let recordedSaldoList = [];
let virtualTotal = 0;
let currentSelection = null;
let visualTab = "info";
let lastSpokenKey = "";
let lastSpokenTime = 0;
let isCameraRunning = false;

// STATE KARTU CASHLESS DISABILITAS (TANPA PIN + LIMIT HARIAN AMAN)
let cashlessBalance = parseInt(localStorage.getItem("rp_cashless_balance") || "50000", 10);
let dailyLimitRemaining = parseInt(localStorage.getItem("rp_daily_limit") || "50000", 10);

function saveCashlessState() {
  localStorage.setItem("rp_cashless_balance", String(cashlessBalance));
  localStorage.setItem("rp_daily_limit", String(dailyLimitRemaining));
}

function speakWalletBalance() {
  triggerVibration([150, 80, 150]);
  speakText(`Saldo kartu cashless Anda saat ini adalah ${formatRupiah(cashlessBalance)}. Sisa batas transaksi tanpa PIN hari ini ${formatRupiah(dailyLimitRemaining)}.`);
}

function toggleAutoVoice() {
  autoVoiceEnabled = document.getElementById("chk-auto-voice").checked;
  updateVoiceButtonUI();
}

function toggleAutoVoiceFromHud() {
  autoVoiceEnabled = !autoVoiceEnabled;
  document.getElementById("chk-auto-voice").checked = autoVoiceEnabled;
  updateVoiceButtonUI();
  if (!autoVoiceEnabled) stopAudio();
}

function updateVoiceButtonUI() {
  const btn = document.getElementById("btn-hud-voice");
  if (!btn) return;
  if (autoVoiceEnabled) {
    btn.textContent = "🔊 Auto";
    btn.classList.remove("muted");
  } else {
    btn.textContent = "🔇 Bisu";
    btn.classList.add("muted");
  }
}

// KONTROL KAMERA MINDAR AMAN (BARU MENYALA SAAT TOMBOL FITUR DITEKAN)
async function startARCameraSafely() {
  const banner = document.getElementById("missing-target-banner");
  try {
    const res = await fetch("./assets/targets/targets.mind", { method: "HEAD" });
    if (!res.ok) {
      banner.classList.remove("hidden");
      return;
    }
    banner.classList.add("hidden");
  } catch (e) {
    banner.classList.remove("hidden");
    return;
  }

  const sceneEl = document.getElementById("ar-scene");
  if (!sceneEl) return;

  const startSystem = () => {
    const arSystem = sceneEl.systems["mindar-image-system"];
    if (arSystem && !isCameraRunning) {
      try {
        arSystem.start();
        isCameraRunning = true;
      } catch (err) {
        console.warn("Gagal memulai kamera AR:", err);
        banner.classList.remove("hidden");
      }
    }
  };

  if (sceneEl.hasLoaded) {
    startSystem();
  } else {
    sceneEl.addEventListener("loaded", startSystem, { once: true });
  }
}

function stopARCameraSafely() {
  const sceneEl = document.getElementById("ar-scene");
  if (!sceneEl) return;
  const arSystem = sceneEl.systems["mindar-image-system"];
  if (arSystem && isCameraRunning) {
    try {
      arSystem.stop();
      isCameraRunning = false;
    } catch (err) {
      console.warn("Gagal menghentikan kamera AR:", err);
    }
  }
}

function openFeature(featureName) {
  currentFeature = featureName;
  document.getElementById("menu-screen").classList.add("hidden");
  document.getElementById("hud").classList.remove("hidden");
  updateVoiceButtonUI();

  document.getElementById("panel-saldo").classList.add("hidden");
  document.getElementById("panel-kasir").classList.add("hidden");
  document.getElementById("btn-add-saldo").classList.add("hidden");
  document.getElementById("btn-pay-from-card-panel").classList.add("hidden");

  const titleEl = document.getElementById("active-feature-title");
  const guideEl = document.getElementById("guide-instruction");

  if (featureName === "DETEKSI") {
    titleEl.textContent = "🔍 Deteksi Uang & Kartu";
    guideEl.innerHTML = "Arahkan kamera ke Uang Rupiah atau Kartu Cashless<br><small>Otomatis membacakan nominal uang atau sisa saldo kartu</small>";
  } else if (featureName === "SALDO") {
    titleEl.textContent = "🧮 Hitung Tunai & Top-Up";
    document.getElementById("panel-saldo").classList.remove("hidden");
    document.getElementById("btn-add-saldo").classList.remove("hidden");
    guideEl.innerHTML = "Scan uang tunai lalu tekan <b>➕ Tambah Tunai</b> atau <b>💳 Top-Up ke Kartu</b>";
  } else if (featureName === "KASIR") {
    titleEl.textContent = "💳 Kasir Tunai & Scan Kartu";
    document.getElementById("panel-kasir").classList.remove("hidden");
    populateShopItems();
    guideEl.innerHTML = "Scan uang tunai atau arahkan <b>Kartu Cashless</b> ke kamera (Tanpa PIN)";
  }

  updateHUD();
  startARCameraSafely();
}

function backToMenu() {
  stopAudio();
  stopARCameraSafely();
  activeTargets = {};
  currentSelection = null;
  document.getElementById("hud").classList.add("hidden");
  document.getElementById("menu-screen").classList.remove("hidden");
  updateHUD();
}

function populateShopItems() {
  const select = document.getElementById("item-select");
  select.innerHTML = "";
  PRESET_ITEMS.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item.price;
    opt.textContent = `${item.name} (${formatRupiah(item.price)})`;
    select.appendChild(opt);
  });
  updateKasirCalculation();
}

function onSelectPresetItem() {
  const select = document.getElementById("item-select");
  document.getElementById("custom-price-input").value = select.value;
  updateKasirCalculation();
}

function recordCurrentToSaldo() {
  if (!currentSelection || currentSelection.isCard) return;
  recordedSaldoList.push({
    nominal: currentSelection.nominal,
    emission: currentSelection.emission
  });
  triggerVibration([100]);
  if (autoVoiceEnabled) {
    speakText(`Ditambahkan ${formatRupiah(currentSelection.nominal)}. Total uang tunai ${formatRupiah(getTotalSaldo())}`);
  }
  updateHUD();
}

// Konversi hasil hitung uang tunai menjadi saldo Kartu Cashless Disabilitas
function topUpCashlessFromTunai() {
  const amount = getTotalSaldo();
  if (amount <= 0) {
    speakText("Belum ada uang tunai yang dihitung. Silakan scan uang terlebih dahulu.");
    return;
  }
  cashlessBalance += amount;
  saveCashlessState();
  recordedSaldoList = [];
  virtualTotal = 0;
  triggerVibration([200, 100, 300]);
  speakText(`Top up berhasil sebesar ${formatRupiah(amount)}. Saldo kartu cashless Anda sekarang ${formatRupiah(cashlessBalance)}.`);
  updateHUD();
}

// Pembayaran Cashless Tanpa PIN dengan Konfirmasi Suara & Limit Harian Aman
function payWithCashlessCard() {
  const priceInput = document.getElementById("custom-price-input");
  const price = parseInt(priceInput ? priceInput.value : "0", 10) || 0;

  if (price <= 0) {
    speakText("Masukkan nominal tagihan terlebih dahulu.");
    return;
  }
  if (price > cashlessBalance) {
    triggerVibration([400, 100, 400]);
    speakText(`Maaf, saldo kartu cashless tidak mencukupi. Tagihan ${formatRupiah(price)}, saldo Anda ${formatRupiah(cashlessBalance)}.`);
    return;
  }
  if (price > dailyLimitRemaining) {
    triggerVibration([400, 100, 400]);
    speakText(`Transaksi melebihi batas harian tanpa PIN sebesar ${formatRupiah(dailyLimitRemaining)}. Silakan minta bantuan pendamping.`);
    return;
  }

  cashlessBalance -= price;
  dailyLimitRemaining -= price;
  saveCashlessState();
  triggerVibration([150, 80, 150, 80, 250]);
  speakText(`Pembayaran cashless sebesar ${formatRupiah(price)} berhasil tanpa PIN. Sisa saldo kartu Anda ${formatRupiah(cashlessBalance)}.`);
  updateHUD();
}

// Simulasi saat Kartu Cashless berhasil dipindai kamera
function simulateCardScan() {
  currentSelection = TARGET_MAP[15];
  triggerVibration(TARGET_MAP[15].vibratePattern);
  updateHUD();
  handleCardScannedVoice();
}

function handleCardScannedVoice() {
  const card = TARGET_MAP[15];
  if (currentFeature === "KASIR") {
    const priceInput = document.getElementById("custom-price-input");
    const price = parseInt(priceInput ? priceInput.value : "0", 10) || 0;
    speakText(`Kartu Cashless milik ${card.holderName} terdeteksi. Saldo Anda ${formatRupiah(cashlessBalance)}. Tagihan belanja ${formatRupiah(price)}. Tekan Konfirmasi Bayar untuk membayar tanpa PIN.`);
  } else {
    speakText(`Kartu Cashless Disabilitas milik ${card.holderName} terdeteksi. Saldo kartu saat ini ${formatRupiah(cashlessBalance)}.`);
  }
}

function resetSaldo() {
  recordedSaldoList = [];
  virtualTotal = 0;
  if (currentSelection && !currentSelection.isCard) {
    currentSelection = null;
  }
  updateHUD();
}

function addVirtualMoney(amount) {
  virtualTotal += amount;
  currentSelection = {
    nominal: amount,
    emission: "Simulasi Virtual",
    spokenEmission: "Simulasi virtual"
  };
  updateHUD();
  if (autoVoiceEnabled) playCurrentAudio(true);
}

document.addEventListener("DOMContentLoaded", () => {
  updateHUD();

  const sceneEl = document.getElementById("ar-scene");
  if (sceneEl) {
    sceneEl.addEventListener("arError", () => {
      document.getElementById("missing-target-banner").classList.remove("hidden");
    });
  }

  Object.keys(TARGET_MAP).forEach((idxStr) => {
    const idx = parseInt(idxStr, 10);
    const targetEl = document.getElementById(`target-${idx}`);
    if (!targetEl) return;

    targetEl.addEventListener("targetFound", () => {
      activeTargets[idx] = TARGET_MAP[idx];
      currentSelection = TARGET_MAP[idx];
      visualTab = "info";
      updateHUD();

      const speakKey = `${idx}-${currentFeature}`;
      const now = Date.now();

      // JIKA TARGET YANG TERDETEKSI ADALAH KARTU CASHLESS (INDEX 15)
      if (currentSelection.isCard) {
        if (autoVoiceEnabled) {
          triggerVibration(currentSelection.vibratePattern);
        }
        if (autoVoiceEnabled && (speakKey !== lastSpokenKey || now - lastSpokenTime > 4000)) {
          lastSpokenKey = speakKey;
          lastSpokenTime = now;
          handleCardScannedVoice();
        }
        return;
      }

      // JIKA TARGET YANG TERDETEKSI ADALAH UANG KERTAS RUPIAH (INDEX 0..14)
      const info = RUPIAH_BY_NOMINAL[currentSelection.nominal];
      if (info && autoVoiceEnabled) {
        triggerVibration(info.vibratePattern);
      }

      if (autoVoiceEnabled && (speakKey !== lastSpokenKey || now - lastSpokenTime > 4000)) {
        lastSpokenKey = speakKey;
        lastSpokenTime = now;
        playCurrentAudio(true);
      }
    });

    targetEl.addEventListener("targetLost", () => {
      delete activeTargets[idx];
      const remainingKeys = Object.keys(activeTargets);
      if (remainingKeys.length > 0) {
        currentSelection = activeTargets[remainingKeys[remainingKeys.length - 1]];
      } else if (virtualTotal === 0) {
        currentSelection = null;
      }
      updateHUD();
    });
  });
});

function getCameraLiveSum() {
  let sum = 0;
  Object.keys(activeTargets).forEach((k) => {
    if (!activeTargets[k].isCard) {
      sum += activeTargets[k].nominal;
    }
  });
  return sum;
}

function getTotalSaldo() {
  const recordedSum = recordedSaldoList.reduce((acc, item) => acc + item.nominal, 0);
  return recordedSum + getCameraLiveSum() + virtualTotal;
}

function updateHUD() {
  const liveSum = getCameraLiveSum();
  const totalTunai = getTotalSaldo();

  // Perbarui semua indikator saldo kartu cashless
  const homeWalletEl = document.getElementById("home-wallet-balance");
  if (homeWalletEl) homeWalletEl.textContent = formatRupiah(cashlessBalance);

  const saldoCardMini = document.getElementById("saldo-card-mini");
  if (saldoCardMini) saldoCardMini.textContent = formatRupiah(cashlessBalance);

  const kasirCardBal = document.getElementById("kasir-card-balance");
  if (kasirCardBal) kasirCardBal.textContent = formatRupiah(cashlessBalance);

  const limitEl = document.getElementById("daily-limit-left");
  if (limitEl) limitEl.textContent = formatRupiah(dailyLimitRemaining);

  // Sorot kotak pembayaran cashless di Kasir jika kartu sedang dipindai kamera
  const cashlessBox = document.getElementById("cashless-box");
  if (cashlessBox) {
    cashlessBox.classList.toggle("card-scanned-active", Boolean(currentSelection && currentSelection.isCard));
  }

  // Perbarui indikator hitung tunai
  document.getElementById("camera-live-sum").textContent = formatRupiah(liveSum);
  document.getElementById("saldo-total-display").textContent = formatRupiah(totalTunai);

  const historyEl = document.getElementById("saldo-history");
  if (recordedSaldoList.length === 0) {
    historyEl.innerHTML = `<small>Arahkan uang ke kamera, lalu tekan <b>"➕ Tambah Tunai"</b> atau <b>"💳 Top-Up ke Kartu"</b>.</small>`;
  } else {
    historyEl.innerHTML = recordedSaldoList
      .map((item, i) => `<span class="history-chip">#${i + 1}: ${formatRupiah(item.nominal)} (${item.emission})</span>`)
      .join("");
  }

  updateKasirCalculation();

  const guideEl = document.getElementById("scan-guide");
  const panelEl = document.getElementById("info-panel");

  if (currentSelection === null) {
    guideEl.classList.remove("hidden");
    panelEl.classList.add("hidden");
  } else {
    guideEl.classList.add("hidden");
    panelEl.classList.remove("hidden");
    renderSelectionInfo(currentSelection);
  }
}

function updateKasirCalculation() {
  const priceInput = document.getElementById("custom-price-input");
  const price = parseInt(priceInput ? priceInput.value : "0", 10) || 0;
  const paid = getTotalSaldo();
  document.getElementById("item-price").textContent = formatRupiah(price);
  document.getElementById("kasir-paid").textContent = formatRupiah(paid);

  const statusEl = document.getElementById("kasir-status");
  const diff = paid - price;

  if (diff < 0) {
    statusEl.className = "status-kurang";
    statusEl.textContent = `Kurang ${formatRupiah(Math.abs(diff))}`;
  } else if (diff === 0) {
    statusEl.className = "status-pas";
    statusEl.textContent = "Tunai Pas! ✅";
  } else {
    statusEl.className = "status-kembali";
    statusEl.textContent = `Kembali: ${formatRupiah(diff)} 💰`;
  }
}

function renderSelectionInfo(sel) {
  if (!sel) return;

  const tagEl = document.getElementById("card-tag");
  const emissionEl = document.getElementById("emission-tag");
  const heroEl = document.getElementById("hero-name");
  const descEl = document.getElementById("edu-desc");
  const moneyActions = document.getElementById("money-action-row");
  const btnAddSaldo = document.getElementById("btn-add-saldo");
  const btnPayPanel = document.getElementById("btn-pay-from-card-panel");

  // TAMPILAN KHUSUS JIKA YANG TERDETEKSI ADALAH KARTU CASHLESS
  if (sel.isCard) {
    tagEl.textContent = `Saldo: ${formatRupiah(cashlessBalance)}`;
    tagEl.classList.remove("tag-special");
    tagEl.classList.add("tag-card-badge");

    emissionEl.textContent = `ID: ${sel.cardId}`;
    heroEl.textContent = `💳 ${sel.holderName} (Kartu Cashless)`;
    descEl.textContent = `Kartu Transaksi Inklusif terdeteksi! Sisa limit transaksi tanpa PIN hari ini: ${formatRupiah(dailyLimitRemaining)}.`;

    moneyActions.classList.add("hidden");
    btnAddSaldo.classList.add("hidden");
    if (currentFeature === "KASIR") {
      btnPayPanel.classList.remove("hidden");
    } else {
      btnPayPanel.classList.add("hidden");
    }
    return;
  }

  // TAMPILAN JIKA YANG TERDETEKSI ADALAH UANG KERTAS RUPIAH
  tagEl.classList.remove("tag-card-badge");
  moneyActions.classList.remove("hidden");
  btnPayPanel.classList.add("hidden");
  if (currentFeature === "SALDO") {
    btnAddSaldo.classList.remove("hidden");
  } else {
    btnAddSaldo.classList.add("hidden");
  }

  const item = RUPIAH_BY_NOMINAL[sel.nominal];
  if (!item) return;

  tagEl.textContent = item.label;
  tagEl.classList.toggle("tag-special", item.special);

  emissionEl.textContent = sel.emission;
  heroEl.textContent = item.hero;

  if (visualTab === "auth") {
    descEl.textContent = "🛡️ Ciri Keaslian (3D): " + item.auth3D;
  } else if (visualTab === "exchange") {
    descEl.textContent = "🔄 Pecahan Setara: " + item.exchange;
  } else {
    descEl.textContent = `(${sel.emission}) ` + item.profileDesc;
  }
}

function toggleVisualMode(tab) {
  visualTab = tab;
  if (currentSelection !== null) renderSelectionInfo(currentSelection);
}

function playCurrentAudio(autoMode = false) {
  if (!currentSelection) return;

  if (currentSelection.isCard) {
    handleCardScannedVoice();
    return;
  }

  const item = RUPIAH_BY_NOMINAL[currentSelection.nominal];
  if (!item) return;

  if (currentFeature === "SALDO" && autoMode) {
    speakText(`Terdeteksi ${item.spokenNominal}, ${currentSelection.spokenEmission}.`);
    return;
  }

  const fullSpeech = `Uang ${item.spokenNominal}, ${currentSelection.spokenEmission}. ${item.profileDesc}`;
  speakText(fullSpeech);
}

function speakText(text) {
  stopAudio();
  if ("speechSynthesis" in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "id-ID";
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
  }
}

function stopAudio() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function triggerVibration(pattern) {
  if ("vibrate" in navigator && Array.isArray(pattern)) {
    navigator.vibrate(pattern);
  }
}

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
