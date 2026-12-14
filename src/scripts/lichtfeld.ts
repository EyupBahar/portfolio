/**
 * Lichtfeld – Glasfaser-Choreografie (Joker 2026-12-14: Vorgabe „Scroll-driven fiber-optic canvas background",
 * gewählt „Lichtfeld'in yerine": ersetzt den Lichtfeld-Strom vom Vormittag, das Hero-Band bleibt; DESIGN.md →
 * Lichtfeld), K1, nur Startseite: ein fester WebGL-Hintergrund hinter der ganzen Seite. Ersetzt den SVG-Lichtfluss
 * (Lichtband teil="fluss"), solange WebGL läuft.
 *
 * Ein Bündel leuchtender Glasfasern (Lime --accent, Smaragd --lb-smaragd, Weisslicht --lb-hell), additiv gemischt:
 * – Fluss: schnelle Lichtpulse und zwei phasenversetzte Sinuswellen je Faser laufen das Bündel entlang (P0 → P3);
 *   das Bündel ist wie ein Seil verdrillt (Tiefe = Helligkeit), der Drehwinkel wandert langsam.
 * – Choreografie am Scroll-Fortschritt der Seite, über eine kritisch gedämpfte Feder geglättet: Kontrollpunkte der
 *   Spline, Bündelbreite, Wellenhöhe, Verdrillung und Drehwinkel aus Stützposen (POSEN). Phasen an gemessene
 *   Sektionen gebunden (Stützstellen .15/.45/.75 = Kennzahlen-Oberkante bei 35 %, .focus und .process bei 60 % der
 *   Bildhöhe): Hero → Polarlicht hinter Kennzahlen/Kurzprofil (weich, schmal, von rechts oben) → Nebel hinter
 *   Schwerpunkten/Stack/Slider (breit, dunkel, Drehung rechts → links) → enges waagrechtes S-Band hinter Ablauf und
 *   Kontakt-Karte (hell, mit Schein um die Karte).
 * – Ohne Bruch zum Hero-Band (Joker 2026-12-14 „ışık demeti birbirinden kopuk olmasın"): das Bündel beginnt auf dem
 *   unteren Arm des Bandes (gleiche Kurve, Daten aus src/data/lichtband.ts, hängt am Dokument) und blendet dort ein,
 *   wo die Maske des SVG-Arms ausläuft (ab 1024 px Kennzahlen-Oberkante → + 8rem, darunter das untere Viertel des
 *   Band-Streifens; Hero.astro → .hero__licht). Auf dem Arm liegen die Fasern still nebeneinander wie im Band, erst
 *   danach verdrillen sie sich, Wellen und Pulse setzen ein. Ist das Arm-Ende aus dem Bild gescrollt, löst sich die
 *   Pose vom Arm.
 * – Zwei Durchgänge: (A) jede Faser als Dreiecksband (Kern, Lichthof, Schein quer als Gauss), dazu Dunst um das
 *   Bündel und drei Nebelbahnen, additiv in eine Zwischentextur (Halbfloat, sonst RGBA8 skaliert); (B) ganzes Bild:
 *   weich begrenzt (1 − e^−x), Schein um die Kontakt-Karte, Schrift-Schutz. Die Leinwand ist durchsichtig, das
 *   Messfeld bleibt sichtbar. Maus: leichte Parallaxe je Fasertiefe, nur mit feinem Zeiger.
 * – Leistung: interne Auflösung 0.5–0.9 × CSS-Pixel (das Licht ist weich), höchstens 1 MP, 24 Fasern (mobil < 768 px:
 *   14), mobil höchstens 30 Bilder/s, nach je 30 Bildern herunterskaliert (bis 0.25), solange ein Bild länger als
 *   42 ms braucht (über der 30-Hz-Sperre der Stromsparmodi); versteckter Tab oder alles ausser Bild = rAF ruht.
 *   Start erst nach dem Lade-Wisch des Hero-Bandes (1.5 s). Grösse aus clientWidth/-Height (ohne Bildlaufleiste).
 * – Ohne JS, bei prefers-reduced-motion oder forced-colors (auch live umgeschaltet), ohne WebGL, ohne GPU
 *   (Software-Rendering) oder nach Kontextverlust (auch vor dem Start; danach keine Wiederherstellung, alle Hörer
 *   ab): kein `licht-gl` an <html> – der SVG-Lichtfluss bleibt wie bisher (statisch bei Reduce).
 * – Schrift: über Textblöcken wird das Licht nur so weit gedämpft, dass die Schrift ihren WCAG-Kontrast hält –
 *   Grenze je Block aus Schriftfarbe und -grösse (grenzeFuer), auf halb deckendem Grund (Glas-Panels) um
 *   1/(1 − α) lockerer, fast deckender Grund schützt allein; in der auslaufenden Foto-Unterkante des Hero (Foto
 *   über der Leinwand) strenger; weich über 80 px. Die Kerne sind fast weiss: ungedämpft lagen Titel bei 1:1
 *   (gemessen 2026-12-14); ganz auf 7 % gedämpft riss der Strom an jedem Titel sichtbar ab. Gemessen bei
 *   Resize/Schriftladen und beim Start; angeheftete (sticky) Blöcke und Wörter in endlos laufenden Bändern
 *   (Stack) je Bild. Je Bild gehen die höchstens 32 sichtbaren Blöcke an den Shader, die dem Licht am nächsten liegen.
 * Farben aus den Tokens (--accent; --lb-smaragd/--lb-hell aus Lichtband.astro), nicht doppelt gepflegt.
 */
import { lichtbandArm } from '../data/lichtband';

/* ——— Durchgang A: Fasern, Dunst und Nebel als Dreiecksbänder, additiv in die Zwischentextur ——— */

const VERT_A = `
attribute vec4 a_d; // Bildschirm x, y (CSS-Pixel), Kern-Deckkraft (Dunst: innerer Anteil), Schein-/Dunst-Deckkraft
attribute vec4 a_e; // Puls-Deckkraft, halbe Bandbreite (CSS-Pixel), Pulskopf 1 und 2 (Ort in u)
attribute vec4 a_s; // quer (−1/1), u (0…1 entlang der Pose), Farbe (0 Smaragd, 0.78 Lime, 1 Weisslicht), Art
attribute vec3 a_l; // Fadenstärke, Pulslänge 1 und 2 (Anteil von u)
attribute float a_f; // Anteil der halben Breite an dieser Ecke: 1, innen in engen Bögen weniger (siehe kruemmung)
uniform vec2 u_css;
varying vec4 v_s;
varying vec3 v_l;
varying vec4 v_a;
varying vec2 v_h;
void main() {
  // quer mitskaliert: |quer| · halbe Breite bleibt der echte Abstand zur Mittellinie, auch an einer gekürzten Ecke
  v_s = vec4(a_s.x * a_f, a_s.yzw);
  v_l = a_l;
  v_a = vec4(a_d.zw, a_e.xy);
  v_h = a_e.zw;
  gl_Position = vec4(a_d.x / u_css.x * 2.0 - 1.0, 1.0 - a_d.y / u_css.y * 2.0, 0.0, 1.0);
}
`;

const FRAG_A = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float u_sk;    // kleinste Kernbreite σ (CSS-Pixel): mindestens 1.6 interne Pixel, sonst flimmert der Kern
uniform float u_so;    // Weichheit der Pose (0 scharf … 1 diffus)
uniform float u_sg;    // Schein σ (CSS-Pixel)
uniform float u_haloA; // Lichthof um den Kern (nur in scharfen Posen)
uniform float u_bogen; // Bogenlänge der Pose (CSS-Pixel): der Pulskopf bleibt rund statt in u gestreckt
uniform float u_kopf;  // Radius des Pulskopfs (CSS-Pixel)
uniform float u_aus;   // Skala in die Zwischentextur (Halbfloat 1, RGBA8 0.35)
uniform vec3 u_sm;
uniform vec3 u_lime;
uniform vec3 u_hell;
varying vec4 v_s;
varying vec3 v_l;
varying vec4 v_a; // Kern, Schein/Dunst, Puls, halbe Breite
varying vec2 v_h;

vec3 ton(float k) { return k < 0.78 ? mix(u_sm, u_lime, k / 0.78) : mix(u_lime, u_hell, (k - 0.78) / 0.22); }

