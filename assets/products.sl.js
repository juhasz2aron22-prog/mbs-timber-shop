/* =====================================================================
   MBS TIMBER — Podatki o izdelkih (seznam obrata)
   window.MBS_PRODUCTS — globalno polje
   Kategorije:
     01 Žagan les      (SH-)
     02 Lepljen les/BSH(LH-)
     03 Skobljan les   (HW-)
     04 Letve          (LA-)
     05 Izdelava po meri(MA-)
   Enote: €/m³, €/tm, €/kos
   ===================================================================== */
(function () {
  "use strict";

  // Osnovni podatki o vrsti lesa — krmilijo SVG-fill, barvo branik in gostoto branik
  window.MBS_HOLZARTEN = {
    Smreka: { fill: "#EAD7AE", ring: "#C2A05E", dichte: 6, beschreibung: "Svetla, lahka, vsestranska — standard v lesni gradnji." },
    Jelka:  { fill: "#E3D2B4", ring: "#B59663", dichte: 7, beschreibung: "Nevtralnega tona, malo smole, oblikovno stabilna pri sušenju." },
    "Macesen": { fill: "#E0BE8F", ring: "#9A6A36", dichte: 9, beschreibung: "Toplejši, rdečkast, gostejše branike — robusten za zunanjo uporabo." }
  };

  window.MBS_PRODUCTS = [
    /* ---------------- 01 ŽAGAN LES ---------------- */
    {
      id: "SH-204",
      kategorie: "01", kategorieName: "Žagan les",
      name: "Tram / kvadratni les",
      holzarten: ["Smreka", "Jelka", "Macesen"],
      querschnitte: ["60×80", "80×80", "80×120", "100×100", "120×120"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "tm",
      preis: 4.85,
      verfuegbar: "Na zalogi",
      bearbeitung: "žagano",
      kurz: "Nosilni tram, žagan, za lesno gradnjo in konstrukcijo.",
      beschreibung: "Tram iz koroškega iglavca, žagan. Klasičen prerez za nosilne in nenosilne uporabe v lesni gradnji."
    },
    {
      id: "SH-211",
      kategorie: "01", kategorieName: "Žagan les",
      name: "Deske, žagane",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["24×120", "24×150", "28×150", "28×200"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 268.00,
      verfuegbar: "Na zalogi",
      bearbeitung: "žagano",
      kurz: "Opažne in embalažne deske, sveže ali sušene.",
      beschreibung: "Deske v običajnih debelinah za opaž, embalažo in enostavno oblogo. Na voljo sveže ali tehnično sušene."
    },
    {
      id: "SH-225",
      kategorie: "01", kategorieName: "Žagan les",
      name: "Embalažni les / prizme",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["40×60", "50×70", "60×80"],
      laengen: [2.0, 3.0, 4.0],
      einheit: "m³",
      preis: 232.00,
      verfuegbar: "Na zalogi",
      bearbeitung: "žagano",
      kurz: "Prizme in klade za industrijsko embalažo in palete.",
      beschreibung: "Ekonomičen embalažni les in prizme za palete, zaboje in zavarovanje tovora. Količinski pogoji na povpraševanje."
    },
    {
      id: "SH-240",
      kategorie: "01", kategorieName: "Žagan les",
      name: "Stebri",
      holzarten: ["Smreka", "Macesen"],
      querschnitte: ["80×160", "100×200", "120×200"],
      laengen: [4.0, 5.0, 6.0],
      einheit: "tm",
      preis: 9.40,
      verfuegbar: "Na zalogi",
      bearbeitung: "žagano",
      kurz: "Močni prerezi za nosilne stebre in prečke.",
      beschreibung: "Stebri v močnih prerezih za skeletno gradnjo, pergole in nosilne konstrukcije."
    },

    /* ---------------- 02 LEPLJEN LES / BSH ---------------- */
    {
      id: "LH-118",
      kategorie: "02", kategorieName: "Lepljen les (BSH/lameliran les)",
      name: "Konstrukcijski masivni les KVH",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["60×120", "80×160", "100×200", "120×240"],
      laengen: [4.0, 5.0, 6.0, 8.0],
      einheit: "tm",
      preis: 7.90,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Tehnično sušen, dimenzijsko stabilen, skobljan — za vidno lesno gradnjo.",
      beschreibung: "Konstrukcijski masivni les (KVH) po DIN, tehnično sušen na 15 % vlažnosti lesa, štiristransko skobljan in posnet. Dimenzijsko stabilen in malo razpok za tesarstvo in montažno gradnjo."
    },
    {
      id: "LH-132",
      kategorie: "02", kategorieName: "Lepljen les (BSH/lameliran les)",
      name: "Lepljen lameliran les BSH",
      holzarten: ["Smreka", "Macesen"],
      querschnitte: ["100×200", "120×280", "140×360", "160×440"],
      laengen: [6.0, 8.0, 10.0, 12.0],
      einheit: "tm",
      preis: 18.60,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Večslojno lepljen, velike razpetine, oblikovno stabilen.",
      beschreibung: "Lepljen lameliran les (BSH / lepljen nosilec) iz več sušenih lamel. Razpoke se pojavljajo bistveno redkeje kot pri masivnem lesu — idealen za odprta ostrešja in vidne nosilne konstrukcije z velikimi razpetinami."
    },
    {
      id: "LH-145",
      kategorie: "02", kategorieName: "Lepljen les (BSH/lameliran les)",
      name: "Duo-/Trio-tramovi",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["120×200", "140×240", "160×280"],
      laengen: [5.0, 6.0, 8.0],
      einheit: "tm",
      preis: 14.20,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Dvo- oz. troslojno lepljen — malo razpok na vidnem delu.",
      beschreibung: "Duo- in Trio-tramovi iz dveh ali treh lepljenih lamel iz sušenega lesa. Bistveno manj razpok kot masivni les — povsod, kjer nastanek razpok ni zaželen."
    },

    /* ---------------- 03 SKOBLJAN LES ---------------- */
    {
      id: "HW-308",
      kategorie: "03", kategorieName: "Skobljan les",
      name: "Profilne deske pero in utor",
      holzarten: ["Smreka", "Macesen"],
      querschnitte: ["19×121", "19×146", "27×146"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "m³",
      preis: 412.00,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Deske s peresom in utorom za steno, strop in fasado.",
      beschreibung: "Profilne deske s peresom in utorom, lepo skobljane. Za notranjo oblogo, strope in prezračevane fasade."
    },
    {
      id: "HW-321",
      kategorie: "03", kategorieName: "Skobljan les",
      name: "Savna profil",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["15×90", "15×120"],
      laengen: [2.0, 2.5, 3.0],
      einheit: "tm",
      preis: 3.95,
      verfuegbar: "Na zalogi",
      bearbeitung: "brušeno",
      kurz: "Brez grč in brušeno — za gradnjo savn in notranjo ureditev.",
      beschreibung: "Savna profil iz blaga brez grč, brušen. Prijetna površina in malo izločanja smole za savne in vlažnim razmeram izpostavljene prostore."
    },
    {
      id: "HW-334",
      kategorie: "03", kategorieName: "Skobljan les",
      name: "Gladke robne deske",
      holzarten: ["Macesen"],
      querschnitte: ["20×140", "24×160"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "tm",
      preis: 5.60,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Gladko skobljane macesnove deske za fasado in teraso.",
      beschreibung: "Gladke robne deske iz macesna, vsestransko skobljane. Odporne na vremenske vplive za fasado, teraso in zunanjo oblogo."
    },

    /* ---------------- 04 LETVE ---------------- */
    {
      id: "LA-402",
      kategorie: "04", kategorieName: "Letve",
      name: "Strešne letve, žagane",
      holzarten: ["Smreka", "Jelka"],
      querschnitte: ["30×50", "40×60", "50×80"],
      laengen: [3.0, 4.0, 5.0],
      einheit: "tm",
      preis: 1.35,
      verfuegbar: "Na zalogi",
      bearbeitung: "žagano",
      kurz: "Standardizirane strešne letve, sortirane in žagane.",
      beschreibung: "Strešne letve v standardiziranih prerezih, žagane in sortirane. Za podkonstrukcijo strehe in letvanje."
    },
    {
      id: "LA-415",
      kategorie: "04", kategorieName: "Letve",
      name: "Rombne letve, skobljane",
      holzarten: ["Macesen", "Smreka"],
      querschnitte: ["27×68"],
      laengen: [3.0, 4.0, 5.0, 6.0],
      einheit: "tm",
      preis: 2.85,
      verfuegbar: "Na zalogi",
      bearbeitung: "skobljano",
      kurz: "Profilirane rombne letve za odprte fasade.",
      beschreibung: "Rombne letve, skobljane in posnete, za sodobne odprte letvene fasade z definirano senčno fugo."
    },
    {
      id: "LA-428",
      kategorie: "04", kategorieName: "Letve",
      name: "Kontra letve, brušene",
      holzarten: ["Smreka"],
      querschnitte: ["24×48", "30×50"],
      laengen: [3.0, 4.0],
      einheit: "tm",
      preis: 1.10,
      verfuegbar: "Na zalogi",
      bearbeitung: "brušeno",
      kurz: "Kontra letve za prezračevane sestave.",
      beschreibung: "Kontra letve, brušene, za prezračevane strešne in fasadne sestave. Dimenzijsko natančne in lepo sortirane."
    },

    /* ---------------- 05 IZDELAVA PO MERI ---------------- */
    {
      id: "MA-501",
      kategorie: "05", kategorieName: "Izdelava po meri",
      name: "Poseben prerez po izmeri",
      holzarten: ["Smreka", "Jelka", "Macesen"],
      querschnitte: ["nach Aufmaß"],
      laengen: ["nach Aufmaß"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Izdelava po meri",
      bearbeitung: "po želji",
      kurz: "Individualni prerezi in dolžine — osebno svetovanje.",
      beschreibung: "Posebni prerezi, nadmerne dolžine in posebne obdelave po vaši izmeri. Strokovno vam svetujemo in pravočasno pripravimo vašo ponudbo."
    },
    {
      id: "MA-512",
      kategorie: "05", kategorieName: "Izdelava po meri",
      name: "Razrez po načrtu",
      holzarten: ["Smreka", "Macesen"],
      querschnitte: ["nach Plan"],
      laengen: ["nach Plan"],
      einheit: "Angebot",
      preis: null,
      verfuegbar: "Izdelava po meri",
      bearbeitung: "po načrtu",
      kurz: "Projektna izdelava za lesno gradnjo in montažno hišo.",
      beschreibung: "Projektni razrez in tesarski razrez po vaših načrtih. Za tesarske delavnice, lesnogradbena podjetja in proizvajalce montažnih hiš."
    }
  ];

  // Metapodatki kategorij za pregled registra
  window.MBS_KATEGORIEN = [
    { num: "01", id: "01", name: "Žagan les", kurz: "Tram, prizme, deske, stebri — žagano iz koroškega iglavca." },
    { num: "02", id: "02", name: "Lepljen les (BSH/lameliran les)", kurz: "KVH, lepljen lameliran les, Duo-/Trio-tramovi — večslojno sušeno, malo razpok." },
    { num: "03", id: "03", name: "Skobljan les", kurz: "Profilne deske, savna profili, pero in utor — lepo skobljano in brušeno." },
    { num: "04", id: "04", name: "Letve", kurz: "Strešne letve, kontra in rombne letve — žagano, skobljano ali brušeno." },
    { num: "05", id: "05", name: "Izdelava po meri", kurz: "Posebni prerezi in razrez po izmeri — z osebnim svetovanjem." }
  ];

  /* ---- Cenovni model za kalkulator po meri (€/m³, na osnovi prostornine) ---- */
  window.MBS_PREIS = {
    // Osnovna cena po vrsti lesa (€/m³)
    holzart: { "Smreka": 290, "Jelka": 310, "Macesen": 430 },
    // Pribitek po obdelavi
    bearbeitung: { "žagano": 1.0, "skobljano": 1.32, "brušeno": 1.45, "po želji": 1.35, "po načrtu": 1.4 },
    // Pribitek za lepljen lepljen les/BSH (kategorija 02)
    leimaufschlag: 1.6,
    ust: 0.20,        // 20 % DDV (Avstrija)
    anzahlung: 0.5,   // 50 % predplačila (are) na spletu
    mindestpreis: 45,           // Najnižja vrednost postavke neto (€)
    mindestbestellwert: 250     // Najnižja vrednost naročila na naročilo, neto (€)
  };

  /* ---- Meje mer za konfigurator (mm oz. m) ---- */
  window.MBS_MASSE = {
    breite: { min: 20, max: 320, step: 5 },
    hoehe:  { min: 20, max: 420, step: 5 },
    laenge: { min: 0.5, max: 13, step: 0.5 },
    menge:  { min: 1, max: 999, step: 1 }
  };
})();
