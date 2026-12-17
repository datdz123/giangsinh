/* ========================================================= */
const $ = (s) => document.querySelector(s);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("[data-field]").forEach((el) => {
  el.textContent = CONFIG[el.dataset.field] ?? "";
});
$("#letterDate").textContent = CONFIG.date;
document.title = `Merry Christmas, ${CONFIG.to} ❤`;
