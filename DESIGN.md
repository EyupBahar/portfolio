# DESIGN.md — Gestaltungsrichtung

Richtung: design-taste **③ Dark Tech**, ausgeführt mit ①-Swiss-Disziplin; nächstes Profil **harness**
(heller Hairline-Rahmen auf dunkler Fläche, Flächenstufen statt Schatten, ein Akzent-Element pro Viewport).
Entscheid Joker 2026-11-09: Umbau „Schalttafel" nach einer Glassmorphism-Referenz – übernommen wurde deren
**Struktur** (Porträt im Hero, Panels, Stack-Icons, Ablauf), nicht ihre Technik. Vorher: ① Swiss Grotesk
Minimal mit SBB-Rot (Plan `dazzling-snuggling-pillow.md`); jetzt Plan `virtual-brewing-parasol.md`.
Ausserhalb der Rebuild-Pipeline – die sieben Felder unten ersetzen `creative_direction.md`.

**Lime-Umbau (Joker 2026-12-13, Referenz Bildschirmvideo einer SaaS-Landingpage „Relay", Plan
`~/.claude/plans/portfolio-relay-lime.md`):** übernommen wurde die **Bildsprache**, nicht Struktur oder Inhalt –
fast schwarzer Grund mit grünem Stich, Lime als der eine Akzent (statt Stahlblau), je Überschrift ein Wort als
Serif-Kursive (Signatur 10), Mono-Kleinschrift mit Lime-Zustandspunkt (Kennzahlen), Lime gefüllte Taste, Lime
gefüllte Schlusskarte (Kontakt), feine Lichtbahnen im Hero. Nach Hausregeln angepasst (Joker): Ecken 0, keine
Eyebrows, kein Glow/Blur, keine Pillen. Krom-Titel, Bogen und Stern sind entfallen. Sektionen, Texte, JS
unverändert. **Wo ältere Einträge unten „Stahlblau" sagen, ist heute `--accent` = Lime gemeint.**

**Relay-Bewegungen, ganzer Satz (Joker 2026-12-13 nachts, 11 Standbilder der Referenz; Plan
`~/.claude/plans/cosmic-gathering-flask-of-b9890a97-c04d-43e8-bc96-dbfc2432719e.md`):** Joker wählte alle vier
Gruppen – Lichtband mit Glow (Signatur 10, „esnesin, Relay gibi" – bewusste Ausnahme zu „kein Glow/Blur", siehe
unten), Hero-Karte unter dem Porträt + Zeiger-Ring (Signatur 10), Lime-Karte mit Anheften (Signatur 10, „uçuş yok,
sabitlenme var" – ersetzt „ohne Anheftung"), Daten-Animationen aus echten Daten (Signatur 11). Ohne %-Ring, Wellen
oder Regionen-Prozente der Referenz (nichts davon ist belegt).

**Lichtfeld (Joker 2026-12-14, Prompt „Ambient Light Ribbons / Interactive 3D Glassmorphism Modal";
Plan `~/.claude/plans/iridescent-wishing-thimble.md`):** WebGL-Lichtstrom fest hinter der ganzen Seite (Signatur 10
→ Lichtfeld); SaaS-Teile des Prompts (Freigabe-Karte, Preis-Schieber, Telemetrie-Ring, ms-Zähler, Logs) entfallen
(keine belegten Daten). Stack und Sprache bleiben (Astro, kein React/Framer/Three.js); Farben aus den Tokens.
Am selben Tag nachgezogen (Joker, Screenshot der Live-Karte: „kartı geri getir ve ışık demeti birbirinden kopuk
olmasın, aşağı kadar kesintisiz devam etsin"): das Glas-Modal der Hero-Karte (Blur, Schleife, Häkchen, Feder,
Scroll-Kippen) ist zurückgenommen – die Karte ist wieder die vom 13.12. –, und der Strom ist EIN Band vom Hero bis
zur Kontakt-Karte (er setzt den unteren Arm des Hero-Bandes fort, das Band erlischt nicht mehr).
Am Nachmittag (Joker, Vorgabe „Scroll-driven fiber-optic canvas background", gewählt „Lichtfeld'in yerine"): der
Strom ist jetzt ein verdrilltes Glasfaser-Bündel (Lime + Smaragd), dessen Form der Scroll-Fortschritt in Phasen
führt – Hero → Polarlicht hinter Kennzahlen/Kurzprofil → Nebel hinter Schwerpunkten/Stack/Slider → enges Band
hinter Ablauf und Kontakt-Karte; Anfang weiter auf dem Arm des Hero-Bandes (Signatur 10 → Lichtfeld).

## Was diese Seite NICHT ist

- Blur (`backdrop-filter`), Neon-Glow, schwebende 3D-Würfel, Gradient-Blobs, Cyan-HUD. Glas ja, aber nur als
  halbtransparentes Weiss ohne Blur (Joker 2026-11-12, Referenz „Leafora" – Signatur 1). **Ausnahmen seit
  2026-12-13 nachts (Joker):** `filter: blur()` als STATISCHE Ebene nur im Lichtband (Glow-Kopien der Bahnen,
  Bokeh, die weichen Schichten des Lichtflusses hinter Kennzahlen … Ablauf) und in der unscharfen Kopie des Kontakt-Satzes – überblendet wird nur
  per Deckkraft, nie der Blur-Wert animiert; kein Blob, kein Glow auf Text oder Flächen. Die isometrischen
  Säulen der Kennzahlen sind die einzige 3D-Form (flache Flächen, kein Schweben). **Ausnahmen seit 2026-12-14
  (Joker):** das Lichtfeld (WebGL) leuchtet und bewegt sich dauernd – es ist das Licht der Seite, kein Blob, und
  wird über freier Schrift nur so weit gedämpft, wie der Kontrast verlangt; dazu ein weicher Lime-Schein um die
  Kontakt-Karte, unter der das Band zuletzt durchläuft; ein Lime-Lichthof hinter einer Stack-Marke beim Zeigen (nur Deckkraft).
- Rundungen; Skill-Balken oder Prozentangaben (die Diagramme der Signatur 11 zeigen nur belegte Zeiträume und
  Zählungen, keine Selbsteinschätzung); Logo-Kachelwand mit Flächen und Rahmen (die Markenfarben selbst sind
  Joker-Entscheid 2026-11-09 – frei auf dem Grund, ohne Kachel)
- Lorem-Testimonials, Kontaktformular ohne Backend, Eyebrow-Etiketten über Überschriften
- Startup-Hype, „Hi, ich bin … 👋", Verlaufs-Hero; dunkles Hacker-Terminal mit grüner Mono (Mono bleibt
  `--ink-soft`, Lime nur als Punkt/Linie/Fläche). Verlaufsschrift: keine (die Krom-Ausnahme entfiel 2026-12-13).
  Einzige Linien mit Verlauf: das Lichtband im Hero (Kernlinien 1–1.5 px, Glow nur als darunterliegende
  statische Blur-Kopie, Signatur 10)
- fotorealistische Geräte-Mockups (Spiegelung, Schatten), schräg gestellte Screenshots

## Sieben Felder

