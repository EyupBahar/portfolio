/**
 * Lichtband (Joker 2026-12-13, Referenz „Relay"; DESIGN.md → Signatur 10): Bahnen und Partikel, zur Build-Zeit
 * erzeugt. Deterministisch (fester Startwert), jeder Build gleich – kein Zufall im Browser.
 *
 * Feld 0..100 × 0..100 (SVG viewBox, preserveAspectRatio="none"): alle Bahnen laufen links in einem Scheitel
 * bei y ≈ 50 zusammen. Der obere Arm bleibt bis zur Feldmitte flach (unter dem Gesicht des Porträts) und steigt
 * erst rechts davon zur rechten Kante (y 18–50); der untere fächert nach unten rechts auf.
 * Gemessen 2026-12-13 gegen die Hero-Kästen (1024–1920): kein Kernpunkt in Titel, Lead, Tasten oder Gesicht –
 * wer die Kurven ändert, misst neu (CLAUDE.md → Feste Fakten).
 *
 * Werte gehen als SVG-Präsentationsattribute ins Markup (opacity, stroke-width), nie als style="":
 * die CSP erlaubt nur style-src 'self'.
 */

export interface Bahn {
  d: string;
  /** Kühle Bahn (Blaugrün statt Lime) – jede vierte */
  kuehl: boolean;
  /** Etwas kräftiger – jede dritte */
  stark: boolean;
  alpha: string;
}

export interface Partikel {
  d: string;
  breite: string;
  alpha: string;
}

type Punkt = [number, number];

/** Einfacher LCG: reicht für Streuung, ist in jedem Build gleich */
function zufall(seed: number) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

const z = (n: number) => n.toFixed(2);

function kubisch(p: Punkt[], t: number): Punkt {
  const m = 1 - t;
  const a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
  return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]];
}

interface Arme {
  oben: Punkt[];
  unten: Punkt[];
}

function erzeuge(anzahl: number, seed: number) {
  const r = zufall(seed);
  const bahnen: (Bahn & Arme)[] = [];
  for (let i = 0; i < anzahl; i++) {
    const u = i / (anzahl - 1);
    const j1 = r(), j2 = r(), j3 = r(), j4 = r();
    const V: Punkt = [0.4 + 1.6 * j1, 50 + (u - 0.5) * 3]; // Scheitel
    const k = 2 + 3.5 * j2; // Schärfe des Knicks
    const U: Punkt = [103, 18 + 32 * Math.pow(u, 1.15) + (j3 - 0.5) * 4]; // Ende oben rechts
    const uP1: Punkt = [V[0], V[1] - k];
    const uP2: Punkt = [58 + 14 * u + j4 * 5, V[1] - 4 - 2 * u];
    const L: Punkt = [48 + 50 * u + (j3 - 0.5) * 6, 103]; // Ende unten
    const lP1: Punkt = [V[0], V[1] + k];
    const lP2: Punkt = [18 + 12 * u + j2 * 4, V[1] + 10 + 8 * u];
    bahnen.push({
      d: `M ${z(U[0])} ${z(U[1])} C ${z(uP2[0])} ${z(uP2[1])}, ${z(uP1[0])} ${z(uP1[1])}, ${z(V[0])} ${z(V[1])} C ${z(lP1[0])} ${z(lP1[1])}, ${z(lP2[0])} ${z(lP2[1])}, ${z(L[0])} ${z(L[1])}`,
      kuehl: i % 4 === 2,
      stark: i % 3 === 1,
      alpha: (0.22 + 0.6 * r()).toFixed(2),
      oben: [V, uP1, uP2, U],
      unten: [V, lP1, lP2, L],
    });
  }
  return bahnen;
}

/** Partikel auf den Armen: kleine Punkte (scharf) und grosse (Bokeh, unscharf) */
function streue(bahnen: Arme[], punkte: number, bokeh: number, seed: number) {
  const r = zufall(seed);
  const klein: Partikel[] = [];
  const gross: Partikel[] = [];
  for (let i = 0; i < punkte + bokeh; i++) {
    const s = bahnen[Math.floor(r() * bahnen.length)];
    const arm = r() < 0.55 ? s.oben : s.unten;
    const [x, y] = kubisch(arm, 0.08 + r() * 0.85);
    const b = i >= punkte;
    const px = x + (r() - 0.5) * (b ? 8 : 3);
    const py = y + (r() - 0.5) * (b ? 8 : 3);
    (b ? gross : klein).push({
      d: `M ${z(px)} ${z(py)} h 0.001`,
      breite: (b ? 6 + r() * 12 : 1.2 + r() * 1.6).toFixed(1),
      alpha: (b ? 0.12 + r() * 0.22 : 0.45 + r() * 0.55).toFixed(2),
    });
  }
  return { klein, gross };
}

