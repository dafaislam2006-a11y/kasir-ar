// RupiahPintar AR v9fix — Main AR Logic (mobile-fixed)

let arSystem = null;
let currentMode = 1;
let lastSpokenTime = 0;
const SPEAK_DELAY = 4000;
let tunaiTerkumpul = 0;
let tagihanBelanja = 0;
let tunaiUntukBayar = 0;
let activeTargetIndex = -1;
let modeSimulasi = false;

// --- URL param mode ---
function getMode() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('mode') || '1');
}

// --- TTS ---
function bicara(teks) {
  const now = Date.now();
  if (now - lastSpokenTime < SPEAK_DELAY) return;
  lastSpokenTime = now;
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(teks);
  utt.lang = 'id-ID';
  utt.rate = 0.9;
  speechSynthesis.speak(utt);
}

// --- Vibration ---
function getar(pola) {
  try { if (navigator.vibrate) navigator.vibrate(pola); } catch(e) {}
}

// --- Format rupiah ---
function fmt(val) {
  return 'Rp' + val.toLocaleString('id-ID');
}

// --- Panel info ---
function tampilkanPanel(html) {
  const panel = document.getElementById('info-panel');
  if (panel) { panel.innerHTML = html; panel.classList.add('aktif'); }
}

function sembunyikanPanel() {
  const panel = document.getElementById('info-panel');
  if (panel) { panel.classList.remove('aktif'); panel.innerHTML = ''; }
}

// --- Keaslian overlay ---
function tampilkanKeaslian(data) {
  const html = `
    <div class="keaslian-panel">
      <h3>🔍 Ciri Keaslian ${data.label}</h3>
      <div class="k-item"><span class="k-label">👁 Dilihat</span><p>${data.keaslian.dilihat}</p></div>
      <div class="k-item"><span class="k-label">✋ Diraba</span><p>${data.keaslian.diraba}</p></div>
      <div class="k-item"><span class="k-label">💡 Diterawang</span><p>${data.keaslian.diterawang}</p></div>
      <div class="k-item"><span class="k-label">🔄 Setara</span><p>${data.setara.join(' · ')}</p></div>
      <button class="btn-tutup" onclick="sembunyikanKeaslian()">✕ Tutup</button>
    </div>`;
  document.getElementById('keaslian-overlay').innerHTML = html;
  document.getElementById('keaslian-overlay').style.display = 'flex';
}

function sembunyikanKeaslian() {
  document.getElementById('keaslian-overlay').style.display = 'none';
}

// --- AR Scene builder ---
function bangunARScene() {
  const sceneEl = document.getElementById('ar-scene');
  if (!sceneEl) return;
  const totalTargets = 16;
  let entitiesHTML = '';
  for (let i = 0; i < totalTargets; i++) {
    const data = i < 15 ? CURRENCY_DATA[i] : null;
    const isCard = i === 15;
    const color = isCard ? CARD_DATA.warna : (data ? data.warna : '#888');
    const label = isCard ? 'KARTU CASHLESS' : (data ? data.label : '');
    const sub = isCard ? CARD_DATA.nama : (data ? 'Emisi ' + data.emisi : '');
    entitiesHTML += `
      <a-entity mindar-image-target="targetIndex: ${i}" id="target-${i}">
        <a-plane color="${color}" width="1" height="0.6" position="0 0 0" opacity="0.85">
          <a-text value="${label}" align="center" color="white" width="1.8" position="0 0.1 0.01" font="sourcecodepro"></a-text>
          <a-text value="${sub}" align="center" color="rgba(255,255,255,0.8)" width="1.4" position="0 -0.1 0.01" font="sourcecodepro"></a-text>
        </a-plane>
      </a-entity>`;
  }
  sceneEl.innerHTML = `<a-camera position="0 0 0" look-controls="enabled: false"></a-camera>${entitiesHTML}`;
  sceneEl.addEventListener('loaded', () => {
    for (let i = 0; i < totalTargets; i++) {
      const el = document.getElementById('target-' + i);
      if (!el) continue;
      const idx = i;
      el.addEventListener('targetFound', () => handleTargetFound(idx));
      el.addEventListener('targetLost', () => handleTargetLost(idx));
    }
  });
}

