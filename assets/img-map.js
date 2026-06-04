/* =====================================================================
   MBS TIMBER — Bild-Zuordnung
   Produktbilder: echte, freigestellte MBS-Produktfotos (transparent .png)
   Stimmungsbilder/Hintergründe: lokale Fotos (assets/img/*.jpg)
   ===================================================================== */
(function () {
  "use strict";
  // Sprachordner (/en/, /sl/) brauchen ../assets/, Root assets/
  var P = (/\/(en|sl)\//.test(location.pathname) ? "../assets/img/" : "assets/img/");

  // Kategorie -> echtes freigestelltes Produktfoto (von mbs-timber.com)
  var KAT_CUT = {
    "01": P + "prod-schnittholz.png",
    "02": P + "prod-leimholz.png",
    "03": P + "prod-hobelware.png",
    "04": P + "prod-latten.png",
    "05": P + "prod-bespoke.png"
  };
  // Produkt-Präfix -> Kategorie
  function katOf(id) {
    var pre = String(id).slice(0, 2);
    return ({ "SH": "01", "LH": "02", "HW": "03", "LA": "04", "MA": "05" })[pre] || "01";
  }

  window.MBS_BILD = { kategorie: KAT_CUT, fallback: KAT_CUT["01"] };

  window.MBS_bild = function (id) {
    return KAT_CUT[katOf(id)] || window.MBS_BILD.fallback;
  };
  window.MBS_katBild = function (kat) {
    return KAT_CUT[kat] || window.MBS_BILD.fallback;
  };
})();
