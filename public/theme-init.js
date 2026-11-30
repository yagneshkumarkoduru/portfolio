// Applies a saved theme before first paint. External file so the CSP can keep script-src 'self'.
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {
    /* storage unavailable: follow the system preference */
  }
})();