// --- Target handlers ---
function handleTargetFound(idx) {
  activeTargetIndex = idx;
  const scanGuide = document.getElementById('scan-guide');
  if (scanGuide) scanGuide.style.display = 'none';
  if (idx === 15) {
    handleKartu();
  } else {
    const data = CURRENCY_DATA[idx];
    if (!data) return;
    getar(data.vibrate);
    if (currentMode === 1) handleMode1Uang(data);
    else if (currentMode === 2) handleMode2Uang(data);
    else if (currentMode === 3) handleMode3Uang(data);
  }
}

function handleTargetLost(idx) {
  if (idx === activeTargetIndex) {
    activeTargetIndex = -1;
    sembunyikanPanel();
    setTimeout(() => {
      if (activeTargetIndex === -1) {
        const sg = document.getElementById('scan-guide');
        if (sg) sg.style.display = 'flex';
      }
    }, 500);
  }
}

// --- Mode 1: Pendeteksi ---
function handleMode1Uang(data) {
  bicara(data.label + ' Emisi ' + data.emisi + '. Pahlawan ' + data.pahlawan + '.');
  tampilkanPanel(`
    <div class="panel-uang" style="border-left: 4px solid ${data.warna}; padding-left: 12px;">
      <div class="panel-nominal">${data.label}</div>
      <div class="panel-sub">Emisi ${data.emisi} · ${data.pahlawan}</div>
      <p class="panel-desc">${data.deskripsi}</p>
      <div class="panel-setara">🔄 ${data.setara.join(' · ')}</div>
      <div class="panel-aksi">
        <button class="btn-keaslian" onclick="tampilkanKeaslian(CURRENCY_DATA[${data.index}])">🔍 Ciri Keaslian</button>
      </div>
    </div>`);
}

// --- Mode 2: Hitung Tunai ---
function handleMode2Uang(data) {
  tunaiTerkumpul += data.nominal;
  getar(data.vibrate);
  bicara('Ditambahkan ' + data.label + '. Total tunai ' + fmt(tunaiTerkumpul));
  updateMode2Panel();
}

function updateMode2Panel() {
  const el = document.getElementById('total-tunai-val');
  if (el) el.textContent = fmt(tunaiTerkumpul);
}

function tambahTunaiManual() {
  const val = prompt('Masukkan nominal tunai (angka):');
  const num = parseInt(val);
  if (!isNaN(num) && num > 0) {
    tunaiTerkumpul += num;
    bicara('Ditambahkan ' + fmt(num) + '. Total ' + fmt(tunaiTerkumpul));
    updateMode2Panel();
  }
}

function topUpKeKartu() {
  if (tunaiTerkumpul <= 0) { alert('Belum ada tunai yang terkumpul.'); return; }
  const hasil = Wallet.topUp(tunaiTerkumpul);
  bicara(hasil.pesan);
  getar([200, 100, 200, 100, 200]);
  alert(hasil.pesan);
  if (hasil.ok) { tunaiTerkumpul = 0; updateMode2Panel(); updateSaldoDisplay(); }
}

function resetTunai() {
  tunaiTerkumpul = 0; updateMode2Panel(); bicara('Total tunai direset.');
}

// --- Mode 3: Kasir ---
function handleMode3Uang(data) {
  tunaiUntukBayar += data.nominal;
  getar(data.vibrate);
  bicara(data.label + ' dipindai.');
  updateMode3Panel();
}

function updateMode3Panel() {
  const panel = document.getElementById('mode3-info');
  if (!panel) return;
  if (tagihanBelanja <= 0) { panel.innerHTML = '<p style="color:rgba(255,255,255,0.65);font-size:0.8rem">Tekan "Atur Tagihan" lalu scan uang atau kartu</p>'; return; }
  const selisih = tunaiUntukBayar - tagihanBelanja;
  let status = '';
  if (selisih < 0) {
    status = '<span class="status-kurang">⚠️ Kurang ' + fmt(Math.abs(selisih)) + '</span>';
    bicara('Uang kurang ' + fmt(Math.abs(selisih)));
  } else if (selisih === 0) {
    status = '<span class="status-pas">✅ Pas!</span>';
    bicara('Uang pas!');
  } else {
    status = '<span class="status-lebih">💚 Kembalian ' + fmt(selisih) + '</span>';
    bicara('Kembalian ' + fmt(selisih));
  }
  panel.innerHTML =
    '<div>Tagihan: <strong>' + fmt(tagihanBelanja) + '</strong></div>' +
    '<div>Tunai: <strong>' + fmt(tunaiUntukBayar) + '</strong></div>' +
    '<div class="status-row">' + status + '</div>';
}

