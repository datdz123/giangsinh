/* ========================================================= */
const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-field]").forEach((el) => {
  const field = el.dataset.field
  el.textContent = field === 'brand' ? CONFIG.ring.bagMark : CONFIG[field] ?? ''
});
$("#letterDate").textContent = CONFIG.date;
document.title = `Merry Christmas, ${CONFIG.to} ❤`;
