/* =====================================================================
   MBS TIMBER — Scroll-Choreografie (rein scroll-/rAF-basiert, kein IO)
   - Scroll-Fortschritt (oben)
   - Reveal rein/raus (bidirektional) für [data-reveal]
   - Parallax für [data-par]
   - Zähler-Animation für [data-count]
   - Prozess: Sticky-Bild-Crossfade (.process)
   Above-the-fold wird sofort sichtbar. Respektiert prefers-reduced-motion.
   ===================================================================== */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  function scrollTop() {
    return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  /* ---------- Reveal-Elemente ---------- */
  var revealEls = [];
  function initReveal() {
    revealEls = [].slice.call(document.querySelectorAll("[data-reveal]"));
    if (reduce) revealEls.forEach(function (e) { e.classList.add("in"); });
  }
  function checkReveal(vh) {
    if (reduce) return;
    for (var i = 0; i < revealEls.length; i++) {
      var el = revealEls[i];
      var r = el.getBoundingClientRect();
      if (r.height === 0 && r.top === 0) continue;
      var visible = r.top < vh * 0.9 && r.bottom > vh * 0.1;
      if (visible) el.classList.add("in");
      else if (!el.hasAttribute("data-reveal-once")) el.classList.remove("in");
    }
  }

  /* ---------- Parallax ---------- */
  var parEls = [];
  function initParallax() {
    if (reduce) return;
    parEls = [].slice.call(document.querySelectorAll("[data-par]"));
  }
  function checkParallax(vh) {
    for (var i = 0; i < parEls.length; i++) {
      var el = parEls[i];
      var speed = parseFloat(el.getAttribute("data-par")) || 0.12;
      var r = el.getBoundingClientRect();
      var center = r.top + r.height / 2;
      var off = (center - vh / 2) * -speed;
      el.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
    }
  }

  /* ---------- Zähler ---------- */
  var countEls = [];
  function initCounters() {
    countEls = [].slice.call(document.querySelectorAll("[data-count]")).map(function (el) {
      return { el: el, done: false };
    });
  }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var fmt = new Intl.NumberFormat("de-AT");
    var pre = el.getAttribute("data-count-prefix") || "";
    var suf = el.getAttribute("data-count-suffix") || "";
    if (reduce) { el.textContent = pre + fmt.format(target) + suf; return; }
    var dur = 1500, t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt.format(Math.round(target * eased)) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function checkCounters(vh) {
    for (var i = 0; i < countEls.length; i++) {
      var c = countEls[i];
      if (c.done) continue;
      var r = c.el.getBoundingClientRect();
      if (r.top < vh * 0.85 && r.bottom > 0) { c.done = true; animateCount(c.el); }
    }
  }

  /* ---------- Prozess: Sticky-Crossfade ---------- */
  var procs = [];
  function initProcess() {
    procs = [].slice.call(document.querySelectorAll(".process")).map(function (proc) {
      return {
        steps: [].slice.call(proc.querySelectorAll(".process__step")),
        layers: [].slice.call(proc.querySelectorAll(".process__layer")),
        current: -1
      };
    }).filter(function (p) { return p.steps.length && p.layers.length; });
  }
  function checkProcess(vh) {
    for (var i = 0; i < procs.length; i++) {
      var p = procs[i], mid = vh / 2, best = 0, bestDist = Infinity;
      for (var n = 0; n < p.steps.length; n++) {
        var r = p.steps[n].getBoundingClientRect();
        var d = Math.abs((r.top + r.height / 2) - mid);
        if (d < bestDist) { bestDist = d; best = n; }
      }
      if (best !== p.current) {
        p.current = best;
        for (var s = 0; s < p.steps.length; s++) p.steps[s].classList.toggle("is-active", s === best);
        for (var l = 0; l < p.layers.length; l++) p.layers[l].classList.toggle("is-active", l === best);
      }
    }
  }

  /* ---------- Scroll-Fortschritt ---------- */
  var bar;
  function updProgress() {
    if (!bar) return;
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (scrollTop() / max) * 100 : 0) + "%";
  }

  /* ---------- Haupt-Loop ---------- */
  var ticking = false;
  function frame() {
    var vh = window.innerHeight;
    checkReveal(vh);
    checkParallax(vh);
    checkCounters(vh);
    checkProcess(vh);
    updProgress();
    ticking = false;
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  document.addEventListener("DOMContentLoaded", function () {
    bar = document.querySelector(".scroll-progress");
    initReveal();
    initParallax();
    initCounters();
    initProcess();
    frame();                 // sofort: above-the-fold sichtbar
    setTimeout(frame, 200);  // nach Layout/Font
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", frame);
    // dynamisch eingefügte Inhalte (Filter, Render) neu erfassen
    document.addEventListener("mbs:rescan", function () {
      initReveal(); initParallax(); initCounters(); initProcess(); frame();
    });
  });
})();