function setTagihan() {
  const val = prompt('Masukkan nominal tagihan belanja:');
  const num = parseInt(val);
  if (!isNaN(num) && num > 0) {
    tagihanBelanja = num; tunaiUntukBayar = 0;
    updateMode3Panel();
    bicara('Tagihan ' + fmt(num) + ' ditetapkan. Silakan scan uang.');
  }
}

function resetKasir() {
  tagihanBelanja = 0; tunaiUntukBayar = 0;
  updateMode3Panel(); bicara('Kasir direset.');
}

// --- Kartu Cashless ---
function handleKartu() {
  const saldo = Wallet.getSaldo();
  getar(CARD_DATA.vibrate);
  if (currentMode === 1) {
    bicara('Kartu ' + CARD_DATA.nama + '. Saldo ' + fmt(saldo) + '.');
    tampilkanPanel(`
      <div class="panel-kartu">
        <div class="panel-nominal" style="color:${CARD_DATA.warna}">💳 ${CARD_DATA.jenis}</div>
        <div class="panel-sub">${CARD_DATA.nama} · ${CARD_DATA.id}</div>
        <div class="saldo-besar">${fmt(saldo)}</div>
        <div class="batas-info">Batas harian: ${fmt(CARD_DATA.batasTransaksiHarian)} · Terpakai hari ini: ${fmt(Wallet.getTransaksiHariIni())}</div>
      </div>`);
  } else if (currentMode === 2) {
    bicara('Kartu terdeteksi. Saldo: ' + fmt(saldo) + '.');
    updateSaldoDisplay();
  } else if (currentMode === 3) {
    if (tagihanBelanja <= 0) { bicara('Masukkan tagihan terlebih dahulu.'); return; }
    const hasil = Wallet.bayar(tagihanBelanja);
    bicara(hasil.pesan);
    alert(hasil.pesan);
    if (hasil.ok) {
      getar([100, 50, 100]); updateSaldoDisplay();
      tagihanBelanja = 0; tunaiUntukBayar = 0; updateMode3Panel();
    }
  }
}

function updateSaldoDisplay() {
  const el = document.getElementById('saldo-display');
  if (el) el.textContent = fmt(Wallet.getSaldo());
}

// --- Simulasi (tombol virtual, tanpa kamera) ---
function simulasi(idx) {
  handleTargetFound(idx);
}

function simulasiLost() {
  sembunyikanPanel();
  activeTargetIndex = -1;
}

// --- Aktifkan mode simulasi ---
function aktifkanModeSimulasi() {
  modeSimulasi = true;
  // Sembunyikan cam-screen, scene, scan-guide
  const camScreen = document.getElementById('cam-screen');
  if (camScreen) {
    camScreen.innerHTML = `
      <div class="cam-box">
        <div style="font-size:2.5rem;margin-bottom:12px">📱</div>
        <h2 style="color:#FFD700">Mode Simulasi Aktif</h2>
        <p>File <code>targets.mind</code> belum tersedia.<br>Gunakan tombol nominal di bawah untuk demo semua fitur AR tanpa kamera.</p>
        <button class="btn-cam" onclick="masukSimulasi()">Mulai Simulasi Demo ▶</button>
        <p style="font-size:0.68rem;color:rgba(255,255,255,0.4);margin-top:16px">Compile targets.mind via MindAR Compiler untuk mode AR penuh</p>
      </div>`;
  }
}

function masukSimulasi() {
  const camScreen = document.getElementById('cam-screen');
  if (camScreen) camScreen.style.display = 'none';

  const topbar = document.getElementById('topbar');
  if (topbar) topbar.style.display = 'flex';

  const simPanel = document.getElementById('sim-panel');
  if (simPanel) simPanel.style.display = 'block';

  const mode = getMode();
  if (mode === 2) document.getElementById('ctrl-mode2').style.display = 'block';
  if (mode === 3) document.getElementById('ctrl-mode3').style.display = 'block';

  updateSaldoDisplay();
  bicara('Mode simulasi aktif. Tekan nominal uang untuk demo.');
}