void main() {
  // Abstand zur Mittellinie des Bandes – alles als Verhältnis gerechnet (mediump reicht nur bis 2^14)
  float d = abs(v_s.x) * v_a.w;
  vec3 c = ton(v_s.z);
  vec3 farbe;
  if (v_s.w > 1.5) {
    // Dunst ums Bündel: flach über die Bündelbreite, aussen Gauss
    float innen = v_a.x * v_a.w;
    float z = max(0.0, d - innen) / max(1.0, (v_a.w - innen) / 2.5);
    farbe = c * exp(-0.5 * z * z) * v_a.y;
  } else if (v_s.w > 0.5) {
    // Nebelbahn
    float z = abs(v_s.x) * 2.4;
    farbe = c * exp(-0.5 * z * z) * v_a.y;
  } else {
    float lw = v_l.x;
    float zk = d / max(u_sk, 0.5 * lw * (1.0 + u_so));
    float zh = d / (2.0 * lw + 1.0);
    float zg = d / u_sg;
    farbe = (mix(c, u_hell, 0.45) * exp(-zk * zk) * 0.9 + c * exp(-zh * zh) * u_haloA) * v_a.x
      + c * exp(-0.5 * zg * zg) * v_a.y;
    if (v_a.z > 0.002) {
      // Lichtpulse: Schweif hinter dem Kopf (linear auslaufend) und ein runder Kopf
      float zq = d / (0.7 + 0.5 * lw);
      float quer = exp(-zq * zq);
      float zd = d / u_kopf;
      float puls = 0.0;
      for (int i = 0; i < 2; i++) {
        float k = (i == 0 ? v_h.x : v_h.y) - v_s.y;
        float L = i == 0 ? v_l.y : v_l.z;
        if (k >= 0.0 && k < L) puls += (1.0 - k / L) * quer;
        float zp = min(8.0, abs(k) * u_bogen / u_kopf);
        puls += 0.9 * exp(-(zp * zp + zd * zd));
      }
      farbe += mix(u_lime, u_hell, 0.7) * puls * v_a.z;
    }
  }
  gl_FragColor = vec4(farbe * u_aus, 1.0);
}
`;

/* ——— Durchgang B: ganzes Bild – begrenzen, Schein um die Karte, Schrift-Schutz ——— */

const VERT_B = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG_B = () => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define MAX_FELD ${MAX_FELD}

uniform vec2 u_res;      // Leinwand in Gerätepixeln (intern)
uniform float u_scale;   // interne Pixel je CSS-Pixel
uniform sampler2D u_bild; // Zwischentextur aus Durchgang A
uniform float u_ein;     // 1 / Skala der Zwischentextur
uniform vec4 u_karte;    // sichtbarer Lime-Grund der Kontakt-Karte im Bildschirm (CSS-Pixel: x, y, Breite, Höhe)
uniform float u_hof;     // Stärke des Scheins um die Karte (0 = Kachel … 1 = ganze Karte)
uniform float u_gain;
uniform vec3 u_lime;
uniform vec4 u_feld[MAX_FELD]; // freie Textblöcke im Bild: x, y, Breite, Höhe (CSS-Pixel, y von oben)
uniform vec4 u_grenze[MAX_FELD / 4]; // je Block die höchste Leuchtdichte des Grundes, bei der die Schrift ihren Kontrast hält
uniform float u_nFeld;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 pos = vec2(uv.x, 1.0 - uv.y) * u_res / u_scale;
  // Umgebungslicht um die Lime-Karte: klingt mit dem Abstand zum sichtbaren Grund ab (unter der Karte verdeckt)
  vec2 qk = abs(pos - (u_karte.xy + 0.5 * u_karte.zw)) - 0.5 * u_karte.zw;
  float hof = u_hof * exp(-length(max(qk, 0.0)) / 75.0);
  vec3 roh = texture2D(u_bild, uv).rgb * u_ein;
  if (max(max(roh.r, roh.g), roh.b) < 0.0004 && hof < 0.004) { gl_FragColor = vec4(0.0); return; }
  vec3 farbe = 1.0 - exp(-roh * u_gain);
  farbe = min(farbe + u_lime * hof * 0.2, 1.0);

  // Schrift schützen: über freien Textblöcken (nicht auf Panels) wird das Licht nur so weit gedämpft, dass die
  // Schrift ihren Kontrast hält (Grenze g je Block aus Schriftfarbe und -grösse). Weich gestaucht statt
  // abgeschnitten – L → g · (1 − e^(−L/g)) bleibt unter g und behält die Zeichnung der Fäden (ein harter Deckel
  // gab flache Flecken mit Kante) –, über 80 px eingeblendet. Der Strom bleibt hinter der Schrift sichtbar.
  float leucht = dot(pow(farbe, vec3(2.2)), vec3(0.2126, 0.7152, 0.0722));
  if (leucht > 0.0005) {
    float ziel = leucht;
    for (int j = 0; j < MAX_FELD; j++) {
      if (float(j) >= u_nFeld) break;
      vec4 f = u_feld[j];
      vec2 q = abs(pos - (f.xy + 0.5 * f.zw)) - 0.5 * f.zw;
      float abstand = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
      float schutz = 1.0 - smoothstep(0.0, 80.0, abstand);
      if (schutz > 0.0) {
        vec4 g4 = u_grenze[j / 4];
        int r = j - (j / 4) * 4;
        float g = r == 0 ? g4.x : r == 1 ? g4.y : r == 2 ? g4.z : g4.w;
        ziel = min(ziel, mix(leucht, g * (1.0 - exp(-leucht / g)), schutz));
      }
    }
    if (ziel < leucht) farbe *= pow(ziel / leucht, 1.0 / 2.2);
  }
  // Geordnetes Zittern (2 × 2, ±½ von 1/255) gegen Stufen im Dunst
  vec2 b = mod(floor(gl_FragCoord.xy), 2.0);
  farbe = clamp(farbe + ((b.x * 2.0 + b.y) * 0.25 - 0.375) / 255.0, 0.0, 1.0);
  gl_FragColor = vec4(farbe, max(max(farbe.r, farbe.g), farbe.b));
}
`;

const GAIN = 0.9;
const MAX_FELD = 32;
/** Lade-Wisch des Hero-Bandes (Hero.astro: 0.45 s + 0.9 s): vorher zeichnet das Lichtfeld nicht */
const START_MS = 1500;
const TAU = Math.PI * 2;
/** Verlängerung der Spline über beide Enden (Faserenden bleiben ausser Bild, laufen dort aus) */
const E = 0.35;
/** Stützpunkte je Faser: auf dem Hero-Arm, auf der Pose; je Nebelbahn */
const M_ARM = 32;
const M_POSE = 112;
const M = M_ARM + M_POSE;
const M_NEBEL = 29;

/* ——— Choreografie ——— */

/**
 * Stützposen über q (0 … 1, Fortschritt der Seite, an den Sektionen ausgerichtet – siehe zuQ). c = kubische Spline
 * P0…P3 in Anteilen des Bildschirms (x, y), der Fluss läuft P0 → P3; spread = halbe Bündelbreite, amp = Wellenhöhe
 * (Anteile der halben Bildschirmdiagonale), twist = Windungen über das Bündel, rot = Drehwinkel (rad), bright =
 * Helligkeit, soft = Streuung, mist = Nebelbahnen. Solange das Arm-Ende im Bild ist, hängen P0/P1 am Arm (siehe
 * baue) – P0/P1 der ersten zwei Posen wirken erst, wenn er sich löst.
 */
interface Pose {
  q: number;
  c: number[];
  spread: number;
  amp: number;
  twist: number;
  rot: number;
  bright: number;
  soft: number;
  mist: number;
}
const POSEN: Pose[] = [
  // Hero: setzt den Arm fort und läuft unten rechts aus dem Bild – den Hero trägt das SVG-Band
  { q: 0.0, c: [0.55, 1.1, 0.7, 1.25, 0.86, 1.22, 1.16, 1.34], spread: 0.06, amp: 0.02, twist: 1.0, rot: 0.0, bright: 1.0, soft: 0.06, mist: 0 },
  // Kennzahlen: biegt nach rechts oben weg
  { q: 0.15, c: [0.5, 0.55, 0.6, 0.85, 0.9, 0.98, 1.16, 0.58], spread: 0.07, amp: 0.03, twist: 1.3, rot: 0.5, bright: 0.92, soft: 0.22, mist: 0 },
  // Polarlicht: schmale, weiche Schleier von rechts oben, treiben nach rechts
  { q: 0.3, c: [0.95, -0.15, 0.8, 0.35, 0.62, 0.75, 0.42, 1.15], spread: 0.042, amp: 0.05, twist: 0.8, rot: 1.0, bright: 0.62, soft: 0.7, mist: 0.12 },
  { q: 0.45, c: [1.1, -0.15, 0.92, 0.3, 0.85, 0.7, 0.7, 1.15], spread: 0.05, amp: 0.058, twist: 0.6, rot: 1.4, bright: 0.42, soft: 0.85, mist: 0.35 },
  // Nebel: breit und dunkel hinter den Karten, dreht von rechts nach links
  { q: 0.58, c: [-0.1, 0.32, 0.42, 0.02, 0.64, 0.98, 1.12, 0.68], spread: 0.2, amp: 0.07, twist: 0.5, rot: 2.1, bright: 0.26, soft: 1.0, mist: 1 },
  { q: 0.75, c: [-0.12, 0.72, 0.18, 0.16, 0.44, 0.96, 1.12, 0.42], spread: 0.12, amp: 0.05, twist: 1.0, rot: 3.5, bright: 0.4, soft: 0.65, mist: 0.55 },
  // Band: eng, waagrecht, hell – hinter dem Ablauf und unter der Kontakt-Karte durch
  { q: 0.88, c: [-0.12, 0.56, 0.38, 0.14, 0.62, 0.92, 1.12, 0.44], spread: 0.032, amp: 0.022, twist: 2.2, rot: 4.4, bright: 1.0, soft: 0.05, mist: 0 },
  { q: 1.0, c: [-0.12, 0.62, 0.3, 0.3, 0.62, 0.8, 1.12, 0.5], spread: 0.028, amp: 0.018, twist: 2.6, rot: 5.0, bright: 1.0, soft: 0, mist: 0 },
];
/**
 * Am Ende hängt das Band an der Unterkante der Kontakt-Karte statt an festen Bildschirm-Anteilen: y von P0…P3
 * relativ zur Unterkante des sichtbaren Lime-Grundes (Anteile der Bildhöhe) – das S läuft hinter der Karte und
 * taucht mittig rechts knapp darunter auf. Mit festen Anteilen lag es bei 390 px quer über dem Messprotokoll
 * (Ziffern in --ink-soft über einer Messfeld-Linie 3.8:1, gemessen 2026-12-14). Gewicht ab q .8, voll ab .97.
 */
const KARTEN_BAND = [-0.06, -0.22, 0.2, -0.04];
const SCHLUESSEL = ['spread', 'amp', 'twist', 'rot', 'bright', 'soft', 'mist'] as const;

const glatt = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Pose bei q: zwischen den Stützposen weich (smoothstep) */
function poseBei(q: number, aus: Pose): void {
  q = Math.min(1, Math.max(0, q));
  let i = 0;
  while (i < POSEN.length - 2 && q > POSEN[i + 1].q) i++;
  const a = POSEN[i];
  const b = POSEN[i + 1];
  const t = glatt(a.q, b.q, q);
  for (let j = 0; j < 8; j++) aus.c[j] = a.c[j] + (b.c[j] - a.c[j]) * t;
  for (const k of SCHLUESSEL) aus[k] = a[k] + (b[k] - a[k]) * t;
}

/**
 * Stützstellen im Seitenfortschritt p für q = .15/.45/.75: Kennzahlen-Oberkante bei 35 % der Bildhöhe, .focus und
 * .process bei 60 %. Fehlt eine Sektion oder stimmt die Reihenfolge nicht: gleichmässig.
 */
function bauTakt(): number[] {
  const sy = window.scrollY;
  const vh = window.innerHeight;
  const max = Math.max(1, document.documentElement.scrollHeight - vh);
  const bei = (sel: string, anteil: number) => {
    const el = document.querySelector(sel);
    return el ? (el.getBoundingClientRect().top + sy - anteil * vh) / max : NaN;
  };
  const roh = [bei('.kennzahlen', 0.35), bei('.focus', 0.6), bei('.process', 0.6)];
  const stuetzen = [0.15, 0.45, 0.75];
  let vorher = 0;
  for (let i = 0; i < 3; i++) {
    const p = roh[i];
    if (!Number.isFinite(p) || p <= vorher + 0.01 || p >= 0.99) return [0.15, 0.45, 0.75];
    stuetzen[i] = p;
    vorher = p;
  }
  return stuetzen;
}