/**
 * Lichtfluss (Joker 2026-12-13 nachts, Referenz „Relay"-Standbilder: „ışık demeti bu şekilde aşağı doğru kaymalı"):
 * EIN Band, das unter dem Hero rechts oben eintritt und sich als breiter, weicher Strom in Bögen die Startseite
 * hinunter windet (rechts → links → rechts …). Feld 0..100 × 0..100 (viewBox, preserveAspectRatio="none") über
 * die ganze Höhe von Kennzahlen bis Ablauf; Lichtband.astro legt es 138 % hoch ab −8 % an (Luft für die Parallaxe).
 * Jeder Strang folgt denselben Wegpunkten mit senkrechten Tangenten (S-Bögen), versetzt um o · Breite – oben eng
 * (scharfer Eintritt), nach unten immer breiter; die Breite schwingt je Strang leicht (Phase), so kreuzen sie sich.
 */
export interface Strang {
  d: string;
  kuehl: boolean;
  alpha: string;
  /** Strichstärke-Stufe 1–3, die Werte setzt das CSS je Schicht und Breite */
  dicke: 1 | 2 | 3;
}

const FLUSS_WEG: Punkt[] = [[84, 0], [78, 8], [24, 26], [72, 44], [28, 62], [56, 82], [50, 100]];
const FLUSS_BREITE = [1, 1.6, 5, 8, 11, 13, 14];

function erzeugeFluss(anzahl: number, seed: number, streu: number): Strang[] {
  const r = zufall(seed);
  const out: Strang[] = [];
  for (let i = 0; i < anzahl; i++) {
    const o = (i / (anzahl - 1)) * 2 - 1; // −1 … 1 quer zum Fluss
    const phase = r() * Math.PI * 2;
    const p: Punkt[] = FLUSS_WEG.map(([x, y], k) => [
      x + o * FLUSS_BREITE[k] * streu * (1 + 0.3 * Math.sin(k * 1.7 + phase)) + (r() - 0.5) * 1.5,
      y,
    ]);
    let d = `M ${z(p[0][0])} ${z(p[0][1])}`;
    for (let k = 1; k < p.length; k++) {
      const [x0, y0] = p[k - 1];
      const [x1, y1] = p[k];
      const h = (y1 - y0) / 2;
      d += ` C ${z(x0)} ${z(y0 + h)}, ${z(x1)} ${z(y1 - h)}, ${z(x1)} ${z(y1)}`;
    }
    out.push({ d, kuehl: i % 3 === 1, alpha: (0.5 + 0.5 * r()).toFixed(2), dicke: (1 + Math.floor(r() * 3)) as 1 | 2 | 3 });
  }
  return out;
}

const roh = erzeuge(40, 7);
const streu = /*#__PURE__*/ streue(roh, 46, 12, 11);

export const lichtband = {
  bahnen: /*#__PURE__*/ roh.map(({ d, kuehl, stark, alpha }): Bahn => ({ d, kuehl, stark, alpha })),
  partikel: streu.klein,
  bokeh: streu.gross,
};

/**
 * Unterer Arm des Bandes für das Lichtfeld (src/scripts/lichtfeld.ts; Joker 2026-12-14 „ışık demeti birbirinden
 * kopuk olmasın"): dort setzt der WebGL-Strom diesen Arm fort. Mitte = Mittel aller Bahnen, Ränder = erste und
 * letzte Bahn (die Bahnen fächern nach u geordnet auf). Kontrollpunkte im Feld 0..100 wie die SVG-Pfade.
 */
const mittel = (k: number): Punkt => [
  roh.reduce((summe, b) => summe + b.unten[k][0], 0) / roh.length,
  roh.reduce((summe, b) => summe + b.unten[k][1], 0) / roh.length,
];
export const lichtbandArm = {
  mitte: [0, 1, 2, 3].map(mittel),
  links: roh[0].unten,
  rechts: roh[roh.length - 1].unten,
};

/** Drei Schichten desselben Flusses: weit und sehr unscharf, Schleier, feine Fäden (scharf nur oben) */
export const lichtfluss = {
  weich: /*#__PURE__*/ erzeugeFluss(7, 31, 1),
  schleier: /*#__PURE__*/ erzeugeFluss(12, 37, 0.8),
  faeden: /*#__PURE__*/ erzeugeFluss(22, 41, 0.7),
};
