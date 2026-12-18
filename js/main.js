/* ---------- Intro gift ---------- */
const stage = $('.js-stage')
const musicButton = $('.js-music')

function setBackgroundInert (inert) {
  stage.inert = inert
  musicButton.inert = inert
}

$('.js-gift')?.addEventListener('click', (e) => {
  const gift = e.currentTarget;
  if (gift.classList.contains("open")) return;
  gift.classList.add("open");
  if (!musicButton.dataset.touched) music.start()
  const r = gift.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height * 0.3, 26, "sparkle", 220);
  setTimeout(() => {
    $("#intro").classList.add("hide");
    stage.inert = false
    stage.classList.add('ready')
    envelope.focus({ preventScroll: true })
  }, reduceMotion ? 0 : 800)
  setTimeout(() => $("#intro").remove(), 2000);
});

/* ---------- Envelope & letter ---------- */
const envelope = $("#envelope");
const modal = $("#modal");
const paper = $("#paper");
const body = $("#letterBody");
let busy = false, hasRead = false, typingTimer = null, skipTyping = false, heartTimer = null;

const badge = $(".env-badge");
const hintEl = $("#hint");
let lockTaps = 0, wasOpen = Lock.isOpen();

function syncLock() {
  const open = Lock.isOpen();
  envelope.classList.toggle("locked", !open);
  badge.textContent = open ? "1" : "🔒";
  if (!busy) {
    hintEl.textContent = open
      ? (hasRead ? "Chạm để đọc lại thư" : "Chạm vào phong thư để đọc")
      : "Chờ đến giờ nhé, em yêu";
  }
  if (open && !wasOpen) celebrateUnlock();
  wasOpen = open;
}

function celebrateUnlock() {
  envelope.classList.add("just-unlocked");
  setTimeout(() => envelope.classList.remove("just-unlocked"), 1500);
  const r = envelope.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 34, "heart", 220);
  burst(r.left + r.width / 2, r.top + r.height / 2, 20, "sparkle", 240);
  toast('Đến giờ rồi! Thư và quà đang chờ em 💌')
  if (navigator.vibrate) navigator.vibrate([80, 40, 80]);
}

function lockedTap() {
  const wrap = envelope.parentElement;
  wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake");
  const r = $(".env-seal").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 7, "sparkle", 60);
  const msg = CONFIG.lockedMessages[lockTaps++ % CONFIG.lockedMessages.length];
  toast(msg.replace('{time}', Lock.label))
  if (navigator.vibrate) navigator.vibrate([40, 30, 40]);
}
setInterval(syncLock, 500);

envelope.addEventListener("click", () => {
  if (busy) return;
  if (!Lock.isOpen()) { lockedTap(); return; }
  busy = true;
  envelope.classList.add("open");
  $("#hint").style.visibility = "hidden";
  setTimeout(() => {
    const r = envelope.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 16, "heart", 140);
  }, 1300);
  setTimeout(openModal, reduceMotion ? 200 : 2000);
});

function openModal() {
  setBackgroundInert(true)
  modal.hidden = false
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add("show")));
  paper.scrollTop = 0;
  if (hasRead || reduceMotion) renderAll()
  else typingTimer = setTimeout(typeLetter, 700)
  startFloatingHearts();
  setTimeout(() => $("#closeBtn").focus({ preventScroll: true }), 50);
}

function closeModal (event) {
  const openingGift = event?.currentTarget === $('.js-open-gift')
  if (modal.hidden || !modal.classList.contains('show')) return
  modal.classList.remove("show");
  stopFloatingHearts();
  skipTyping = true;
  clearTimeout(typingTimer);
  setTimeout(() => {
    modal.hidden = true
    if (openingGift) {
      envelope.classList.remove('open')
      busy = false
      hintEl.style.visibility = ''
      openRing()
      return
    }
    setBackgroundInert(false)
    document.body.style.overflow = "";
    envelope.classList.remove("open");
    setTimeout(() => {
      busy = false;
      $("#hint").textContent = "Chạm để đọc lại thư";
      $("#hint").style.visibility = "";
      envelope.focus({ preventScroll: true });
    }, 1300);
  }, 600);
}

function renderAll() {
  body.innerHTML = "";
  CONFIG.letter.forEach((t) => { const p = document.createElement("p"); p.textContent = t; body.appendChild(p); });
  paper.classList.add("done");
  hasRead = true;
}

function typeLetter() {
  body.innerHTML = "";
  paper.classList.remove("done");
  skipTyping = false;
  let pi = 0, ci = 0, p = null;
  const step = () => {
    if (skipTyping) return;
    if (pi >= CONFIG.letter.length) {
      paper.classList.add("done"); hasRead = true;
      setTimeout(() => paper.scrollTo({ top: paper.scrollHeight, behavior: "smooth" }), 200);
      return;
    }
    if (!p) { p = document.createElement("p"); p.className = "typing"; body.appendChild(p); }
    const text = Array.from(CONFIG.letter[pi]);
    ci++;
    p.textContent = text.slice(0, ci).join("");
    const nearBottom = paper.scrollHeight - paper.scrollTop - paper.clientHeight < 140;
    if (nearBottom) paper.scrollTop = paper.scrollHeight;
    if (ci >= text.length) {
      p.classList.remove("typing"); p = null; pi++; ci = 0;
      typingTimer = setTimeout(step, 450);
    } else {
      const ch = text[ci - 1];
      typingTimer = setTimeout(step, /[.!?…]/.test(ch) ? 260 : /[,—]/.test(ch) ? 140 : 28);
    }
  };
  step();
}

paper.addEventListener("click", (e) => {
  if (e.target.closest("button") || paper.classList.contains("done")) return;
  skipTyping = true; clearTimeout(typingTimer);
  renderAll();
});

$("#closeBtn").addEventListener("click", closeModal);
$("#backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

let hugIndex = 0;
$("#hugBtn").addEventListener("click", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 30, "heart", 200);
  toast(CONFIG.hugMessages[hugIndex++ % CONFIG.hugMessages.length]);
  if (navigator.vibrate) navigator.vibrate(30);
});

function startFloatingHearts() {
  if (reduceMotion) return;
  const bd = $("#backdrop");
  const spawn = () => {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = "❤︎";
    h.style.left = Math.random() * 100 + "%";
    h.style.setProperty("--size", 12 + Math.random() * 22 + "px");
    h.style.setProperty("--c", HEART_COLORS[Math.floor(Math.random() * 4)]);
    h.style.setProperty("--dur", 6 + Math.random() * 5 + "s");
    h.style.setProperty("--drift", Math.random() * 120 - 60 + "px");
    h.style.setProperty("--rot", Math.random() * 80 - 40 + "deg");
    h.addEventListener("animationend", () => h.remove());
    bd.appendChild(h);
  };
  heartTimer = setInterval(spawn, 450);
}
function stopFloatingHearts() { clearInterval(heartTimer); }

$("#giftBtn").addEventListener("click", closeModal);
$("#ringReplay").addEventListener("click", openRing);
syncLock();
