/*
 * KASIR — Data 7 Denominasi Uang Kertas (Rp 1.000 s.d. Rp 100.000),
 * Simbol Bahasa Isyarat Visual, dan Fungsi Multimodal Inklusif.
 *
 * PENTING: Urutan array DENOMS = urutan targetIndex di targets.mind:
 *   0 = Rp 1.000, 1 = Rp 2.000, 2 = Rp 5.000, 3 = Rp 10.000,
 *   4 = Rp 20.000, 5 = Rp 50.000, 6 = Rp 100.000
 */
const DENOMS = [
  {
    nominal: 1000, label: "Rp 1.000", words: "Seribu Rupiah",
    type: "Kertas", color: "#b4820f", light: "#fef5d9", emoji: "💵",
    sign: { gesture: "☝️", desc: "Isyarat 1 Jari · Seribu" },
    equal: { count: 0, unit: null, text: "Pecahan kertas terkecil" },
    buy: { emoji: "🍬", text: "Permen / Kerupuk (Rp 1.000)", context: "Jajanan ringan di kantin" },
  },
  {
    nominal: 2000, label: "Rp 2.000", words: "Dua Ribu Rupiah",
    type: "Kertas", color: "#566573", light: "#ebedef", emoji: "💵",
    sign: { gesture: "✌️", desc: "Isyarat 2 Jari · Dua Ribu" },
    equal: { count: 2, unit: 1000, text: "2 lembar Rp 1.000" },
    buy: { emoji: "🧃", text: "Es Teh / Air Mineral (Rp 2.000)", context: "Minuman di kantin" },
  },
  {
    nominal: 5000, label: "Rp 5.000", words: "Lima Ribu Rupiah",
    type: "Kertas", color: "#a0522d", light: "#f9e7dc", emoji: "💵",
    sign: { gesture: "🖐️", desc: "Isyarat 5 Jari · Lima Ribu" },
    equal: { count: 5, unit: 1000, text: "5 lembar Rp 1.000" },
    buy: { emoji: "🍞", text: "Roti / Gorengan 5 biji (Rp 5.000)", context: "Sarapan di kantin" },
  },
  {
    nominal: 10000, label: "Rp 10.000", words: "Sepuluh Ribu Rupiah",
    type: "Kertas", color: "#7d3c98", light: "#f2e6f7", emoji: "💵",
    sign: { gesture: "🙌", desc: "Isyarat 10 Jari · Sepuluh Ribu" },
    equal: { count: 2, unit: 5000, text: "2 lembar Rp 5.000" },
    buy: { emoji: "🍱", text: "Nasi Soto / Nasi Goreng (Rp 10.000)", context: "Makan siang di kantin" },
  },
  {
    nominal: 20000, label: "Rp 20.000", words: "Dua Puluh Ribu Rupiah",
    type: "Kertas", color: "#1e8449", light: "#d9f7e6", emoji: "💵",
    sign: { gesture: "✌️🔟", desc: "Isyarat 2 & 0 · Dua Puluh Ribu" },
    equal: { count: 2, unit: 10000, text: "2 lembar Rp 10.000" },
    buy: { emoji: "📓", text: "Buku Tulis & Alat Tulis (Rp 20.000)", context: "Belanja di toko" },
  },
  {
    nominal: 50000, label: "Rp 50.000", words: "Lima Puluh Ribu Rupiah",
    type: "Kertas", color: "#1a5276", light: "#d6eaf8", emoji: "💵",
    sign: { gesture: "🖐️🔟", desc: "Isyarat 5 & 0 · Lima Puluh Ribu" },
    equal: { count: 5, unit: 10000, text: "5 lembar Rp 10.000" },
    buy: { emoji: "🎒", text: "Tas / Sepatu Sekolah (Rp 50.000)", context: "Kebutuhan sekolah" },
  },
  {
    nominal: 100000, label: "Rp 100.000", words: "Seratus Ribu Rupiah",
    type: "Kertas", color: "#c0392b", light: "#fadbd8", emoji: "💵",
    sign: { gesture: "☝️💯", desc: "Isyarat 1 & 00 · Seratus Ribu" },
    equal: { count: 2, unit: 50000, text: "2 lembar Rp 50.000" },
    buy: { emoji: "🛒", text: "Belanja Sembako Keluarga (Rp 100.000)", context: "Pecahan terbesar" },
  },
];

