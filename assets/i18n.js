/* Growin' Green legal pages — language toggle (EN/ES).
   One URL per document: both languages live in the page; we just flip <html lang>.
   CSS (.[data-lang]) handles showing/hiding based on the active language. */
(function () {
  var KEY = "gg-lang";
  var SUPPORTED = ["en", "es"];

  function pick() {
    try {
      var saved = localStorage.getItem(KEY);
      if (SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return nav.indexOf("es") === 0 ? "es" : "en";
  }

  function apply(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    document.documentElement.setAttribute("lang", lang);

    // Title from data attributes on <body>, e.g. data-title-en / data-title-es
    var t = document.body.getAttribute("data-title-" + lang);
    if (t) document.title = t;

    // Reflect state on toggle buttons
    var btns = document.querySelectorAll(".lang-toggle button[data-set-lang]");
    for (var i = 0; i < btns.length; i++) {
      var active = btns[i].getAttribute("data-set-lang") === lang;
      btns[i].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function set(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }

  // Apply ASAP to avoid a flash (html starts with no resolved lang).
  apply(pick());

  document.addEventListener("DOMContentLoaded", function () {
    apply(pick());
    var btns = document.querySelectorAll(".lang-toggle button[data-set-lang]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        set(this.getAttribute("data-set-lang"));
      });
    }
  });
})();
