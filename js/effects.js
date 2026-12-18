/* ---------- Particles ---------- */
const HEART_COLORS = ["#ff4d6d", "#ff8fa3", "#ffd36e", "#ffffff", "#ff6b88", "#c8324a"];
function burst(x, y, count = 14, type = "heart", spread = 160) {
  if (reduceMotion) return
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "particle";
    el.textContent = type === "heart" ? "❤︎" : (Math.random() > .5 ? "✦" : "❄︎");
    const angle = Math.random() * Math.PI * 2;
    const dist = spread * (0.4 + Math.random() * 0.8);
    el.style.left = x + "px"; el.style.top = y + "px";
    el.style.color = type === "heart" ? HEART_COLORS[i % HEART_COLORS.length] : (Math.random() > .5 ? "#ffe7a8" : "#ffffff");
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist - (type === "heart" ? 40 : 0) + "px");
    el.style.setProperty("--rot", (Math.random() * 120 - 60) + "deg");
    el.style.setProperty("--s", (0.7 + Math.random() * 0.9).toFixed(2));
    el.style.setProperty("--size", (type === "heart" ? 14 + Math.random() * 16 : 8 + Math.random() * 10) + "px");
    el.style.setProperty("--dur", (1.1 + Math.random() * 0.8).toFixed(2) + "s");
    el.addEventListener("animationend", () => el.remove());
    document.body.appendChild(el);
  }
}

document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button, .paper, .intro")) return;
  burst(e.clientX, e.clientY, 7, "sparkle", 60);
});

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

