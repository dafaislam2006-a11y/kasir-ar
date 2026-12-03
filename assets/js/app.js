// RupiahPintar AR v9 — Main AR Application Logic

let arSystem = null;
let currentMode = 1;
let lastSpokenTime = 0;
const SPEAK_DELAY = 4000;
let tunaiTerkumpul = 0;
let tagihanBelanja = 0;
let tunaiUntukBayar = 0;
let activeTargetIndex = -1;

function getMode() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('mode') || '1');
}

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

function getar(pola) {
  if (navigator.vibrate) navigator.vibrate(pola);
}

function fmt(val) {
  return 'Rp' + val.toLocaleString('id-ID');
}

function tampilkanPanel(html) {
  const panel = document.getElementById('info-panel');
  if (panel) { panel.innerHTML = html; panel.classList.add('aktif'); }
}

function sembunyikanPanel() {
  const panel = document.getElementById('info-panel');
  if (panel) { panel.classList.remove('aktif'); panel.innerHTML = ''; }
}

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
    const sub = isCard ? CARD_DATA.nama : (data ? `Emisi ${data.emisi}` : '');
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
      const el = document.getElementById(`target-${i}`);
      if (!el) continue;
      const idx = i;
      el.addEventListener('targetFound', () => handleTargetFound(idx));
      el.addEventListener('targetLost', () => handleTargetLost(idx));
    }
  });
}

function handleTargetFound(idx) {
  activeTargetIndex = idx;
  if (idx === 15) { handleKartu(); }
  else {
    const data = CURRENCY_DATA[idx];
    if (!data) return;
    getar(data.vibrate);
    if (currentMode === 1) handleMode1Uang(data);
    else if (currentMode === 2) handleMode2Uang(data);
    else if (currentMode === 3) handleMode3Uang(data);
  }
}

function handleTargetLost(idx) {
  if (idx === activeTargetIndex) { activeTargetIndex = -1; sembunyikanPanel(); }
}

function handleMode1Uang(data) {
  bicara(`${data.label} Emisi ${data.emisi}. Pahlawan ${data.pahlawan}.`);
  tampilkanPanel(`
    <div class="panel-uang" style="border-left: 4px solid ${data.warna}">
      <div class="panel-nominal">${data.label}</div>
      <div class="panel-sub">Emisi ${data.emisi} · ${data.pahlawan}</div>
      <p class="panel-desc">${data.deskripsi}</p>
      <div class="panel-setara">🔄 ${data.setara.join(' · ')}</div>
      <div class="panel-aksi"><button class="btn-keaslian" onclick="tampilkanKeaslian(CURRENCY_DATA[${data.index}])">🔍 Ciri Keaslian</button></div>
    </div>`);
}

function handleMode2Uang(data) {
  tunaiTerkumpul += data.nominal;
  getar(data.vibrate);
  bicara(`Ditambahkan ${data.label}. Total tunai ${fmt(tunaiTerkumpul)}`);
  updateMode2Panel();
}

function updateMode2Panel() {
  const panel = document.getElementById('mode2-info');
  if (panel) panel.innerHTML = `<span class="total-label">Total Tunai:</span> <span class="total-val">${fmt(tunaiTerkumpul)}</span>`;
}

