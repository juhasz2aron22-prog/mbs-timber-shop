# MBS Timber — Holz nach Maß (Konfigurator + Kalkulator)

Verkaufsfertige Demo-Website für **MBS Timber Handels GmbH** (Sägewerk & Holzhandel, Guttaring/Kärnten).
Kein klassischer Webshop, sondern ein **Maß-Konfigurator mit Live-Preiskalkulator** und **50 % Anzahlung online / 50 % bei Lieferung**.

Statische Website — kein Build, kein Backend. Einfach die Dateien hosten (Netlify / Vercel / GitHub Pages) oder lokal öffnen.

## Sprachen / Languages
- **Deutsch** — Root (`/index.html` …)
- **English** — `/en/`
- **Slovenščina** — `/sl/`

Sprachumschalter (DE · EN · SL) im Header und Mobile-Menü.

## Features
- Maß-Konfigurator: Holzart + Breite/Höhe/Länge + Menge frei wählbar
- Volumenbasierter Live-Kalkulator (€/m³) inkl. 20 % USt
- 50 % Anzahlung (Demo-Checkout, kein echter Zahlungseinzug) + 50 % bei Lieferung, Mindestbestellwert 250 € netto
- „Cinematic Timber" Design: dunkel/warm, fotogeführt, scroll-animiert; helle Sektionen als Akzent
- Hero-Hintergrundvideo (YouTube), echte freigestellte MBS-Produktfotos
- Rechtsseiten (Impressum / Datenschutz / AGB) als Vorlage

## Lokal starten
```bash
python -m http.server 8123
# http://localhost:8123
```

## Vor dem Livegang ausfüllen
Siehe **`KITOLTENDO.md`** — reale Preise (`assets/products*.js`), Kennzahlen/Namen, Impressum/UID/Firmenbuch, Zahlungsanbindung, Formular-Backend.
Die Rechtstexte sind Vorlagen und müssen anwaltlich geprüft werden.

## Struktur
```
/                index.html, sortiment, produkt, warenkorb, ueber-uns, qualitaet, kontakt, impressum, datenschutz, agb
/en/  /sl/       übersetzte Seiten
/assets/         site.css, app.js, scroll.js, img-map.js, products.js / products.en.js / products.sl.js, img/
```
