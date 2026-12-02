/*
 * KASIR — data denominasi dan fungsi bersama.
 *
 * PENTING: urutan array DENOMS = urutan targetIndex di targets.mind.
 * Saat compile marker, unggah gambar dengan urutan yang sama:
 *   0 = Rp 100, 1 = Rp 200, 2 = Rp 500, 3 = Rp 1.000,
 *   4 = Rp 2.000, 5 = Rp 5.000, 6 = Rp 10.000
 */
const DENOMS = [
  {
    nominal: 100, label: "Rp 100", words: "Seratus Rupiah",
    type: "Koin", color: "#7f8c8d", light: "#eef1f1", emoji: "🪙",
    equal: { count: 0, unit: null, text: "Koin paling kecil" },
    buy: { emoji: "🐷", text: "Kumpulkan di celengan" },
  },
  {
    nominal: 200, label: "Rp 200", words: "Dua Ratus Rupiah",
    type: "Koin", color: "#5d6d7e", light: "#eceff2", emoji: "🪙",
    equal: { count: 2, unit: 100, text: "2 koin Rp 100" },
    buy: { emoji: "🐷", text: "Kumpulkan di celengan" },
  },
  {
    nominal: 500, label: "Rp 500", words: "Lima Ratus Rupiah",
    type: "Koin", color: "#b7950b", light: "#fcf3cf", emoji: "🪙",
    equal: { count: 5, unit: 100, text: "5 koin Rp 100" },
    buy: { emoji: "🍬", text: "Permen" },
  },
  {
    nominal: 1000, label: "Rp 1.000", words: "Seribu Rupiah",
    type: "Koin & Kertas", color: "#1e8449", light: "#d5f5e3", emoji: "💵",
    equal: { count: 2, unit: 500, text: "2 koin Rp 500" },
    buy: { emoji: "🍪", text: "Jajanan kecil" },
  },
  {
    nominal: 2000, label: "Rp 2.000", words: "Dua Ribu Rupiah",
    type: "Kertas", color: "#566573", light: "#e5e8e8", emoji: "💵",
    equal: { count: 2, unit: 1000, text: "2 lembar Rp 1.000" },
    buy: { emoji: "🧃", text: "Minuman gelas" },
  },
  {
    nominal: 5000, label: "Rp 5.000", words: "Lima Ribu Rupiah",
    type: "Kertas", color: "#875434", light: "#f6ddcc", emoji: "💵",
    equal: { count: 5, unit: 1000, text: "5 lembar Rp 1.000" },
    buy: { emoji: "🍞", text: "Roti" },
  },
  {
    nominal: 10000, label: "Rp 10.000", words: "Sepuluh Ribu Rupiah",
    type: "Kertas", color: "#7d3c98", light: "#ebdef0", emoji: "💵",
    equal: { count: 2, unit: 5000, text: "2 lembar Rp 5.000" },
    buy: { emoji: "🍱", text: "Nasi kotak" },
  },
];

