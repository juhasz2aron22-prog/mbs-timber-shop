/* =====================================================================
   MBS TIMBER — Produktdaten (Werkverzeichnis)
   window.MBS_PRODUCTS — globales Array
   Kategorien:
     01 Schnittholz   (SH-)
     02 Leimholz/BSH  (LH-)
     03 Hobelware     (HW-)
     04 Latten        (LA-)
     05 Maßanfertigung(MA-)
   Einheiten: €/m³, €/lfm, €/Stück
   ===================================================================== */
(function () {
  "use strict";

  // Holzart-Stammdaten — steuern SVG-Fill, Jahrringfarbe & Ringdichte
  window.MBS_HOLZARTEN = {
    Fichte: { fill: "#EAD7AE", ring: "#C2A05E", dichte: 6, beschreibung: "Hell, leicht, vielseitig — der Standard im Holzbau." },
    Tanne:  { fill: "#E3D2B4", ring: "#B59663", dichte: 7, beschreibung: "Neutral im Ton, harzarm, formstabil bei Trocknung." },
    "Lärche": { fill: "#E0BE8F", ring: "#9A6A36", dichte: 9, beschreibung: "Wärmer, rötlich, dichtere Ringe — robust im Außenbereich." }
  };

  window.MBS_PRODUCTS = [
    /* ---------------- 01 SCHNITTHOLZ ---------------- */
    {
      id: "SH-204",
      kategorie: "01", kategorieName: "Schnittholz",
      name: "Kantholz / Vierkant",
      holzarten: ["Fichte", "Tanne", "Lärche"],
      querschnitte: ["60×80", "80×80", "80×120", "100×100", "120×120"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 4.85,
      verfuegbar: "Lagerware",
      bearbeitung: "rau",
      kurz: "Tragendes Kantholz, sägerau, für Holzbau und Konstruktion.",
      beschreibung: "Kantholz aus Kärntner Nadelholz, sägerau geschnitten. Klassischer Querschnitt für tragende und nichttragende Anwendungen im Holzbau."
    },
    {
      id: "SH-211",
      kategorie: "01", kategorieName: "Schnittholz",
      name: "Bretter, sägerau",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["24×120", "24×150", "28×150", "28×200"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 268.00,
      verfuegbar: "Lagerware",
      bearbeitung: "rau",
      kurz: "Schalungs- und Verpackungsbretter, frisch oder getrocknet.",
      beschreibung: "Bretter in gängigen Stärken für Schalung, Verpackung und einfache Verkleidung. Lieferbar frisch oder technisch getrocknet."
    },
    {
      id: "SH-225",
      kategorie: "01", kategorieName: "Schnittholz",
      name: "Verpackungsholz / Prismen",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["40×60", "50×70", "60×80"],
      laengen: [2.0, 3.0, 4.0],
      einheit: "m³",
      preis: 232.00,
      verfuegbar: "Lagerware",
      bearbeitung: "rau",
      kurz: "Prismen und Klötze für Industrieverpackung und Paletten.",
      beschreibung: "Wirtschaftliches Verpackungsholz und Prismen für Paletten, Kisten und Ladungssicherung. Mengenabhängige Konditionen auf Anfrage."
    },
    {
      id: "SH-240",
      kategorie: "01", kategorieName: "Schnittholz",
      name: "Pfosten",
      holzarten: ["Fichte", "Lärche"],
      querschnitte: ["80×160", "100×200", "120×200"],
      laengen: [4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 9.40,
      verfuegbar: "Lagerware",
      bearbeitung: "rau",
      kurz: "Starke Querschnitte für tragende Pfosten und Riegel.",
      beschreibung: "Pfostenware in kräftigen Querschnitten für Skelettbau, Pergola und tragende Konstruktionen."
    },

    /* ---------------- 02 LEIMHOLZ / BSH ---------------- */
    {
      id: "LH-118",
      kategorie: "02", kategorieName: "Leimholz / BSH",
      name: "Konstruktionsvollholz KVH",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["60×120", "80×160", "100×200", "120×240"],
      laengen: [4.0, 5.0, 6.0, 8.0],
      einheit: "lfm",
      preis: 7.90,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Technisch getrocknet, maßhaltig, gehobelt — für sichtbaren Holzbau.",
      beschreibung: "Konstruktionsvollholz (KVH) nach DIN, technisch getrocknet auf 15 % Holzfeuchte, vierseitig gehobelt und gefast. Maßhaltig und rissarm für Zimmerei und Fertighausbau."
    },
    {
      id: "LH-132",
      kategorie: "02", kategorieName: "Leimholz / BSH",
      name: "Brettschichtholz BSH",
      holzarten: ["Fichte", "Lärche"],
      querschnitte: ["100×200", "120×280", "140×360", "160×440"],
      laengen: [6.0, 8.0, 10.0, 12.0],
      einheit: "lfm",
      preis: 18.60,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Mehrschichtig verleimt, hohe Spannweiten, formstabil.",
      beschreibung: "Brettschichtholz (BSH / Leimbinder) aus mehreren getrockneten Lamellen verleimt. Risse treten deutlich seltener auf als bei Vollholz — ideal für offene Dachstühle und sichtbare Tragwerke mit großen Spannweiten."
    },
    {
      id: "LH-145",
      kategorie: "02", kategorieName: "Leimholz / BSH",
      name: "Duo- / Trio-Balken",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["120×200", "140×240", "160×280"],
      laengen: [5.0, 6.0, 8.0],
      einheit: "lfm",
      preis: 14.20,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Zwei- bzw. dreiteilig verleimt — rissarm im Sichtbereich.",
      beschreibung: "Duo- und Trio-Balken aus zwei oder drei verleimten Lamellen aus getrocknetem Holz. Deutlich rissärmer als Vollholz — überall dort, wo Rissbildung von Nachteil ist."
    },

    /* ---------------- 03 HOBELWARE ---------------- */
    {
      id: "HW-308",
      kategorie: "03", kategorieName: "Hobelware",
      name: "Profilbretter Nut & Feder",
      holzarten: ["Fichte", "Lärche"],
      querschnitte: ["19×121", "19×146", "27×146"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 412.00,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Nut- und Federbretter für Wand, Decke und Fassade.",
      beschreibung: "Profilbretter mit Nut und Feder, sauber gehobelt. Für Innenverkleidung, Decken und hinterlüftete Fassaden."
    },
    {
      id: "HW-321",
      kategorie: "03", kategorieName: "Hobelware",
      name: "Saunaprofil",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["15×90", "15×120"],
      laengen: [2.0, 2.5, 3.0],
      einheit: "lfm",
      preis: 3.95,
      verfuegbar: "Lagerware",
      bearbeitung: "geschliffen",
      kurz: "Astarm und geschliffen — für Saunabau und Innenausbau.",
      beschreibung: "Saunaprofil aus astarmer, geschliffener Ware. Angenehme Oberfläche und geringe Harzbildung für Saunen und feuchteexponierte Räume."
    },
    {
      id: "HW-334",
      kategorie: "03", kategorieName: "Hobelware",
      name: "Glatte Saumbretter",
      holzarten: ["Lärche"],
      querschnitte: ["20×140", "24×160"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 5.60,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Glatt gehobelte Lärchenbretter für Fassade und Terrasse.",
      beschreibung: "Glatte Saumbretter aus Lärche, allseitig gehobelt. Witterungsbeständig für Fassade, Terrasse und Außenverkleidung."
    },

    /* ---------------- 04 LATTEN ---------------- */
    {
      id: "LA-402",
      kategorie: "04", kategorieName: "Latten",
      name: "Dachlatten, sägerau",
      holzarten: ["Fichte", "Tanne"],
      querschnitte: ["30×50", "40×60", "50×80"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "lfm",
      preis: 1.35,
      verfuegbar: "Lagerware",
      bearbeitung: "rau",
      kurz: "Genormte Dachlatten, sortiert und sägerau.",
      beschreibung: "Dachlatten in genormten Querschnitten, sägerau und sortiert. Für Dachunterkonstruktion und Lattung."
    },
    {
      id: "LA-415",
      kategorie: "04", kategorieName: "Latten",
      name: "Rhombusleisten, gehobelt",
      holzarten: ["Lärche", "Fichte"],
      querschnitte: ["27×68"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "lfm",
      preis: 2.85,
      verfuegbar: "Lagerware",
      bearbeitung: "gehobelt",
      kurz: "Profilierte Rhombusleisten für offene Fassaden.",
      beschreibung: "Rhombusleisten, gehobelt und gefast, für moderne offene Lattenfassaden mit definierter Schattenfuge."
    },
    {
      id: "LA-428",
      kategorie: "04", kategorieName: "Latten",
      name: "Konterlatten, geschliffen",
      holzarten: ["Fichte"],
      querschnitte: ["24×48", "30×50"],
      laengen: [3.0, 4.0],
      einheit: "lfm",
      preis: 1.10,
      verfuegbar: "Lagerware",
      bearbeitung: "geschliffen",
      kurz: "Konterlatten für hinterlüftete Aufbauten.",
      beschreibung: "Konterlatten, geschliffen, für hinterlüftete Dach- und Fassadenaufbauten. Maßgenau und sauber sortiert."
    },

    /* ---------------- 05 MASSANFERTIGUNG ---------------- */
    {
      id: "MA-501",
      kategorie: "05", kategorieName: "Maßanfertigung",
      name: "Sonderquerschnitt nach Aufmaß",
      holzarten: ["Fichte", "Tanne", "Lärche"],
      querschnitte: ["nach Aufmaß"],
      laengen: ["nach Aufmaß"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Maßanfertigung",
      bearbeitung: "nach Wunsch",
      kurz: "Individuelle Querschnitte und Längen — persönliche Beratung.",
      beschreibung: "Sonderquerschnitte, Überlängen und Sonderbearbeitungen nach Ihrem Aufmaß. Wir beraten Sie kompetent und kalkulieren Ihr Angebot termingerecht."
    },
    {
      id: "MA-512",
      kategorie: "05", kategorieName: "Maßanfertigung",
      name: "Abbund nach Plan",
      holzarten: ["Fichte", "Lärche"],
      querschnitte: ["nach Plan"],
      laengen: ["nach Plan"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Maßanfertigung",
      bearbeitung: "nach Plan",
      kurz: "Projektbezogene Fertigung für Holzbau und Fertighaus.",
      beschreibung: "Projektbezogener Zuschnitt und Abbund nach Ihren Plänen. Für Zimmereien, Holzbauunternehmen und Fertighaushersteller."
    }
  ];

  // Kategorie-Metadaten für Register-Übersicht
  window.MBS_KATEGORIEN = [
    { num: "01", id: "01", name: "Schnittholz", kurz: "Kantholz, Prismen, Bretter, Pfosten — sägerau aus Kärntner Nadelholz." },
    { num: "02", id: "02", name: "Leimholz / BSH", kurz: "KVH, Brettschichtholz, Duo-/Trio-Balken — mehrschichtig getrocknet, rissarm." },
    { num: "03", id: "03", name: "Hobelware", kurz: "Profilbretter, Saunaprofile, Nut & Feder — sauber gehobelt und geschliffen." },
    { num: "04", id: "04", name: "Latten", kurz: "Dachlatten, Konter- und Rhombusleisten — rau, gehobelt oder geschliffen." },
    { num: "05", id: "05", name: "Maßanfertigung", kurz: "Sonderquerschnitte und Abbund nach Aufmaß — mit persönlicher Beratung." }
  ];

  /* ---- Preismodell für den Maß-Kalkulator (€/m³, volumenbasiert) ---- */
  window.MBS_PREIS = {
    // Grundpreis je Holzart (€/m³)
    holzart: { "Fichte": 290, "Tanne": 310, "Lärche": 430 },
    // Aufschlag je Bearbeitung
    bearbeitung: { "rau": 1.0, "gehobelt": 1.32, "geschliffen": 1.45, "nach Wunsch": 1.35, "nach Plan": 1.4 },
    // Aufschlag für verleimtes Leimholz/BSH (Kategorie 02)
    leimaufschlag: 1.6,
    ust: 0.20,        // 20 % USt (Österreich)
    anzahlung: 0.5,   // 50 % Anzahlung online
    mindestpreis: 45,           // Mindest-Positionswert netto (€)
    mindestbestellwert: 250     // Mindestbestellwert pro Bestellung, netto (€)
  };

  /* ---- Maß-Grenzen für den Konfigurator (mm bzw. m) ---- */
  window.MBS_MASSE = {
    breite: { min: 20, max: 320, step: 5 },
    hoehe:  { min: 20, max: 420, step: 5 },
    laenge: { min: 0.5, max: 13, step: 0.5 },
    menge:  { min: 1, max: 999, step: 1 }
  };
})();
