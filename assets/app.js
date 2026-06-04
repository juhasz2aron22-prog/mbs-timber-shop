/* =====================================================================
   MBS TIMBER — App-Logik
   - Warenkorb in localStorage ('mbs_cart')
   - Header-Zähler #cart-count
   - Mobile Hamburger
   - Scroll-Reveal (IntersectionObserver)
   - Header-Scroll-Status
   - Holzart-Materialwechsel (CSS-Variablen)
   - Querschnitt-Konfigurator-Hooks
   - SVG-Helfer (Jahrring-Querschnitt)
   ===================================================================== */
(function () {
  "use strict";

  var CART_KEY = "mbs_cart";

  /* ---------------- localStorage Warenkorb ---------------- */
  function getCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function saveCart(cart) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    updateCartCount();
    document.dispatchEvent(new CustomEvent("mbs:cartchange", { detail: { cart: cart } }));
  }
  function cartCount() {
    return getCart().reduce(function (n, item) { return n + (Number(item.menge) || 0); }, 0);
  }
  function lineKey(item) {
    return [item.id, item.holzart, item.querschnitt, item.laenge].join("|");
  }
  function addToCart(item) {
    var cart = getCart();
    var key = lineKey(item);
    var existing = cart.find(function (c) { return lineKey(c) === key; });
    if (existing) {
      existing.menge = (Number(existing.menge) || 0) + (Number(item.menge) || 1);
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        kategorie: item.kategorie,
        holzart: item.holzart || "",
        querschnitt: item.querschnitt || "",
        laenge: item.laenge || "",
        einheit: item.einheit || "Stück",
        preis: item.preis,
        verfuegbar: item.verfuegbar || "Lagerware",
        menge: Number(item.menge) || 1
      });
    }
    saveCart(cart);
    return cart;
  }
  function removeFromCart(key) {
    var cart = getCart().filter(function (c) { return lineKey(c) !== key; });
    saveCart(cart);
    return cart;
  }
  function setMenge(key, menge) {
    var cart = getCart();
    var item = cart.find(function (c) { return lineKey(c) === key; });
    if (item) { item.menge = Math.max(1, Number(menge) || 1); }
    saveCart(cart);
    return cart;
  }
  function clearCart() { saveCart([]); }

  /* ---------------- Header-Zähler ---------------- */
  function updateCartCount() {
    var el = document.getElementById("cart-count");
    if (!el) return;
    var n = cartCount();
    el.textContent = n;
    el.setAttribute("data-empty", n === 0 ? "true" : "false");
    el.setAttribute("aria-label", n + " Positionen im Warenkorb");
  }

  /* ---------------- Warenkorb-Tick-Animation ---------------- */
  function cartTick() {
    var btn = document.querySelector(".cart-btn");
    if (!btn) return;
    btn.classList.remove("is-pulse");
    void btn.offsetWidth;
    btn.classList.add("is-pulse");
  }

  /* ---------------- Mobile Menü ---------------- */
  function initMobileMenu() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;
    var closeBtn = menu.querySelector("[data-close-menu]");
    function open() {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      var first = menu.querySelector("a");
      if (first) first.focus();
    }
    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggle.focus();
    }
    toggle.addEventListener("click", function () {
      menu.classList.contains("is-open") ? close() : open();
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("is-open")) close(); });
  }

  /* ---------------- Header-Scroll-Status ---------------- */
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- Scroll-Reveal ---------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal, .saw-divider, .stempel.is-rotate");
    if (!("IntersectionObserver" in window) || !els.length) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Holzart-Materialwechsel ---------------- */
  function applyHolzart(name, scope) {
    var data = (window.MBS_HOLZARTEN || {})[name];
    if (!data) return;
    var target = scope || document.documentElement;
    target.style.setProperty("--holz-fill", data.fill);
    target.style.setProperty("--holz-ring", data.ring);
    target.style.setProperty("--holz-ring-dichte", data.dichte);
  }
  function initHolzartSwatches() {
    document.querySelectorAll("[data-holzart-group]").forEach(function (group) {
      var chips = group.querySelectorAll(".holzart-chip");
      chips.forEach(function (chip) {
        chip.addEventListener("click", function () {
          chips.forEach(function (c) { c.setAttribute("aria-checked", "false"); });
          chip.setAttribute("aria-checked", "true");
          var name = chip.getAttribute("data-holzart");
          var scopeSel = group.getAttribute("data-holzart-scope");
          var scope = scopeSel ? document.querySelector(scopeSel) : document.documentElement;
          applyHolzart(name, scope);
          group.dispatchEvent(new CustomEvent("mbs:holzart", { detail: { holzart: name } }));
        });
        chip.addEventListener("keydown", function (e) {
          if (e.key === " " || e.key === "Enter") { e.preventDefault(); chip.click(); }
        });
      });
    });
  }

  /* ---------------- SVG: Jahrring-Querschnitt ---------------- */
  // Erzeugt ein exzentrisches Jahrring-Querschnitt-SVG (Rönk).
  function ringSVG(opts) {
    opts = opts || {};
    var size = opts.size || 220;
    var rings = opts.rings || 9;
    var cx = size / 2 + (opts.eccentric ? -size * 0.06 : 0);
    var cy = size / 2 + (opts.eccentric ? size * 0.04 : 0);
    var maxR = size * 0.42;
    var markRing = opts.markRing != null ? opts.markRing : Math.round(rings * 0.6);
    var parts = ['<g>'];
    parts.push('<circle cx="' + (size/2) + '" cy="' + (size/2) + '" r="' + maxR + '" class="qs-fill" stroke="var(--holz-ring)" stroke-width="1.5"/>');
    for (var i = rings; i >= 1; i--) {
      var r = (maxR * 0.92) * (i / rings);
      var ecc = 1 - (i / rings) * 0.10;
      var isMark = (i === markRing);
      parts.push('<circle cx="' + (cx*(2-ecc) + (size/2)*(ecc-1)) + '" cy="' + (cy) + '" r="' + r.toFixed(1) + '" class="qs-ring"' + (isMark ? ' stroke="var(--accent)" stroke-width="2"' : ' stroke-width="1"') + '/>');
    }
    parts.push('</g>');
    return parts.join("");
  }
  window.MBS_ringSVG = ringSVG;

  /* ---------------- Konfigurator-Hooks (produkt.html) ---------------- */
  // Liefert öffentliche API; produkt.html bindet konkrete Felder.
  function lang() {
    var l = (document.documentElement.lang || "de").slice(0, 2).toLowerCase();
    return (l === "en" || l === "sl") ? l : "de";
  }
  function formatEUR(n) {
    var L = lang();
    if (n == null) return { de: "auf Anfrage", en: "on request", sl: "na povpraševanje" }[L];
    var loc = { de: "de-AT", en: "en-IE", sl: "sl-SI" }[L] || "de-AT";
    var num = Number(n).toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (L === "en") ? "€ " + num : num + " €";
  }
  function initLangSwitch() {
    var boxes = document.querySelectorAll(".lang-switch");
    if (!boxes.length) return;
    var parts = location.pathname.split("/").filter(Boolean);
    var last = parts.length ? parts[parts.length - 1] : "";
    var file;
    if (last === "" || last === "en" || last === "sl") file = "index.html";
    else file = (last.indexOf(".") > -1) ? last : last + ".html";
    var L = lang();
    // relative Pfade — funktioniert auch unter Unterpfad (GitHub Pages /repo/)
    function rel(target) {
      if (target === L) return file;
      if (L === "de") return (target === "de" ? "" : target + "/") + file;   // Root -> Unterordner
      return (target === "de") ? ("../" + file) : ("../" + target + "/" + file); // en|sl -> Ziel
    }
    var map = { de: rel("de"), en: rel("en"), sl: rel("sl") };
    boxes.forEach(function (box) {
      box.querySelectorAll("a").forEach(function (a) {
        var l = a.getAttribute("data-l");
        a.setAttribute("href", map[l]);
        a.setAttribute("aria-current", l === L ? "true" : "false");
      });
    });
  }
  // "60×120" -> {breite:60, hoehe:120}
  function parseQuerschnitt(qs) {
    var m = String(qs).match(/(\d+)\s*[×x*]\s*(\d+)/);
    return m ? { breite: +m[1], hoehe: +m[2] } : { breite: 80, hoehe: 120 };
  }

  // Volumenbasierter Maß-Kalkulator inkl. 50 % Anzahlung
  function kalkulation(opts) {
    var P = window.MBS_PREIS || {};
    var holz = (P.holzart || {})[opts.holzart] || 300;
    var bearb = (P.bearbeitung || {})[opts.bearbeitung] || 1.1;
    var leim = (opts.kategorie === "02") ? (P.leimaufschlag || 1.6) : 1;
    var preisM3 = holz * bearb * leim;
    var breite = Math.max(1, +opts.breite || 0);
    var hoehe = Math.max(1, +opts.hoehe || 0);
    var laenge = Math.max(0.01, +opts.laenge || 0);
    var menge = Math.max(1, Math.round(+opts.menge || 1));
    var einzelVol = (breite / 1000) * (hoehe / 1000) * laenge;     // m³ je Stück
    var vol = einzelVol * menge;
    var einzelNetto = Math.max(P.mindestpreis || 0, einzelVol * preisM3);
    var netto = einzelNetto * menge;
    var ust = netto * (P.ust != null ? P.ust : 0.2);
    var brutto = netto + ust;
    var anzQuote = (P.anzahlung != null ? P.anzahlung : 0.5);
    var anzahlung = brutto * anzQuote;
    return {
      preisM3: preisM3, einzelVol: einzelVol, vol: vol,
      einzelNetto: einzelNetto, netto: netto, ust: ust, brutto: brutto,
      anzahlung: anzahlung, rest: brutto - anzahlung, anzQuote: anzQuote,
      breite: breite, hoehe: hoehe, laenge: laenge, menge: menge
    };
  }

  window.MBS = {
    parseQuerschnitt: parseQuerschnitt,
    kalkulation: kalkulation,
    getCart: getCart,
    addToCart: addToCart,
    removeFromCart: removeFromCart,
    setMenge: setMenge,
    clearCart: clearCart,
    cartCount: cartCount,
    lineKey: lineKey,
    updateCartCount: updateCartCount,
    cartTick: cartTick,
    applyHolzart: applyHolzart,
    ringSVG: ringSVG,
    formatEUR: formatEUR,
    products: function () { return window.MBS_PRODUCTS || []; },
    productById: function (id) { return (window.MBS_PRODUCTS || []).find(function (p) { return p.id === id; }); }
  };

  /* ---------------- Generischer "In den Warenkorb"-Hook ---------------- */
  // Buttons mit [data-add-to-cart="<productId>"] funktionieren überall.
  function initAddButtons() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-add-to-cart]");
      if (!btn) return;
      e.preventDefault();
      var id = btn.getAttribute("data-add-to-cart");
      var p = window.MBS.productById(id);
      if (!p) return;
      var scope = btn.closest("[data-product-scope]") || document;
      function val(sel, fallback) {
        var el = scope.querySelector(sel);
        return el ? el.value : fallback;
      }
      addToCart({
        id: p.id,
        name: p.name,
        kategorie: p.kategorie,
        holzart: val('[data-field="holzart"]', p.holzarten[0]),
        querschnitt: val('[data-field="querschnitt"]', p.querschnitte[0]),
        laenge: val('[data-field="laenge"]', p.laengen[0]),
        einheit: p.einheit,
        preis: p.preis,
        verfuegbar: p.verfuegbar,
        menge: Number(val('[data-field="menge"]', 1)) || 1
      });
      cartTick();
    });
  }

  /* ---------------- Init ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    updateCartCount();
    initMobileMenu();
    initHeaderScroll();
    initReveal();
    initHolzartSwatches();
    initAddButtons();
    initLangSwitch();
    document.addEventListener("mbs:cartchange", updateCartCount);
    // Seiten-spezifische Renderer können sich anhängen:
    if (typeof window.MBS_PAGE_INIT === "function") window.MBS_PAGE_INIT(window.MBS);
  });
})();