const KASIR = {
  /* ---------- Pengaturan suara (disimpan di perangkat) ---------- */
  isSoundOn() {
    return localStorage.getItem("kasir-sound") !== "off";
  },
  setSound(on) {
    localStorage.setItem("kasir-sound", on ? "on" : "off");
    if (!on && "speechSynthesis" in window) speechSynthesis.cancel();
  },

  /* ---------- Teks ke suara (Web Speech API, bahasa Indonesia) ---------- */
  _voice: null,
  _pickVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = speechSynthesis.getVoices();
    this._voice =
      voices.find((v) => v.lang === "id-ID") ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("id")) ||
      null;
    return this._voice;
  },
  speak(text, force = false) {
    if (!("speechSynthesis" in window)) return;
    if (!force && !this.isSoundOn()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "id-ID";
    u.rate = 0.85; // sedikit lambat agar mudah diikuti
    u.pitch = 1.1;
    const v = this._voice || this._pickVoice();
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
  sayDenom(d, force = false) {
    this.speak(`Ini uang ${d.words}. ${d.label.replace("Rp", "")} rupiah.`, force);
  },

  /* ---------- Getaran ringan (Android) sebagai umpan balik non-suara ---------- */
  buzz(ms = 120) {
    if (navigator.vibrate) navigator.vibrate(ms);
  },

  /* ---------- Gambar uang bergaya (HTML) ---------- */
  moneyHTML(d, size = "lg") {
    const isCoin = d.type === "Koin";
    const cls = isCoin ? "coin" : "note";
    return `
      <div class="money ${cls} money-${size}" style="--c:${d.color};--l:${d.light}">
        <span class="money-value">${d.label.replace("Rp ", "")}</span>
        <span class="money-cur">RUPIAH</span>
      </div>`;
  },

  /* Ikon kecil berulang untuk "sama dengan ..." */
  equalHTML(d) {
    if (!d.equal.count) {
      return `<div class="equal"><span class="equal-text">${d.equal.text}</span></div>`;
    }
    const unit = DENOMS.find((x) => x.nominal === d.equal.unit);
    let icons = "";
    for (let i = 0; i < d.equal.count; i++) icons += this.moneyHTML(unit, "xs");
    return `
      <div class="equal">
        <span class="equal-sign">=</span>
        <div class="equal-icons">${icons}</div>
        <span class="equal-text">${d.equal.text}</span>
      </div>`;
  },

  /* ---------- Tekstur kanvas untuk overlay AR (rasio kartu 5:7) ---------- */
  cardTexture(d) {
    const W = 600, H = 840;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d");

    const rr = (x, y, w, h, r) => {
      g.beginPath();
      g.moveTo(x + r, y);
      g.arcTo(x + w, y, x + w, y + h, r);
      g.arcTo(x + w, y + h, x, y + h, r);
      g.arcTo(x, y + h, x, y, r);
      g.arcTo(x, y, x + w, y, r);
      g.closePath();
    };

    // Kartu dasar
    rr(10, 10, W - 20, H - 20, 48);
    g.fillStyle = "#ffffff"; g.fill();
    g.lineWidth = 18; g.strokeStyle = d.color; g.stroke();

    // Header
    rr(50, 44, W - 100, 100, 30);
    g.fillStyle = "#1a5276"; g.fill();
    g.fillStyle = "#f4d03f";
    g.font = "900 64px Nunito, system-ui, sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("KASIR", W / 2, 96);

    // Uang bergaya
    const cy = 300;
    if (d.type === "Koin") {
      g.beginPath(); g.arc(W / 2, cy, 120, 0, Math.PI * 2);
      g.fillStyle = d.color; g.fill();
      g.beginPath(); g.arc(W / 2, cy, 98, 0, Math.PI * 2);
      g.fillStyle = d.light; g.fill();
      g.fillStyle = d.color;
      g.font = "900 76px Nunito, system-ui, sans-serif";
      g.fillText(String(d.nominal), W / 2, cy);
    } else {
      rr(W / 2 - 220, cy - 110, 440, 220, 24);
      g.fillStyle = d.color; g.fill();
      rr(W / 2 - 200, cy - 90, 400, 180, 16);
      g.fillStyle = d.light; g.fill();
      g.fillStyle = d.color;
      g.font = "900 84px Nunito, system-ui, sans-serif";
      g.fillText(d.label.replace("Rp ", ""), W / 2, cy);
    }

    // Nominal besar
    g.fillStyle = "#1a5276";
    g.font = `900 ${d.label.length > 8 ? 104 : 118}px Nunito, system-ui, sans-serif`;
    g.fillText(d.label, W / 2, 520);

    // Nama uang
    rr(40, 600, W - 80, 96, 48);
    g.fillStyle = "#f4d03f"; g.fill();
    g.fillStyle = "#1a5276";
    g.font = `800 ${d.words.length > 16 ? 44 : 52}px Nunito, system-ui, sans-serif`;
    g.fillText(d.words, W / 2, 650);

    // Jenis
    g.fillStyle = d.color;
    g.font = "800 44px Nunito, system-ui, sans-serif";
    g.fillText(d.type === "Koin" ? "● KOIN" : d.type === "Kertas" ? "▬ KERTAS" : "● KOIN & ▬ KERTAS", W / 2, 760);

    return cv.toDataURL("image/png");
  },
};

if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => KASIR._pickVoice();
}
