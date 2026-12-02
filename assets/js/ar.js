/* KASIR — logika mode AR (MindAR.js + A-Frame) */
(function () {
  const TARGETS_URL = "assets/targets.mind";
  const sceneEl = document.getElementById("scene");
  const holder = document.getElementById("targets");
  const statusEl = document.getElementById("status");
  const guide = document.getElementById("scanGuide");
  const panel = document.getElementById("panel");

  /* ---------- Layar status ---------- */
  function showStatus({ emo, title, text, buttons = [], spin = false }) {
    statusEl.classList.remove("hidden");
    document.getElementById("statusSpin").classList.toggle("hidden", !spin);
    const e = document.getElementById("statusEmo");
    e.classList.toggle("hidden", !emo);
    e.textContent = emo || "";
    document.getElementById("statusTitle").textContent = title;
    document.getElementById("statusText").innerHTML = text;
    const box = document.getElementById("statusBtns");
    box.innerHTML = "";
    buttons.forEach((b) => {
      const a = document.createElement(b.href ? "a" : "button");
      a.className = "pill-btn " + (b.cls || "");
      a.textContent = b.label;
      if (b.href) a.href = b.href;
      if (b.onClick) a.addEventListener("click", b.onClick);
      box.appendChild(a);
    });
  }
  const hideStatus = () => statusEl.classList.add("hidden");

  const fallbackBtns = [
    { label: "🃏 Lihat Kartu", href: "gallery.html", cls: "emas" },
    { label: "🔄 Coba lagi", onClick: () => location.reload() },
  ];

  /* ---------- Buat target AR untuk tiap denominasi ---------- */
  function buildTargets() {
    DENOMS.forEach((d, i) => {
      const target = document.createElement("a-entity");
      target.setAttribute("mindar-image-target", `targetIndex: ${i}`);
      target.dataset.index = i;

      // Kartu info (tekstur kanvas) tepat di atas kartu fisik.
      // Lebar target MindAR = 1 unit; kartu rasio 5:7 → tinggi 1.4.
      const card = document.createElement("a-image");
      card.setAttribute("src", KASIR.cardTexture(d));
      card.setAttribute("width", "1");
      card.setAttribute("height", "1.4");
      card.setAttribute("position", "0 0 0.02");
      card.setAttribute("material", "transparent: true; shader: flat; side: double");
      card.setAttribute("scale", "0.001 0.001 0.001");
      card.setAttribute("animation__pop",
        "property: scale; from: 0.2 0.2 0.2; to: 1 1 1; dur: 650; easing: easeOutElastic; startEvents: kasir-pop");
      card.setAttribute("animation__fade",
        "property: components.material.material.opacity; from: 0; to: 1; dur: 350; easing: easeOutQuad; startEvents: kasir-pop");
      card.setAttribute("animation__bob",
        "property: position; from: 0 0 0.02; to: 0 0.03 0.08; dir: alternate; loop: true; dur: 1400; easing: easeInOutSine");
      target.appendChild(card);

      // Bintang emas berputar di sekitar kartu (efek ceria)
      const ring = document.createElement("a-entity");
      ring.setAttribute("position", "0 0 0.03");
      ring.setAttribute("animation__spin",
        "property: rotation; from: 0 0 0; to: 0 0 360; loop: true; dur: 6000; easing: linear");
      [[0.62, 0.78], [-0.62, -0.78], [0.62, -0.78], [-0.62, 0.78]].forEach(([x, y], k) => {
        const s = document.createElement("a-circle");
        s.setAttribute("radius", k % 2 ? "0.05" : "0.07");
        s.setAttribute("color", "#f4d03f");
        s.setAttribute("position", `${x} ${y} 0`);
        s.setAttribute("material", "shader: flat");
        s.setAttribute("animation__tw",
          `property: scale; from: 0.6 0.6 0.6; to: 1.3 1.3 1.3; dir: alternate; loop: true; dur: ${700 + k * 150}`);
        ring.appendChild(s);
      });
      target.appendChild(ring);

      target.addEventListener("targetFound", () => onFound(i, card));
      target.addEventListener("targetLost", () => onLost(i, card));
      holder.appendChild(target);
    });
  }

  /* ---------- Saat kartu terlihat / hilang ---------- */
  let shown = -1;
  let lostTimer = null;
  let lastSpoken = { i: -1, t: 0 };

  // Kartu baru dianggap "terdeteksi" setelah stabil CONFIRM_MS. Ini mencegah
  // deteksi salah sesaat (mis. kartu lain terbaca sekejap) ikut diucapkan.
  const CONFIRM_MS = 350;
  const pending = {};

  function onFound(i, card) {
    clearTimeout(pending[i]);
    pending[i] = setTimeout(() => confirmFound(i, card), CONFIRM_MS);
  }

  function confirmFound(i, card) {
    clearTimeout(lostTimer);
    const d = DENOMS[i];
    card.setAttribute("scale", "0.2 0.2 0.2");
    card.emit("kasir-pop");
    guide.classList.add("hidden");
    if (shown !== i) renderPanel(d);
    shown = i;
    KASIR.buzz(80);
    // Hindari mengulang suara terus-menerus kalau kartu sempat hilang sebentar
    const now = Date.now();
    if (lastSpoken.i !== i || now - lastSpoken.t > 6000) {
      KASIR.sayDenom(d);
      lastSpoken = { i, t: now };
    }
  }

  function onLost(i, card) {
    clearTimeout(pending[i]);
    card.setAttribute("scale", "0.001 0.001 0.001");
    if (shown !== i) return;
    // Tunda sebentar supaya panel tidak berkedip saat tangan goyang
    lostTimer = setTimeout(() => {
      panel.classList.add("hidden");
      guide.classList.remove("hidden");
      shown = -1;
    }, 1500);
  }

  function renderPanel(d) {
    panel.innerHTML = `
      <div class="info-card pop" style="--c:${d.color}">
        <div class="nominal">${d.label}</div>
        <div class="words">${d.words}</div>
        <div class="row-btns">
          <button class="pill-btn emas" data-say>🔊 Dengar</button>
          <a class="pill-btn putih" href="gallery.html#${d.nominal}">ℹ️ Info</a>
        </div>
      </div>`;
    panel.querySelector("[data-say]").addEventListener("click", () => KASIR.sayDenom(d, true));
    panel.classList.remove("hidden");
  }

  /* ---------- Mulai ---------- */
  async function init() {
    if (!window.isSecureContext) {
      showStatus({
        emo: "🔒",
        title: "Kamera butuh HTTPS",
        text: "Buka lewat <b>https://</b> (mis. GitHub Pages) atau <b>http://localhost</b>.",
        buttons: fallbackBtns,
      });
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showStatus({
        emo: "📵",
        title: "Kamera tidak tersedia",
        text: "Browser ini tidak bisa memakai kamera. Coba Chrome atau Safari terbaru.",
        buttons: fallbackBtns,
      });
      return;
    }

    // Pastikan file marker ada sebelum menyalakan kamera
    try {
      const r = await fetch(TARGETS_URL, { method: "GET", cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
    } catch (e) {
      showStatus({
        emo: "🧩",
        title: "Marker belum ada",
        text: "File <b>assets/targets.mind</b> tidak ditemukan. Guru: buat dulu di halaman <b>Buat Marker</b>.",
        buttons: [{ label: "⚙️ Buat Marker", href: "compile.html", cls: "emas" }, fallbackBtns[0]],
      });
      return;
    }

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e) {}
    }
    buildTargets();

    const start = () => {
      showStatus({ spin: true, title: "Menyalakan kamera…", text: "Izinkan kamera jika diminta 👍" });
      sceneEl.systems["mindar-image-system"].start();
    };
    if (sceneEl.hasLoaded) start();
    else sceneEl.addEventListener("loaded", start, { once: true });
  }

  sceneEl.addEventListener("arReady", () => {
    hideStatus();
    guide.classList.remove("hidden");
    KASIR.speak("Arahkan kamera ke kartu");
  });

  sceneEl.addEventListener("arError", () => {
    showStatus({
      emo: "📷",
      title: "Kamera tidak bisa dibuka",
      text: "Izinkan akses kamera di pengaturan browser, lalu coba lagi.",
      buttons: fallbackBtns,
    });
  });

  // Matikan kamera saat keluar halaman (hemat baterai)
  window.addEventListener("pagehide", () => {
    try { sceneEl.systems["mindar-image-system"].stop(); } catch (e) {}
  });

  init();
})();
