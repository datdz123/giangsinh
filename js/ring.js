/* ---------- Món quà thứ hai: hộp phấn cushion khắc tên bằng laser ---------- */
(() => {
  const modal = $("#ringModal");
  const card = $("#ringCard");
  const box = $("#ringbox");
  const hint = $("#ringHint");
  const cfg = CONFIG.ring;

  let raf = 0, timers = [], state = "bag"; // bag → closed → engraving → engraved → flipped

  document.querySelectorAll(".eng-name").forEach((n) => (n.textContent = cfg.names));
  $("#ringTitle").textContent = cfg.title;
  $("#ringCaption").textContent = cfg.caption;
  $("#mirrorText").textContent = cfg.mirrorText || "";
  $("#bagMark").textContent = cfg.bagMark || "";
  if (cfg.photo) $("#ringPhoto").src = cfg.photo;

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function reset() {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout); timers = [];
    state = "bag";
    box.classList.remove("engraving", "flipped");
    card.classList.remove("done", "bag-open");
    $("#engRect").setAttribute("width", 0);
    $("#laser").style.opacity = 0;
    hint.textContent = "Chạm vào túi quà để mở 🛍️";
  }

  function openRing() {
    reset();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add("show")));
  }
  window.openRing = openRing;

  function closeRing() {
    if (modal.hidden) return;
    modal.classList.remove("show");
    reset();
    setTimeout(() => { modal.hidden = true; document.body.style.overflow = ""; }, 600);
  }

  function openBag() {
    if (state !== "bag") return;
    state = "opening";
    card.classList.add("bag-open");
    hint.textContent = "";
    if (navigator.vibrate) navigator.vibrate(20);
    const r = $("#bag").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.2, 16, "sparkle", 130);
    later(() => { state = "closed"; hint.textContent = "Chạm vào hộp phấn để khắc tên ✨"; }, 1700);
  }

  function startEngrave() {
    state = "engraving";
    box.classList.add("engraving");
    hint.textContent = "✨ Đang khắc tên…";
    if (navigator.vibrate) navigator.vibrate(25);
    later(engrave, 900);
  }

  function engrave() {
    // tự thu nhỏ chữ nếu tên dài, để luôn nằm gọn trên nắp
    const texts = document.querySelectorAll(".eng-text");
    texts.forEach((t) => t.setAttribute("font-size", 26));
    let bb = { x: 50, width: 100 };
    try { const b = $("#engText").getBBox(); if (b.width) bb = b; } catch (e) {}
    if (bb.width > 100) {
      const fs = Math.max(12, Math.floor(26 * 100 / bb.width));
      texts.forEach((t) => t.setAttribute("font-size", fs));
      try { const b = $("#engText").getBBox(); if (b.width) bb = b; } catch (e) {}
    }
    const x0 = bb.x - 6, x1 = bb.x + bb.width + 6;
    const dur = reduceMotion ? 400 : 3600;
    const rect = $("#engRect"), laser = $("#laser"), core = $("#laserCore");
    rect.setAttribute("x", x0);
    const t0 = performance.now();

    const frame = () => {
      const p = Math.min(1, (performance.now() - t0) / dur);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const x = x0 + (x1 - x0) * e;
      rect.setAttribute("width", x - x0);
      laser.setAttribute("transform", `translate(${x} 102) scale(${0.85 + Math.random() * 0.5})`);
      core.setAttribute("r", 2.5 + Math.random() * 2.5);
      laser.style.opacity = p < 1 ? 1 : 0;
      if (p < 1) raf = requestAnimationFrame(frame); else engraved();
    };
    raf = requestAnimationFrame(frame);
  }

  function engraved() {
    state = "engraved";
    card.classList.add("done");
    hint.textContent = "Chạm lần nữa để mở hộp phấn 🪞";
    const r = box.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.4, 28, "heart", 180);
    burst(r.left + r.width / 2, r.top + r.height * 0.4, 18, "sparkle", 200);
    $("#ringReplay").hidden = false;
  }

  function flip() {
    state = "flipped";
    box.classList.add("flipped");
    hint.textContent = "";
    if (navigator.vibrate) navigator.vibrate(20);
    later(() => {
      const r = box.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height * 0.3, 16, "heart", 150);
    }, 1200);
  }

  function onTap() {
    if (state === "closed") startEngrave();
    else if (state === "engraved") flip();
  }

  $("#bag").addEventListener("click", openBag);
  $("#bag").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBag(); } });
  box.addEventListener("click", onTap);
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(); }
  });
  $("#ringClose").addEventListener("click", closeRing);
  $("#ringBackdrop").addEventListener("click", closeRing);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeRing(); });
})();
