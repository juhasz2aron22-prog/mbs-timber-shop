/* =====================================================================
   MBS TIMBER — Product data (mill catalogue)
   window.MBS_PRODUCTS — global array
   Categories:
     01 Sawn timber       (SH-)
     02 Glulam / BSH      (LH-)
     03 Planed timber     (HW-)
     04 Laths             (LA-)
     05 Custom-made       (MA-)
   Units: €/m³, €/lfm, €/piece
   ===================================================================== */
(function () {
  "use strict";

  // Wood species master data — controls SVG fill, growth-ring colour & ring density
  window.MBS_HOLZARTEN = {
    Spruce: { fill: "#EAD7AE", ring: "#C2A05E", dichte: 6, beschreibung: "Light, lightweight, versatile — the standard in timber construction." },
    Fir:    { fill: "#E3D2B4", ring: "#B59663", dichte: 7, beschreibung: "Neutral in tone, low in resin, dimensionally stable when dried." },
    "Larch": { fill: "#E0BE8F", ring: "#9A6A36", dichte: 9, beschreibung: "Warmer, reddish, denser rings — robust for outdoor use." }
  };

  window.MBS_PRODUCTS = [
    /* ---------------- 01 SAWN TIMBER ---------------- */
    {
      id: "SH-204",
      kategorie: "01", kategorieName: "Sawn timber",
      name: "Square timber / Squared beam",
      holzarten: ["Spruce", "Fir", "Larch"],
      querschnitte: ["60×80", "80×80", "80×120", "100×100", "120×120"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 4.85,
      verfuegbar: "In stock",
      bearbeitung: "sawn",
      kurz: "Load-bearing square timber, sawn/rough, for timber construction and structures.",
      beschreibung: "Square timber from Carinthian softwood, sawn/rough cut. Classic cross-section for load-bearing and non-load-bearing applications in timber construction."
    },
    {
      id: "SH-211",
      kategorie: "01", kategorieName: "Sawn timber",
      name: "Boards, sawn/rough",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["24×120", "24×150", "28×150", "28×200"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 268.00,
      verfuegbar: "In stock",
      bearbeitung: "sawn",
      kurz: "Formwork and packaging boards, fresh or kiln-dried.",
      beschreibung: "Boards in common thicknesses for formwork, packaging and simple cladding. Available fresh or technically kiln-dried."
    },
    {
      id: "SH-225",
      kategorie: "01", kategorieName: "Sawn timber",
      name: "Packaging timber / Prisms",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["40×60", "50×70", "60×80"],
      laengen: [2.0, 3.0, 4.0],
      einheit: "m³",
      preis: 232.00,
      verfuegbar: "In stock",
      bearbeitung: "sawn",
      kurz: "Prisms and blocks for industrial packaging and pallets.",
      beschreibung: "Economical packaging timber and prisms for pallets, crates and load securing. Volume-based terms on request."
    },
    {
      id: "SH-240",
      kategorie: "01", kategorieName: "Sawn timber",
      name: "Posts",
      holzarten: ["Spruce", "Larch"],
      querschnitte: ["80×160", "100×200", "120×200"],
      laengen: [4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 9.40,
      verfuegbar: "In stock",
      bearbeitung: "sawn",
      kurz: "Strong cross-sections for load-bearing posts and rails.",
      beschreibung: "Post timber in strong cross-sections for skeleton construction, pergolas and load-bearing structures."
    },

    /* ---------------- 02 GLULAM / BSH ---------------- */
    {
      id: "LH-118",
      kategorie: "02", kategorieName: "Glued laminated timber (Glulam)",
      name: "Structural solid timber KVH",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["60×120", "80×160", "100×200", "120×240"],
      laengen: [4.0, 5.0, 6.0, 8.0],
      einheit: "lfm",
      preis: 7.90,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Technically dried, dimensionally stable, planed — for visible timber construction.",
      beschreibung: "Structural solid timber (KVH) to DIN, technically dried to 15 % wood moisture, planed on four sides and chamfered. Dimensionally stable and low-cracking for carpentry and prefabricated house construction."
    },
    {
      id: "LH-132",
      kategorie: "02", kategorieName: "Glued laminated timber (Glulam)",
      name: "Glued laminated timber BSH",
      holzarten: ["Spruce", "Larch"],
      querschnitte: ["100×200", "120×280", "140×360", "160×440"],
      laengen: [6.0, 8.0, 10.0, 12.0],
      einheit: "lfm",
      preis: 18.60,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Multi-layer glued, high spans, dimensionally stable.",
      beschreibung: "Glued laminated timber (BSH / glulam beam) bonded from several dried lamellae. Cracks occur far less frequently than with solid timber — ideal for open roof structures and visible load-bearing frames with large spans."
    },
    {
      id: "LH-145",
      kategorie: "02", kategorieName: "Glued laminated timber (Glulam)",
      name: "Duo / Trio beams",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["120×200", "140×240", "160×280"],
      laengen: [5.0, 6.0, 8.0],
      einheit: "lfm",
      preis: 14.20,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Two- or three-part glued — low-cracking in the visible area.",
      beschreibung: "Duo and trio beams made of two or three glued lamellae of dried wood. Considerably less prone to cracking than solid timber — wherever crack formation is a disadvantage."
    },

    /* ---------------- 03 PLANED TIMBER ---------------- */
    {
      id: "HW-308",
      kategorie: "03", kategorieName: "Planed timber",
      name: "Profile boards tongue & groove",
      holzarten: ["Spruce", "Larch"],
      querschnitte: ["19×121", "19×146", "27×146"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 412.00,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Tongue-and-groove boards for wall, ceiling and façade.",
      beschreibung: "Profile boards with tongue and groove, cleanly planed. For interior cladding, ceilings and rear-ventilated façades."
    },
    {
      id: "HW-321",
      kategorie: "03", kategorieName: "Planed timber",
      name: "Sauna profile",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["15×90", "15×120"],
      laengen: [2.0, 2.5, 3.0],
      einheit: "lfm",
      preis: 3.95,
      verfuegbar: "In stock",
      bearbeitung: "sanded",
      kurz: "Low in knots and sanded — for sauna building and interior fitting.",
      beschreibung: "Sauna profile made of low-knot, sanded material. Pleasant surface and low resin formation for saunas and moisture-exposed rooms."
    },
    {
      id: "HW-334",
      kategorie: "03", kategorieName: "Planed timber",
      name: "Smooth trim boards",
      holzarten: ["Larch"],
      querschnitte: ["20×140", "24×160"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 5.60,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Smoothly planed larch boards for façade and terrace.",
      beschreibung: "Smooth trim boards made of larch, planed on all sides. Weather-resistant for façade, terrace and exterior cladding."
    },

    /* ---------------- 04 LATHS ---------------- */
    {
      id: "LA-402",
      kategorie: "04", kategorieName: "Laths",
      name: "Roof laths, sawn/rough",
      holzarten: ["Spruce", "Fir"],
      querschnitte: ["30×50", "40×60", "50×80"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "lfm",
      preis: 1.35,
      verfuegbar: "In stock",
      bearbeitung: "sawn",
      kurz: "Standardised roof laths, sorted and sawn/rough.",
      beschreibung: "Roof laths in standardised cross-sections, sawn/rough and sorted. For roof substructures and battening."
    },
    {
      id: "LA-415",
      kategorie: "04", kategorieName: "Laths",
      name: "Rhombus battens, planed",
      holzarten: ["Larch", "Spruce"],
      querschnitte: ["27×68"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 2.85,
      verfuegbar: "In stock",
      bearbeitung: "planed",
      kurz: "Profiled rhombus battens for open façades.",
      beschreibung: "Rhombus battens, planed and chamfered, for modern open lath façades with a defined shadow gap."
    },
    {
      id: "LA-428",
      kategorie: "04", kategorieName: "Laths",
      name: "Counter battens, sanded",
      holzarten: ["Spruce"],
      querschnitte: ["24×48", "30×50"],
      laengen: [3.0, 4.0],
      einheit: "lfm",
      preis: 1.10,
      verfuegbar: "In stock",
      bearbeitung: "sanded",
      kurz: "Counter battens for rear-ventilated assemblies.",
      beschreibung: "Counter battens, sanded, for rear-ventilated roof and façade assemblies. Dimensionally accurate and cleanly sorted."
    },

    /* ---------------- 05 CUSTOM-MADE ---------------- */
    {
      id: "MA-501",
      kategorie: "05", kategorieName: "Custom-made",
      name: "Special cross-section to measurement",
      holzarten: ["Spruce", "Fir", "Larch"],
      querschnitte: ["nach Aufmaß"],
      laengen: ["nach Aufmaß"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Custom-made",
      bearbeitung: "to request",
      kurz: "Individual cross-sections and lengths — personal consultation.",
      beschreibung: "Special cross-sections, oversized lengths and special processing to your measurements. We advise you competently and calculate your quote on schedule."
    },
    {
      id: "MA-512",
      kategorie: "05", kategorieName: "Custom-made",
      name: "Cutting to plan",
      holzarten: ["Spruce", "Larch"],
      querschnitte: ["nach Plan"],
      laengen: ["nach Plan"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Custom-made",
      bearbeitung: "to plan",
      kurz: "Project-specific manufacturing for timber and prefabricated house construction.",
      beschreibung: "Project-specific cutting and pre-cutting according to your plans. For carpentries, timber construction companies and prefabricated house manufacturers."
    }
  ];

  // Category metadata for the register overview
  window.MBS_KATEGORIEN = [
    { num: "01", id: "01", name: "Sawn timber", kurz: "Square timber, prisms, boards, posts — sawn/rough from Carinthian softwood." },
    { num: "02", id: "02", name: "Glued laminated timber (Glulam)", kurz: "KVH, glued laminated timber, duo/trio beams — multi-layer dried, low-cracking." },
    { num: "03", id: "03", name: "Planed timber", kurz: "Profile boards, sauna profiles, tongue & groove — cleanly planed and sanded." },
    { num: "04", id: "04", name: "Laths", kurz: "Roof laths, counter and rhombus battens — sawn/rough, planed or sanded." },
    { num: "05", id: "05", name: "Custom-made", kurz: "Special cross-sections and cutting to measurement — with personal consultation." }
  ];

  /* ---- Pricing model for the made-to-measure calculator (€/m³, volume-based) ---- */
  window.MBS_PREIS = {
    // Base price per wood species (€/m³)
    holzart: { "Spruce": 290, "Fir": 310, "Larch": 430 },
    // Surcharge per processing
    bearbeitung: { "sawn": 1.0, "planed": 1.32, "sanded": 1.45, "to request": 1.35, "to plan": 1.4 },
    // Surcharge for glued glulam/BSH (category 02)
    leimaufschlag: 1.6,
    ust: 0.20,        // 20 % VAT (Austria)
    anzahlung: 0.5,   // 50 % deposit online
    mindestpreis: 45,           // Minimum line value, net (€)
    mindestbestellwert: 250     // Minimum order value per order, net (€)
  };

  /* ---- Dimension limits for the configurator (mm or m) ---- */
  window.MBS_MASSE = {
    breite: { min: 20, max: 320, step: 5 },
    hoehe:  { min: 20, max: 420, step: 5 },
    laenge: { min: 0.5, max: 13, step: 0.5 },
    menge:  { min: 1, max: 999, step: 1 }
  };
})();
