/* Tombol suara di header (🔊 / 🔇), dipakai di semua halaman. */
(function () {
  const btn = document.getElementById("soundBtn");
  if (!btn) return;
  const render = () => {
    const on = KASIR.isSoundOn();
    btn.textContent = on ? "🔊" : "🔇";
    btn.classList.toggle("off", !on);
    btn.setAttribute("aria-label", on ? "Suara menyala" : "Suara mati");
  };
  btn.addEventListener("click", () => {
    const on = !KASIR.isSoundOn();
    KASIR.setSound(on);
    render();
    if (on) KASIR.speak("Suara menyala");
  });
  render();
})();