// --- Camera permission + AR start ---
async function mintaIzinKamera() {
  const btnCam = document.getElementById('btn-cam');
  const camErr = document.getElementById('cam-err');
  const camTitle = document.getElementById('cam-title');
  const camDesc = document.getElementById('cam-desc');

  if (btnCam) { btnCam.disabled = true; btnCam.textContent = 'Meminta izin kamera...'; }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    stream.getTracks().forEach(t => t.stop());
    return true;
  } catch (e) {
    if (camErr) {
      camErr.style.display = 'block';
      if (e.name === 'NotAllowedError' || e.name === 'PermissionDeniedError') {
        camErr.innerHTML = '❌ Izin kamera ditolak.<br>Buka Pengaturan Browser → Izin Situs → Kamera → Izinkan, lalu muat ulang halaman.';
      } else if (e.name === 'NotFoundError') {
        camErr.innerHTML = '❌ Kamera tidak ditemukan di perangkat ini.';
      } else {
        camErr.innerHTML = '❌ Gagal akses kamera: ' + e.message;
      }
    }
    if (btnCam) { btnCam.disabled = false; btnCam.textContent = 'Coba Lagi'; }
    if (camTitle) camTitle.textContent = 'Gagal Akses Kamera';
    return false;
  }
}

async function mulaiAR() {
  const izin = await mintaIzinKamera();
  if (!izin) return;

  // Sembunyikan cam-screen, tampilkan loading
  const camScreen = document.getElementById('cam-screen');
  if (camScreen) camScreen.style.display = 'none';

  const loadingOverlay = document.getElementById('loading-overlay');
  const loadingText = document.getElementById('loading-text');
  if (loadingOverlay) loadingOverlay.style.display = 'flex';
  if (loadingText) loadingText.textContent = 'Memuat AR...';

  // Tampilkan a-scene
  const sceneEl = document.getElementById('ar-scene');
  if (sceneEl) sceneEl.style.display = 'block';

  // Build AR scene entities
  bangunARScene();

  // Wait for scene to load then start
  const doStart = () => {
    arSystem = sceneEl.systems['mindar-image-system'];
    if (loadingText) loadingText.textContent = 'Memulai kamera AR...';
    setTimeout(() => {
      if (arSystem) {
        arSystem.start();
        if (loadingOverlay) loadingOverlay.style.display = 'none';
        const topbar = document.getElementById('topbar');
        if (topbar) topbar.style.display = 'flex';
        const scanGuide = document.getElementById('scan-guide');
        if (scanGuide) scanGuide.style.display = 'flex';
        updateSaldoDisplay();
      }
    }, 800);
  };

  if (sceneEl.hasLoaded) {
    doStart();
  } else {
    sceneEl.addEventListener('loaded', doStart, { once: true });
  }
}

// --- Main init ---
async function inisialisasiAR() {
  currentMode = getMode();

  // Check targets.mind
  let adaTargets = false;
  try {
    const res = await fetch('assets/targets/targets.mind', { method: 'HEAD' });
    adaTargets = res.ok;
  } catch (e) {
    adaTargets = false;
  }

  if (!adaTargets) {
    // Mode simulasi
    aktifkanModeSimulasi();
    return;
  }

  // Cek dukungan kamera
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    const camTitle = document.getElementById('cam-title');
    const camDesc = document.getElementById('cam-desc');
    const btnCam = document.getElementById('btn-cam');
    if (camTitle) camTitle.textContent = 'Kamera Tidak Didukung';
    if (camDesc) camDesc.textContent = 'Browser ini tidak mendukung akses kamera. Gunakan Chrome atau Firefox terbaru di HTTPS.';
    if (btnCam) btnCam.style.display = 'none';
    return;
  }

  // Tampilkan cam-screen untuk minta izin (butuh user gesture di mobile)
  // Cam screen sudah ada di HTML, tinggal tampilkan
  const camScreen = document.getElementById('cam-screen');
  if (camScreen) camScreen.style.display = 'flex';
}

// --- Kembali ke menu ---
function kembaliMenu() {
  if (arSystem) { try { arSystem.stop(); } catch (e) {} }
  if (window.speechSynthesis) speechSynthesis.cancel();
  window.location.href = 'index.html';
}