/** Seitenfortschritt p → q der Stützposen (stückweise linear über 0 / Takt / 1) */
function zuQ(p: number, takt: number[]): number {
  const von = [0, takt[0], takt[1], takt[2], 1];
  const nach = [0, 0.15, 0.45, 0.75, 1];
  p = Math.min(1, Math.max(0, p));
  let i = 0;
  while (i < 3 && p > von[i + 1]) i++;
  return nach[i] + ((p - von[i]) / Math.max(1e-6, von[i + 1] - von[i])) * (nach[i + 1] - nach[i]);
}

/* ——— Fasern ——— */

interface Faser {
  /** Lage im Seil (Winkel, Radius), Ort im flachen Fächer auf dem Arm (−1 … 1) */
  th: number;
  rad: number;
  faecher: number;
  /** Farbe 0 Smaragd … 0.78 Lime … 1 Weisslicht (innen heller) */
  k: number;
  f1: number;
  f2: number;
  w1: number;
  w2: number;
  p1: number;
  p2: number;
  wa: number;
  lw: number;
  al: number;
  pu: { o: number; v: number; len: number }[];
}

function zufall(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fasern(n: number): Faser[] {
  const r = zufall(11);
  const alle: Faser[] = [];
  for (let i = 0; i < n; i++) {
    const rad = Math.sqrt(r());
    alle.push({
      th: r() * TAU,
      rad,
      faecher: -1 + (2 * i) / (n - 1),
      k: Math.min(1, Math.max(0, 1.05 - rad * 0.85 + (r() - 0.5) * 0.35)),
      f1: 0.7 + r() * 1.5,
      f2: 2.2 + r() * 2.6,
      w1: 1.4 + r() * 1.6,
      w2: 2.6 + r() * 2.4,
      p1: r() * TAU,
      p2: r() * TAU,
      wa: 0.45 + r() * 0.55,
      lw: 0.6 + r() * 1.0,
      al: 0.5 + r() * 0.5,
      pu: [
        { o: r(), v: 0.22 + r() * 0.3, len: 0.04 + r() * 0.06 },
        { o: r(), v: 0.3 + r() * 0.35, len: 0.035 + r() * 0.05 },
      ],
    });
  }
  return alle;
}

/* ——— Hero-Arm ——— */

type Punkt = [number, number];

function kubisch(p: Punkt[], t: number): Punkt {
  const m = 1 - t;
  const a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
  return [a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0], a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]];
}

function kubischD(p: Punkt[], t: number): Punkt {
  const m = 1 - t;
  const a = 3 * m * m, b = 6 * m * t, c = 3 * t * t;
  return [
    a * (p[1][0] - p[0][0]) + b * (p[2][0] - p[1][0]) + c * (p[3][0] - p[2][0]),
    a * (p[1][1] - p[0][1]) + b * (p[2][1] - p[1][1]) + c * (p[3][1] - p[2][1]),
  ];
}

/** t zu einem y (y(t) steigt im unteren Arm monoton: die Kontrollpunkte steigen) */
function tBei(p: Punkt[], y: number): number {
  let a = 0;
  let b = 1;
  for (let i = 0; i < 24; i++) {
    const m = (a + b) / 2;
    if (kubisch(p, m)[1] < y) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

interface Weg {
  /** Übergabe vom SVG-Arm (Dokument-y): Deckkraft 0 → 1 */
  j0: number;
  j1: number;
  /** Arm-Kurve als Tabelle ab dem Scheitel, alle 2 px: Mitte und halbe Bündelbreite waagrecht (CSS-Pixel) */
  armY0: number;
  armX: Float32Array;
  armB: Float32Array;
  /** Ende der Arm-Kurve (Dokument-y), Steigung dx/dy dort */
  yA: number;
  sA: number;
  /** Kontakt-Karte (Schein) */
  ziel: Element;
}

const ARM_SCHRITT = 2;

function bauWeg(): Weg | null {
  const licht = document.querySelector<HTMLElement>('.hero__licht');
  const feld = document.querySelector<HTMLElement>('.hero__feld');
  const ziel = document.querySelector<HTMLElement>('.contact__panel');
  if (!licht || !feld || !ziel) return null;
  const sy = window.scrollY;
  const lr = licht.getBoundingClientRect();
  if (lr.width < 1 || lr.height < 1) return null;
  // Feld des Bandes = .hero__licht + Versatz von .hero__feld; offset* statt Rechteck, damit die Transform des
  // Lade-Wischs (Hero.astro) nicht mitgemessen wird – Endlage
  const F = { x: lr.left + feld.offsetLeft, y: lr.top + sy + feld.offsetTop, w: feld.offsetWidth, h: feld.offsetHeight };
  const auf = (p: Punkt): Punkt => [F.x + (p[0] / 100) * F.w, F.y + (p[1] / 100) * F.h];
  const mitte = lichtbandArm.mitte.map(auf);
  const links = lichtbandArm.links.map(auf);
  const rechts = lichtbandArm.rechts.map(auf);

  // Wo die Maske des SVG-Arms ausläuft (Hero.astro → .hero__licht): ab 1024 px Kennzahlen-Oberkante → + 8rem,
  // darunter das untere Viertel des Streifens
  let j0: number;
  let j1: number;
  if (window.matchMedia('(min-width: 1024px)').matches) {
    const kz = document.querySelector('.kennzahlen');
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    j0 = kz ? kz.getBoundingClientRect().top + sy : F.y + F.h / 2;
    j1 = j0 + 8 * rem;
  } else {
    j0 = lr.top + sy + 0.75 * lr.height;
    j1 = lr.bottom + sy;
  }

  const yV = mitte[0][1];
  const yA = Math.min(mitte[3][1], Math.max(j1, kubisch(mitte, 0.75)[1]));
  const n = Math.max(2, Math.ceil((yA - yV) / ARM_SCHRITT) + 1);
  const armX = new Float32Array(n);
  const armB = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const y = Math.min(yA, yV + i * ARM_SCHRITT);
    armX[i] = kubisch(mitte, tBei(mitte, y))[0];
    const xl = kubisch(links, tBei(links, y))[0];
    const xr = kubisch(rechts, tBei(rechts, y))[0];
    armB[i] = Math.max(3, Math.abs(xr - xl) / 2);
  }
  const dA = kubischD(mitte, tBei(mitte, yA));
  const sA = dA[0] / Math.max(1e-3, dA[1]);
  return { j0: Math.min(j0, yA - 1), j1, armY0: yV, armX, armB, yA, sA, ziel };
}

/* ——— Schrift-Schutz ——— */

interface Feld {
  x: number;
  y: number;
  w: number;
  h: number;
  /** in einem position: fixed-Element: Lage im Bildschirm statt im Dokument */
  fest: boolean;
  /** Lage wandert nicht mit dem Scroll (position: sticky) oder dauernd (Laufband): dieses Element je Bild messen */
  klebt: Element | null;
  /** höchste Leuchtdichte des Lichts unter der Schrift (WCAG: Kontrast ≥ 4.5 bzw. 3 bei grosser Schrift) */
  grenze: number;
  /** der Block selbst: je Bild prüfen, ob er zu sehen ist (übereinanderliegende Slider-Karten, Reveal) */
  el: Element;
  /** Seite einer Wendekarte (backface-visibility: hidden), auf der der Block steht: je Bild prüfen, ob sie zum
   *  Betrachter zeigt – die Rückseite ungedrehter Schwerpunkt-Karten ist nicht zu sehen */
  flaeche: Element | null;
}

const teileVon = (farbe: string) => {
  const m = farbe.match(/rgba?\(([^)]+)\)/);
  return m ? m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat) : null;
};

const alpha = (farbe: string) => {
  const t = teileVon(farbe);
  if (!t) return 0;
  return t.length > 3 ? t[3] : 1;
};

/** Relative Leuchtdichte (WCAG) einer CSS-Farbe rgb(…) */
function leuchtdichte(farbe: string): number {
  const t = teileVon(farbe);
  if (!t || t.length < 3) return 1;
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(t[0]) + 0.7152 * lin(t[1]) + 0.0722 * lin(t[2]);
}

/** Höchste Leuchtdichte des Grundes, bei der diese Schrift ihren WCAG-Kontrast hält (gross ≥ 24 px oder ≥ 18.66 px
 *  fett: 3:1, sonst 4.5:1) – ohne Reserve */
