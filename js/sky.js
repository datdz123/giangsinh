/* ---------- Sky: stars, snow, shooting stars ---------- */
(() => {
  const canvas = $("#sky");
  const ctx = canvas.getContext("2d");
  let w, h, dpr, stars = [], flakes = [], shooting = null, nextShoot = 3000;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const starCount = Math.round((w * h) / 5200);
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * w, y: Math.random() * h * 0.7,
      r: Math.random() * 1.2 + 0.3, base: Math.random() * 0.5 + 0.3,
      phase: Math.random() * Math.PI * 2, speed: Math.random() * 1.5 + 0.5
    }));
    const flakeCount = Math.min(reduceMotion ? 40 : 170, Math.round((w * h) / 8000));
    flakes = Array.from({ length: flakeCount }, () => makeFlake(true));
  }
  function makeFlake(anywhere) {
    const r = Math.random() * 2.6 + 0.8;
    return {
      x: Math.random() * w, y: anywhere ? Math.random() * h : -10,
      r, vy: r * 0.35 + Math.random() * 0.4, phase: Math.random() * Math.PI * 2,
      sway: Math.random() * 0.6 + 0.2, o: Math.random() * 0.5 + 0.4
    };
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(now - last, 50); last = now;
    const t = now / 1000;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      const a = Math.max(0, Math.min(1, s.base + Math.sin(t * s.speed + s.phase) * 0.35));
      ctx.globalAlpha = a;
      ctx.fillStyle = "#fff8e7";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }

    if (!reduceMotion) {
      nextShoot -= dt;
      if (!shooting && nextShoot <= 0) {
        shooting = { x: Math.random() * w * 0.7 + w * 0.2, y: Math.random() * h * 0.3, life: 0 };
        nextShoot = 5000 + Math.random() * 7000;
      }
      if (shooting) {
        shooting.life += dt / 900;
        const p = shooting.life, len = 120;
        const x = shooting.x - p * 380, y = shooting.y + p * 190;
        const g = ctx.createLinearGradient(x, y, x + len, y - len / 2);
        g.addColorStop(0, "rgba(255,248,220,0.95)"); g.addColorStop(1, "rgba(255,248,220,0)");
        ctx.globalAlpha = Math.sin(Math.min(p, 1) * Math.PI);
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len / 2); ctx.stroke();
        if (p >= 1) shooting = null;
      }
    }

    const wind = Math.sin(t * 0.3) * 0.4;
    for (const f of flakes) {
      f.y += f.vy * dt * 0.06;
      f.x += (Math.sin(t * f.sway + f.phase) * 0.4 + wind) * dt * 0.06;
      if (f.y > h + 10) Object.assign(f, makeFlake(false));
      if (f.x > w + 10) f.x = -10; else if (f.x < -10) f.x = w + 10;
      ctx.globalAlpha = f.o;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(frame)
  }
  window.addEventListener('resize', () => {
    resize()
    if (reduceMotion) requestAnimationFrame(frame)
  })
  resize();
  requestAnimationFrame(frame);
})();

