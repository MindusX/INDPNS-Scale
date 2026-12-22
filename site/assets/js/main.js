(function () {
  "use strict";
  var cfg = window.SCALE_CONFIG || {};
  var menu = document.querySelector(".menu"), nav = document.getElementById("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () { var o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
  }
  document.querySelectorAll("[data-forge]").forEach(function (a) { if (cfg.forgeUrl) a.href = cfg.forgeUrl; });
  /* Legal pages: fill the publisher's details from config.js; show a visible marker when a value is missing. */
  document.querySelectorAll("[data-legal]").forEach(function (el) {
    var v = cfg.legal && cfg.legal[el.getAttribute("data-legal")];
    if (v) { el.textContent = v; } else { el.textContent = "[to be completed]"; el.classList.add("todo"); }
  });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
/* Sélecteur de langue : se ferme au clic à l'extérieur, avec Échap ou après un choix. */
(function () {
  var m = document.querySelector(".langm");
  if (!m) return;
  document.addEventListener("click", function (e) {
    if (!m.contains(e.target) || e.target.closest("button[data-l]")) m.removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") m.removeAttribute("open"); });
})();