function grundMax(el: Element): number {
  const cs = getComputedStyle(el);
  const groesse = parseFloat(cs.fontSize);
  const gross = groesse >= 24 || (groesse >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
  return (leuchtdichte(cs.color) + 0.05) / (gross ? 3 : 4.5) - 0.05;
}

const zuSrgb = (l: number) => (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055);
const zuLinear = (s: number) => (s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4);

/**
 * Was unter bzw. über der Leinwand an Helligkeit dazukommt (sRGB, hellster Kanal): --paper (16/255), darauf eine
 * Messfeld-Linie (--hairline-faint, α 0.06 → 0.11) oder das Glas des Stack-Laufbands (Weiss α 0.07 → 0.128). Die
 * Leinwand ist vormultipliziert (α = hellster Kanal), der Browser mischt in sRGB: Bild = s + (1 − s) · GRUND.
 */
const GRUND = 0.13;

/**
 * Wie hell darf das Licht unter dieser Schrift werden? So, dass das gemischte Bild (Leinwand über GRUND) höchstens
 * 0.95 · grundMax erreicht; die 5 % decken Zittern, Rundung und die 2.2-Näherung im Shader. Vorher × 0.8 − 0.01 auf
 * die Leinwand allein: über einer Messfeld-Linie fiel der Kontakt-Titel damit auf 2.98:1, Laufband-Wörter auf
 * 4.27:1, --ink-soft auf 4.44:1 (gemessen 2026-12-14, 1440/1024/1920). --ink gross ≈ 0.12, --ink ≈ 0.056,
 * --ink-soft ≈ 0.007.
 */
const grenzeAus = (max: number) =>
  Math.min(1, Math.max(0.004, zuLinear(Math.max(0, (zuSrgb(max * 0.95) - GRUND) / (1 - GRUND)))));
const grenzeFuer = (el: Element) => grenzeAus(grundMax(el));

/**
 * Deckkraft des Grundes unter dem Element: eigene und vorfahrende Hintergründe (auch ::before) übereinander,
 * 1 − Π(1 − α). Ergebnis je Element im Merker – viele Textknoten teilen dieselben Vorfahren.
 * ::before zählt nur, wenn es mindestens die halbe Fläche des Elements deckt (Glas, Lime-Grund der Kontakt-Karte):
 * ein kleines Zeichen wie der 1 × 7-px-Tick im Messprotokoll ist kein Grund unter der Schrift – gezählt lockerte er
 * die Grenze um 1/(1 − 0.3), und das End-Band fiel dort auf 3.4:1 (gemessen 2026-12-14, 390 px EN). Gezählt wird
 * die Lage nach der Verschiebung (vorAnteil).
 */
function grund(el: Element | null, merker: Map<Element, number>): number {
  if (!el || el === document.body) return 0;
  const bekannt = merker.get(el);
  if (bekannt !== undefined) return bekannt;
  const vor = getComputedStyle(el, '::before');
  const vorDeckt = vorAnteil(vor, el.getBoundingClientRect()) >= 0.5;
  const frei =
    (1 - alpha(getComputedStyle(el).backgroundColor)) *
    (1 - (vorDeckt ? alpha(vor.backgroundColor) : 0)) *
    (1 - grund(el.parentElement, merker));
  merker.set(el, 1 - frei);
  return 1 - frei;
}

/**
 * Welcher Anteil des Elements (Kasten) liegt unter seinem ::before? Lage aus left/top (absolut) plus Verschiebung
 * (transform-Matrix e/f, translate). Die Hover-Füllung der Rahmen-Tasten liegt mit translateY(101 %) unter
 * overflow: hidden ausserhalb – nach Grösse gezählt bekamen die Hero-Tasten GitHub/LinkedIn keinen Schutz (Review
 * 2026-12-14). Skalierung zählt nicht: sie gehört zu Scroll-Animationen, die im Endzustand ganz decken (Lime-Grund
 * der Kontakt-Karte wächst aus der Kachel), gemessen wird aber nur bei Start und Resize. Unsichtbar = 0.
 */
function vorAnteil(vor: CSSStyleDeclaration, kasten: DOMRect): number {
  const w = parseFloat(vor.width);
  const h = parseFloat(vor.height);
  if (!(w > 0 && h > 0) || !(kasten.width > 0 && kasten.height > 0)) return 0;
  if (vor.visibility === 'hidden' || parseFloat(vor.opacity) < 0.5) return 0;
  const absolut = vor.position === 'absolute' || vor.position === 'fixed';
  let x = absolut ? parseFloat(vor.left) || 0 : 0;
  let y = absolut ? parseFloat(vor.top) || 0 : 0;
  if (vor.transform && vor.transform !== 'none') {
    const m = new DOMMatrixReadOnly(vor.transform);
    x += m.e;
    y += m.f;
  }
  if (vor.translate && vor.translate !== 'none') {
    const t = vor.translate.split(/\s+/);
    const px = (s: string | undefined, bezug: number) => (!s ? 0 : s.endsWith('%') ? (parseFloat(s) / 100) * bezug : parseFloat(s) || 0);
    x += px(t[0], w);
    y += px(t[1], h);
  }
  const bx = Math.max(0, Math.min(kasten.width, x + w) - Math.max(0, x));
  const by = Math.max(0, Math.min(kasten.height, y + h) - Math.max(0, y));
  return (bx * by) / (kasten.width * kasten.height);
}

/**
 * Liegt das Element in einem endlos laufenden Band (Stack-Laufband)? Ergebnis: der Streifen (Eltern der laufenden
 * Spur) oder null. Die Schrift darin wandert dauernd – ein beim Messen festgehaltener Kasten käme nicht mit.
 */
function laufband(el: Element | null, merker: Map<Element, Element | null>): Element | null {
  if (!el || el === document.body) return null;
  const bekannt = merker.get(el);
  if (bekannt !== undefined) return bekannt;
  const cs = getComputedStyle(el);
  const ja =
    cs.animationName !== 'none' && cs.animationIterationCount === 'infinite' && el.parentElement
      ? el.parentElement
      : laufband(el.parentElement, merker);
  merker.set(el, ja);
  return ja;
}

/**
 * Textblöcke der Seite: je Block die Vereinigung der Zeilenkästen, 6 px Rand, Dokument-Koordinaten (fest =
 * Bildschirm-Koordinaten). Auf halb deckendem Grund (Glas-Panels, --glass-grund 0.9) kommt nur (1 − α) des Lichts
 * durch – dort darf es um 1/(1 − α) heller sein; fast deckender Grund (≥ 0.97, Lime-Karte) schützt allein.
 */
function sammleFelder(): Feld[] {
  const bloecke = new Map<
    Element,
    {
      l: number; t: number; r: number; b: number; fest: boolean; klebt: Element | null; grenze: number; max: number;
      flaeche: Element | null;
    }
  >();
  const merker = new Map<Element, number>();
  const baender = new Map<Element, Element | null>();
  const seiten = new Map<Element, Element | null>();
  // Seite einer Wendekarte: nächster Vorfahr mit backface-visibility: hidden
  const seiteVon = (el: Element | null): Element | null => {
    if (!el || el === document.body) return null;
    const bekannt = seiten.get(el);
    if (bekannt !== undefined) return bekannt;
    const cs = getComputedStyle(el);
    const ja = cs.backfaceVisibility === 'hidden' || cs.getPropertyValue('-webkit-backface-visibility') === 'hidden'
      ? el
      : seiteVon(el.parentElement);
    seiten.set(el, ja);
    return ja;
  };
  const gang = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const sy = window.scrollY;
  const dazu = (block: Element, r: DOMRect, fest: boolean, klebt: Element | null, grenze: number, max: number) => {
    if (r.width < 1 || r.height < 1) return;
    const dy = fest ? 0 : sy;
    const alt = bloecke.get(block);
    if (alt) {
      alt.l = Math.min(alt.l, r.left);
      alt.t = Math.min(alt.t, r.top + dy);
      alt.r = Math.max(alt.r, r.right);
      alt.b = Math.max(alt.b, r.bottom + dy);
      alt.grenze = Math.min(alt.grenze, grenze);
      alt.max = Math.min(alt.max, max);
    } else {
      bloecke.set(block, {
        l: r.left, t: r.top + dy, r: r.right, b: r.bottom + dy, fest, klebt, grenze, max, flaeche: seiteVon(block),
      });
    }
  };
  while (gang.nextNode()) {
    const knoten = gang.currentNode;
    if (!knoten.textContent?.trim()) continue;
    const el = knoten.parentElement;
    if (!el || el.closest('svg, [hidden]')) continue;
    // Im Laufband wandert die Schrift dauernd: das Wort selbst je Bild messen (eng, nur um die Schrift – ein
    // Kasten über den ganzen Streifen schnitt eine dunkle Lücke in den Strom)
    if (laufband(el, baender)) {
      if (!bloecke.has(el)) dazu(el, el.getBoundingClientRect(), false, el, grenzeFuer(el), grundMax(el));
      continue;
    }
    let block: Element = el;
    while (block.parentElement && /^inline|^contents$/.test(getComputedStyle(block).display)) block = block.parentElement;
    // Nur für Screenreader (.visually-hidden: 1 × 1 px, clip-path): die Zeilenkästen liegen unbeschnitten daneben –
    // gezählt gäbe das dunkle Flecken ohne sichtbare Schrift (Slider-Reiter, Säulen-Werte) und kostete Plätze
    const kasten = block.getBoundingClientRect();
    if (kasten.width <= 1 || kasten.height <= 1) continue;
    // Titel immer mit voller Grenze: enge Zeilenhöhe – die Glyphen ragen über den eigenen Grund (Ablauf-Titel,
    // gemessen 390 px)
    const titel = /^H[1-3]$/.test(block.tagName);
    const deckt = titel ? 0 : grund(block, merker);
    if (deckt >= 0.97) continue;
    let fest = false;
    let klebt: Element | null = null;
    for (let e: Element | null = block; e; e = e.parentElement) {
      const lage = getComputedStyle(e).position;
      if (lage === 'fixed') {
        fest = true;
        break;
      }
      if (lage === 'sticky') {
        klebt = block;
        break;
      }
    }
    const bereich = document.createRange();
    bereich.selectNodeContents(knoten);
    const max = grundMax(el);
    const grenze = Math.min(1, grenzeAus(max) / (1 - deckt));
    for (const r of bereich.getClientRects()) dazu(block, r, fest, klebt, grenze, max);
  }
  const felder: Feld[] = [...bloecke].map(([el, b]) => ({
    x: b.l - 6, y: b.t - 6, w: b.r - b.l + 12, h: b.b - b.t + 12, fest: b.fest, klebt: b.klebt, grenze: b.grenze, el,
    flaeche: b.flaeche,
  }));

  // Unter 1024 px läuft der Lead in die Unterkante des Porträts, die nach unten ausblendet (Hero.astro →
  // .hero__bild, Maske „… calc(100% − 3 Zellen), transparent"). Das Foto liegt ÜBER der Leinwand, sein eigenes Licht
  // kommt zum Strom dazu – dafür reicht die Reserve nicht (gemessen 2026-12-14: 390 px EN, Lead 2.6:1). Für den Teil
  // eines Textblocks in dieser Rampe gilt darum eine eigene Grenze aus der Deckkraft p des Fotos an seiner Oberkante:
  // p · 1 + (1 − p) · (s + (1 − s) · GRUND) ≤ 0.95 · Grenze der Schrift (sRGB, so mischt der Browser; GRUND wie in
  // grenzeAus). Bildpunkt = 1, nicht 0.7: das weisse Shirt liegt am Rand der Rampe schon allein bei L 0.094 (Grenze
  // --ink 0.11) – mit 0.7 blieb der Lead bei 3.84:1.
  const bild = document.querySelector('.hero__bild');
  const bildStil = bild ? getComputedStyle(bild) : null;
  // Ältere Chromium/Safari kennen nur -webkit-mask-image (maskImage undefined)
  const maske = bildStil ? bildStil.getPropertyValue('mask-image') || bildStil.getPropertyValue('-webkit-mask-image') : '';
  const rampe = maske.match(/calc\(100% - ([\d.]+)px\), rgba\(0, 0, 0, 0\)\)$/);
  if (bild && rampe) {
    const lang = parseFloat(rampe[1]);
    const br = bild.getBoundingClientRect();
    const unten = br.bottom + sy;
    for (const [el, b] of bloecke) {
      if (b.fest || b.klebt) continue;
      const oben = Math.max(b.t, unten - lang);
      const ende = Math.min(b.b, unten);
      const l = Math.max(b.l, br.left);
      const r = Math.min(b.r, br.right);
      if (ende <= oben || r <= l) continue;
      const p = Math.min(1, (unten - oben) / lang);
      // was unter dem Foto noch heller sein darf (sRGB), dann wie grenzeAus über GRUND
      const unter = p < 1 ? (zuSrgb(0.95 * Math.max(0, b.max)) - p) / (1 - p) : 0;
      felder.push({
        x: l - 6, y: oben - 6, w: r - l + 12, h: ende - oben + 12, fest: false, klebt: null,
        grenze: unter <= GRUND ? 0.004 : Math.max(0.004, zuLinear((unter - GRUND) / (1 - GRUND))), el,
        flaeche: b.flaeche,
      });
    }
  }
  return felder;
}

