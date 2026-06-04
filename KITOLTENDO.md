# MBS Timber — mit kell még kitölteni / ellenőrizni az élesítés előtt

Ez a fájl összegyűjti, amit **csak a cég tud megadni**, és amit a kódban hol kell átírni.
A site amúgy kész és működik (statikus oldal, `assets/` mappával).

---

## 1) Jogi oldalak — `[BITTE AUSFÜLLEN]` helyek
A három jogi oldal sablonként kész, de pár adatot be kell írni, és **ügyvéddel/könyvelővel jóvá kell hagyatni**.

**impressum.html**
- Firmenbuchnummer (pl. FN 123456 a)
- Firmenbuchgericht (pl. Landesgericht Klagenfurt)
- UID-Nummer (ATU…)
- Geschäftsführer neve(i)

**datenschutz.html**
- Hosting-szolgáltató neve + címe (ahova publikáljátok)
- (ajánlott) Google Fonts helyi hosztolása az IP-átadás elkerüléséért

**agb.html**
- ÁFA-kulcs megerősítése (most: netto + 20% USt)
- Fizetési mód / szolgáltató neve
- Liefergebiet / fuvarköltség
- Widerruf (elállás) szövegének jogi ellenőrzése — Maßanfertigungnál általában kizárt

---

## 2) Árak — `assets/products.js`, `MBS_PREIS` blokk
A kalkulátor ezekből számol (€/m³). **A valódi árlistára kell cserélni.**
```
holzart:      Fichte 290, Tanne 310, Lärche 430   (€/m³ alapár)
bearbeitung:  rau 1.0, gehobelt 1.32, geschliffen 1.45, nach Wunsch 1.35, nach Plan 1.4
leimaufschlag: 1.6   (ragasztott fa / BSH felár)
ust: 0.20           (ÁFA 20%)
anzahlung: 0.5      (előleg 50%)
mindestpreis: 45    (minimum pozíció-érték netto, €)
mindestbestellwert: 250  (minimum rendelési érték netto, €)
```
→ A végső €/m³ = holzart-alapár × bearbeitung-szorzó × (Kat. 02-nél leimaufschlag).

---

## 3) Kitalált adatok — valósra cserélni
- **Kennzahlen (index.html):** 35 Jahre, 45.000 m³/Jahr, 3 Holzarten, 250 km — valós számokra.
- **Ansprechpartner (kontakt.html):** a kitalált név → valós kapcsolattartó.
- **„Über uns" (ueber-uns.html):** az idővonal évszámai/mérföldkövei kitaláltak.
- **Termékek (products.js):** a 15 termék neve/leírása reális, de érdemes a tényleges kínálathoz igazítani.

---

## 4) Szöveg
- A teljes német szöveget **anyanyelvi/céges szemmel** átolvasni.

---

## 5) Működéshez élesben (fejlesztői feladat)
- **Fizetés:** most DEMO (nem terhel kártyát). Élesben Stripe/Klarna/PayPal + backend.
- **Űrlapok:** a megrendelő- és kontakt-űrlap most csak visszaigazol, **nem küld e-mailt / nem ment**. Kell egy form-szolgáltató (Formspree/Netlify Forms) vagy saját backend.
- **Cookie/consent** a YouTube-videóhoz (most youtube-nocookie; egy consent-sáv a korrekt).

---

## 6) Publikálás (hogy linket lehessen küldeni)
Statikus oldal → bárhol fut. Legegyszerűbb: **Netlify / Vercel / GitHub Pages** (ingyenes).
- A teljes `mbs-timber-shop` mappát kell feltölteni.
- Nincs build-lépés, nincs szerveroldali kód.
