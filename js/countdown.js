/* ---------- Đếm ngược tới giờ mở thư ---------- */
(() => {
  const box = $("#countdown");
  const lockedHTML = box.innerHTML;
  const pad = (n) => String(n).padStart(2, "0");
  let mode = "";

  $("#eyebrow").textContent = "✦ Giáng Sinh " + new Date(Lock.target).getFullYear() + " ✦";

  function tick() {
    if (Lock.isOpen()) {
      if (mode !== "open") {
        mode = "open";
        box.innerHTML = '<p class="xmas-today">🎄 Đến giờ rồi — Giáng Sinh an lành nhé! 🎄</p>';
        $("#eyebrow").textContent = "✦ Đêm Giáng Sinh ✦";
      }
      return;
    }
    if (mode !== "locked") { mode = "locked"; box.innerHTML = lockedHTML; }
    const diff = Math.max(0, Lock.target - Lock.now());
    $("#cdD").textContent = pad(Math.floor(diff / 864e5));
    $("#cdH").textContent = pad(Math.floor(diff / 36e5) % 24);
    $("#cdM").textContent = pad(Math.floor(diff / 6e4) % 60);
    $("#cdS").textContent = pad(Math.floor(diff / 1e3) % 60);
    const pct = Math.round(Lock.progress() * 100);
    $("#cdBar").style.width = pct + "%";
    $("#cdNote").textContent = "Ông già Noel đang đóng dấu lá thư… " + pct + "%";
    document.querySelectorAll("#countdown [data-field]").forEach((el) => {
      el.textContent = CONFIG[el.dataset.field] ?? "";
    });
  }
  tick();
  setInterval(tick, 250);
})();