| Feld | Wert |
|---|---|
| emotional_temperature | präzise · konzentriert · **instrumental** |
| material_reference | kühles, mattes Anthrazit-Gehäuse (eloxiert); Panels als Klarglas davor (halbtransparentes Weiss, Lichtkante oben, seit 2026-11-12) – kein Blur, keine Schatten; einziges Leuchten: das Lichtband bzw. seit 2026-12-14 das Lichtfeld (Signatur 10) |
| typographic_culture | Schweizer Moderne: Schibsted Grotesk Variable für alles, Fragment Mono nur für Daten; seit 2026-12-13 EB Garamond Variable **nur kursiv** als Serif-Akzent, ein Wort je Überschrift (Signatur 10; Archivo/Krom entfallen); Sektionstitel gross im Satzbild, Grotesk 500 eng, mit Hairline (`.section-title`, vorher klein/Grossbuchstaben/gesperrt) |
| motion_personality | stabil-präzise: kurze Wege, kein Schweben, Linien „springen" ein; ein Lade-Moment (Hero: Vorhang, seit 2026-12-13 abends dazu der Lichtbahnen-Wisch – ein Fenster öffnet sich einmal links → rechts, die Linien stehen still darin, Signatur 10); scrollgebunden seit 2026-12-13 abends auch die Kontakt-Karte (Kachel → Streifen → ganze Karte, dann der Satz Wort für Wort, ohne Anheftung, Signatur 10); scrollgebunden seit 2026-11-12 („Messfeld", Signatur 7/8): Messspur unten, Kurzprofil-Reveal, Vitrine (angeheftet), Zemin-Wechsel, Ablauf-Karten (angeheftet ab 64 rem, darunter Stapel; Signatur 5 – seit die Vitrine auf /projekte/ steht, `specs/001`, der einzige angeheftete Moment der Startseite), Projektzeilen-Reveal; einmal beim Sichtbarwerden: die Kennzahlen zählen 0 → Wert (design-blocks `animasyon--sayac` unverändert, `src/scripts/sayac.js`, Joker 2026-11-12; Endwert im Markup, Reduce/ohne JS statisch); auf Klick: Projekt-Slider (seitwärts gestaffelt, 640 ms) und Seitenübergänge Slider/Liste ↔ Fallstudie (Signatur 9, Joker 2026-11-12); scrollgebunden seit 2026-12-13: die Lichtbahnen im Hero verschieben sich in zwei Gruppen leicht, solange das Hero den Bildschirm verlässt (Signatur 10, nur Verschiebung, kein Keyframe-Loop); Dauerbewegung: die Fugen-Signale im Hero (Joker 2026-11-12, ab 1280 px, ein Signal alle 10.5 s) und das Stack-Laufband (wieder seit 2026-11-12 spät, Joker; hält bei Hover/Fokus, Pause-Taste) sowie der Dreh-Hinweis der Schwerpunkte (Joker 2026-11-13, nur Mobil-Ansicht = Touch oder < 1024 px, 6 s je Runde) unter `prefers-reduced-motion`. **Seit 2026-12-13 nachts (Relay-Bewegungen):** Lade-Moment ab 1280 px zusätzlich die Hero-Karte (≤ 3.4 s, dann still); Zeiger-Ring + Kartenneigung nur mit Maus; der Lichtfluss hinter Kennzahlen … Ablauf gleitet scrollgebunden langsamer als der Inhalt nach unten (drei Schichten, Parallaxe; ersetzt das Nachleuchten und den Fugen-Strom vom selben Abend); die Kontakt-Karte heftet sich ab 64 × 40 rem an (zweiter angehefteter Moment der Startseite neben dem Ablauf); Daten-Animationen (Signatur 11) scrollgebunden (Ablauf-Punkt) bzw. einmal beim Sichtbarwerden (Stack-Lichtlauf 4.1 s, Diagramme ≤ 2 s) – kein Loop, Reduce/ohne JS = Endzustand. **Seit 2026-12-14 (Lichtfeld):** Dauerbewegung auch das Lichtfeld (Glasfaser-Bündel: Wellen und schnelle Lichtpulse laufen die Fasern entlang, der Drehwinkel des verdrillten Bündels wandert, Maus verschiebt leicht; die Form folgt dem Scroll-Fortschritt über eine Feder in vier Phasen, der Anfang hängt am Arm des Hero-Bandes – ruht, wenn nichts vom Licht im Bild ist und die Feder steht, oder bei verborgenem Tab); das Hero-Band erlischt dann beim Scrollen nicht mehr; Reduce = SVG-Fluss still, Band erlischt wie bisher |
| photographic_language | Porträt: vorhandenes Licht, kühl, unbearbeitet – das einzige „Licht" der Seite. Screenshots flach in gezeichneten Geräten |
| opening_ritual | Name klein, darunter die Rolle als grosser Titel mit Serif-Akzent (DE „Software-/*entwickler*", zwei Zeilen), Lead links, das Porträt als Grund des Hero (ab 1024 px hinter dem Text, rechts randlos; darunter Band 5:4 bzw. 3:2 zwischen Titel und Lead), Lichtbahnen unter den Tasten in den Auslauf des Porträts, Lebenslauf (Lime) / GitHub / LinkedIn sofort; direkt darunter die Kennzahlen als Glas-Panel (über dem Auslauf des Porträts), dann die Kurzprofil-Tafel |
| reference_triad | siehe unten |

## Referenz-Triade

| Referenz | steuert |
|---|---|
| Jacob Jensen, Bang & Olufsen **Beomaster 1900** (1976) | Panel- und Kachel-Sprache: flache eloxierte Flächen, Hairline-Teilungen, Beschriftung klein in Mono; genau eine „Taste" gefüllt (Lebenslauf) |
| Peter Zumthor, **Kunsthaus Bregenz** (1997) | Oberfläche: Glasschindeln mit regelmässigen Fugen → Glas-Panels (`--glass`, seit 2026-11-12), 1-px-Fugen, kühle Neutralfamilie, null Blur |
| Michael Mann / Dion Beebe, **Collateral** (2004) | eine Lichtquelle im Bild: das Foto bleibt die einzige Lichtquelle, Akzent rationiert. Die Akzentfarbe selbst (bis 2026-12-13 entsättigtes Stahlblau der Nacht) ist seit dem Lime-Umbau Lime `#c6f24e` – Referenz „Relay" (siehe oben) |

## Signatur

1. **Schalttafel** – jede Sektion ein Panel, Gruppen (Kurzprofil, Schwerpunkte) als einzelne Panels mit Abstand
   `--panel-gap`; die Seite liest sich als ein Gerät. Fläche seit 2026-11-12 Glas (Joker, Referenz „Leafora"):
   `.panel` und Schwerpunkte = `--glass` (Weiss 7 % → 3 % von oben nach unten) + Rand `--glass-edge` (Weiss 20 %),
   Oberkante `--glass-light` (Weiss 45 %) als Lichtkante; das Messfeld scheint durch. Bewusst **ohne Blur** (der
   Grund ist flach – nichts zu verwischen, nur Scroll-Kosten) und **ohne Radius**. Die Fläche ist gedeckelt:
   bei 8 % fällt `--ink-soft` über einer Messfeld-Linie auf 4.56:1, deshalb trägt der Rand das Glas, nicht die Fläche.
2. **Indikator** – die Hairline über einer Zeile/einem Link wird bei Hover/Fokus von einer 2-px-Akzentlinie
   überzeichnet (`scaleX`, rein 240 ms, raus 150 ms). Mechanik des früheren „Sekundenzeigers", Farbe Stahlblau.
3. **Fahrplan-Tafel** – Kurzprofil als `<dl>` (`Facts.astro`): jede Zeile ein Panel, Abstand `--panel-gap`
   (Joker 2026-11-09), Label in Mono mit Icon, Wert in Grotesk. Seit 2026-11-12 (Joker) stehende Karten (Label,
   Wert, darunter das Icon gross unten mittig – Joker „aşağı ortaya al, büyüt, hizala": in allen Karten einer
   Reihe auf derselben Linie, `margin-top: auto`, Icon im dd und aria-hidden): ab 1024 px fünf nebeneinander, 360–1023 px zwei Spalten mit dem Standort über
   die ganze Breite, darunter eine Spalte; nur KI bleibt eine liegende Zeile über die ganze Breite, als letzte.
   Der Standort trägt statt des Orts-Icons den Umriss des Kantons Bern (Joker 2026-11-12: „lokasyon logosunu
   kaldır, haritayı beyaz yap, logolarla ortala"): an der Stelle der Icons, unten mittig, 1.5 × Icon-Breite,
   ab 1024 px mit der Mitte auf der Icon-Linie der Nachbarkarten (`KantonBern.astro`, `--ink` statt Stahlblau,
   Punkt = Stadt Bern; Geometrie
   aus BFS-/swisstopo-Daten über swiss-maps, Stand 2026 ohne Moutier – Herleitung im Kopf der Komponente).
4. **Stack als Laufband** (2026-11-12 spät, Joker: „Stack kısmını slider haline getir, Ausbildung kısmını kaldır",
   gewählt „kayan şerit"; `Stack.astro`) – ein Glas-Panel über die ganze Breite, **ohne Rahmen**: das Glas sitzt auf
   `::before` und läuft per radialer Mask (`closest-side`, voll bis 45 %) ringsum weich in den dunklen Grund aus (Joker
   2026-11-12: „border'ları kaldır, siyah bg ile belirsiz bir geçiş" – einzige Ausnahme zu Signatur 1). Die zwölf
   Werkzeuge laufen von selbst (Technik wie 2026-11-09, siehe Abweichungen `yorum--akis`), jedes Zeichen
   (`simple-icons`) in einem rahmenlosen Slot 3.5–4.5 rem, **Silber** (`--ink`), Name darunter. Pause-Taste rechts im Panel, < 768 px unter dem Band. Ausbildung &
   Zertifikate entfernt (auch GEO, `ausbildung.ts` gelöscht – Quelle bleibt der Lebenslauf). Verlauf: 2026-11-09
   Laufband in Markenfarben → 2026-11-12 Krom-Umbau ruhendes Silber-Raster + Ausbildung-Panel → Laufband in Silber.
   Einmaliger Lichtlauf beim Sichtbarwerden (2026-12-13 nachts): Signatur 11.
5. **Ablauf** – seit 2026-11-12 vier Glas-Karten statt Zeitstrahl (Joker: „kartlara böl, burada kal, ilk kart
   görünsün, diğerleri scroll ile gelsin"; gewählt „Reihe füllt sich"; `Process.astro`). Jede Karte: Jokers
   eigenes Icon, Nummer als Mono-Präfix im Titel (echte Reihenfolge), Text. Ab 64 rem mit Scroll-Timeline und
   mindestens 40 rem Fensterhöhe klebt die Szene unter der Kopfzeile (Technik `animasyon--kamera`, Strecke
   250svh): 01 steht, 02–04 gleiten je eine Spalte von rechts in ihren Platz (contain 6–26 / 32–52 / 58–78 %),
   danach zeichnet sich die Stahlblau-Messlinie in der Fuge zur neuen Karte; ab 82 % steht die volle Reihe.
   Unter 64 rem Kartenstapel per `position: sticky` (ohne Timeline, auch Firefox): Titel als deckende Leiste,
   jede Karte bleibt mit ihrer Kopfzeile (Icon + Nummer + Titel) stehen, die nächste schiebt sich darüber;
   gleiche Kartenhöhen (1fr) und eine leere Haltezeile (`::after`), weil sticky an der Inhaltskante der Liste
   endet – ohne sie klebte 04 nie. Stapelkarten deckend (`--glass` über `--paper`), sonst schiene Text durch.
   Reduce, Firefox ≥ 64 rem oder niedrige Fenster: ruhige Reihe/Liste mit grauer Hairline, ohne Leerstrecke.
   Kein JS, nur transform/opacity.
   Lime-Punkt, Icons und Zustandsquadrate seit 2026-12-13 nachts: Signatur 11.
6. **Fugen-Raster im Hero** (Joker 2026-11-12, futuristic-design; `Hero.astro`; v2 am selben Abend: „Bild in den
   Hintergrund, Raster als Übergang – beginnt beim Text, endet im Bild"; Joker wählte „ganzer Hintergrund" +
   „Stufen entlang des Rasters") – das Porträt ist kein Panel mehr, sondern der Grund des Hero. Zelle = halbe
   Rasterspalte samt Gap (ab 768 px; jede zweite Fuge auf einem Spaltenanfang, die erste auf der Textkante).
   Ab 1024 px liegt das Foto hinter dem Text, rechts randlos bis an den Rand, beginnt bei Zelle 10 (1024–1279)
   bzw. 8 (ab 1280) und wird über vier Rasterzellen in einer weichen Rampe deckend (Stützpunkte je halbe Zelle,
   ≈ t^2.6: 1 · 3 · 8 · 16 · 30 · 47 · 70 %, dann voll) – Text liegt auf ≤ 15 %, der Haaransatz schon im vollen
   Bild. Zuerst harte Stufen (6/14/28/55 %) mit dunklen Stossfugen; Joker: „geçiş daha soft olsun" → Rampe,
   Stossfugen entfernt. Flächig gestreckt ginge nicht: das Gesicht sitzt im Original bei 36 % der Breite und
   läge unter dem Lead. Helle Fugen (`--hairline`) beginnen an der Textkante und laufen zwei Zellen ins volle
   Bild. Unten läuft das Bild ab 55 % in das Kurzprofil aus. Unter 1024 px: randloses Band (3:2, mobil 1:1)
   direkt unter dem Titel, Fugen vom Titel her, Rampe von oben über zwei Zellen, unten weich unter die erste
   Lead-Zeile. Laden: ein Vorhang je
   Rasterspalte (mobil -zeile) öffnet in Leserichtung. Ab 1280 px zwei Fugen-Signale (2 px Stahlblau, eine Zelle
   lang) über dem Titel und unter den Buttons vom Text her ins Bild; 21-s-Zyklus, versetzt → eines alle 10.5 s.
   Nur transform/opacity, kein JS; Reduce = Ruhezustand ohne Signale. Kontrast gemessen (Text verborgen,
   hellstes Pixel je Zeile, 390/768/1024/1280/1440): alle Zeilen über der Schwelle, knappste die Rolle bei
   390 px mit 4.73:1. Die Treppe aus Papierkacheln (v1) ist entfernt.

7. **Messspur + Messfeld** (Joker 2026-11-12, futuristic-design, Plan `robust-marinating-jellyfish.md`; Brief:
   Hava „Messgerät", Struktur „ein Messfeld", Zirve „Sites laufen im Bildschirm", Umfang „nur Erlebnisschicht") –
   die Startseite ist ein Messfeld: die Spaltenanfänge des Hero-Rasters laufen als feste, sehr leise Linien
   (`--hairline-faint`) hinter allen Sektionen (`HomePage.astro`, erst wenn das Hero geht). Unten im Bild liegt
   eine feste Skala (`Messspur.astro`) auf einer 23-px-Fläche in Seitengrund mit Hairline oben (Gegenstück zur
   Kopfzeile; ohne Fläche lief Text durch die Linie): sechs Segmente à zwei Rasterspalten mit Ticks (mobil
   engere Fugen, 0.5 rem); jede Sektion füllt beim
   Durchlaufen ihr Segment mit 2 px Stahlblau (`scaleX`, eigene view-timeline), gelesene Sektionen hinterlassen
   ihre Spur. Am Seitenende blendet die Skala aus, bevor das Messprotokoll ins Bild kommt (nie zwei Skalen
   zugleich); dieselbe Skala steht im Kontakt als **Messprotokoll** (`nav`, Sektionstitel als unterstrichene
   Links, Anker in `ui.ts` → `anchors`). Ablauf: Karten-Szene mit Messlinie, siehe Signatur 5. Kurzprofil-Zeilen per
   Reveal (§9). Alles K0/CSS-Scroll-Timelines, nur transform/opacity; ohne Scroll-Timeline (Firefox) oder mit
   Reduce gibt es Skala, Segmente, Zemin und Vitrine nicht und die Seite ist statisch vollständig (gemessen
   Firefox + Chromium-Reduce: keine Leerstrecke, Protokoll da). Feste Ebenen mit z-index < 0 brauchen einen
   body OHNE eigenen Grund (Grund kommt von html, `global.css`).
8. **Vitrine** (gleicher Auftrag; `Showreel.astro`, Technik `animasyon--kamera`, die EINE angeheftete Szene der
   Seite) – ab 1024 px steht vor der Projektliste ein Bildschirm still (sticky unter der Kopfzeile, Strecke
   320svh), und die vier Live-Sites (Zweirad Gisin, SMASH, Norsk med Rita, Euphrat) laufen als durchgehender
   Streifen hindurch: jede steht kurz oben (Kopf sichtbar), läuft bis zu ihrem Ende, die nächste schiebt sie
   hinaus – nur `transform`, keine Überblendung (Review: Doppelbelichtung). Links Etikett (Nummer, Titel,
   Kontext, Host) im Wechsel; Vitrine `aria-hidden` – die Liste darunter trägt alle Angaben und Links. Dazu
   Zemin-Wechsel: der Grund dunkelt in der Projektsektion auf `--grund-tief` (zwischen `--paper` und
   `--device-glass`, damit Geräte ihre Silhouette behalten). Unter 1024 px keine Vitrine: dort laufen die
   Bildschirme in den Projektzeilen selbst (`ProjectRow.astro`, view-timeline des Geräts, ohne Anheften).
   Material: Aufnahmen der Live-Sites vom 2026-11-12 (`<slug>-full.webp` 1440 × 2700, `-full-mobile.webp`
   440 × 2868; Reduced Motion, Consent-Banner und schwebende WhatsApp/Telefon-Tasten ausgeblendet).
   Choreografie ist auf genau vier Sites gestimmt (Keyframes in `Showreel.astro`).
   Seit `specs/001-projekt-slider` (2026-11-12) steht die Vitrine mit der Projektliste auf `/projekte/`.
9. **Projekt-Slider + Seitenübergänge** (Joker 2026-11-12, Referenz Pinterest-Pin 907334656169529758 – ein
   E-Commerce-Konzept mit gestaffeltem Seitwärts-Wechsel; `ProjectSlider.astro`, `src/styles/uebergang.css`,
   `src/scripts/uebergang.ts`, `public/vt-ziel.js`; Plan `specs/001-projekt-slider/`). „Ausgewählte Projekte"
   auf der Startseite: eine grosse Glas-Karte pro Ansicht, nur Projekte mit Live-Website (heute 4), keine
   Geräte – flacher Screenshot (ab 1024 px 6/12, ab 1280 px 7/12, beschnitten links oben), Textspalte, rechts
   ein Streifen mit 2-px-Akzentlinie und Projektnummer (der farbige Streifen der Referenz; keine
   Projektfarben). Die volle Liste mit Geräten und Vitrine steht auf `/projekte/`, Header „Projekte" führt
   dorthin. **Wechsel:** alte Karte 300 ms hinaus (−6 %, Glas sofort weg – sonst zwei Glasflächen), neue läuft
   gestaffelt ein: Bild 0 / Titel 80 / Text 140 / Streifen 220 ms, je 420 ms → fertig nach 640 ms;
   richtungsabhängig (`--ps-dx`), `cubic-bezier(.22,.61,.36,1)`, nur transform/opacity. Bedienung: Pfeile,
   Hairline-Tabs mit Indikator (Signatur 2), ← → Pos1 Ende, Wischen (Touch/Stift); kein Autoplay; ohne JS
   Karten untereinander (`@media (scripting)`, das Raster steht im ersten Frame). **Seitenübergänge**
   (dokumentübergreifende View Transitions, Opt-in in `global.css`): Karte/Zeile → Fallstudie – der Streifen
   wächst zur Fakten-Tafel (`projekt-flaeche`), der Screenshot wandert zum Titelbild (`projekt-bild`, neuer
   Zustand sofort deckend – kein Doppelbild), der Rest gleitet 4 % von rechts nach, die Kopfzeile bleibt
   stehen (`site-kopf`). Zurück spiegelbildlich, Slider bzw. Liste stehen wieder auf dem Projekt
   (`#projekt-<slug>`); weil `:target` im ersten Frame nicht greift (gemessen Chromium + WebKit), hält
   `vt-ziel.js` das erste Rendern bis zum Ziel an – nur beim Rückweg aus der Fallstudie desselben Projekts.
   „Nächstes Projekt" ohne Morph. Reduce: kein Kartenwechsel mit Bewegung, keine Übergänge. Namen hängen nie
   an `main`/`section` (feste Ebenen der Messspur und des Zemin).
10. **Serif-Akzent + Lichtbahnen + Lime-Schlusskarte** (Joker 2026-12-13, Referenz „Relay"; ersetzt „Krom +
    Sabit ışık" vom 2026-11-12 – Archivo, `.krom`, `--krom*`, Bogen und Stern sind entfernt).
    **Serif-Akzent:** je Überschrift EIN Wort kursiv in EB Garamond Variable (nur die Kursiv-Datei, Import in
    `BaseLayout`; die Serife der Referenz steht auf `ai-fonts.json`). Welches Wort: `src/i18n/akzent.ts`, gesetzt
    von `Akzent.astro` als `<em class="akzent">` (global.css: 1.08em, Laufweite 0, keine synthetische Kursive);
    `ui.ts` bleibt reiner Text → Titel/Meta/JSON-LD/GEO unberührt. Einwortige Titel ohne Akzent. Hero-Rolle
    DE „Software­|*entwickler*" (Akzent in der Wortfuge, weiches Trennzeichen davor), EN „Software *Developer*";
    Kontakt „Sprechen *wir.*" / „Let's *talk.*". Farbe = Überschriftfarbe (Akzentfarbe nie auf Überschriften).
    **Lichtband (Hero, seit 2026-12-13 nachts; ersetzt die 15 Lichtbahnen vom Nachmittag):** `Lichtband.astro` +
    `src/data/lichtband.ts` (deterministisch, LCG mit festen Seeds – jeder Build gleich): 40 kubische Bahnen
    treffen sich in einem Scheitel links und fächern nach rechts oben und rechts unten auf (Relay-Standbild 2–4),
    jede vierte kühl (`#7cc9d6`), jede dritte stärker; 46 Partikel + 12 Bokeh-Punkte. Ebenen von unten: radiales
    Scheitel-Leuchten (9 × 18 rem, ≤ 1279 px 5.5 × 11, ≤ 1023 px 3 × 6), weiter Glow (starke Bahnen, 14 px,
    `blur(22px)`, 0.32), naher Glow (jede zweite, 4 px, `blur(5px)`), Kernlinien 1/1.5 px (`non-scaling-stroke`,
    Verlauf Lime bzw. kühl → Tinte), Bokeh (`blur(3px)`), Partikel – Blur nur statisch. Lage ab 1024 px rechts der
    Textspalte (`left: L + 38ch − 1rem`), Höhe bis unter die Kennzahlen (`200 % − 1.5 × --section-y`, Mask läuft
    vorher aus); darunter im unteren Teil des Porträt-Bandes. Kennzahlen `position: relative` → malt über dem Band.
    Laden: Wisch von rechts oben (Fenster `translate(100 %, −50 %) → 0`, Feld gegenläufig, 0.9 s ab 0.45 s – die
    Linien stehen still, nur die Kante wandert), Scheitel-Leuchten 0.35 s ab 0.95 s. Scroll (`scroll(root)`):
    Gruppen/Partikel/Bokeh verschieben sich leicht, das scharfe Band blendet 30 → 100svh aus.
    Gemessen 2026-12-13 (dist, Chromium, DE+EN, 360–1920 × 600–1080): 0 Kernpunkte in Titel, Lead, Tasten oder
    Gesicht (16/16), Scheitel-Leuchten frei von Text und Gesicht, Abstand Kinn 116–146 px (1024–1440), 4 px bei
    1920. Reduce/ohne Scroll-Timeline: Band still; Forced Colors aus.
    **Lichtfluss (seit 2026-12-13 nachts, Joker „ışık demeti bu şekilde aşağı doğru kaymalı" mit zwei Relay-
    Standbildern: oben scharfe Linien aus dem Hero, weiter unten ein breiter weicher Schwung hinter dem Inhalt;
    ersetzt den Lichtstrom in den Fugen vom selben Abend und davor das unscharfe Nachleuchten):** ein einziger
    Strom. `Lichtband teil="fluss"` ist das erste Kind von `.lichtfluss-bereich` in `HomePage` (umschliesst
    Kennzahlen, Kurzprofil, Schwerpunkte, Stack, Projekte, Ablauf; der Kontakt liegt ausserhalb, dort ist die
    Lime-Karte das Licht), absolut über den ganzen Bereich, z −1 (über dem Messfeld, unter allem Inhalt),
    `overflow: hidden`, oben/unten per Mask weich (0 → 4 %, 86 → 100 %). Weg aus `lichtfluss`
    (`src/data/lichtband.ts`): Mittellinie x 84 → 78 → 24 → 72 → 28 → 56 → 50 % über y 0 … 100 %, kubisch
    geglättet, das Bündel wird nach unten breiter (Faktor 1 → 14) – oben gebündelt, unten weit gefächert. Drei
    Schichten: weich (7 Stränge, 90–160 px, `blur(48px)`, Deckkraft 0.21), Schleier (12 Stränge, 14–32 px,
    `blur(14px)`, 0.24), Fäden (22 Stränge, 1–1.6 px, 0.75; per Mask bis 12 % voll, ab 30 % 0.15); ≤ 767 px
    schmaler und weniger Blur. Bewegung an der eigenen `view-timeline` `--lb-fluss` (cover 0 → 100 %): die
    Schichten gleiten nach unten (`translateY` 12/17/22 % ihrer Höhe, weich = hinten am langsamsten), der Strom
    kriecht also langsamer als der Inhalt die Seite hinunter. Schichten 138 % hoch ab −8 %, damit im sichtbaren
    Teil nie eine Kante liegt (nachgerechnet). Reduce/ohne Scroll-Timeline: still. `--glass-grund`
    (rgb(14 16 13 / 0.9)) unter `.panel`, Schwerpunkt-Karten und Stack-Glas, sobald der Strom auf der Seite ist.
    Gemessen 2026-12-13 (dist; Chromium 360–1920 × 600–1080, WebKit 390/1024×600/1440, je mit und ohne Reduce):
    kein Überlauf, 0 Konsolenfehler, Lauf der Schichten 0 → 999/1416/1832 px (1440), Reduce 0 px, die
    Ablauf-Szene klebt weiter (top 64). Pixel-Kontrast jedes sichtbaren Textes im Bereich (Scroll in Schritten
    von ½ Bildhöhe, hellster Grundpixel im Textkasten, 390–1920): mit Deckkraft 0.3/0.38, Glasgrund 0.85 und
    Fäden bis 34 % fielen Titel auf 1.9:1 und Panel-Etiketten auf 4.1:1 – daher die heutigen Werte; jetzt Titel
    ≥ 3.41:1, normaler Text ≥ 4.80:1 (DE; EN Titel ≥ 3.52:1, Text ≥ 4.80:1). Im Mobil-Ablauf-Stapel 1.42:1 auch ohne Strom (Folgekarte liegt
    über dem Text, vorbestehend). Scroll-Probe Chrome 390/1440: keine Bildausfälle, Long Animation Frames wie ohne
    Strom. Wer Weg, Breite, Deckkraft, Fäden-Mask oder die Sektionsfolge ändert, misst den Pixel-Kontrast neu.
    Seit 2026-12-14 nur noch Rückfall (ohne JS, Reduce, ohne WebGL/GPU, Kontextverlust) – sonst trägt das Lichtfeld.
    **Lichtfeld (seit 2026-12-14, Joker; `AmbientLightRibbons.astro` + `src/scripts/lichtfeld.ts`):** feste
    WebGL-Leinwand über den ganzen Bildschirm, z −1 direkt nach dem Messfeld (darüber, unter allem Inhalt).
    **Glasfaser-Choreografie** (seit 2026-12-14 nachmittags, Joker: Vorgabe „Scroll-driven fiber-optic canvas
    background", gewählt „Lichtfeld'in yerine" – ersetzt den Bogen-Strom vom Vormittag, das Hero-Band bleibt;
    vorher als eigene Demo gebaut): ein Bündel aus 24 Glasfasern (< 768 px: 14), Farbe je Faser von
    `--lb-smaragd` (#15803d, aussen) über `--accent` bis `--lb-hell` (innen), additiv. Das Bündel ist wie ein Seil
    verdrillt (Tiefe = Helligkeit, der Drehwinkel wandert langsam), je Faser zwei phasenversetzte Sinuswellen und
    zwei schnelle Lichtpulse (Schweif + runder Kopf), die P0 → P3 laufen. Form und Stimmung hängen am
    Scroll-Fortschritt der Seite, über eine kritisch gedämpfte Feder (k 70) geglättet: kubische Spline (an beiden
    Enden gerade aus dem Bild verlängert, Enden laufen aus), Bündelbreite, Wellenhöhe, Verdrillung, Helligkeit,
    Streuung und Nebel aus acht Stützposen (`POSEN`), dazwischen weich. Die Phasengrenzen sind an Sektionen
    gemessen (q .15 = Kennzahlen-Oberkante bei 35 % der Bildhöhe, q .45 = `.focus` und q .75 = `.process` bei 60 %):
    Hero (q 0–.15) – das Bündel setzt den Arm fort und läuft unten rechts hinaus, dann biegt es nach rechts oben;
    Polarlicht hinter Kennzahlen/Kurzprofil (q .15–.45) – schmale, weiche Schleier von rechts oben, treiben nach
    rechts; Nebel hinter Schwerpunkten/Stack/Slider (q .45–.75) – breit und dunkel, dazu drei Nebelbahnen; enges
    waagrechtes S-Band hinter dem Ablauf und unter der Kontakt-Karte durch (q .75–1, hell; ab q .8 hängt das S an
    der Unterkante des sichtbaren Lime-Grundes – `KARTEN_BAND`: läuft hinter der Karte, taucht mittig rechts knapp
    darunter auf; mit festen Bildschirm-Anteilen lag es bei 390 px quer über dem Messprotokoll), dort der weiche
    Lime-Schein um den sichtbaren Lime-Grund der Karte (75 px; Kachel → Karte, `::before`-Transform gemessen; als
    Kachel keiner).
    **Ohne Bruch zum Hero-Band** (Joker „ışık demeti birbirinden kopuk olmasın"): das Bündel beginnt auf dem
    unteren Arm des Bandes – dieselbe Kurve (`lichtbandArm` in `src/data/lichtband.ts`, Mittel aller Bahnen, Breite
    aus erster/letzter Bahn), am Feld `.hero__licht`/`.hero__feld`, hängt am Dokument – und blendet genau dort ein,
    wo die Maske des SVG-Arms ausläuft (ab 1024 px Kennzahlen-Oberkante → + 8rem, also hinter dem Panel; darunter
    das untere Viertel des Band-Streifens). Auf dem Arm liegen die Fasern flach im Fächer wie die Bahnen; im ersten
    Viertel der Pose verdrillen sie sich, Wellen und Pulse setzen ein. P0/P1 der Spline hängen am Arm-Ende
    (Tangente fortgesetzt), bis es 5–45 % der Bildhöhe über den oberen Rand gescrollt ist – dann übernimmt die
    Pose. Das Hero-Band erlischt bei `html.licht-gl` nicht mehr (Hero.astro).
    **Zeichnen** in zwei Durchgängen: (A) jede Faser als Dreiecksband – Kern (σ ≥ 1.6 interne Pixel, Richtung
    `--lb-hell`), Lichthof nur in scharfen Posen, Schein σ 3–7 px –, dazu Dunst um das Bündel und die Nebelbahnen,
    additiv in eine Zwischentextur (Halbfloat, ohne Halbfloat RGBA8 × 0.35); (B) ganzes Bild: `1 − e^−0.9x`,
    Schein um die Karte, Schrift-Schutz, Zittern 2 × 2 gegen Stufen im Dunst; durchsichtige Leinwand. Maus (nur
    fein) ±1.8 % der Breite je Fasertiefe.
    **Schrift-Schutz:** über Textblöcken wird das Licht nur so weit gestaucht, dass die Schrift ihren
    WCAG-Kontrast hält – Grenze je Block aus Schriftfarbe und -grösse, gerechnet für das gemischte Bild über dem
    hellsten Grund (`GRUND` 0.13 sRGB: Seitengrund + Messfeld-Linie bzw. Laufband-Glas; `--ink` gross ≈ L 0.12,
    `--ink` ≈ 0.056, `--ink-soft` ≈ 0.007; die alte Reserve × 0.8 − 0.01 auf die Leinwand allein liess über einer
    Linie den Kontakt-Titel auf 2.98:1 fallen), `L → g·(1 − e^(−L/g))`, über 80 px eingeblendet; so bleibt der Strom hinter Titeln
    sichtbar (vorher: auf 7 % gedämpft = sichtbarer Abriss an jedem Titel; ungedämpft lagen Titel bei 1:1). Auf
    halb deckendem Grund (Glas-Panels, α ≈ 0.9) gilt `g / (1 − α)`, fast deckender Grund (≥ 0.97, Lime-Karte) schützt
    allein; ein `::before` zählt als Grund nur, wenn es mindestens die halbe Fläche des Elements deckt (der
    1 × 7-px-Tick im Messprotokoll lockerte sonst die Grenze, seit 2026-12-14 nachmittags) – gemessen an seiner Lage
    samt `translate` (Lage, Transform, Longhand; Skalierung nicht, weil der Lime-Grund der Kontakt-Karte aus der
    Kachel skaliert): die Tasten im Hero schieben ihre Füllung per `translateY(101%)` aus dem Kasten und galten sonst
    als gefüllt; ganz unsichtbare Blöcke (≤ 1 px) und Rückseiten der Wendekarten zählen nicht; Titel immer mit voller
    Grenze (ihre Glyphen ragen über den eigenen Grund). In der auslaufenden Foto-Unterkante des Hero (< 1024 px; das
    Foto liegt über der Leinwand und bringt eigenes Licht) gilt für den Teil des Leads darin eine strengere Grenze
    aus der Foto-Deckkraft dort, Bildpunkt = weiss angenommen (das Shirt; mit 0.7 blieb der Lead bei 390 px EN auf
    3.84:1). Wörter im Stack-Laufband werden je Bild
    gemessen (ein Kasten über den ganzen Streifen schnitt eine Lücke), angeheftete (sticky) Blöcke ebenso. Je Bild
    gehen höchstens 32 Kästen an den Shader: nur sichtbare im Bild und in Reichweite des Lichts (Bündel samt Dunst,
    Nebelbahnen, Schein der Karte), die nächsten zuerst
    (in Dokument-Reihenfolge belegten die Laufband-Wörter alle Plätze, der Slider-Titel blieb ungeschützt). Leistung: intern 0.5–0.9 × CSS-Pixel, höchstens 1 MP, mobil ≤ 30 Bilder/s, je 30 Bilder
    herunterskaliert solange > 42 ms (25 ms traf die 30-Hz-Sperre der Stromsparmodi und fiel grundlos bis 0.25);
    ruht, wenn nichts vom Licht im Bild ist und die Feder steht, oder bei verborgenem Tab; Start nach dem Lade-Wisch
    (1.5 s); Software-Rendering (SwiftShader/llvmpipe, `failIfMajorPerformanceCaveat`) oder < 56 Uniform-Vektoren →
    SVG-Fluss. Übergabe: `licht-gl` an `<html>` nach dem ersten Bild, Leinwand und SVG-Fluss blenden 0.6 s über.
    Review 2026-12-14 (Workflow, 11 bestätigte Fehler, alle behoben): Leinwand-Grösse aus `clientWidth`/`-Height`
    (mit klassischer Bildlaufleiste lag das Bild sonst 15 px daneben); in engen Bögen wird die Innenseite jedes
    Bandes auf 0.9 × Krümmungsradius gekürzt (`kruemmung`, sonst klappte das Band über sich – helle Keile im
    Hochformat); Reduce und Forced Colors wirken auch live (abgefragt in `bild`/`wecken`: Chrome verbraucht den
    `change`, wenn `matches` vorher im selben Bild gelesen wird); Kontextverlust vor oder nach dem Start → SVG-Fluss,
    alle Hörer ab; Arm-Breite in CSS-Pixeln, Steigung an den Tabellenenden nicht halbiert (Zahn an der Übergabe).
    **Hero-Karte + Zeiger (2026-12-13 nachts, nur ≥ 1280 px):** `HeroKarte.astro`, aria-hidden (der Inhalt steht in
    Ablauf und Projekten). Glas-Karte rechts unter dem Porträt (links an 52 % der Bildbreite, Container-Einheiten
    `--imgW` an `.hero__visual`), Gesicht frei; 3D gekippt (`rotateY(−11°) rotateX(5°)`, Analyse-Knoten
    `translateZ`). Inhalt echt: die vier Ablauf-Schritte als 2 × 2-Fluss mit „nein"-Rückweg Prüfung → Umsetzung
    (Titel aus `process.ts`/`ui.ts`, Kurzzeilen `karte.*`), Protokoll = die drei Live-Fallstudien nach Ende des
    Zeitraums. Laden einmal (1.0–3.4 s): Karte, Punkte laufen die Kanten, Knoten blinken, Protokollzeilen – danach
    still. `src/scripts/zeiger.ts` (K1, nur `hover: hover` + `pointer: fine`, nicht Reduce): quadratischer Ring
    1.75 rem folgt der Maus (rAF, Faktor 0.3, ruht wenn angekommen), über Links/Tasten 1.5×; über dem Hero neigt
    die Karte ±5° mit. Touch/Reduce/Forced Colors: kein Ring. Ab 1920 px ragt die Karte über die Containerkante
    (bis x 1821 bei Container 1660) – bewusst, sie gehört zum randlosen Porträt.
    **Lime-Schlusskarte:** das Kontakt-Panel ist Lime gefüllt (`--accent`), Schrift `--accent-ink`, leise
    `--accent-soft`, Hairlines `--accent-line`, Taste dunkel gefüllt, Indikator und Fokusring dunkel.
    Seit 2026-12-13 abends (Referenz „Relay", deren Logo-Kachel → Panel) scrollgebunden aufgezogen, ohne Anheftung:
    View-Timeline `--kontakt` an der Karte, alles in der `entry`-Strecke (am Seitenende ist die Karte bei jeder
    gemessenen Grösse ganz eingetreten, `cover` erreicht bei 1920×1080 nur ~55 %). Oben mittig eine 4.5rem-Lime-Kachel
    mit dem kanonischen E-Mail-Icon (`--accent-ink`, 2.25rem); der Lime-Grund liegt auf `::before` und wächst in zwei
    Phasen aus ihr: erst ein Streifen in exakter Kachelbreite (`--kachel-sx: tan(atan2(4.5rem, 100cqi))`, Container
    `.contact__rahmen`, `@property` als Zahl) von 0.12 auf volle Kartenhöhe, dann seitlich auf (entry 25 → 70 %,
    Ursprung Oberkante Mitte) – Kachel + Grund sind so in jedem Bild EIN Rechteck. Kachel blendet aus (35 → 55 %),
    erst auf der vollen Karte kommt der Inhalt nur per Deckkraft: Satz 70 → 85 %, das Akzentwort 78 → 95 % (Wort für
    Wort), Mitte + Kanäle 82 → 100 %. Die Tabellenwerte des Plans (Grund 0 → 100 %, Inhalt ab 65 %) ergaben eine
    T-Form aus Kachel und Grund und Text ausserhalb des Grundes (`--accent-ink` = `--paper`, „echen wir.") – deshalb
    geändert. `:focus-within` schaltet alle Animationen der Karte ab (Tab → sofort Endzustand). Reduce oder ohne
    `animation-timeline` (Firefox, ältere Safari): statische Karte wie vorher, keine Kachel.
    **Anheften (2026-12-13 nachts, Joker „uçuş yok, sabitlenme var"; ersetzt „ohne Anheftung"):** ab 64 × 40 rem
    klebt die fertige Karte 70svh lang (`position: sticky` in `.contact__yol`, `top: 90svh − K`, K = 34 rem bis
    1279 px, 27 rem darüber ≥ Kartenhöhe 489–513 bzw. 369–402 px – die Karte steht ganz im Bild, das Ende ist
    vor dem Seitenende erreichbar). Timeline `--kontakt-yol` (cover ab 10svh + K): 0–25 % weitet sich der
    Lime-Grund auf die volle Fensterbreite (`scale`, setzt sich mit dem `transform` des Aufziehens zusammen;
    `--voll-sx: tan(atan2(100vw, 100cqi))`, `.contact` schneidet seitlich mit `overflow-x: clip`), 75–100 %
    zurück; der Satz steht vorher unscharf (statische Kopie `blur(0.14em)`, aria-hidden) und wird Wort für Wort
    scharf (je Wort Kopie aus, Wort ein + 0.2em Versatz; Wort 1 14–40 %, Wort 2 31–57 %). Sprung `#kontakt`
    landet 3svh nach dem Anheften (`scroll-margin-top` aus K, Titelblock und `scroll-padding-top`), also im
    Endzustand; `:focus-within` → Endzustand. Darunter (< 64 rem oder < 40 rem hoch) nur das Aufziehen wie
    oben. Gemessen (dist, Chromium + WebKit, DE+EN, 1024×768–2560×1440): Karte steht während des Anheftens
    (top konstant), volle Breite 1.07–1.83 ×, Wörter 0 → 1, Seitenende Identität; Sprung im Endzustand, Karte
    ganz im Bild; Fokus mitten im Anheften → sofort Endzustand; kein Überlauf, Konsole 0. Pixel Endzustand gegen
    dieselbe Stelle ohne Animation: nur Glyphenkanten (Chromium-Ebene der Animation, max 90/255 im Satz).

11. **Daten-Animationen** (Joker 2026-12-13 nachts, Referenz „Relay"; nur echte Daten, kein Loop, Reduce/ohne
    JS/ohne Timeline = Endzustand, der dem statischen Bild entspricht). Einmal-Auslöser `src/scripts/sichtbar.ts`
    (K1: `data-sichtbar` → `is-sichtbar` bei 35 % im Bild, Vorzustand nur mit `html.sichtbar-js`).
    – **Ablauf** (`Process.astro`): jede Karte hat oben rechts ein Lime-Quadrat „Schritt erreicht" (< 64 rem in
      der Ecke). In der Szene starten Icon (0.4) und Quadrat (aus) gedämpft; ein Lime-Punkt läuft mit der
      Messlinie zur nächsten Karte (gleiche Strecke contain 20–30 / 46–56 / 72–82 %), blendet an ihrem Rand aus,
      dann gehen dort Icon und Quadrat an (29–32 / 55–58 / 81–84 %, Karte 01 bei 2–6 %). Im Stapel geht jedes
      Icon mit seiner eigenen view()-Timeline an (cover 20–35 %), bevor die Karte klebt.
    – **Stack** (`Stack.astro`): Lichtlauf einmal beim Sichtbarwerden – Marken 0.45 → 1 im 0.35-s-Takt (12 ×,
      4.1 s), ein Lime-Punkt läuft im Slot zur nächsten Marke und kommt an, wenn sie angeht; Punkt und Marke sitzen
      im Slot, laufen mit dem Band, die Kopie im selben Takt (nth-child 12n + k). Laufband, Tempo, Pause unverändert.
    – **Kennzahlen** (`Kennzahlen.astro`): zweites Panel. „Stationen seit 2021": ein Band über die Monate bis zum
      Build-Monat, Anstellungen Lime, Deutschkurs/Weiterbildung gedämpft (`src/data/stationen.ts` aus dem
      Lebenslauf, dieselben Daten wie die öffentlichen Web-CVs; die Kurs-Zeiten stehen drin, weil das Band sonst
      Lücken zeigte, die der Lebenslauf füllt; keine Firmennamen), zieht sich 1.4 s von links auf. „Fallstudien nach
      Startjahr": isometrische Säulen (SVG, Front/Seite/Deckel, höchste Lime), gezählt aus der Collection (erstes
      MM/JJJJ in `period`), jedes Jahr dazwischen auch leer (2021: 1, 2025: 1, 2026: 5), wachsen im 0.1-s-Takt.
    – **Projekt-Zeitleiste** (`ProjektZeitleiste.astro` unter dem Slider): nur noch Liste – alle Fallstudien nach
      Beginn, Titel als Link links, Zeitraum in Mono rechts. Die Balken-Grafik auf der Monatsachse ist entfernt
      (Joker 2026-12-13, „Liste bleibt"); keine Animation.
    Positionen in SVG-Attributen (CSP: kein `style="…"`), Prozent statt gedehntem viewBox wo Text mitläuft.
    GEO-Spiegel der Startseite enthält Stationen, Säulen-Zahlen und Zeitleiste. Gemessen (dist, Chromium, DE+EN,
    320–1920): Stack-Lauf fertig nach 4.4 s, Diagramme 2.5 s, danach 0 laufende Animationen, Endwerte = statische
    Werte; Reduce und ohne JS sofort Endzustand; kein Überlauf, Konsole 0.

## Gegenprobe (frontend-design §3)

Würde dieselbe Planung für ein anderes Entwickler-Portfolio entstehen? „Dunkel + Blau + Dev" wäre Standard.
Geändert/ergänzt: kein Glow und kein Akzent in Überschriften (Akzent nur Linie und eine Taste); Projekte bleiben
Logbuch-Zeilen mit gezeichneten Geräten statt Kartenraster; Kurzprofil als Fahrplan-`<dl>` statt Chips; Stack als
Fugen-Raster statt schwebender Kacheln; Ablauf nur, weil er Jokers tatsächliche Gate-Pipeline beschreibt; kein
zweites „About"-Foto. Testimonials und Formular der Referenz entfallen (keine echten Zitate; kein Backend).

## Abweichungen von design-blocks (alle in `src/styles/overrides.css`)

| Block | Abweichung | Grund |
|---|---|---|
| buton--* | `:active` scale(.97), 140 ms | Druck-Feedback fehlt im Block (emil-design-eng) |
| buton--dolu | seit 2026-12-13 Lime: gefüllte Taste `--db-b` = `--btn-bg` (Lime), Text `--btn-fg` (14.76:1), `a/button.db-btn.db-btn--dolu` (0-2-1); gerahmte Tasten `--ink` (`a/button.db-btn`); Hover wie im Block (Fläche weg, Rahmen/Schrift Lime); Fokusring Lime. Auf der Lime-Schlusskarte dunkel gefüllt (`Contact.astro`) | Joker 2026-12-13, Referenz „Relay" („Start free" Lime, Nebentaste dunkel). Vorher: 2026-11-12 Silber („Silber als Material, Blau nur als Indikator"), davor Block-Vorgabe Stahlblau |
| animasyon--giris | −12 px / 0.7 s statt −32 px / 1 s; ohne __kicker, __hint; Porträt nur translate, ohne Fade (`hero-settle-bild`, 2026-11-12) | stabil-präzise; Eyebrow-Verbot; keine Endlos-Animation; mit Fade zählte Chrome das Porträt nie als LCP – das Erscheinen übernimmt der Vorhang des Fugen-Rasters |
| animasyon--reveal | 24 px / 0.6 s statt 40 px / 0.8 s | ruhiger, unter der Schwelle „schwebt" |
| animasyon--kamera (Vitrine) | Strecke 320svh statt 260svh; Szene sticky `top: 4rem` (unter der Kopfzeile) statt 0; Ebenen = vier Site-Aufnahmen als Streifen (`translateY` in `cqh`) statt zwei zusammenlaufender Bilder; ohne `__kicker` | vier Sites brauchen vier Viertel; zweites sticky top:0 hätte die Szene unter die Kopfzeile geschoben; Eyebrow-Verbot |
| card--numarali (Schwerpunkte) | seit 2026-11-12 **Wendekarten** (kein Block hat eine): vom Block nur `__title`, `__desc`, `__bar`, die Karte ist keine `.db-card-num` mehr. Drei gleiche Karten (`repeat(3, 1fr)` ab 1024 px, darunter 1 Spalte; `grid-auto-rows: 1fr` = alle so hoch wie die höchste Rückseite). Vorn nur das Icon, mittig, 6–8rem; hinten Titel, Text, Stack. Dreht (`rotateY` 0.6 s `--ease`, Perspektive 1400px) bei Hover (nur ab 1024 px mit Maus), Tastaturfokus (`tabindex="0"`) und in der Mobil-Ansicht (`hover: none` oder < 1024 px) **nur per Antippen/Klick** (`:focus`, `cursor: pointer`; K1-Skript: zweites Antippen/Klicken oder daneben dreht zurück, < 1024 px auch für die Maus; Joker 2026-11-13 „mobilde tıklanması gereksin"). Gedreht: Rand ringsum Akzent, Indikatorlinie zieht nach der Drehung auf. Reduce: keine Drehung, Seiten wechseln per Opazität ohne Übergang. Glas wie `.panel`, Abstand `--panel-gap`. **Dreh-Hinweis** (Joker 2026-11-13, futuristic-design): in der Mobil-Ansicht (`hover: none` oder < 1024 px) oben rechts ein ↻ (`ph:arrow-clockwise-light`, 1.75rem, `--ink` wie das Logo), dreht langsam einmal 360° in der Ebene (6 s je Runde: 1.8 s Ruhe, 2.4 s Drehung, 1.8 s Ruhe; Joker 2026-11-13 „beyaz olsun ve 360 derece dönsün", vorher Stahlblau + Y-Achse); liegt ausserhalb von `__dreh` (dreht nicht mit, kein Safari-Durchscheinen), blendet gedreht aus, kommt nach der Rückdrehung wieder; Reduce: steht still | Joker 2026-11-12: „kartların hepsini eşit yap, kartta sadece logo ortada, logoları büyüt, hover'da arka tarafına dönsün, açıklamalar arkada". Joker 2026-11-13: „mobil versiyonda … dönme efekti olduğunu göstermek üzere bir dönme ikonu, yavaş animasyonlu". Drehen tut nur das innere Element – die Karte bleibt stehen, sonst verliert sie bei 90° den Hover und flackert. 3 Spalten erst ab 1024 px: bei 768 blieben dem Rückseitentext ~160 px. Screenreader lesen die Rückseite immer, Vorderseite `aria-hidden` |
| animasyon--kamera → Ablauf-Karten | kein Block kopiert (zeitstrahl--yatay-ray 2026-11-12 entfernt, `blocks/zeitstrahl.css` gelöscht), nur die Technik: Strecke 250svh, Szene sticky `top: 4rem`, Ebenen = Karten 02–04 per `translateX` + Deckkraft statt zweier Bilder, dazu Messlinie (`scaleX`) in der Fuge; einzige angeheftete Szene der Startseite (Vitrine steht auf /projekte/) | Joker 2026-11-12 „burada kal, ilk kart görünsün, diğerleri scroll ile gelsin" |
| yorum--akis → Stack-Laufband | kein Block kopiert, nur die Technik (Spur `flex` + `max-content`, `translateX(-50%)` endlos, zweite Kopie `aria-hidden`, Mask 6 %/94 %, Hover/Fokus hält, Reduce = Hand-Scroll ohne Kopie, Slot-Breite als `width` am Kind = P13): Silber-Kachel + Name statt Karte, Slot 136–208 px, 50 s statt 60 s, im Glas-Panel (Band links randlos, Mask löst es auf), dazu eine Pause-Taste (`aria-pressed`, ohne JS `hidden`). Gemessen 2026-11-12: 50 px/s Chromium = WebKit (P13 hält), 33 px/s Telefon | Joker 2026-11-09 „slider otomatik dönsün"; der frühere `slider--serit` (Pfeile) passt nicht zu Dauerbewegung; slider README: Autoplay nur mit Pause-Kontrolle (WCAG 2.2.2); Logos lesen sich schneller als Rezensionen |
| slider--hero → Projekt-Slider | kein Block kopiert, nur die Technik (Tablist/Tabpanel mit Roving-Tabindex, Zähler `01 / 04`, gestaffelter Einlauf in CSS): Foto als Grund → Bildspalte neben dem Text; Vorschau-Thumbnails → Hairline-Tabs mit Indikator; dazu Pfeile, Wischen, seitwärts gestaffelter Wechsel, Streifen; Tab-Rollen setzt erst das Skript | Joker 2026-11-12 (Referenz-Video); ein Foto als Grund legte Text über den Screenshot; Thumbnails wären ein dritter Satz derselben Screenshots; Tabpanels ohne Tabs (ohne JS, eine Karte) sind ein ARIA-Fehler |
| navbar--* | nicht verwendet, eigener Header ohne JS | 4 Ziele brauchen kein Burger-Menü; 0-JS-Ziel |
| Logo | `src/assets/logo.png` links in der Kopfzeile, 2.75rem, randlos auf `--paper` (Joker 2026-11-09: Grund = Seitengrund, keine sichtbare Kante) | Seit 2026-11-13 (Joker): Figur mit Kappe, Brille, Laptop und Tasse, Original `docs/logo-original.jpg` (1024², Schild auf dunklem Binärgrund; die Kapuzen-Katze davor liegt in der Git-Historie). Grund per macOS-Vision-Freistellung (`VNGenerateForegroundInstanceMaskRequest`) entfernt, Figur + Schild-Unterkante bleiben, Quadrat um die Figur (2 % Rand) → PNG 512² mit Alpha. `alt=""`, Astro `<Image>` 1x/2x/3x WebP. Joker wählte die freigestellte Fassung vor Vollbild und Kopf-Ausschnitt |
| Favicon | `public/favicon.ico` (16/32/48/64, transparent) + `public/apple-touch-icon.png` (180², Figur auf `--paper`, 14 px Rand) | Dieselbe Figur wie das Logo (Joker 2026-11-13: „Logoyla aynı"; der Kopf-Ausschnitt wäre bei 16 px lesbarer). iOS kennt keine Transparenz und füllt schwarz → Touch-Icon mit Seitengrund. Das alte `favicon.svg` (E + roter Balken, Schalttafel-Zeit) ist entfernt |
| footer--* | nicht verwendet, eine Zeile | Kontakt steht direkt darüber; drei Spalten wären Wiederholung |

## Porträt (Joker 2026-11-09)

`src/assets/portrait.webp` (1024², Original `docs/portrait-original.webp`; seit 2026-12-13, Joker – gleiche Szene,
Kopf etwas kleiner im Bild; das 1254²-JPG davor liegt in der Git-Historie), seit 2026-11-12 (v2) der Grund des Hero
(Signatur 6): ab 1024 px quadratisch, mindestens hero-hoch und bis an den rechten Rand (bei 1440 px ~1050 CSS-px –
auf 2×-Displays über der Auflösung der Quelle, also leicht weich; ein grösseres Original würde das beheben).
`eager` + `fetchpriority="high"`, `widths` 480–1024, `sizes` 100vw bis 1023 px, sonst 75vw; LCP gemessen IMG
112 ms (390) / 152 ms (1280). Geladen über `src/data/portrait.ts` (Glob): fehlt die Datei, steht der Name allein.
Das Foto wird nicht eingefärbt – sein eigenes blaues Licht ist der einzige Glanz der Seite. Es zeigt
Antigravity-Branding (Shirt, Schild) – Entscheid Joker. JSON-LD `Person.image` zeigt auf dieselbe Datei.

## Icons (Joker-Wunsch 2026-11-09)

Phosphor über `astro-icon` (`@iconify-json/ph`), zur Build-Zeit als Inline-SVG, `aria-hidden` – kein Icon-JS.
Markenzeichen im Stack über `@iconify-json/simple-icons`, ebenfalls Inline-SVG in `currentColor` – die Farbe setzt
`Stack.astro` je Marke (`.stack__mark--<slug>`, simple-icons `hex` 16.37; Joker 2026-11-09). Schwarze Marken bleiben
`--ink`, weil sie auf `--paper` unsichtbar wären (1.1:1). Kontraste im Kommentar der Komponente.

| Ort | Icons | Gewicht |
|---|---|---|
| Hero-Buttons, Kontakt-Panel | identification-card (CV), github-logo, linkedin-logo | regular – Buttontext ist 600 |
| Kennzahlen (`Kennzahlen.astro`) | calendar-check, buildings, folders, translate | light, 1.75rem, `--ink-soft` |
| Kurzprofil-Tafel (`Facts.astro`) | **eigene Icons** (`src/icons/`): now, frontend, backend, sprache – in den Karten unten mittig (Standort: Kantonskarte statt location), auf einer Linie, `--ink` (Joker 2026-11-12), `clamp(3.5rem … 4.5rem)` (56–72 px) · KI-Zeile: `ph:sparkle-light` als Platzhalter, bis Joker ein eigenes liefert; dazu Markenzeichen simple-icons claude, openai (Joker 2026-11-12), Markenfarbe wie im Stack, OpenAI `--ink`; Gemini seit 2026-11-13 im **Original** (Joker „gemini orijinal logoyla değiştir"): farbiges Sparkle 2025 als `src/icons/gemini.svg` (devicon `gemini`, MIT; Rohdatei `docs/icons-original/gemini-devicon.svg`; eindeutige IDs vergibt astro-icon beim Rendern), eigene Farben, keine Farbregel | Slot 2.25rem (Joker 2026-11-09, Override in `Facts.astro`); Marken 2.5rem |
| Schwerpunkte | **eigene Icons**: webseite (Websites), mobile-applikation (Web-Applikationen), ki (KI-gestützte Entwicklung; Vorlage Joker 2026-11-10 als SVG, Strich-Icon: `style=` → Attribute am Wurzelelement, `stroke: #000` → `currentColor`, gedrehte Ellipsen → `circle`) | allein auf der Vorderseite der Wendekarte, mittig, `clamp(6rem, 4.5rem + 4vw, 8rem)` (Joker 2026-11-12 „logoları büyüt"; vorher 4rem, davor 3.25rem), frei (keine Kachel), Silber `--ink` (Joker 2026-11-12 „kartlar gümüş olsun", vorher `--accent`; Stahlblau bleibt nur der Indikator beim Drehen: Rand + Linie) · Dreh-Hinweis `ph:arrow-clockwise-light` oben rechts, nur Touch/< 1024 px, 1.75rem, `--ink` (Joker 2026-11-13) |
| Stack (Laufband) | simple-icons: astro, nextdotjs, angular, react, typescript, nodedotjs, supabase, firebase, postgresql, dotnet, claude, vercel · Pause-Taste pause/play | 50 % der Hairline-Kachel 3.5–4.5rem, alle Silber (`--ink`) – Markenfarben seit 2026-11-12 nicht mehr; Taste 1.25rem |
| Ablauf | **eigene Icons** in der Karte: monitor (Analyse), implementierung (Umsetzung), testen (Prüfung) · Auslieferung: `ph:rocket-launch-light` als Platzhalter, bis Joker eines liefert | 2.75 rem (Stapel, neben dem Titel) / 3.5 rem (Reihe, über dem Titel), frei, `--ink` |
| Fallstudien-Tafel | tag, calendar-blank, user, stack | light |
| Kontakt-Panel (Kanalliste) | email (kanonisch, `_ikon`) · linkedin-logo, github-logo (light) · **eigenes** pdf · **eigenes** location (Region) | Slot 1.75rem, alle in `--ink-soft` |
| Projekt-/Fallstudien-Links | github-logo bzw. globe-simple vorne, arrow-up-right hinten | regular |
| Footer | github-logo, linkedin-logo – als Hairline-Kachel 2.75rem ohne Text (`aria-label`), Hover Stahlblau | light, 1.25rem |

Regeln: Marke/Dokumenttyp steht **vor** dem Text, der Extern-Pfeil **dahinter**. Das Gewicht folgt der
Schrift daneben. E-Mail bleibt beim kanonischen `_ikon/email.svg` (design-blocks §1.5), liegt als
`src/icons/email.svg` und steht seit 2026-11-09 als normale Zeile in der Kontakt-Tafel – gleiche Grösse und
Farbe wie die anderen Kanäle (Joker), nicht mehr als grosse Einzelzeile.
Masse zentral: `.label-icon`, `.label-icon--lg` in `global.css`, `.db-btn__icon--lead` in `overrides.css`.

Eigene Icons (Joker, 2026-11-09): Originale unverändert in `docs/icons-original/` (location, now, frontend, backend,
sprache, pdf; nachts dazu webseite, mobile-applikation, monitor, implementierung, testen). Für die Website bereinigt
(`style=` → SVG-Attribute wegen CSP, Schwarz → `currentColor` fürs dunkle Thema, clipPath/defs/IDs/leere Gruppen
entfernt, `frontend` behält `fill-rule="evenodd"`; `testen` ist ein Strich-Icon: Strich-Attribute einmal an der
Wurzel, `fill="none"`). 512er-Zeichnungen mit feinen Linien → nie unter 1.5rem.

## Geräte (Joker 2026-11-09)

Projektliste der Startseite: iMac 24" hinten, iPhone 17 Pro Max vorne rechts, überlappend
(`src/components/DeviceFrames.astro`). Ersetzt die frühere Regel „kein Mockup" – Joker-Entscheid:
iMac statt MacBook, überlappend statt nebeneinander, flach-eloxiert statt metallisch-realistisch.
Gezeichnet in CSS, keine Bilddateien: Gehäuse `--device-body`, Glasrand `--device-glass`, Hairlines,
keine Schatten. Proportionen aus den Apple-Datenblättern, alle Masse in % → skaliert ohne Breakpoint.
Die Komposition hat `pointer-events: none`, Klicks gehen an den Zeilen-Link wie früher beim Bild.

Mobile Screenshots (`<slug>-mobile.webp`, 880 × 1912): Live-Site mit Playwright, Viewport 440 × 894 @3x,
iPhone-UA, Touch; Cookie-Hinweis abgelehnt; oben 62 pt Statusleiste in der häufigsten Farbe der obersten
Seitenzeile (wie Safari 26, nicht `theme-color`), dann auf 880 px verkleinert. Desktop-Screenshot (16:10)
füllt den 16:9-Bildschirm oben bündig, unten fallen ~10 % weg.

iPhone-Reihe (Joker 2026-11-10, Kent Ormanı): Projekte ohne Desktop-Ansicht (`screens` statt `cover`) zeigen 1–3
iPhones nebeneinander – gleiche Zeichnung, statisch im Raster (`.phones`), in der Fallstudie auf 44 rem begrenzt.
Screens aus echten App-Screenshots (738 × 1600, nicht hochskaliert): die obersten 62 pt (Statusleiste) in der
häufigsten Farbe der Leiste geflutet – Uhrzeit, Netz, Akku und Musik-Pille weg; die Dynamic Island zeichnet der Rahmen.

## Tokens

`src/styles/tokens.css` – einzige Quelle. Einzige Ausnahme: die Markenfarben der Stack-Logos (Fremdmarken, in `Stack.astro`). Seit 2026-12-13 (Lime-Umbau) fast schwarz mit grünem Stich, gemessen (WCAG):

| Token | Wert | Kontrast |
|---|---|---|
| `--paper` / `--band` / `--grund-tief` | `#0e100d` / `#151813` / `#0a0b09` | `--band` nur Fallstudien-Bildgrund und Gerätebildschirm; `--grund-tief` Zemin der Projekte |
| `--glass` / `--glass-edge` / `--glass-light` | Weiss 7 %→3 % / 20 % / 45 % (unverändert) | Panels (Signatur 1); ink-soft auf Glas oben ≈ 5.8:1 |
| `--ink` | `#d4d8cb` | 13.18:1 auf paper, 12.36:1 auf band (bewusst unter Maximum) |
| `--ink-soft` | `#979d8f` | 6.86:1 / 6.43:1 |
| `--accent` | `#c6f24e` (Lime) | 14.76:1 auf paper – Linie, Icon, Zustandspunkt, gefüllte Taste, Schlusskarte; Überschriften nie |
| `--accent-ink` / `--accent-soft` / `--accent-line` | `#0e100d` / `#455421` / paper 22 % | Schrift auf Lime 14.76:1 / leise Schrift auf Lime 6.37:1 / Hairline auf Lime |
| `--btn-bg` / `--btn-fg` | `--accent` / `--accent-ink` | gefüllte Taste |
| `--font-serif` | EB Garamond Variable, nur Kursiv (`wght-italic.css`) | nicht in `ai-fonts.json`; Serif-Akzent (Signatur 10) |

Vor 2026-12-13: Graphit `#14171d`, Tinte `#d8dce3`, Stahlblau `#7fa6c2`, Krom-Stahl + Archivo (Git-Historie).

Kunden-Screenshots stehen auf Opazität .9 und werden beim Hover voll – helle Bilder blenden auf dunklem Grund sonst.
Host Grotesk wurde verworfen (Bindestrich fast so lang wie Halbgeviertstrich).