function tambahTunaiManual() {
  const val = prompt('Masukkan nominal tunai (angka):');
  const num = parseInt(val);
  if (!isNaN(num) && num > 0) {
    tunaiTerkumpul += num;
    bicara(`Ditambahkan ${fmt(num)}. Total ${fmt(tunaiTerkumpul)}`);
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
  tunaiTerkumpul = 0;
  updateMode2Panel();
  bicara('Total tunai direset.');
}

function handleMode3Uang(data) {
  tunaiUntukBayar += data.nominal;
  getar(data.vibrate);
  bicara(`${data.label} dipindai.`);
  updateMode3Panel();
}

function updateMode3Panel() {
  const panel = document.getElementById('mode3-info');
  if (!panel) return;
  if (tagihanBelanja <= 0) { panel.innerHTML = `<p>Masukkan tagihan belanja terlebih dahulu.</p>`; return; }
  const selisih = tunaiUntukBayar - tagihanBelanja;
  let status = '';
  if (selisih < 0) { status = `<span class="status-kurang">⚠️ Kurang ${fmt(Math.abs(selisih))}</span>`; bicara(`Uang kurang ${fmt(Math.abs(selisih))}`);
  } else if (selisih === 0) { status = `<span class="status-pas">✅ Pas!</span>`; bicara('Uang pas!');
  } else { status = `<span class="status-lebih">💚 Kembalian ${fmt(selisih)}</span>`; bicara(`Kembalian ${fmt(selisih)}`); }
  panel.innerHTML = `<div>Tagihan: <strong>${fmt(tagihanBelanja)}</strong></div><div>Tunai: <strong>${fmt(tunaiUntukBayar)}</strong></div><div class="status-row">${status}</div>`;
}

function setTagihan() {
  const val = prompt('Masukkan nominal tagihan belanja:');
  const num = parseInt(val);
  if (!isNaN(num) && num > 0) { tagihanBelanja = num; tunaiUntukBayar = 0; updateMode3Panel(); bicara(`Tagihan ${fmt(num)} ditetapkan. Silakan scan uang.`); }
}

function resetKasir() {
  tagihanBelanja = 0; tunaiUntukBayar = 0; updateMode3Panel(); bicara('Kasir direset.');
}

function handleKartu() {
  const saldo = Wallet.getSaldo();
  getar(CARD_DATA.vibrate);
  if (currentMode === 1) {
    bicara(`Kartu ${CARD_DATA.nama}. Saldo ${fmt(saldo)}.`);
    tampilkanPanel(`<div class="panel-kartu"><div class="panel-nominal" style="color:${CARD_DATA.warna}">💳 ${CARD_DATA.jenis}</div><div class="panel-sub">${CARD_DATA.nama} · ${CARD_DATA.id}</div><div class="saldo-besar">${fmt(saldo)}</div><div class="batas-info">Batas harian: ${fmt(CARD_DATA.batasTransaksiHarian)} · Terpakai hari ini: ${fmt(Wallet.getTransaksiHariIni())}</div></div>`);
  } else if (currentMode === 2) {
    bicara(`Kartu terdeteksi. Saldo: ${fmt(saldo)}.`);
    updateSaldoDisplay();
  } else if (currentMode === 3) {
    if (tagihanBelanja <= 0) { bicara('Masukkan tagihan terlebih dahulu.'); return; }
    const hasil = Wallet.bayar(tagihanBelanja);
    bicara(hasil.pesan);
    alert(hasil.pesan);
    if (hasil.ok) { getar([100, 50, 100]); updateSaldoDisplay(); tagihanBelanja = 0; tunaiUntukBayar = 0; updateMode3Panel(); }
  }
}

function updateSaldoDisplay() {
  const el = document.getElementById('saldo-display');
  if (el) el.textContent = fmt(Wallet.getSaldo());
}

async function inisialisasiAR() {
  currentMode = getMode();
  document.getElementById('mode-label').textContent = ['', 'Pendeteksi Uang & Kartu', 'Hitung Tunai & Top-Up', 'Kasir & Scan Kartu'][currentMode] || '';
  const sceneEl = document.querySelector('a-scene');
  if (!sceneEl) return;
  arSystem = sceneEl.systems['mindar-image-system'];
  try {
    const res = await fetch('assets/targets/targets.mind', { method: 'HEAD' });
    if (!res.ok) throw new Error('File tidak ditemukan');
  } catch {
    tampilkanError('File targets.mind belum tersedia. Silakan compile terlebih dahulu menggunakan MindAR Compiler, lalu letakkan di folder assets/targets/');
    return;
  }
  bangunARScene();
  updateSaldoDisplay();
  setTimeout(() => { if (arSystem) arSystem.start(); }, 500);
}

function tampilkanError(pesan) {
  const el = document.getElementById('error-banner');
  if (el) { el.textContent = '⚠️ ' + pesan; el.style.display = 'block'; }
}

function kembaliMenu() {
  if (arSystem) { try { arSystem.stop(); } catch (e) {} }
  if (window.speechSynthesis) speechSynthesis.cancel();
  window.location.href = 'index.html';
}

window.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('ar-scene')) {
    document.querySelector('a-scene').addEventListener('loaded', inisialisasiAR);
  }
});