/* ——— WebGL ——— */

function hexRgb(wert: string, ersatz: [number, number, number]): [number, number, number] {
  const m = wert.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return ersatz;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function shader(gl: WebGLRenderingContext, typ: number, quelle: string) {
  const s = gl.createShader(typ);
  if (!s) return null;
  gl.shaderSource(s, quelle);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Stärke von Schein und Dunst (gegenüber der Vorgabe im Canvas-Entwurf, gemessen am Kontrast der Schrift) */
const SCHEIN = 1;
const DUNST = 1;
const NEBEL = 1.6;

export function initLichtfeld(): void {
  const leinwand = document.querySelector<HTMLCanvasElement>('[data-lichtfeld]');
  if (!leinwand) return;
  // Reduce und erzwungene Farben: kein Licht – auch wenn es erst bei offener Seite eingeschaltet wird (unten)
  const still = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
  if (still.matches) return;
  let weg = bauWeg();
  if (!weg) return;

  const gl = leinwand.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
    // Nur mit echter GPU: Software-Rendering (SwiftShader/llvmpipe) blockierte bei 2560 px den Hauptthread
    // sekundenlang (gemessen 2026-12-14) – dann lieber der SVG-Fluss
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;
  // failIfMajorPerformanceCaveat greift nicht überall (Chrome mit SwiftShader meldet „Hardware") – Name prüfen. Die
  // Erweiterung nur, wo RENDERER maskiert ist (Chromium „WebKit WebGL"): Firefox warnt bei jeder Anfrage, sie sei
  // veraltet, und nennt den Namen ohnehin unter RENDERER
  let geraet = String(gl.getParameter(gl.RENDERER));
  if (/^webkit webgl$/i.test(geraet)) {
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    if (info) geraet = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  }
  if (/swiftshader|llvmpipe|software/i.test(geraet)) return;
  // Uniforms: 32 Textkästen + 8 Grenzen + ~8 Einzelwerte; WebGL 1 garantiert nur 16 Vektoren (iOS meldet 64)
  if ((gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) as number) < MAX_FELD + MAX_FELD / 4 + 16) return;

  const schmal = window.matchMedia('(max-width: 767px)').matches;
  const N = schmal ? 14 : 24;
  const programm = (v: string, f: string, attribute: string[]) => {
    const vs = shader(gl, gl.VERTEX_SHADER, v);
    const fs = shader(gl, gl.FRAGMENT_SHADER, f);
    const p = gl.createProgram();
    if (!vs || !fs || !p) return null;
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    attribute.forEach((name, i) => gl.bindAttribLocation(p, i, name));
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const progA = programm(VERT_A, FRAG_A, ['a_d', 'a_e', 'a_s', 'a_l', 'a_f']);
  const progB = programm(VERT_B, FRAG_B(), ['a_pos']);
  if (!progA || !progB) return;

  // Zwischentextur: Halbfloat, wenn die GPU hineinzeichnen kann (keine Sättigung, keine Stufen); sonst RGBA8 mit
  // Skala 0.35 (bis x ≈ 2.9 darstellbar, darüber ist 1 − e^(−0.9 x) ohnehin > 0.92)
  const zwischen = gl.createTexture();
  const fbo = gl.createFramebuffer();
  if (!zwischen || !fbo) return;
  gl.bindTexture(gl.TEXTURE_2D, zwischen);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let texTyp: number = gl.UNSIGNED_BYTE;
  let aus = 0.35;
  const zielTextur = (w: number, h: number) => {
    gl.bindTexture(gl.TEXTURE_2D, zwischen);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, texTyp, null);
  };
  const halb = gl.getExtension('OES_texture_half_float');
  gl.getExtension('EXT_color_buffer_half_float');
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  if (halb) {
    texTyp = halb.HALF_FLOAT_OES;
    zielTextur(4, 4);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, zwischen, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) aus = 1;
    else texTyp = gl.UNSIGNED_BYTE;
  }
  if (aus !== 1) {
    zielTextur(4, 4);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, zwischen, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return;
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  /* — Puffer: je Faser und für den Dunst ein Band aus 2 · M Ecken, je Nebelbahn 2 · M_NEBEL — */
  const liste = fasern(N);
  const V_BAND = 2 * M;
  const V = (N + 1) * V_BAND + 3 * 2 * M_NEBEL;
  const DYN = 9; // x, y, Kern, Schein/Dunst, Puls, halbe Breite, Pulskopf 1, 2, Anteil der halben Breite (a_f)
  const dyn = new Float32Array(V * DYN);
  const stat = new Float32Array(V * 7);
  {
    let v = 0;
    const setze = (u: number, k: number, art: number, lw: number, l1: number, l2: number) => {
      for (const q of [-1, 1]) {
        stat.set([q, u, k, art, lw, l1, l2], v * 7);
        v++;
      }
    };
    const uBei = (m: number) => (m < M_ARM ? 0 : (m - M_ARM) / (M_POSE - 1));
    for (const f of liste) for (let m = 0; m < M; m++) setze(uBei(m), f.k, 0, f.lw, f.pu[0].len, f.pu[1].len);
    for (let m = 0; m < M; m++) setze(uBei(m), 0.55, 2, 0, 0, 0);
    for (let b = 0; b < 3; b++) for (let m = 0; m < M_NEBEL; m++) setze(0, b === 1 ? 0.78 : 0, 1, 0, 0, 0);
  }
  const pufferStat = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pufferStat);
  gl.bufferData(gl.ARRAY_BUFFER, stat, gl.STATIC_DRAW);
  const pufferDyn = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pufferDyn);
  gl.bufferData(gl.ARRAY_BUFFER, dyn.byteLength, gl.DYNAMIC_DRAW);
  // Ein Dreieck über den ganzen Bildschirm (Durchgang B)
  const pufferVoll = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pufferVoll);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const uA = (name: string) => gl.getUniformLocation(progA, name);
  const uB = (name: string) => gl.getUniformLocation(progB, name);
  const aCss = uA('u_css');
  const aSk = uA('u_sk');
  const aSo = uA('u_so');
  const aSg = uA('u_sg');
  const aHalo = uA('u_haloA');
  const aBogen = uA('u_bogen');
  const aKopf = uA('u_kopf');
  const bRes = uB('u_res');
  const bScale = uB('u_scale');
  const bKarte = uB('u_karte');
  const bHof = uB('u_hof');
  const bFeld = uB('u_feld');
  const bNFeld = uB('u_nFeld');
  const bGrenze = uB('u_grenze');
  const feldDaten = new Float32Array(MAX_FELD * 4);
  const grenzDaten = new Float32Array(MAX_FELD);

  const wurzel = getComputedStyle(document.documentElement);
  const band = document.querySelector('.lb');
  const bandStil = band ? getComputedStyle(band) : null;
  const lime = hexRgb(wurzel.getPropertyValue('--accent'), [0.776, 0.949, 0.306]);
  gl.useProgram(progA);
  gl.uniform3fv(uA('u_sm'), hexRgb(bandStil?.getPropertyValue('--lb-smaragd') ?? '', [0.082, 0.502, 0.239]));
  gl.uniform3fv(uA('u_lime'), lime);
  gl.uniform3fv(uA('u_hell'), hexRgb(bandStil?.getPropertyValue('--lb-hell') ?? '', [0.945, 1, 0.784]));
  gl.uniform1f(uA('u_aus'), aus);
  gl.useProgram(progB);
  gl.uniform1f(uB('u_gain'), GAIN);
  gl.uniform3fv(uB('u_lime'), lime);
  gl.uniform1i(uB('u_bild'), 0);
  gl.uniform1f(uB('u_ein'), 1 / aus);

  /* — Grösse — */
  let faktor = Math.min(window.devicePixelRatio || 1, 1.5) * (schmal ? 0.5 : 0.6);
  let breite = 0;
  let hoehe = 0;
  let texW = 0;
  let texH = 0;
  let felder: Feld[] = [];
  let takt = [0.15, 0.45, 0.75];
  let maxScroll = 1;
  const maxTextur = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const MAX_PIXEL = 1_000_000; // interne Pixel höchstens ~1 MP (2560 × 1440 → Faktor ≤ 0.52)
  /** Leinwand und Zwischentextur auf die Grösse bringen (ohne Nachmessen der Seite) */
  const groesse = () => {
    // Die Box, in der das Bild wirklich steht: feste Leinwand = Bildschirm OHNE klassische Bildlaufleiste. Mit
    // innerWidth (Leiste eingerechnet) lag jeder Punkt um den Faktor clientWidth/innerWidth daneben – Arm-Übergabe,
    // Schutzkästen und Karten-Schein bis 17 px nach links (Windows, Linux, macOS mit Maus; Review 2026-12-14)
    breite = leinwand.clientWidth || document.documentElement.clientWidth || window.innerWidth;
    hoehe = leinwand.clientHeight || document.documentElement.clientHeight || window.innerHeight;
    const f = Math.min(faktor, Math.sqrt(MAX_PIXEL / (breite * hoehe)), maxTextur / Math.max(breite, hoehe));
    const w = Math.max(1, Math.round(breite * f));
    const h = Math.max(1, Math.round(hoehe * f));
    // Nur bei echter Änderung zuweisen: jede Zuweisung leert den Puffer (ein leeres Bild beim Nachmessen)
    if (leinwand.width !== w || leinwand.height !== h) {
      leinwand.width = w;
      leinwand.height = h;
    }
    if (texW !== w || texH !== h) {
      zielTextur(w, h);
      texW = w;
      texH = h;
    }
  };
  const messen = () => {
    groesse();
    weg = bauWeg() ?? weg;
    felder = sammleFelder();
    takt = bauTakt();
    maxScroll = Math.max(1, document.documentElement.scrollHeight - hoehe);
  };
  messen();
  /** Kontext verloren: nichts mehr messen, nicht mehr zeichnen (der SVG-Fluss bleibt) */
  let verloren = false;
  let resizeTimer = 0;
  const spaeter = () => {
    window.clearTimeout(resizeTimer);
    if (verloren) return;
    resizeTimer = window.setTimeout(() => {
      messen();
      wecken();
    }, 150);
  };
  window.addEventListener('resize', spaeter, { passive: true });
  const beobachter = 'ResizeObserver' in window ? new ResizeObserver(spaeter) : null;
  beobachter?.observe(document.body);
  document.fonts?.ready.then(spaeter);

  /* — Geometrie je Bild (Bildschirm, CSS-Pixel) — */
  const P: Pose = { q: 0, c: new Array<number>(8).fill(0), spread: 0, amp: 0, twist: 0, rot: 0, bright: 0, soft: 0, mist: 0 };
  // Mittellinie des Bündels: Lage, Normale, halbe Breite, Freiheit (0 = still auf dem Arm), Grund-Deckkraft,
  // Spline-Parameter, Reichweite des Lichts (für den Schrift-Schutz)
  const cx = new Float32Array(M);
  const cy = new Float32Array(M);
  const nx = new Float32Array(M);
  const ny = new Float32Array(M);
  const breit = new Float32Array(M);
  const frei = new Float32Array(M);
  const basis = new Float32Array(M);
  const uS = new Float32Array(M);
  const reich = new Float32Array(M);
  const fx = new Float32Array(N * M);
  const fy = new Float32Array(N * M);
  const tief = new Float32Array(N * M);
  const nbx = new Float32Array(3 * M_NEBEL);
  const nby = new Float32Array(3 * M_NEBEL);
  let nebelBreit = 0;
  let nebelAn = false;
  let bogen = 1;
  let ecken = 0;

  const normalen = (xs: Float32Array, ys: Float32Array, o: number, n: number, ax: Float32Array, ay: Float32Array, ao: number) => {
    for (let m = 0; m < n; m++) {
      const i0 = o + Math.max(0, m - 1);
      const i1 = o + Math.min(n - 1, m + 1);
      const tx = xs[i1] - xs[i0];
      const ty = ys[i1] - ys[i0];
      const l = Math.hypot(tx, ty) || 1;
      ax[ao + m] = -ty / l;
      ay[ao + m] = tx / l;
    }
  };
  const nnx = new Float32Array(M);
  const nny = new Float32Array(M);
  const fMinus = new Float32Array(M);
  const fPlus = new Float32Array(M);

  /**
   * Enge Bögen: ist der Krümmungsradius R kleiner als die halbe Bandbreite, läuft die Innenkante rückwärts – das
   * Band faltet sich, und die additive Mischung zählt die Überlappung doppelt (helle, gerade begrenzte Keile im
   * Dunst, geknickte Fasern; Review 2026-12-14: 390 px Nebelpose R ≈ 52 px gegen Dunst ≈ 254 px). Innen darum
   * höchstens 0.9 · R (fMinus/fPlus = Anteil der halben Breite je Seite, an den Shader als a_f).
   */
  const kruemmungBei = (
    xs: Float32Array, ys: Float32Array, o: number, n: number, ax: Float32Array, ay: Float32Array, hw: number, m: number,
  ) => {
    fMinus[m] = 1;
    fPlus[m] = 1;
    const a = Math.max(0, m - 1);
    const b = Math.min(n - 1, m + 1);
    // Tangenten aus den Normalen (n = (−t.y, t.x) → t = (n.y, −n.x))
    const tax = ay[a], tay = -ax[a];
    const tbx = ay[b], tby = -ax[b];
    const winkel = Math.abs(Math.atan2(tax * tby - tay * tbx, tax * tbx + tay * tby));
    if (winkel < 1e-4) return;
    const R = Math.hypot(xs[o + b] - xs[o + a], ys[o + b] - ys[o + a]) / winkel;
    const innen = (0.9 * R) / hw;
    if (innen >= 1) return;
    // Mittelpunkt des Bogens auf der Seite, zu der sich die Tangente dreht
    if ((tbx - tax) * ax[m] + (tby - tay) * ay[m] > 0) fPlus[m] = innen;
    else fMinus[m] = innen;
  };
  const kruemmung = (xs: Float32Array, ys: Float32Array, o: number, n: number, ax: Float32Array, ay: Float32Array, hw: number) => {
    for (let m = 0; m < n; m++) kruemmungBei(xs, ys, o, n, ax, ay, hw, m);
  };

  /** Pose, Fasern und Ecken dieses Bildes; Ergebnis: liegt etwas vom Licht im Bild? */
  const baue = (w: Weg, sy: number, t: number, q: number, mx: number, karte: number[], hof: number): boolean => {
    poseBei(q, P);
    const vw = breite;
    const vh = hoehe;
    // weich auch beim Aufziehen der Karte (der Schein wächst von der Kachel zur ganzen Karte)
    const anKarte = karte[3] > 0 ? glatt(0.8, 0.97, q) * Math.min(1, hof * 3) : 0;
    if (anKarte > 0) {
      const unten = Math.min(0.75, Math.max(0.3, (karte[1] + karte[3]) / vh));
      for (let j = 0; j < 4; j++) P.c[2 * j + 1] = mix(P.c[2 * j + 1], unten + KARTEN_BAND[j], anKarte);
    }
    const D = Math.hypot(vw, vh) * 0.5;
    const sD = P.spread * D;
    const A = P.amp * D;
    const tw = P.twist * TAU;
    const rot = P.rot + t * 0.12;
    const br = P.bright;
    const so = P.soft;
    const mi = P.mist;

    // Arm (hängt am Dokument)
    const iEnd = w.armX.length - 1;
    const tab = (arr: Float32Array, y: number) => {
      const f = Math.max(0, (y - w.armY0) / ARM_SCHRITT);
      const i = Math.min(iEnd, Math.floor(f));
      const j = Math.min(iEnd, i + 1);
      return arr[i] + (arr[j] - arr[i]) * Math.min(1, f - i);
    };
    const ein = (y: number) => (w.j1 > w.j0 ? Math.min(1, Math.max(0, (y - w.j0) / (w.j1 - w.j0))) : 1);
    // Das Arm-Ende ist aus dem Bild gescrollt → die Pose löst sich vom Arm
    const los = glatt(-0.05 * vh, -0.45 * vh, w.yA - sy);
    const ex = tab(w.armX, w.yA);
    const ey = w.yA - sy;
    const tl = Math.hypot(w.sA, 1);
    const c = P.c;
    const x0 = mix(ex, c[0] * vw, los);
    const y0 = mix(ey, c[1] * vh, los);
    const x1 = mix(ex + (w.sA / tl) * 0.3 * vh, c[2] * vw, los);
    const y1 = mix(ey + (1 / tl) * 0.3 * vh, c[3] * vh, los);
    const x2 = c[4] * vw;
    const y2 = c[5] * vh;
    const x3 = c[6] * vw;
    const y3 = c[7] * vh;
    // halbe Breite am Arm-Ende senkrecht zur Kurve (die Tabelle misst waagrecht)
    const bEnd = w.armB[iEnd] / tl;

    for (let a = 0; a < M_ARM; a++) {
      const y = w.j0 + ((w.yA - w.j0) * a) / (M_ARM - 1);
      // Steigung dx/dy: an den Tabellenenden nicht einseitig halbiert (am Arm-Ende sonst ≈ sA/2 → 16–20 % breiter
      // als der erste Punkt der Pose an derselben Stelle, ein Zahn in den äusseren Fasern; Review 2026-12-14),
      // am Ende genau sA wie bEnd
      const ya = Math.max(w.armY0, y - 2);
      const yb = Math.min(w.yA, y + 2);
      const s = a === M_ARM - 1 || yb - ya < 0.5 ? w.sA : (tab(w.armX, yb) - tab(w.armX, ya)) / (yb - ya);
      cx[a] = mix(tab(w.armX, y), x0, los);
      cy[a] = mix(y - sy, y0, los);
      breit[a] = tab(w.armB, y) / Math.hypot(1, s);
      frei[a] = 0;
      uS[a] = 0;
      basis[a] = ein(y) * (1 - los);
    }
    // Pose: kubische Spline P0…P3, an beiden Enden gerade verlängert (gelöst auch am Anfang), Enden laufen aus
    const s0 = -E * los;
    const aEnde = ein(w.yA);
    const rest = w.j1 - w.yA; // Einblendung, die über das Arm-Ende hinausreicht (kurzer Arm)
    bogen = 0;
    for (let m = 0; m < M_POSE; m++) {
      const i = M_ARM + m;
      const s = s0 + ((1 + E - s0) * m) / (M_POSE - 1);
      let x: number;
      let y: number;
      if (s < 0) {
        x = x0 + 3 * (x1 - x0) * s;
        y = y0 + 3 * (y1 - y0) * s;
      } else if (s > 1) {
        const v = s - 1;
        x = x3 + 3 * (x3 - x2) * v;
        y = y3 + 3 * (y3 - y2) * v;
      } else {
        const v = 1 - s;
        const a = v * v * v, b = 3 * v * v * s, d = 3 * v * s * s, e = s * s * s;
        x = a * x0 + b * x1 + d * x2 + e * x3;
        y = a * y0 + b * y1 + d * y2 + e * y3;
      }
      cx[i] = x;
      cy[i] = y;
      if (m > 0) bogen += Math.hypot(x - cx[i - 1], y - cy[i - 1]);
      const r = glatt(0, 0.25, s);
      breit[i] = mix(mix(bEnd, sD, r), sD, los);
      frei[i] = mix(r, 1, los);
      uS[i] = s;
      const tp = mix(1, glatt(-E, -E + 0.22, s), los) * (1 - glatt(1 + E - 0.22, 1 + E, s));
      const einPose = rest > 0 ? Math.min(1, aEnde + ((1 - aEnde) * bogen) / rest) : 1;
      basis[i] = tp * mix(einPose, 1, los);
    }
    normalen(cx, cy, 0, M, nx, ny, 0);

    // Fasern: auf dem Arm flach nebeneinander (Fächer), frei verdrillt wie ein Seil, dazu zwei Wellen
    let imBild = false;
    for (let m = 0; m < M; m++) {
      reich[m] = Math.max(breit[m] + A * 0.5 + 2.5 * (6 + 22 * so + 30 * mi), breit[m] + A + 24);
      if (
        basis[m] > 0.003 &&
        cx[m] > -reich[m] && cx[m] < vw + reich[m] && cy[m] > -reich[m] && cy[m] < vh + reich[m]
      ) imBild = true;
    }
    for (let f = 0; f < N; f++) {
      const F = liste[f];
      const o = f * M;
      for (let m = 0; m < M; m++) {
        const fr = frei[m];
        const s = uS[m];
        const a = F.th + rot + tw * s;
        const welle =
          A * F.wa * (0.7 * Math.sin(TAU * F.f1 * s - t * F.w1 + F.p1) + 0.3 * Math.sin(TAU * F.f2 * s - t * F.w2 + F.p2));
        const off = breit[m] * (F.faecher + (F.rad * Math.sin(a) - F.faecher) * fr) + welle * fr;
        const dep = 1 + (0.5 + 0.5 * Math.cos(a) - 1) * fr;
        fx[o + m] = cx[m] + nx[m] * off + mx * 0.018 * vw * (0.3 + 0.7 * dep) * fr;
        fy[o + m] = cy[m] + ny[m] * off;
        tief[o + m] = dep;
      }
    }

    /* Ecken */
    let v = 0;
    // Zwei Ecken je Stützpunkt; fm/fp: Anteil der halben Breite auf der Minus-/Plus-Seite (kruemmung)
    const setze = (
      x: number, y: number, nX: number, nY: number, hw: number, a0: number, a1: number, a2: number, h1: number,
      h2: number, fm: number, fp: number,
    ) => {
      let b = v * DYN;
      dyn[b] = x - nX * hw * fm; dyn[b + 1] = y - nY * hw * fm; dyn[b + 2] = a0; dyn[b + 3] = a1;
      dyn[b + 4] = a2; dyn[b + 5] = hw; dyn[b + 6] = h1; dyn[b + 7] = h2; dyn[b + 8] = fm;
      b += DYN;
      dyn[b] = x + nX * hw * fp; dyn[b + 1] = y + nY * hw * fp; dyn[b + 2] = a0; dyn[b + 3] = a1;
      dyn[b + 4] = a2; dyn[b + 5] = hw; dyn[b + 6] = h1; dyn[b + 7] = h2; dyn[b + 8] = fp;
      v += 2;
    };
    const skala = leinwand.width / breite;
    const sk = 1.6 / skala;
    const sg = 3 + 4 * so;
    const kopf = (10 + 8 * so) * 0.4;
    const ca = br * (1 - 0.82 * so);
    const ga = br * (0.06 + 0.06 * so) * SCHEIN;
    const pa = br * (1 - 0.65 * so);
    for (let f = 0; f < N; f++) {
      const F = liste[f];
      const o = f * M;
      const h1 = (F.pu[0].o + t * F.pu[0].v) % 1;
      const h2 = (F.pu[1].o + t * F.pu[1].v) % 1;
      const hw = Math.max(3 * sg, 2.6 * (2 * F.lw + 1), 2.2 * kopf, 2.5 * Math.max(sk, 0.5 * F.lw * (1 + so))) + 1;
      normalen(fx, fy, o, M, nnx, nny, 0);
      kruemmung(fx, fy, o, M, nnx, nny, hw);
      for (let m = 0; m < M; m++) {
        const b = basis[m] * F.al;
        const dep = tief[o + m];
        setze(fx[o + m], fy[o + m], nnx[m], nny[m], hw,
          ca * b * (0.25 + 0.75 * dep), ga * b, pa * b * (0.35 + 0.65 * dep) * frei[m], h1, h2, fMinus[m], fPlus[m]);
      }
    }
    // Dunst ums Bündel (Breite je Stützpunkt verschieden: Krümmung je Punkt mit der eigenen Breite)
    const sH = 6 + 22 * so + 30 * mi;
    const ha = br * (0.05 + 0.07 * so) * DUNST;
    for (let m = 0; m < M; m++) {
      const innen = breit[m] + A * 0.5;
      const hw = innen + 2.5 * sH;
      kruemmungBei(cx, cy, 0, M, nx, ny, hw, m);
      setze(cx[m], cy[m], nx[m], ny[m], hw, innen / hw, ha * basis[m], 0, 0, 0, fMinus[m], fPlus[m]);
    }
    // Nebelbahnen: drei breite, weiche Wellen von links nach rechts
    nebelAn = mi > 0.01;
    nebelBreit = (130 + 70 * mi) * 1.1;
    if (nebelAn) {
      for (let b = 0; b < 3; b++) {
        for (let k = 0; k < M_NEBEL; k++) {
          const x = -0.1 * vw + (k / (M_NEBEL - 1)) * 1.2 * vw;
          nbx[b * M_NEBEL + k] = x;
          nby[b * M_NEBEL + k] =
            vh * (0.26 + 0.24 * b) +
            Math.sin(x * 0.0032 - t * (0.32 + b * 0.07) + b * 2.1) * vh * 0.07 +
            Math.sin(x * 0.0085 - t * 0.55 + b) * vh * 0.02;
        }
        normalen(nbx, nby, b * M_NEBEL, M_NEBEL, nnx, nny, 0);
        kruemmung(nbx, nby, b * M_NEBEL, M_NEBEL, nnx, nny, nebelBreit);
        const na = mi * (b === 1 ? 0.05 : 0.07) * NEBEL;
        for (let k = 0; k < M_NEBEL; k++) {
          setze(nbx[b * M_NEBEL + k], nby[b * M_NEBEL + k], nnx[k], nny[k], nebelBreit, 0, na, 0, 0, 0, fMinus[k], fPlus[k]);
        }
      }
      imBild = true;
    }
    ecken = v;

    gl.useProgram(progA);
    gl.uniform2f(aCss, vw, vh);
    gl.uniform1f(aSk, sk);
    gl.uniform1f(aSo, so);
    gl.uniform1f(aSg, sg);
    gl.uniform1f(aHalo, 0.16 * (1 - glatt(0.45, 0.6, so)));
    gl.uniform1f(aBogen, Math.max(1, bogen));
    gl.uniform1f(aKopf, kopf);
    return imBild;
  };

  /** Schein um die Karte: am sichtbaren Lime-Grund (::before, Contact.astro: transform scale(sx, sy) aus der
   *  Kachel, dazu scale beim Anheften; Ursprung 50 % 0) – als Kachel kein Schein, als ganze Karte voll */
  const karteMessen = (w: Weg) => {
    const zr = w.ziel.getBoundingClientRect();
    let hof = 0;
    let karte: [number, number, number, number] = [0, 0, 0, 0];
    if (zr.top < hoehe + 300 && zr.bottom > -300) {
      const vor = getComputedStyle(w.ziel, '::before');
      let sx = 1;
      let sy2 = 1;
      if (vor.transform && vor.transform !== 'none') {
        const m = new DOMMatrixReadOnly(vor.transform);
        sx = m.a;
        sy2 = m.d;
      }
      if (vor.scale && vor.scale !== 'none') {
        const t = vor.scale.split(/\s+/).map(parseFloat);
        sx *= t[0];
        sy2 *= t.length > 1 ? t[1] : t[0];
      }
      const gw = zr.width * sx;
      karte = [zr.left + (zr.width - gw) / 2, zr.top, gw, zr.height * sy2];
      hof = Math.min(1, Math.max(0, (sy2 - 0.12) / 0.88)) * Math.min(1, sx);
    }
    return { hof, karte };
  };

  /**
   * Liegt ein Kasten (Bildschirm-CSS-Pixel) in Reichweite des Lichts, und wie nah? Ergebnis: Abstand zum Rand des
   * Lichts (Rangfolge, 0 = das Licht liegt im Kasten) oder Infinity (ausser Reichweite). Reichweite je Stützpunkt
   * der Mittellinie: Bündelbreite + Wellen + Dunst; dazu die weiche Kante des Schutzes (80 px) und Reserve (40 px);
   * die Nebelbahnen und der Schein um die Karte (300 px).
   */
  const REICH = 80 + 40;
  const naehe = (x: number, y: number, w: number, h: number, hof: number, k: number[]) => {
    let best = Infinity;
    for (let m = 0; m < M; m += 2) {
      if (basis[m] <= 0.003) continue;
      const dx = Math.max(0, x - cx[m], cx[m] - (x + w));
      const dy = Math.max(0, y - cy[m], cy[m] - (y + h));
      const d = Math.hypot(dx, dy) - reich[m];
      if (d < REICH && d < best) best = d;
    }
    if (nebelAn) {
      for (let i = 0; i < 3 * M_NEBEL; i++) {
        const dx = Math.max(0, x - nbx[i], nbx[i] - (x + w));
        const dy = Math.max(0, y - nby[i], nby[i] - (y + h));
        const d = Math.hypot(dx, dy) - nebelBreit;
        if (d < REICH && d < best) best = d;
      }
    }
    if (hof > 0) {
      const dx = Math.max(0, k[0] - (x + w), x - (k[0] + k[2]));
      const dy = Math.max(0, k[1] - (y + h), y - (k[1] + k[3]));
      const d = Math.hypot(dx, dy);
      if (d < 300) best = Math.min(best, d);
    }
    return best === Infinity ? best : Math.max(0, best);
  };
  /** Ist der Block zu sehen? (Slider-Karten liegen übereinander, Reveal startet unsichtbar.) Ohne checkVisibility: ja */
  const sichtbar = (el: Element) =>
    (el as Element & { checkVisibility?: (o: object) => boolean }).checkVisibility?.({
      opacityProperty: true,
      visibilityProperty: true,
    }) ?? true;
  /** Zeigt die Seite einer Wendekarte zum Betrachter? Drehungen von ihr aufwärts, solange die Eltern 3D erhalten;
   *  m33 < 0 = Rückseite (backface-visibility verbirgt sie) */
  const zeigtHer = (seite: Element) => {
    let m = new DOMMatrix();
    for (let e: Element | null = seite; e; e = e.parentElement) {
      const t = getComputedStyle(e).transform;
      if (t && t !== 'none') m = new DOMMatrix(t).multiply(m);
      const eltern = e.parentElement;
      if (!eltern || getComputedStyle(eltern).transformStyle !== 'preserve-3d') break;
    }
    return m.m33 > 0;
  };
  const kandidaten: { d: number; x: number; y: number; w: number; h: number; g: number }[] = [];

  /* — Eingaben — */
  let mZielX = 0;
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        mZielX = (e.clientX / breite) * 2 - 1;
      },
      { passive: true },
    );
  }

  /* — Feder: Scroll-Fortschritt kritisch gedämpft (k = 70, kein Überschwingen) — */
  let pZiel = 0;
  let pJetzt = 0;
  let pTempo = 0;
  let federBereit = false;
  const feder = (dt: number) => {
    const k = 70;
    pTempo += (k * (pZiel - pJetzt) - 2 * Math.sqrt(k) * pTempo) * dt;
    pJetzt += pTempo * dt;
    if (Math.abs(pZiel - pJetzt) < 1e-4 && Math.abs(pTempo) < 1e-4) {
      pJetzt = pZiel;
      pTempo = 0;
    }
  };

  /* — Schleife — */
  let lauf = 0;
  let letzt = 0;
  let zeit = 0;
  let mx = 0;
  let bilder = 0;
  let summe = 0;
  let geprueft = false;
  let aktiv = false;
  let bereit = false;
  let neueGroesse = false;
  const minDt = schmal ? 1 / 31 : 0;
  // Langsam erst unter ~24 Bildern/s: 30 Bilder/s sind mobil gewollt, und Stromsparmodi (Safari, iPadOS, Chrome-
  // Energiesparen) drosseln rAF auch am Desktop auf 30 – aus dem Takt allein nicht von einer langsamen GPU zu
  // unterscheiden; mit 25 ms fiel dort die Auflösung grundlos bis 0.25 (Review 2026-12-14)
  const langsam = 0.042;
  /** Darf gezeichnet werden? Nicht nach Kontextverlust, nicht bei Reduce/erzwungenen Farben */
  const darf = () => !verloren && !still.matches;

  const bild = (jetzt: number) => {
    lauf = 0;
    // Hier anhalten, nicht nur abbrechen: liest die Schleife still.matches vor der Auswertung der Media Queries,
    // meldet Chrome die Änderung nicht mehr als „change" (gemessen 2026-12-14) – licht-gl bliebe, der SVG-Fluss weg
    if (!darf() || gl.isContextLost()) {
      anhalten();
      return;
    }
    const dt = letzt ? Math.min(0.1, (jetzt - letzt) / 1000) : 1 / 60;
    // Bildrate begrenzen (mobil): erst zeichnen, wenn genug Zeit seit dem letzten Bild vergangen ist
    if (letzt && dt < minDt) {
      lauf = requestAnimationFrame(bild);
      return;
    }
    letzt = jetzt;
    // Auflösung gesenkt (unten): vor dem Zeichnen umstellen – danach leerte die Zuweisung das fertige Bild
    if (neueGroesse) {
      neueGroesse = false;
      groesse();
    }
    const sy = window.scrollY;
    const w = weg as Weg;
    pZiel = Math.min(1, Math.max(0, sy / maxScroll));
    if (!federBereit) {
      pJetzt = pZiel;
      federBereit = true;
    }
    feder(Math.min(dt, 1 / 30));
    zeit += dt;
    mx += (mZielX - mx) * (1 - Math.exp(-dt * 3));
    const { hof, karte } = karteMessen(w);
    const imBild = baue(w, sy, zeit, zuQ(pJetzt, takt), mx, karte, hof);
    const ruhig = pTempo === 0 && pJetzt === pZiel;
    if ((!imBild && hof === 0 && ruhig) || document.hidden) {
      // Licht und Karte ausser Bild: nichts zu zeichnen, Schleife ruht bis zum nächsten Scroll
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clear(gl.COLOR_BUFFER_BIT);
      letzt = 0;
      return;
    }

    // Durchgang A: Bänder additiv in die Zwischentextur
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.viewport(0, 0, texW, texH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.bindBuffer(gl.ARRAY_BUFFER, pufferStat);
    gl.enableVertexAttribArray(2);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 28, 0);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, 28, 16);
    gl.bindBuffer(gl.ARRAY_BUFFER, pufferDyn);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn.subarray(0, ecken * DYN));
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, DYN * 4, 0);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, DYN * 4, 16);
    gl.vertexAttribPointer(4, 1, gl.FLOAT, false, DYN * 4, 32);
    for (let b = 0; b <= N; b++) gl.drawArrays(gl.TRIANGLE_STRIP, b * V_BAND, V_BAND);
    if (nebelAn) for (let b = 0; b < 3; b++) gl.drawArrays(gl.TRIANGLE_STRIP, (N + 1) * V_BAND + b * 2 * M_NEBEL, 2 * M_NEBEL);
    gl.disable(gl.BLEND);
    gl.disableVertexAttribArray(1);
    gl.disableVertexAttribArray(2);
    gl.disableVertexAttribArray(3);
    gl.disableVertexAttribArray(4);

    // Schutzfelder dieses Bildes: nur Kästen im Bild und in Reichweite des Lichts, die nächsten zuerst – höchstens
    // MAX_FELD. (In Dokument-Reihenfolge belegten die 26 Laufband-Wörter, auch die ausserhalb des Bildes, alle Plätze,
    // und der Slider-Titel darunter blieb ungeschützt: gemessen 2026-12-14, 1920 px 1.3:1.)
    kandidaten.length = 0;
    for (const f of felder) {
      let x = f.x;
      let y = f.fest ? f.y : f.y - sy;
      let fw = f.w;
      let fh = f.h;
      if (f.klebt) {
        // angeheftet (Ablauf) oder im Laufband (Stack): jetzt messen – wenige Elemente, die Schleife schreibt kein Layout
        const r = f.klebt.getBoundingClientRect();
        x = r.left - 6;
        y = r.top - 6;
        fw = r.width + 12;
        fh = r.height + 12;
      }
      if (y > hoehe + 40 || y + fh < -40 || x > breite + 40 || x + fw < -40) continue;
      const d = naehe(x, y, fw, fh, hof, karte);
      if (d === Infinity || !sichtbar(f.el) || (f.flaeche && !zeigtHer(f.flaeche))) continue;
      kandidaten.push({ d, x, y, w: fw, h: fh, g: f.grenze });
    }
    // nächste zuerst; gleich nah (das Licht liegt in beiden): die strengere Grenze zuerst
    if (kandidaten.length > MAX_FELD) kandidaten.sort((a, b) => a.d - b.d || a.g - b.g);
    const n = Math.min(MAX_FELD, kandidaten.length);
    for (let i = 0; i < n; i++) {
      const c = kandidaten[i];
      feldDaten.set([c.x, c.y, c.w, c.h], i * 4);
      grenzDaten[i] = c.g;
    }

    // Durchgang B: ganzes Bild auf die Leinwand
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, leinwand.width, leinwand.height);
    gl.useProgram(progB);
    gl.bindBuffer(gl.ARRAY_BUFFER, pufferVoll);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, zwischen);
    gl.uniform2f(bRes, leinwand.width, leinwand.height);
    gl.uniform1f(bScale, leinwand.width / breite);
    gl.uniform4f(bKarte, karte[0], karte[1], karte[2], karte[3]);
    gl.uniform1f(bHof, hof);
    gl.uniform4fv(bFeld, feldDaten);
    gl.uniform4fv(bGrenze, grenzDaten);
    gl.uniform1f(bNFeld, n);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!aktiv) {
      aktiv = true;
      document.documentElement.classList.add('licht-gl');
    }
    // Nachmessen je 30 Bilder: zu langsam (> 42 ms je Bild) → Auflösung herunter, bis 0.25; sonst fertig. Nur die
    // Grösse, und erst im nächsten Bild vor dem Zeichnen (neueGroesse) – die Seite selbst hat sich nicht geändert
    if (!geprueft) {
      bilder++;
      summe += dt;
      if (bilder === 30) {
        if (summe / bilder > langsam && faktor > 0.25) {
          faktor = Math.max(0.25, faktor * 0.7);
          neueGroesse = true;
        } else {
          geprueft = true;
        }
        bilder = 0;
        summe = 0;
      }
    }
    lauf = requestAnimationFrame(bild);
  };
  const wecken = () => {
    if (!darf()) {
      if (aktiv || lauf) anhalten(); // dieselbe Lücke wie in bild()
      return;
    }
    if (bereit && !lauf && !document.hidden) lauf = requestAnimationFrame(bild);
  };
  /** Licht aus: Schleife anhalten, Leinwand leeren, SVG-Fluss zurück */
  const anhalten = () => {
    if (lauf) cancelAnimationFrame(lauf);
    lauf = 0;
    letzt = 0;
    aktiv = false;
    document.documentElement.classList.remove('licht-gl');
    if (!gl.isContextLost()) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  };
  window.addEventListener('scroll', wecken, { passive: true });
  document.addEventListener('visibilitychange', wecken);

  // Reduce oder erzwungene Farben bei offener Seite eingeschaltet: anhalten (der SVG-Fluss steht unter Reduce still);
  // wieder aus: neu messen und weiter
  const umschalten = () => {
    if (!darf()) anhalten();
    else if (bereit) {
      messen();
      wecken();
    }
  };
  still.addEventListener?.('change', umschalten); // Safari < 14 ohne: dort gilt nur der Stand beim Laden

  // Kontextverlust (GPU-Neustart, zu viele WebGL-Tabs): ohne preventDefault – eine Wiederherstellung käme mit
  // fremden Programmen und Puffern nicht zurecht. Auch vor dem Start: der Zeitgeber unten startet dann nicht.
  leinwand.addEventListener('webglcontextlost', () => {
    verloren = true;
    anhalten();
    bereit = false;
    window.clearTimeout(resizeTimer);
    window.clearTimeout(startTimer);
    window.removeEventListener('scroll', wecken);
    window.removeEventListener('resize', spaeter);
    document.removeEventListener('visibilitychange', wecken);
    beobachter?.disconnect();
  });

  const startTimer = window.setTimeout(() => {
    // Erst jetzt ist der Hero-Einstieg vorbei (overrides.css: 0.7 s + bis 0.75 s Verzug, −12 px → 0): vorher
    // gemessene Kästen lägen bis 12 px zu hoch. Ist gerade Reduce an, startet umschalten() später.
    bereit = true;
    if (!darf()) return;
    messen();
    wecken();
  }, Math.max(0, START_MS - performance.now()));
}
