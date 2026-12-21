# CLAUDE.md — eyupbahar-portfolio

Persönliches Portfolio von Eyüp Bahar (Softwareentwickler, Raum Bern): Projekte als Fallstudien,
Wege zu GitHub, LinkedIn und Lebenslauf. Live unter eyupbahar.com.

## Stand

2026-12-21 — Neue Fallstudie „Raum für bewusstSEIN" (manuelaenz.ch, Joker „portfolyoma bunu da ekle"; seit heute
live auf der eigenen Domain): DE + EN, `order` 5 (vor Euphrat; Euphrat/Helvetia/Pinocchio → 6/7/8), Quelle =
Projekt-CLAUDE.md + Git (10/2026–12/2026). Nur Liste + Fallstudie + Startseiten-Slider: kein `screenFull` → Vitrine
bleibt bei vier Sites (Joker). Screenshots von der Live-Site nach Rezept unten (Desktop 1440 × 900, Mobil 880 × 1912
mit 62-pt-Statusleiste). Eigene Online-Buchung und Meditations-Kalender im Text als „gebaut"/„sobald freigegeben",
weil live derzeit die Google-Terminbuchung läuft und die Kalender-ID fehlt. `npm run geo` + `verify-geo` ok,
`npm run build` (inkl. `astro check`) ok; dist DE/EN 390 + 1440: 200, kein Überlauf, 0 Konsolenfehler.
2026-12-14 (abends) — Commit + Push GitHub + Vercel-Prod (Joker „github ve vercel a gönder", gewählt „Şimdi gönder":
ohne die 390-px-Übergabe-Korrektur, die die Session „3D buzlu cam hero" danach macht – zweiter Deploy folgt): die
zwei Einträge darunter (Glasfaser-Choreografie, Lichtfeld + Hero-Karte zurück) gehen live, ihre „Nicht committet,
nicht deployt" sind damit erledigt. Gates vorher: `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440,
Reduce, Render), GEO ok (`npm run geo` ohne Änderung + `verify-geo`), SEO 0 fail / 85 warn, Perf ok, Design 0,
Security ok, `astro check` 0.
2026-12-14 (abends) — Glasfaser-Choreografie statt Bogen-Strom im Lichtfeld (Joker; Vorgabe „Scroll-driven
fiber-optic canvas background", erst als eigene Demo, dann „bunu portfolyoya da uygula", gewählt „Lichtfeld'in
yerine", begonnen nach der Session „3D buzlu cam hero"): `lichtfeld.ts` neu – Bündel aus 24 Fasern (< 768 px 14)
Lime/`--lb-smaragd` (neu in `Lichtband.astro`)/`--lb-hell`, verdrillt, Wellen + Lichtpulse, Form per Feder aus
`POSEN` am Scroll-Fortschritt (Hero → Polarlicht hinter Kennzahlen/Kurzprofil → Nebel hinter Schwerpunkten/Stack/
Slider → S-Band hinter Ablauf und Kontakt-Karte, `KARTEN_BAND`); Anfang weiter auf dem Arm des Hero-Bandes.
Schrift-Schutz rechnet über dem hellsten Grund (`GRUND` 0.13: Messfeld-Linie, Laufband-Glas; vorher Kontakt-Titel
1440 bei 2.98:1), `::before` samt Transform, Foto-Rampe Bildpunkt weiss. Unabhängiges Review (Workflow, 11
bestätigte Fehler, alle behoben: Bildlaufleiste, umklappende Bänder im Hochformat, Kontextverlust vor dem Start,
Zahn an der Übergabe, 30-Hz-Sperre, leeres Bild beim Herunterskalieren, Hero-Tasten als Grund, Foto-Rampe ohne
`GRUND`, Reduce/Forced Colors live). `DESIGN.md` → Lichtfeld. Gemessen (dist, Preview, echte GPU): `astro check`
0/0/0; Chromium + WebKit 360–2560 DE+EN je 18/18: 0 Konsolenfehler, GL an, kein Überlauf, Leinwand bewegt;
Reduce live an/aus, Kontextverlust vor/nach dem Start → SVG-Fluss, 0 Fehler. Pixel-Kontrast aller Texte ab y 0
(390/768/1024×600/1440/1920, DE+EN) gegen die SVG-Basis: neu unter der Schwelle 0 – bis auf Stack-Wörter bei
1024×600 (4.27/4.30) und 768 (PostgreSQL 4.44), beides Messartefakte (Glyphenkasten ragt über das Band hinaus auf
Rand/Pause-Taste; auf das sichtbare Band beschnitten knappstes Wort über 16 s: 1024×600 9.9:1 EN / 10.4:1 DE,
768 10.7:1). Übergabe Hero-Band → Bündel
(Schwerpunkt je Zeile): 1512 deckt das Bündel die Bahnen-Mitte (± 2 px; der SVG-Schwerpunkt liegt wegen des
Scheins am Knick 9–13 px links), 1024 4–7 px, 390 liegt das Bündel 14–17 px rechts vom SVG-Arm → offen.
Nicht gelaufen: `verify-build`, Firefox, Sichtprüfung der Knick-Korrektur bei 390/768 (Joker: fertig machen).
Nicht committet, nicht deployt.
2026-12-14 — Lichtfeld + Hero-Karte zurück (Joker; Prompt „Ambient Light Ribbons / Glassmorphism Modal", Plan
`~/.claude/plans/iridescent-wishing-thimble.md`; danach mit Screenshot der Live-Karte „kartı geri getir ve ışık demeti
birbirinden kopuk olmasın, aşağı kadar kesintisiz devam etsin", gewählt: alte Karte, Ende in der Kontakt-Karte).
WebGL-Lichtfeld (`lichtfeld.ts`, Leinwand `AmbientLightRibbons.astro`) ersetzt den SVG-Lichtfluss, sobald WebGL läuft;
EIN Strom: setzt den unteren Hero-Band-Arm fort (`lichtbandArm` in `lichtband.ts`; unter 1024 px Eckbogen), das
Hero-Band erlischt unter `licht-gl` nicht mehr (`Hero.astro`), Ende mit Schein in der Kontakt-Karte; Schrift-Schutz
je Block per WCAG-Grenze; Stack-Lichthof beim Zeigen (`Stack.astro`). Das Glas-Modal der Hero-Karte (Blur, Schleife,
Häkchen) ist zurückgenommen – `HeroKarte.astro` und `zeiger.ts` = HEAD. `DESIGN.md` → Signatur 10, Lichtfeld.
Gemessen (dist, Preview): `astro check` 0; Chromium + WebKit 360–2560 DE+EN 0 Konsolenfehler, kein Überlauf, GL an,
Leinwand bewegt; Reduce und ohne WebGL SVG-Fluss, 0 laufende Animationen; Hero-Karte = Live-Werte (Gesicht 21 px,
Kennzahlen 8–11 px, ab 1280 px, kein Blur). Pixel-Kontrast aller Texte inkl. Hero (390/768/1024×768/1512/1920,
DE+EN, ab y 0) gegen die SVG-Basis: neu unter der Schwelle nur 390 EN – Lead oben 3.84:1 (Foto-Rampe liegt über der
Leinwand) und Kennzahlen-Legende „German course · training" 3.77:1 (Basis 4.02, schon vorher unter 4.5); die übrigen
Fehlwerte stehen gleich in der Basis (Messartefakte über Lime-Karte und Slider-Bildern). Gates: `verify-perf` ok,
`verify-design` 0, `verify-security` ok; `verify-build` und unabhängige QA ausgelassen (Joker). Firefox nicht
angesehen. Übergeben an die Session „Scroll-driven fiber-optic canvas background" (Glasfaser-Choreografie statt
Lichtfeld, auf diesem Stand; die zwei 390-EN-Werte dort). Nicht committet, nicht deployt.
2026-12-13 (nachts, nach dem Lichtfluss) — Commit + Push GitHub + Vercel-Prod (Joker „github ve vercel a gönder"):
der Eintrag darunter (Lichtfluss) geht live, sein „Nicht committet, nicht deployt" ist damit erledigt. Gates vorher:
`verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440, Reduce, Render), GEO ok (`npm run geo` ohne
Änderung + `verify-geo`), SEO 0 fail / 85 warn, Perf ok, Design 0, Security ok, `astro check` 0.
2026-12-13 (nachts, nach dem Deploy) — Lichtfluss (Joker „ışık demeti alttaki section'lara da arka plan olarak
animasyonla gelsin", Kontakt ausgenommen; danach mit zwei Relay-Standbildern „bu şekilde aşağı doğru kaymalı" →
die zuerst gebauten Bänder je Fuge (`teil="fuge"`) sind ersetzt): EIN Strom `Lichtband teil="fluss"` (`lichtfluss`
in `src/data/lichtband.ts`) im neuen `.lichtfluss-bereich` der `HomePage` (Kennzahlen … Ablauf), tritt rechts
unter dem Hero scharf ein, windet sich weich und breiter werdend bis zum Ablauf; drei Schichten gleiten an der
eigenen `view-timeline` verschieden schnell nach unten (nur transform), Reduce/ohne Scroll-Timeline still. Das
unscharfe Nachleuchten (`teil="seite"`) ist entfernt; `--glass-grund` 0.85 → 0.9, hängt an `.lb--fluss`.
`DESIGN.md` → Signatur 10. Gemessen (dist): `astro check` 0; Chromium 360–1920 × 600–1080 und WebKit
390/1024×600/1440 mit/ohne Reduce kein Überlauf, 0 Konsolenfehler, Parallaxe läuft (Reduce 0), Ablauf klebt;
Pixel-Kontrast aller Texte im Bereich Titel ≥ 3.41:1, Text ≥ 4.80:1 (DE; EN Titel ≥ 3.52:1, Text ≥ 4.80:1) – dafür Deckkraft gesenkt (vorher Titel
1.9:1); Scroll-Probe Chrome ohne Bildausfälle; `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440,
Reduce, Render), Design 0, Perf ok, Security ok. GEO unberührt (kein Text). Firefox nicht angesehen. Nicht
committet, nicht deployt (der Commit 9951cae von 22:14 enthält das noch nicht).
2026-12-13 (nachts, spät) — Commit + Push GitHub + Vercel-Prod (Joker „canliya github ve vercel a gönder"): der Eintrag
darunter (Relay-Bewegungen, ganzer Satz; Zeitleiste nur noch Liste) geht live, sein „Nicht committet, nicht
deployt" ist damit erledigt. Gates vorher: `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440, Reduce,
Render), GEO ok (`npm run geo` + `verify-geo`), SEO 0 fail / 85 warn, Perf ok, Design 0, `astro check` 0. Frischer
Review (Commit-Kapi) eingearbeitet: Zeiger-Ring sprang über Links auf das 1.5-Fache der Koordinaten (`scale` wirkte
auf `transform`) → Lage jetzt per `translate`, gemessen Chromium + WebKit 1440/1024 Abstand 0 px; Karten-Neigung nur
Maus und ≥ 1280 px; Ring wächst nur über Links/Tasten; totes Feld in `HeroKarte` entfernt. Offen gelassen (Hinweise):
`period`-Format ohne Schema-Prüfung, Monats-Parser an fünf Stellen, Gleichstand bei der höchsten Säule.
2026-12-13 (nachts, spät) — Relay-Bewegungen, ganzer Satz (Joker, 11 Screenshots „Relay"; gewählt: alle vier Gruppen,
Glow/Blur darf sein, Hero-Karte unter dem Porträt ≥ 1280 px, Kontakt „Anheften statt Flug", alle vier Daten-Animationen,
nur echte Daten; Plan `~/.claude/plans/cosmic-gathering-flask-of-b9890a97-c04d-43e8-bc96-dbfc2432719e.md`; `DESIGN.md` →
Signatur 10/11). Nicht im Commit `6bdf3d1` der anderen Session. Lichtband (`Lichtband.astro`, `src/data/lichtband.ts`:
40 Bahnen, statisches Glühen, Partikel; Seite: festes Nachleuchten hinter allen Sektionen, `scroll(root)`), Hero-Karte
(`HeroKarte.astro`: Ablauf + letzte Auslieferungen, Neigung) + Zeiger-Ring (`zeiger.ts`, nur feine Maus), Kontakt
angeheftet (`.contact__yol`, Grund auf volle Breite, Satz Wort für Wort unscharf → scharf, `#kontakt` springt per
`scroll-margin-top` in den Endzustand), Ablauf-Datenpunkt (läuft mit der Messlinie, Icon + Status-Quadrat leuchten an;
< 64 rem je Karte), Stack-Lichtlauf (einmal, 12 × 0.35 s), Kennzahlen-Diagramme (Stationen-Band aus dem CV, iso Säulen
Fallstudien je Startjahr), Projekt-Zeitleiste unter dem Slider (Balken-Grafik danach entfernt, Joker: nur Liste Titel +
Zeitraum); Auslöser `sichtbar.ts`; GEO-Spiegel um die drei Listen.
Gemessen (dist, Chromium; WebKit: Kontakt, Sprung, Hero-Karte, Daten): Kernlinien schneiden weder Text noch Gesicht
(16 Fälle, 360–1920, DE+EN); Kontrast über dem Nachleuchten 1440/1024×600/1920 DE+EN 0 unter Schwelle (knappste
4.79:1), 390/768 nur Verdeckung im Ablauf-Stapel (Folgekarte liegt über dem Text); Hero-Karte ab 1280 sichtbar, 1279
nicht, Abstand Gesicht 21 px / Kennzahlen 8–11 px, nach 5 s keine laufende Animation, Ring nicht bei Touch/Reduce;
Kontakt: Kartenlage beim Anheften konstant (1024×768 147 … 2560×1440 864 px), Grund volle Breite (Scale 1.07–1.83),
Seitenende Endzustand, 1024×600/768/390 ohne Anheften; `#kontakt` Endzustand mit ganzer Karte (WebKit 2560 erst nach
2 s); Daten-Endzustand = statisch, Stack fertig ≤ 4.4 s, Reduce/ohne JS sofort Endzustand, DOM = Daten; kein Überlauf,
Konsole 0 (320–2560). `astro check` 0, `verify-build` grün (20 Routen 200, kein Überlauf, Reduce, Render), Design 0,
Perf ok, GEO ok, SEO 0 fail / 85 warn. Firefox nicht angesehen. Nicht committet, nicht deployt.
2026-12-13 (nachts) — Commit + Push GitHub + Vercel-Prod (Joker „al canlıya"): alle Einträge darunter seit 2026-11-19
(Porträt-Tausch, Lime-Umbau, Zwischenzeugnis, Berufsbezeichnung, Relay-Bewegungen) gehen live, ihre „Nicht committet,
nicht deployt"-Vermerke sind damit erledigt. Porträt-Dateien mit committet (`src/assets/portrait.webp`,
`docs/portrait-original.webp`, die alten JPGs gelöscht), weil der CLI-Deploy das Arbeitsverzeichnis baut – Repo = Live.
Gates vorher: `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440, Reduce, Render), GEO ok (Spiegel
unverändert), SEO 0 fail / 85 warn, Perf ok, Design 0, `astro check` 0.
2026-12-13 (abends, spät) — Zwei Bewegungen aus „Relay" (Joker, Übergabe `~/Desktop/portfolio-relay-hareket.md`;
gewählt: E-Mail-Icon in der Kachel, keine Anheftung, jede Breite; `DESIGN.md` → Signatur 10, `motion_personality`).
Kontakt-Karte (`Contact.astro`): scrollgebunden aus einer Lime-Kachel aufgezogen – Grund auf `::before`, erst Streifen
in Kachelbreite (`tan(atan2(4.5rem, 100cqi))`, `@property --kachel-sx`, Container `.contact__rahmen`), dann seitlich
(entry 25 → 70 %), danach Satz/Akzentwort/Mitte+Kanäle nur per Deckkraft (70 → 100 %); Ranges gegenüber dem Plan
geändert (T-Form, Text ausserhalb des Grundes), `:focus-within` → Endzustand. Hero (`Hero.astro`): Lichtbahnen-Wisch
beim Laden (`.hero__wisch` −100 % → 0, SVG +100 % → 0, 0.45 s + 0.9 s). Gemessen (dist, Chromium + WebKit, DE+EN,
8 Grössen 360×640–1920×1080): Seitenende = Endzustand (Opacity 1, Kachel 0, `::before` Identität); entry 0–10 % Grund
in der Kachel; `--kachel-sx` = 72/W exakt, auch nach Resize ohne Reload; Fokus ohne Scroll bei entry 30 % → Opacity 1,
echte Tab-Folge ebenso; `#kontakt`/`#contact` Endzustand; Reduce statisch ohne Kachel. Pixel Endzustand gegen
statische Karte am selben Ort: WebKit 0 px, Chromium Text ≤ 19/255 und 1-px-Kante bei Bruchteil-Lage (Ebene der
Animation); der Vergleich mit einer Reduce-Seite taugt nicht (andere Seitenlänge → andere Subpixel-Lage). Hero nach
1.6 s transform `none`, Linien schneiden keinen Text (24 Fälle, beide Engines), LCP Porträt-IMG 48–176 ms, Mitte des
Wischs SVG = Feld (±0 px); Abstand Linie–Tasten bei 1024×600 18/21 px, 1150×600 23/26 px (Geometrie unverändert,
siehe `DESIGN.md`). Unabhängige QA (Playwright MCP) bestätigt; Konsole 0/0, kein Überlauf (24 Messungen).
`astro check` 0, `verify-build` grün, `verify-design` 0, `verify-perf` ok. Firefox nicht angesehen (nicht
installiert; statischer Pfad = Reduce-Pfad gemessen). Code-Review abgebrochen (Joker). Nicht committet, nicht deployt.
2026-12-13 (abends, spät) — Einheitliche Berufsbezeichnung (Joker „Software Entwickler olarak düzelt"): Kurzprofil
„Aktuell" = „Softwareentwickler (60 %)" / „Software Developer (60%)" wie `hero.role` (Zeugnis sagt „Software
Engineer"); CV-Kopf, „Derzeit …" und Antigravity-Eintrag ebenso; CV-Profil „vier Unternehmen" (Joker). `Facts.astro`:
`hyphens: auto` + `hyphenate-limit-chars: 12 8 8` für die Kartenwerte, weil „Softwareentwickler" bei 360 px 3 px über
den Wert ragte – trennt nur „Software-entwickler" (6 6 ergab „Softwareent-wickler"). Gemessen (dist, Chromium,
320–1920, DE+EN): nur dieser Wert bei 360 ändert sich, kein Wert ragt über, kein Überlauf; astro check 0, Build ok,
GEO neu + verify-geo ok; 4 PDFs je 2 Seiten, „Software Engineer" 0×. Nicht committet, nicht deployt.
2026-12-13 (abends, spät) — Unabhängige Prüfung der Zeugnis-Änderung (zwei frische Agenten, lesend). Site:
7/7 grün, keine Fehler (astro check 0, Build ok, JSON-LD gültig, GEO konsistent und `npm run geo` idempotent,
dist 1440/390 DE+EN kein Überlauf, Wendekarten-Rückseiten ohne Abschnitt, 0 Konsolenfehler, keine privaten Daten).
CV: vier Wortlaute korrigiert (selbst entwickeltes Cybersecurity-Tool, „Entwicklung von Claude-Skills",
„Agentur-Datenbank", `Next.js&nbsp;16`), Bewerbungs-PDFs + `public/cv/*.pdf` neu gedruckt: je 2 Seiten, Web-Text
ab Profil = Bewerbungstext, keine privaten Zeilen. Nicht committet, nicht deployt.
2026-12-13 (abends) — Zwischenzeugnis Antigravity GmbH (03.12.2026) eingearbeitet (Joker; gewählt: „Software
Engineer + 60 % überall", keine Zitate, nur Fakten). Site: Kurzprofil „Aktuell" = Software Engineer (60 %), KI-Zeile
+ Schwerpunkte mit Sicherheits-Skills, KI-Pipelines, Datenbank-Migration (`ui.ts` DE+EN), JSON-LD `Person.worksFor`
aus `profile.employer`, GEO neu. CV-Quelle neu aufgesetzt in `~/Desktop/arbeit/lebenslauf/` (aus den PDFs vermessen,
Text identisch, ≤ 2 px), `cv-web.mjs` liest dort; Web-CVs neu gedruckt (2 Seiten, keine privaten Zeilen). Gemessen:
`npm run build` ok (astro check 0), GEO ok, Perf ok, dev 1440/390 kein Überlauf, Wendekarten-Rückseiten passen, keine
Konsolenfehler, `/cv/*.pdf` 200. Nicht committet, nicht deployt.
2026-12-13 (abends) — Lime-Umbau nach Referenz „Relay" (Joker, Video einer SaaS-Landingpage; Plan
`~/.claude/plans/portfolio-relay-lime.md`; gewählt: nur Bildsprache, Struktur bleibt; Hausregeln vor Referenz;
SVG-Linien mit leichter Bewegung; Krom weg, Porträt bleibt). Dunkel-Oliv + Lime (`tokens.css`: `--paper #0e100d`,
`--accent #c6f24e`, Lebenslauf-Taste Lime), Sektionstitel gross mit EINEM Serif-Wort kursiv (EB Garamond, `akzent.ts`
+ `Akzent.astro`; Hero DE „Software|*entwickler*"), Hero-Lichtbahnen (SVG, scrollgebunden) statt Krom/Bogen/Stern,
Kennzahlen als Dashboard-Kacheln, Kontakt als Lime-Schlusskarte; Archivo entfernt; OG-Bilder + Touch-Icon neu.
`DESIGN.md` → Lime-Umbau, Signatur 10, Tokens. Gemessen (dist, Chromium): Bahnen schneiden keinen Text (DE+EN,
360–1920 × 600–1080, ≥ 28 px unter den Tasten), Text über Foto knappste 4.92:1 (Lead 390), Reduce still, keine
Konsolenfehler; `astro check` 0, `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440, Render), Design 0,
Perf ok, SEO 0 fail / 85 warn, GEO unverändert. WebKit/Firefox nicht angesehen. „Bogen + Stern" im Eintrag darunter
ist damit überholt. Nicht committet, nicht deployt.
2026-12-13 — Hero-Porträt ersetzt (Joker, Vorlage als Bild): `src/assets/portrait.webp` 1024² (gleiche Szene, Kopf
etwas kleiner; Original `docs/portrait-original.webp`), das 1254²-JPG liegt in der Git-Historie; `widths` 480–1024.
Abends nochmals getauscht (Joker): Quelle jetzt `~/Desktop/Hero_Banner.jpeg` (Inhalt WebP, 1024², 141 KB), gemessen
im Dev-Server 1440/390: Bild 200, kein Überlauf, keine Konsolenfehler.
Gemessen (dist, Chromium 1440/1024/390): Bogen + Stern über dem Kopf, Lead nicht über dem Gesicht, kein Überlauf, keine
Konsolenfehler, JSON-LD `Person.image` zeigt auf das neue Bild; `astro check` 0, Build ok, `verify-perf` grün.
Quelle kleiner als vorher (1024 statt 1254 px) → ab 1024 px etwas weicher; grösseres Original von Joker würde helfen.
Nicht committet, nicht deployt.
2026-11-19 — Web-CV: Önlisans Computer Programming Ende 06/2022 → 06/2023 (Joker; Diplom datiert 07.06.2023) in
`public/cv/Eyup_Bahar_CV_{DE,EN}.pdf`. Von Hand im PDF gepatcht (eine Glyphe 0x15 → 0x16), weil die HTML-Quelle
`~/Desktop/Coding/ai-job-search/cv/` nicht mehr existiert → `cv-web.mjs` läuft mit Standardquelle nicht (Offene
Punkte). Geprüft: Text-Diff nur diese Zeile, Seite 1 pixelgleich, Seite 2 nur 7×11 px (die Ziffer), Seitenzahl 2.
Commit + Push GitHub + Vercel-Prod (Joker „portfolyoyu canlıda da düzelt"). Keine Code-Änderung, daher kein
verify-build.
2026-11-13 (abends) — Commit + Push GitHub + Vercel-Prod (Joker „değişiklikleri deploy et"): die drei Einträge darunter
(Gemini-Logo, Dreh-Hinweis, Mobil nur per Klick) gehen live, ihre „Nicht committet"-Vermerke sind damit erledigt.
Gates vorher: `verify-build` grün (20 Routen 200, kein Überlauf 390/768/1440, Reduce, Render), GEO ok (Spiegel
unverändert), SEO ok, Perf ok, `astro check` 0. Frischer Review (Commit-Kapi) eingearbeitet: doppelte Tabellenzelle in
`DESIGN.md`, „und" → „oder" bei der Mobil-Bedingung, Lücke 1023.98–1024 px (jetzt `not all and (min-width: 1024px)`),
`gemini-`-Präfix wirkungslos (astro-icon vergibt IDs selbst). Offen: Dreh-Hinweis läuft endlos ohne Pause-Taste
(WCAG 2.2.2) – wie die Fugen-Signale im Hero nur per Reduce still; Joker entscheidet.
2026-11-13 (abends) — Kurzprofil KI-Zeile: Gemini im Original-Logo (Joker): farbiges Sparkle 2025 (`src/icons/gemini.svg`,
devicon MIT, Rohdatei `docs/icons-original/gemini-devicon.svg`) statt simple-icons `googlegemini` in #8e75b2; Claude/OpenAI
unverändert. Gemessen (dev, Chromium 1440/390): 40 px wie die Nachbarn, 10 Filter + Maske gerendert, keine toten
Referenzen, keine doppelten IDs, keine Konsolenfehler, kein Überlauf. WebKit nicht angesehen. Nicht committet, nicht deployt.
2026-11-13 (abends) — Schwerpunkte: Dreh-Hinweis (Joker, futuristic-design; `DESIGN.md` → Abweichungen card--numarali):
in der Mobil-Ansicht (Touch oder < 1024 px) oben rechts ein ↻ (`ph:arrow-clockwise-light`, `--ink`), dreht langsam einmal 360° in der
Ebene (6 s je Runde; Joker danach „beyaz olsun ve 360 derece dönsün", vorher Stahlblau + Y-Achse), blendet gedreht
aus, Reduce still; nur `Focus.astro`, kein JS. Gemessen (dist, Chromium): 390 Touch/320
Touch/800 Maus sichtbar, 1440 Maus nicht; Abstand 16 px oben/rechts, kein Überlauf, kein Überdecken des Logos,
Kartenhöhe unverändert; Antippen → Hinweis 0, zweites Antippen → 1; Reduce ohne Animation; `astro check` 0,
Detector 0, Perf ok. Echtes iPhone nicht angesehen. Danach (Joker „mobilde tıklanması gereksin"): in der Mobil-Ansicht
(Touch oder < 1024 px) dreht nur Antippen/Klick, Hover nur noch ab 1024 px; Skript dreht < 1024 px auch Mausklicks
zurück. Gemessen (dev): 800 Maus Hover 0 / Klick 1 / Klick 0 / daneben 0; 390 Touch Wischen über die Karte 0, Tap 1,
Tap 0; 1440 Hover 1 (unverändert); Tab-Fokus 1. Nicht committet, nicht deployt.
Favicon in Google (Joker-Frage): Site erst seit 2026-11-10/11 unter der Domain, Favicon heute von `/favicon.svg` auf
`/favicon.ico` gewechselt (svg jetzt 404); Googles Favicon-Dienst kennt die Domain noch nicht (404 = Globus). Technisch
ok (200, `image/vnd.microsoft.icon`, 48 px enthalten, robots erlaubt) → Search Console + warten; siehe Offene Punkte.
2026-11-13 — Neues Logo + Favicon (Joker, Vorlage als Bild): Figur mit Kappe/Brille/Laptop, Grund per macOS Vision
freigestellt → `src/assets/logo.png` (512², Alpha); Favicon dieselbe Figur (`public/favicon.ico` 16–64,
`public/apple-touch-icon.png` 180² auf `--paper`); altes `favicon.svg` entfernt; Original `docs/logo-original.jpg`
(Katze in der Git-Historie). `DESIGN.md` → Logo/Favicon. Gemessen (dev): `/favicon.ico` + Touch-Icon 200, Kopfzeile
1440/390 ohne Konsolenfehler; `astro check` 0, Build ok, `verify-perf` + `verify-design` grün. Vor dem Ship: `verify-build`
grün (20 Routen 200, kein Überlauf 390/768/1440, Render sauber), GEO ok, SEO 0 fail / 85 warn. Commit + Push GitHub +
Vercel-Prod (Joker „bunu github ve vercel a deploy et").
2026-11-12 (nachts) — Commit + Push GitHub + Vercel-Prod (Joker „github ve vercel'i güncelle"): alle Einträge
unten bis einschliesslich „Messfeld" gehen damit live (die „Nicht committet, nicht deployt"-Vermerke darunter sind
damit erledigt). Gates vorher: `verify-build` grün (Routen, Überlauf 390/768/1440, Reduce, Render), GEO ok, SEO
0 fail / 85 warn, Perf ok.
2026-11-12 (nachts) — Stack ohne Rahmen (Joker): Kacheln ohne Hairline, Panel ohne Rahmen, Glas auf `::before` mit
radialer Mask → läuft weich in den dunklen Grund aus (`Stack.astro`, `DESIGN.md` → Signatur 4). Pause-Taste behält
ihren Rahmen. Gemessen (dev 1440/390): Rahmen 0, kein Überlauf; `verify-design` grün. Nicht committet.
2026-11-12 (nachts) — Stack wieder als Laufband, Ausbildung entfernt (Joker: „Stack kısmını slider haline getir,
Ausbildung kısmını kaldır", gewählt „kayan şerit"; `DESIGN.md` → Signatur 4): ein Glas-Panel über die ganze Breite,
Silber-Kacheln laufen (50 s/Runde), halten bei Hover/Fokus, Pause-Taste (< 768 px unter dem Band), Reduce = Hand-Scroll.
Ausbildung-Panel, `ausbildung.ts`, `ausbildung.title` und der GEO-Abschnitt weg (`npm run geo` gelaufen). Gemessen:
50 px/s Chromium = WebKit (P13), 33 px/s iPhone/Pixel, Schleife nahtlos (½ Spur = 12 Slots), Hover/Pause halten,
ohne JS Taste versteckt; `verify-build` grün (kein Überlauf 390/768/1440), GEO ok. Nicht committet, nicht deployt.
2026-11-12 (nachts) — Kennzahlen zählen hoch (Joker): „Jahre Praxis" 3 → 4 (`stats.ts`, Joker-Angabe; CV sagt „rund
drei Jahre" → Offene Punkte), GEO neu erzeugt; Zähler = design-blocks `animasyon--sayac` unverändert
(`src/scripts/sayac.js`, Import in `Kennzahlen.astro`, `data-db-count-to`). Gemessen (dev): 390 vor dem Scrollen
Endwerte, beim Sichtbarwerden 0 → 4/4/7/3 in ≈ 1.1 s, Breite konstant 25 px; Reduce keine Änderung; 1440×900 Ziffern
am Rand (41 % < Schwelle 45 %) zählen beim ersten Scrollen; `astro check` 0, keine Konsolenfehler. Nicht committet.
2026-11-12 (nachts) — Kurzprofil-Icons unten mittig, gross (56–72 px), je Reihe auf einer Linie (Joker; `Facts.astro`,
`DESIGN.md` → Signatur 3). Danach (Joker): Standort ohne Orts-Icon, an seiner Stelle die Kantonskarte in `--ink`
(`KantonBern.astro`), 1.5 × Icon-Breite, ab 1024 px Mitte auf der Icon-Linie. Gemessen 320–1920: mittig (Abweichung
0 px), Kurzprofil ohne Überlauf. KI-Zeile unverändert. Nicht committet, nicht deployt.
2026-11-12 (nachts) — Krom-Umbau (Joker, futuristic-design, Referenz „Digital Designer", Plan
`~/.claude/plans/effervescent-tumbling-cook.md`; `DESIGN.md` → Signatur 4, 10): Hero-Rolle als Krom-Titel (Archivo,
Stahl am Bildschirm festgemacht), Bogen + Stern über dem Kopf; Kennzahlen-Panel unter dem Hero; Stack als ruhendes
Silber-Raster + Ausbildung-&-Zertifikate-Panel; CTA-Band in den Kontakt gezogen (ein Panel, `CtaBand.astro` gelöscht);
Footer-Kacheln; Sektionstitel klein/Grossbuchstaben; Tasten Silber, Stahlblau nur Indikator. Schwerpunkte, Kurzprofil,
Ablauf unverändert (andere Sessions, Joker-Entscheid). Frischer Review (ui-ux-designer) eingearbeitet. Gemessen (dev +
dist): kein Überlauf 320–1920, Krom-Kontrast über Foto ≥ 3.9:1, „Available for" der Referenz entfiel (1.3–4.1:1);
`verify-build` grün (a11y-Warnung nur Sprachumschalter im Header, vorbestehend), GEO ok, SEO 0 fail, Perf ok.
Nicht committet, nicht deployt.
2026-11-12 (nachts) — Projekt-Slider + Projekte-Seite (Joker, Referenz Pinterest-Video; `specs/001-projekt-slider/`,
git-ausgeschlossen; `DESIGN.md` → Signatur 9): Startseite „Ausgewählte Projekte" = Slider mit grossen Karten (nur
Live-Sites, 4), seitwärts gestaffelt; die Liste mit Geräten + Vitrine + Zemin ist nach `/projekte/` bzw.
`/en/projects/` umgezogen, Header „Projekte" führt dorthin; Seitenübergänge Karte/Zeile ↔ Fallstudie (View
Transitions, `vt-ziel.js` für den Rückweg); Reveal-Skript als `Reveal.astro` (Facts + ProjectList). Gemessen:
E2E Chromium + WebKit 46/46 Slider, 42/42 Übergänge, kein Überlauf 320–1920; sporadisch in langen
Playwright-Sitzungen Chromium „opt-in disabled" → Navigation ohne Animation. Nachgezogen (Joker): Header „Projekte"
auch < 768 px, < 360 px Wortmarke nur visuell aus; Sprachumschalter ohne `aria-label` (Name „EN: English version",
axe label-content-name-mismatch 8 → 0). Nicht committet, nicht deployt.
2026-11-12 (nachts) — Ablauf „Wie ich arbeite" als Karten-Szene (Joker, gewählt „Reihe füllt sich"; `DESIGN.md` →
Signatur 5, nur `Process.astro`): ab 1024 px klebt die Szene, 01 steht, 02–04 gleiten von rechts ein, Messlinie
zeichnet sich; < 1024 px sticky Kartenstapel. Zeitstrahl-Block entfernt (`blocks/zeitstrahl.css`, overrides §7/§8).
Gemessen (dev, Chromium): 1440/1024×768 Ablauf + Passform, 1024×600 statisch, 390/768/320 Stapel inkl. Halten,
Reduce statisch ohne Leerstrecke, kein Überlauf; Timelines im Build heil. WebKit/Firefox nicht gemessen.
Nicht committet, nicht deployt.
2026-11-12 (nachts) — Kurzprofil nachgezogen (Joker): Icons der Karten mittig und `--ink`; KI-Zeile mit
Markenzeichen Claude, OpenAI, Gemini (simple-icons, rechts neben der Liste ab 768 px, darunter sonst). Gemessen (dev):
Icon-Mitte 0 px, 1440/768/390 kein Überlauf, `astro check` 0 Fehler. Nicht committet, nicht deployt.
2026-11-12 (nachts) — Kurzprofil als stehende Karten (Joker; `DESIGN.md` → Signatur 3): alle Angaben ausser KI
mit Icon über dem Label, ab 1024 px fünf nebeneinander, 360–1023 px zwei Spalten (Standort ganze Breite); KI
liegend über die ganze Breite als letzte. Standort mit Umriss Kanton Bern (`KantonBern.astro`, aus swiss-maps 4.7.0
= BFS-Gemeindegrenzen 2025 ohne Moutier, Stand 2026). Gemessen (dev): 1440/1024/768/390/360/320 kein Überlauf, kein
Wert ragt aus seiner Karte, keine Konsolenfehler. Offen: Quellenangabe BFS/swisstopo sichtbar machen? — Joker.
Nicht committet, nicht deployt.
2026-11-12 (nachts) — Schwerpunkte als Wendekarten (Joker; `DESIGN.md` → Abweichungen card--numarali): drei gleiche
Karten, vorn nur das Icon mittig (6–8rem, Silber `--ink`; Blau nur Rand/Linie beim Drehen), hinten Titel/Text/Stack; dreht bei Hover, Tab-Fokus und Antippen (K1-Skript
in `Focus.astro`: zweites Antippen/daneben dreht zurück). Gemessen: gleich gross 390/768/1024/1440, Icon-Mitte 0 px,
kein Überlauf (auch Zwischenwinkel), Touch-Ablauf WebKit-iPhone + Chromium-Pixel, Reduce ohne Drehung, Firefox ok.
Offen: echtes Safari/iPhone ansehen – Playwright-WebKit zeichnet `backface-visibility` gar nicht (auch das
Lehrbuch-Minimalbeispiel), dort also nicht messbar. Nicht committet, nicht deployt.
2026-11-12 (nachts) — Glas-Panels (Joker, Referenz „Leafora"; `DESIGN.md` → Signatur 1): alle `.panel` + Schwerpunkte
halbtransparentes Weiss (`--glass*` in `tokens.css`) statt `--band`, ohne Blur, Ecken 0 (Joker-Entscheid). Gemessen
(dev, 1440/390): 11 Panels Startseite + Fallstudien-Faktenbox, ink-soft knappste 4.7:1, kein Überlauf, Hover-Rand
Akzent. Nicht committet, nicht deployt.
2026-11-12 (nachts) — Startseite „Messfeld" (Joker: „aynı skill ile daha futurist", futuristic-design, Plan
`~/.claude/plans/robust-marinating-jellyfish.md`, freigegeben; `DESIGN.md` → Signatur 7/8): Messfeld-Linien,
Messspur unten + Messprotokoll im Kontakt, Vitrine (4 Live-Sites laufen im iMac, einzige sticky Szene),
Zemin-Wechsel `--grund-tief`, Ablauf-Linie, Kurzprofil-Reveal; < 1024 px laufen die Bildschirme in den
Projektzeilen. Neue Aufnahmen `src/assets/projects/*-full*.webp`. Gemessen (dist): Chromium alle Timelines aktiv,
Lightning CSS lässt sie heil (kein esbuild nötig), WebKit aktiv, Firefox + Reduce statisch ohne Leerstrecke,
kein Überlauf, LCP Porträt 152 ms, nur Header sticky top:0; `verify-build` grün. Zwei frische Reviews
eingearbeitet. Nicht committet, nicht deployt. Danach `specs/001-projekt-slider/` (Session „eyupbahar-b4", laut
dieser Session von Joker freigegeben): Projektliste + Vitrine ziehen nach /projekte/, Startseite bekommt einen
Slider – Übergabe-Hinweise (Messspur-Segment 3, Zemin, fixe Ebenen) an b4 geschickt.
2026-11-12 (abends) — Hero v2 (Joker, futuristic-design; `DESIGN.md` → Signatur 6): Porträt ist kein Panel mehr,
sondern der Grund des Hero (Joker wählte „ganzer Hintergrund" + „Stufen entlang des Rasters", danach „geçiş
daha soft" → weiche Rampe über vier Rasterzellen statt harter Stufen). Ab 1024 px hinter dem Text, rechts
randlos; darunter Band 3:2 bzw. 1:1 unter dem Titel. Papierkachel-Treppe (v1, gleicher Tag) entfernt. Frischer
Review (ui-ux-designer) eingearbeitet. Gemessen: Text-Kontrast über Foto 390/768/1024/1280/1440 alle über der
Schwelle (knappste 4.73:1), kein Überlauf 320–1920, kein Text verdeckt, CTA im ersten Bildschirm (390/768/1280),
LCP IMG 112/152 ms (dist), Reduce statisch; `verify-build` grün. Nicht committet, nicht deployt.
2026-11-12 — Hero v1: Fugen-Raster um das Porträt-Panel; LCP-Fix: Porträt gleitet nur (`hero-settle-bild`,
`overrides.css` §2), Fade weg – mit Fade zählte Chrome das schnell geladene Bild nie als LCP.
2026-11-11 — Fallstudie 5 «Euphrat Reinigung» (eigener Kunde, Joker): DE+EN, Live https://euphratreinigung.ch;
Helvetia/Pinocchio auf 6/7. Screenshots per Chrome-Headless (Desktop) bzw. `chrome-headless-shell` (Mobil – Chrome
headless=new rendert nie unter 500 px Breite), Ablauf sonst wie `DESIGN.md` → Geräte. Zusammen mit Kent Ormanı
(Fallstudie 4) committet und deployt (Joker). `eyupbahar.com` antwortet inzwischen vom Vercel-Projekt (200).
Gates: GEO ok, SEO 0 fail, Perf ok; `verify-build` nicht gelaufen (Playwright ausgelassen, Joker).
2026-11-10 (16:51) — Vercel-Projekt umbenannt in `eyupbahar` (Joker), Domain `eyupbahar.vercel.app` angehängt:
https://eyupbahar.vercel.app (200, Header wie `vercel.json`). Parallel im Dashboard (Joker): `eyupbahar.com` am
Projekt (DNS bei Infomaniak noch nicht auf Vercel → „misconfigured"), `eyupbaharportfolio.vercel.app` entfernt,
`portfolio-nu-inky-94.vercel.app` leitet auf `eyupbahar.com`. Git-Verbindung zu `EyupBahar/portfolio` gescheitert:
Vercel-GitHub-App hat keinen Zugriff auf das Repo (Joker, siehe Offen).
2026-11-10 — Fallstudie 6 «Kemerburgaz Kent Ormanı» (Mini-App in der Super-App «İstanbul Senin» der Stadt Istanbul;
Joker): DE+EN, Reihenfolge 4 (eigene Projekte rücken auf 5/6). Schema `screens`/`screensAlt` für Projekte ohne
Desktop-Ansicht; `DeviceFrames` zeigt dann 1–3 iPhones (Projektliste und Fallstudie). Committet/deployt 2026-11-11.
2026-11-10 — Eigenes KI-Icon (`src/icons/ki.svg`, Strich-Icon, Vorlage Joker als SVG; die PNG-Vorlage vom Vormittag ist
ersetzt) im Schwerpunkt „KI-gestützte Entwicklung"; Schwerpunkt-Icons 4rem statt 3.25rem (Joker). Kurzprofil-Zeile KI
weiter `ph:sparkle-light`. Deployt (Vercel, CLI).
2026-11-10 — Erster Produktions-Deploy auf Vercel, Scope `eyupbahars-projects` (Joker: eigenes Konto, nicht Antigravity).
Projekt danach umbenannt in `eyupbaharportfolio` (Joker) und Domain `eyupbaharportfolio.vercel.app` angehängt:
https://eyupbaharportfolio.vercel.app (öffentlich, alle Routen 200, Header wie `vercel.json`). Die automatische
`portfolio-nu-inky-94.vercel.app` hängt noch am Projekt (Entfernen = Domain-Änderung, Joker). Die Team-URL
`eyupbaharportfolio-eyupbahars-projects.vercel.app` ist durch Vercel-Authentifizierung geschützt (Standard Protection).
Deploy per CLI; Git-Integration nicht verbunden.
2026-11-09 (nachts) — Erster Commit und Push nach GitHub `EyupBahar/portfolio` (public, Joker) nach gitleaks- und
Trivy-Prüfung; Trivy-CI-Workflow dazu (`.github/workflows/trivy.yml`, bis 2026-11-12 Warnung, danach rot).
2026-11-09 (nachts) — Stack läuft von selbst (Joker „slider otomatik dönsün"): `Stack.astro` als CSS-Laufband (Technik
`yorum--akis`, P13), Pause-Taste, Hover/Fokus hält, Reduce = Hand-Scroll; Block `slider.css` + Pfeile entfernt. Logos in Markenfarbe
(simple-icons `hex`, in `Stack.astro`; schwarze Marken `--ink`).
2026-11-09 (nachts) — CTA-Satz „Ich suche eine Stelle …" auskommentiert (Joker): `CtaBand.astro` + `scripts/geo.mjs`,
Text bleibt in `ui.ts` `cta.text`; Band zeigt nur Lebenslauf + Kontakt.
2026-11-09 (nachts) — Umbau „Schalttafel" (Joker, nach Glassmorphism-Referenz, ohne deren Technik): kühles Dunkel
`#14171d` + Stahlblau `#7fa6c2` statt Warm-Schwarz + SBB-Rot; Porträt im Hero (`src/assets/portrait.jpg`); neue
Sektionen Kurzprofil-Panel (`Facts`), Schwerpunkte (`Focus`), Stack-Kacheln (`Stack`, simple-icons), Ablauf (`Process`,
zeitstrahl), CTA-Band (`CtaBand`); GEO-Spiegel um die neuen Sektionen erweitert; OG neu gerendert. Texte der neuen
Sektionen sind Entwürfe (Freigabe Joker, siehe unten). Eigene Icons (Joker) in Schwerpunkten und Ablauf, frei ohne Kachel/Rahmen/Grund; Kurzprofil und Schwerpunkte als einzelne
Panels mit Abstand (`--panel-gap`); Stack als Laufband (Logos 3–4rem, ohne Fläche).
2026-11-09 (nachts) — Eigene Projekte Helvetia Machine (wieder) + Pinocchio Shop als Fallstudien 4/5 (DE+EN, Joker),
nach Sicherheitsfix in beiden Repos (gepusht).
2026-11-09 (spät) — Logo (Zeichnung Joker) in der Kopfzeile; Berufsbezeichnung Softwareentwickler (Hero, Titel,
JSON-LD, OG, GEO, Web-CV); Web-CVs in `public/cv/`; Projektliste mit iMac + iPhone 17 Pro Max (`DeviceFrames`);
KI-Erfahrung im Lead und Kurzprofil (Angaben Joker), gleiche Punkte im CV.
2026-11-09 — Gebaut: Startseite, Fallstudien, Datenschutz/Privacy, 404 (DE+EN), OG-Bilder, GEO-Spiegel.
`git init` + gitleaks. Ship blockiert durch die offenen Punkte unten.

## Zuerst lesen

1. `/Users/eyupbahar/.claude/plans/portfolio-relay-lime.md` — freigegebener Plan des Lime-Umbaus (2026-12-13);
   davor `virtual-brewing-parasol.md` (Schalttafel) und `dazzling-snuggling-pillow.md` (Grundaufbau)
2. `DESIGN.md` — Gestaltungsrichtung, Triade, Tokens, Abweichungen von den design-blocks

## Feste Fakten

- Stack: Astro 7.4 (statisch, SSG), TypeScript strict, scoped CSS + Custom Properties (kein Tailwind).
  Schriften `@fontsource`: Schibsted Grotesk Variable + Fragment Mono; EB Garamond Variable nur kursiv
  (`wght-italic.css`, Import in `BaseLayout`) für den Serif-Akzent. JS nur der Reveal (`Reveal.astro`), das Zurückdrehen der Schwerpunkt-Wendekarten in der Mobil-Ansicht (Touch; < 1024 px auch Maus),
  der Projekt-Slider (`ProjectSlider.astro`), die Pause-Taste des Stack-Laufbands, der Kennzahlen-Zähler (`src/scripts/sayac.js`, design-blocks `animasyon--sayac`), die Seitenübergänge
  (`src/scripts/uebergang.ts`, klassisch `public/vt-ziel.js`), der Zeiger-Ring + Neigung der Hero-Karte
  (`src/scripts/zeiger.ts`, nur Maus), das WebGL-Lichtfeld (`src/scripts/lichtfeld.ts`, Leinwand
  `AmbientLightRibbons.astro`) und der Einmal-Auslöser der Daten-Animationen (`src/scripts/sichtbar.ts`)
  (alle K1; ohne JS bleibt alles sichtbar bzw. im Endzustand, die Slider-Karten stehen untereinander).
  Icons: `astro-icon` + `@iconify-json/ph` (Phosphor) + `@iconify-json/simple-icons` (Stack-Marken) + eigene in
  `src/icons/` (Originale `docs/icons-original/`). Regeln in `DESIGN.md` → Icons. Thema dunkel, Farben nur aus `tokens.css` (Ausnahme: Markenfarben der KI-Marken in `Facts.astro`; Stack-Logos seit 2026-11-12 Silber).
- Serif-Akzent (Joker 2026-12-13): je Überschrift höchstens EIN Wort kursiv, festgelegt in `src/i18n/akzent.ts`,
  gesetzt von `Akzent.astro`; `ui.ts` bleibt reiner Text (Titel, JSON-LD, GEO unberührt). Keine Verlaufsschrift –
  Krom (`.krom`, Archivo, Bogen/Stern) ist seit 2026-12-13 entfernt (Joker).
- Hero-Lichtband (`Lichtband.astro` + `src/data/lichtband.ts`, ersetzt die Lichtbahnen seit 2026-12-13 nachts): die
  Lage hängt an der Textspalte (`38ch`), der unteren Hero-Polsterung (`--section-y`), der Kennzahlen-Überlappung und
  dem Porträt. Wer eins davon oder die Generator-Werte ändert, misst die Kernlinien neu gegen Titel/Lead/Tasten/
  Gesicht, auch bei 1024×600 – `DESIGN.md` → Signatur 10. Lichtfluss (`teil="fluss"`, in `HomePage` im
  `.lichtfluss-bereich` = Kennzahlen … Ablauf): Deckkraft der Schichten und die Fäden-Mask sind Kontrastgrenzen
  (Titel ≥ 3:1 über der hellsten Stelle) – wer Weg, Breite, Deckkraft, Mask oder die Sektionsfolge ändert, misst
  den Pixel-Kontrast aller Texte im Bereich neu. `--glass-grund` (0.9) unter den Glas-Flächen hält `--ink-soft`
  ≥ 4.5:1, sobald der Strom auf der Seite ist. Lichtfeld (2026-12-14, `lichtfeld.ts`): ersetzt den Lichtfluss, sobald
  WebGL läuft (`html.licht-gl`); ohne WebGL, mit Software-GL oder Reduce bleibt der SVG-Lichtfluss. Seit
  2026-12-14 nachmittags ein Glasfaser-Bündel (Lime/`--lb-smaragd`/`--lb-hell`, verdrillt, Wellen + Lichtpulse),
  dessen Form der Scroll-Fortschritt über eine Feder führt (Stützposen `POSEN`, Phasengrenzen an `.kennzahlen`/
  `.focus`/`.process` gemessen; Ende an der Unterkante der Kontakt-Karte, `KARTEN_BAND`); zwei WebGL-Durchgänge
  (Bänder → Zwischentextur → begrenzen + Schrift-Schutz). Ohne Bruch: beginnt auf dem unteren Arm des Hero-Bandes
  (`lichtbandArm`, Feld `.hero__licht`/`.hero__feld`, Übergabe an der Mask-Kante von `.hero__licht` bzw. der
  Kennzahlen-Oberkante); das Hero-Band erlischt unter `licht-gl` nicht. Wer Hero-Band, `.hero__licht`-Mask,
  Kennzahlen-Lage, Sektionsfolge oder Kontakt-Karte ändert, prüft Übergabe (390/1024/1512) und Phasen. Kontrast hält der
  Schrift-Schutz (je Textblock eine WCAG-Leuchtdichte-Grenze aus Schriftfarbe/-grösse für das Bild über dem
  hellsten Grund `GRUND` = Seitengrund + Messfeld-Linie bzw. Laufband-Glas, H1–H3 immer, Glas-Panels
  `g/(1−α)`, `::before` nur ab halber Fläche, Hero-Foto-Rampe strenger, Laufband-Wörter je Bild; je Bild die 32 dem Licht nächsten sichtbaren) – wer `GAIN`,
  `POSEN`, Faser-Werte oder die Text-Erkennung (`sammleFelder`) ändert, misst den Pixel-Kontrast aller Texte neu, Hero
  eingeschlossen (`DESIGN.md` → Lichtfeld).
- CSP verbietet `style="…"` und `define:vars`: Werte je Element nur über SVG-Attribute (auch Prozent), Klassen oder
  `:nth-child` (Stack 12n + k, Säulen bis 8 – bei mehr Startjahren Regeln ergänzen).
- OG-Bilder: `npm run build && node scripts/og.mjs`, dann `/__og/og-{de,en}.html` bei 1200×630 fotografieren.
- Berufsbezeichnung: einzige Quelle `ui.ts` → `hero.role` (Hero, Titel, JSON-LD, OG-Alt, og.mjs, geo.mjs, cv-web.mjs).
- Web-CV: `node scripts/cv-web.mjs` druckt `public/cv/Eyup_Bahar_CV_{DE,EN}.pdf` aus Jokers Bewerbungs-CVs
  (`~/Desktop/arbeit/lebenslauf/Eyup_Bahar_{Lebenslauf,CV}.html` + `cv.css`, dort gedruckt mit `./build.sh`;
  seit 2026-12-13, README dort): Kontaktblock aus `profile.ts`, Kopfzeile = `hero.role`, Foto bleibt. Prüft: keine
  entfernte Kontaktzeile im PDF, Seitenzahl wie Quelle. Nach jeder CV-Änderung erst `build.sh`, dann dieses Skript.
- Befehle (Projektwurzel): `npm run dev` · `npm run build` (= `astro check && astro build`) · `npm run preview`
  · `npm run geo` (GEO-Spiegel aus Content + ui.ts + data/ neu erzeugen – vor jedem Ship, dann verify-geo)
- Gates ausserhalb `antigravity/projekte`: `verify-build/-geo/-seo/-perf.sh .` (Pfad statt Name); `verify-design.sh`
  und `verify-security.sh` ohne Argument aus der Projektwurzel (Hook-Modus: geänderte Dateien).
- SEO-Gate: `VERIFY_SEO_IGNORE="schema.organization"` – Person-Site, keine Organisation (bewusst).
- Repo: GitHub `EyupBahar/portfolio`, **public** (Joker-Entscheid 2026-11-09, Ausnahme zur Private-Regel).
- Deploy: Vercel, Scope `eyupbahars-projects` (persönlich, nicht `matthaeus`), Projekt `eyupbahar`, verlinkt
  (`.vercel/`, gitignored). Prod: `vercel deploy --prod --scope eyupbahars-projects` → https://eyupbahar.vercel.app
  und `eyupbahar.com`. Keine Git-Integration (Vercel-GitHub-App ohne Zugriff auf `EyupBahar/portfolio`). `vercel link` legt `.env.local` mit einem OIDC-Token an –
  nie committen (gitignored), nach dem Link löschen.
- i18n: DE ohne Präfix (`/`), EN unter `/en/`. Slugs der Projekte in beiden Sprachen gleich.
- Eigene Projekte (`kind: own`, Link „Code auf GitHub"): Arbeitskopien `~/Desktop/arbeit/helvetia_machine` und
  `~/Desktop/arbeit/pinocchio_shop_fe`. Keine Live-Site → Screenshots lokal gebaut: Helvetia mit Seed-Daten des Repos
  (API + Docker-Postgres), Pinocchio Startseite (statisch, Shop-API offline).
- Inhalte nie erfinden: jede Projektaussage stammt aus dem jeweiligen Projekt-Repo (Kent Ormanı hat keins: Quellen
  sind der Lebenslauf, Jokers Angaben vom 2026-11-10 und die Screenshots); Schwerpunkte/Ablauf/CTA nur aus
  Kurzprofil, Lead und Fallstudien abgeleitet. Keine Lighthouse-Zahlen (nirgends gemessen). Kundenpronomen neutral.
- Öffentlich NICHT: Strasse, Telefon, Jahrgang, Aufenthaltsstatus (Joker-Entscheid 2026-11-09).
- Kurzprofil (Joker-Entscheid 2026-11-12): OpenAI-Zeichen bleibt, obwohl simple-icons es mangels OpenAI-Freigabe
  entfernt hat (Issue #13944); Kantonskarte bleibt ohne sichtbare Quellenangabe, Herleitung (BFS/swisstopo über
  swiss-maps) steht im Kopf von `KantonBern.astro`. Nicht erneut als offen führen.
- CSP in `vercel.json` erlaubt nur `'self'` → `inlineStylesheets: 'never'`, `assetsInlineLimit: 0`.
- Scroll-Timelines (Messspur, Vitrine, Zemin, Ablauf inkl. Punkt/Icons, Kontakt-Karte `--kontakt` – nur `entry`-Strecke,
  weil `cover` am Seitenende bei 1920×1080 nur ~55 % erreicht –, Anheften `--kontakt-yol` (Sprung `#kontakt` per
  `scroll-margin-top` hinter das Anheften), Lichtband `scroll(root)` inkl. `licht-aus`, Lichtfluss `--lb-fluss`): immer in `@supports (animation-timeline: view())` + `no-preference`,
  Longhands statt `animation`-Kurzform; nach Änderung in `dist/` prüfen (Lightning CSS 1.33 hält sie heil, Stand 2026-11-12).
  Feste Ebenen mit z-index < 0 → `body` ohne eigenen Grund lassen (Grund kommt von `html`).

## Struktur

| Pfad | Inhalt |
|---|---|
| `src/pages/` | `index`, `projekte/index` (alle Projekte), `projekte/[slug]`, `datenschutz`, `404` (DE) · `en/index`, `en/projects/index`, `en/projects/[slug]`, `en/privacy` |
| `src/components/` | Header, Footer, Hero (Porträt + Fugen-Raster + Titel mit Serif-Akzent + Lichtband + HeroKarte ≥ 1280 px), Lichtband (`teil` hero/fluss), Akzent (kursives Wort in Überschriften), Kennzahlen (Dashboard-Kacheln + Diagramme Stationen/Startjahr), Facts (+ KantonBern = Standort-Karte), Focus, Stack (Laufband + Lichtlauf), ProjectSlider (Startseite, + ProjektZeitleiste), ProjectsPage → ProjectList/ProjectRow (+ DeviceFrames, Showreel = Vitrine; /projekte/), Reveal (Reveal-Skript), Process, Contact (CTA + Kanäle, ein Panel), Messspur (Skala/Segment/Protokoll), AmbientLightRibbons (Leinwand des WebGL-Lichtfelds, fest hinter der Seite), CasePage, LegalPage; Reihenfolge + Messfeld + Lichtfeld + `.lichtfluss-bereich` in `HomePage` |
| `src/data/` | `profile.ts` (Name, E-Mail, Links, CV-Pfade), `portrait.ts` (Glob auf `assets/portrait.*`), `stack.ts`, `focus.ts`, `process.ts`, `stats.ts` (Kennzahlen, Quellen im Kopf), `stationen.ts` (Stationen seit 2021 aus dem Lebenslauf), `lichtband.ts` (Generator des Lichtbands) – einzige Quellen, auch für GEO |
| `src/icons/` | eigene Icons (location, now, frontend, backend, sprache, pdf, webseite, mobile-applikation, monitor, implementierung, testen, ki) + kanonisches email + Gemini-Logo (`gemini`, devicon MIT, Original-Farben); Originale `docs/icons-original/` |
| `scripts/geo.mjs` | erzeugt `public/llms*.txt` + `.md`-Spiegel (Startseite = `startseite.md`, nie `index.md`; Projekte-Seite = `projekte.md` / `en/projects.md`); leert Projekt-Spiegel vorher |
| `public/og/` | OG-Bilder 1200×630 (DE/EN), aus Seiten-Fonts und Tokens gerendert |
| `public/cv/` | `Eyup_Bahar_CV_DE.pdf`, `Eyup_Bahar_CV_EN.pdf` – erzeugt von `scripts/cv-web.mjs` |
| `src/content/projects/{de,en}/` | ein Markdown pro Projekt, Schema in `src/content.config.ts`; ohne Desktop-Ansicht `screens` (1–3 iPhone-Screens) statt `cover` |
| `src/assets/projects/` | Screenshots (Kundenprojekte live, eigene lokal), WebP: Desktop 1440×900, `-mobile` 880×1912 (Ablauf: `DESIGN.md` → Geräte); Kent Ormanı `kent-ormani-{1,2,3}.webp` 738×1600 aus Jokers App-Screenshots, Statusleiste geflutet |
| `src/assets/logo.png` · `portrait.webp` | Logo der Kopfzeile (Original `docs/logo-original.jpg`) · Porträt 1024² (Original `docs/portrait-original.webp`) |
| `public/favicon.ico` · `apple-touch-icon.png` | Favicon = Logo-Figur (16/32/48/64, transparent) · iOS-Icon 180² auf `--paper`; eingebunden in `BaseLayout` |
| `src/i18n/ui.ts` · `akzent.ts` | UI-Texte DE/EN (auch Schwerpunkte, Ablauf, CTA), Routen-Paare, Sprungmarken · welches Wort je Überschrift kursiv steht |
| `src/styles/` | `tokens.css`, `global.css` (+ `.panel`, `.section`, `.section-title`), `blocks/` (buton, animasyon, card – design-blocks unverändert), `overrides.css` (Abweichungen) |
| Seitenübergänge | `src/styles/uebergang.css` (Namen `projekt-bild`/`projekt-flaeche`/`site-kopf`, Richtung), `src/scripts/uebergang.ts` (Namen beim `pageswap` an der angeklickten Quelle `[data-vt-quelle]`), `public/vt-ziel.js` (Rückweg: hält das erste Rendern bis `#projekt-<slug>`); eingebunden von HomePage, ProjectsPage, CasePage; Slot `head` in BaseLayout |
| `vercel.json` | Sicherheits-Header + Cache |

## Nicht lesen

`node_modules/`, `dist/`, `.astro/`, `.vercel/`, `.playwright-mcp/` — generiert. Nur mit konkretem Anlass öffnen.

## Offene Punkte

- [offen] Texte Schwerpunkte, Ablauf, CTA-Band (DE+EN, Entwürfe in `ui.ts`) — Freigabe Joker
- [offen] Krom-Umbau-Texte (DE+EN, `ui.ts`): Kontakt-Satz „Sprechen wir." / „Let's talk.", Kennzahl-Labels
  („Jahre Praxis seit 2021" = CV „rund drei Jahre") — Freigabe Joker (Ausbildungszeilen entfallen, Panel entfernt 2026-11-12)
- [offen] Hero-/Kontakttext, öffentliche E-Mail, Stellensuche (CTA-Band) — Freigabe Joker (Status seit 2026-12-13
  Softwareentwickler 60 % bei Antigravity laut Zwischenzeugnis)
- [offen] Porträt zeigt Antigravity-Branding (Shirt, Schild) — Joker, ggf. mit Antigravity abstimmen
- [offen] Kundenfreigaben zweirad-gisin, smash-muensingen, norskmedrita — Joker (Go-live-Blocker)
- [offen] Site ↔ CV abgleichen — Joker: Backend-Zeile der Site nennt Firebase, CV nicht (CV: Node.js, ASP.NET Core,
  MongoDB); CV-Profil beginnt mit „Frontend Developer mit …" (Kopf seit 2026-12-13 Softwareentwickler);
  Kennzahl „4 Jahre Praxis seit 2021" (Joker 2026-11-12), CV-Profil „rund drei Jahre" (Stationen ≈ 33 Monate)
- [offen] Kent Ormanı: Zeitraum = Anstellung KOBIL / Westerops (10/2021 – 10/2022), genaue Projektmonate unbekannt;
  Nennung von İBB und KOBIL / Westerops sowie Nutzung der App-Screenshots — Joker
- [offen] Datenschutztext rechtlich nicht geprüft — Joker
- [offen] Euphrat Reinigung: Herkunft und Nutzungsrechte von Texten und Bildern der Kundensite klären — Joker
- [offen] Git-Integration: Vercel-GitHub-App braucht Zugriff auf `EyupBahar/portfolio` (github.com/settings/installations
  → Vercel → Repository access, oder Vercel-Dashboard → Projekt → Settings → Git), danach
  `vercel git connect https://github.com/EyupBahar/portfolio.git --yes --scope eyupbahars-projects` — Joker
- [offen] Helvetia auf Render: neue `Jwt__Key`, `Admin__Username`, `Admin__Password` setzen (alte stehen in der
  Git-Historie); Render-Postgres nicht erreichbar, `/health/db` 503 — Joker
- [offen] Google-Favicon: Search Console (Domain-Property `eyupbahar.com`; TXT `google-site-verification` bei Infomaniak
  gesetzt, 2026-11-13 öffentlich sichtbar) → URL-Prüfung Startseite → „Indexierung beantragen"; Googles Favicon-Dienst
  am 2026-11-13 abends noch 404; optional ein grösseres PNG-Icon (192², Google empfiehlt > 48 px) zusätzlich einbinden — Joker
- [offen] Pinocchio-Screenshots zeigen Logo und Glas „Pinocchio Ristorante-Pizzeria" — Nutzungsrecht klären — Joker
- [offen] Relay-Bewegungen 2026-12-13 nachts, Entwürfe in `ui.ts` — Freigabe Joker: Hero-Karte `karte.*` (u. a.
  Status „aktiv", Kurzzeilen „Ziel · Inhalte · Daten", „Build · Typen · Tests"), `stats.stationen/anstellung/
  weiterbildung/proJahr`, `projects.zeitleiste`; Stationen-Band zeigt die Deutschkurs-Zeiten 10/2023–09/2024 und
  04/2025–05/2026 (stehen im öffentlichen Web-CV; ohne sie zeigte das Band Lücken) — behalten oder Band weglassen?
  Säulen zählen nach Startjahr (Kent Ormanı = 2021, der Plan nannte 2022). Zeiger-Ring quadratisch (Ecken 0);
  Hero-Karte ragt ab 1920 px über die Containerkante (bewusst).

## Pflege

Neue, entfernte oder umbenannte Seite, Komponente, Datendatei oder Befehl → im selben Turn
den passenden Abschnitt hier nachziehen. Bei jedem Deploy mindestens `## Stand` erneuern —
`guard-claudemd-fresh.sh` blockt `vercel --prod` / `git push`, solange sich seit der letzten
Änderung dieser Datei Code geändert hat. Unter ~80 Zeilen halten: hier steht der Wegweiser,
Details gehören in README/Docs.