/* Daftar menu kantin & kebutuhan harian untuk Mode Simulasi Transaksi */
const CANTEEN_ITEMS = [
  { id: "permen", name: "Permen & Kerupuk", price: 1000, emoji: "🍬" },
  { id: "esteh", name: "Es Teh Manis", price: 2000, emoji: "🧃" },
  { id: "roti", name: "Roti Cokelat", price: 3000, emoji: "🥐" },
  { id: "gorengan", name: "Paket Gorengan", price: 5000, emoji: "🥟" },
  { id: "bakso", name: "Semangkuk Bakso", price: 8000, emoji: "🍜" },
  { id: "nasi", name: "Nasi Soto Ayam", price: 10000, emoji: "🍱" },
  { id: "buku", name: "Paket Buku & Pensil", price: 15000, emoji: "📚" },
  { id: "makan2", name: "Makan Berdua + Minum", price: 25000, emoji: "🍽️" },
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
    u.rate = 0.85;
    u.pitch = 1.08;
    const v = this._voice || this._pickVoice();
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
  sayDenom(d, force = false) {
    this.speak(`Ini uang ${d.words}. Bisa untuk membeli ${d.buy.text.split("(")[0].trim()}.`, force);
  },

  /* ---------- Format Rupiah ---------- */
  formatRp(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
  },

  /* ---------- Hitung pecahan kembalian visual ---------- */
  calcChangeNotes(changeAmount) {
    const result = [];
    let rem = changeAmount;
    const sorted = [...DENOMS].sort((a, b) => b.nominal - a.nominal);
    for (const d of sorted) {
      while (rem >= d.nominal) {
        result.push(d);
        rem -= d.nominal;
      }
    }
    return result;
  },

  /* ---------- Getaran ringan (Android) ---------- */
  buzz(ms = 120) {
    if (navigator.vibrate) navigator.vibrate(ms);
  },

  /* ---------- Gambar uang kertas bergaya (HTML) ---------- */
  moneyHTML(d, size = "lg") {
    return `
      <div class="money note money-${size}" style="--c:${d.color};--l:${d.light}">
        <span class="money-value">${d.label.replace("Rp ", "")}</span>
        <span class="money-cur">RUPIAH</span>
      </div>`;
  },

  /* ---------- Badge Bahasa Isyarat Visual ---------- */
  signHTML(d) {
    return `
      <div class="sign-badge" style="--c:${d.color}">
        <span class="sign-hand" aria-hidden="true">${d.sign.gesture}</span>
        <span class="sign-label">${d.sign.desc}</span>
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
    rr(45, 40, W - 90, 92, 28);
    g.fillStyle = "#1a5276"; g.fill();
    g.fillStyle = "#f4d03f";
    g.font = "900 58px Nunito, system-ui, sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("KASIR · UANG KERTAS", W / 2, 88);

    // Ilustrasi lembaran uang berwarna
    const cy = 265;
    rr(W / 2 - 225, cy - 100, 450, 200, 24);
    g.fillStyle = d.color; g.fill();
    rr(W / 2 - 205, cy - 82, 410, 164, 16);
    g.fillStyle = d.light; g.fill();
    g.fillStyle = d.color;
    g.font = `900 ${d.nominal >= 100000 ? 68 : 80}px Nunito, system-ui, sans-serif`;
    g.fillText(d.label.replace("Rp ", ""), W / 2, cy);

    // Nominal besar
    g.fillStyle = "#1a5276";
    g.font = `900 ${d.label.length > 9 ? 90 : 108}px Nunito, system-ui, sans-serif`;
    g.fillText(d.label, W / 2, 455);

    // Nama uang dalam pill emas
    rr(36, 525, W - 72, 88, 44);
    g.fillStyle = "#f4d03f"; g.fill();
    g.fillStyle = "#1a5276";
    g.font = `800 ${d.words.length > 18 ? 38 : 46}px Nunito, system-ui, sans-serif`;
    g.fillText(d.words, W / 2, 571);

    // Padanan barang kantin/harian (konkret)
    rr(36, 635, W - 72, 86, 24);
    g.fillStyle = d.light; g.fill();
    g.fillStyle = "#17202a";
    g.font = "800 32px Nunito, system-ui, sans-serif";
    const buyShort = d.buy.emoji + " " + d.buy.text.split("(")[0].trim();
    g.fillText(buyShort, W / 2, 680);

    // Panduan Isyarat Visual (untuk Tunarungu)
    g.fillStyle = d.color;
    g.font = "800 34px Nunito, system-ui, sans-serif";
    g.fillText(`${d.sign.gesture} ${d.sign.desc}`, W / 2, 772);

    return cv.toDataURL("image/png");
  },
};

if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => KASIR._pickVoice();
}
