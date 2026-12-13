/**
 * Zeiger (Joker 2026-12-13, Referenz „Relay"; DESIGN.md → Signatur 10), K1, nur Startseite:
 * – ein Ring folgt dem Mauszeiger mit leichter Verzögerung (rAF, hält an, sobald er angekommen ist); über
 *   Links und Tasten wird er grösser. Quadratisch – Ecken sind auf dieser Seite immer 0. Die Lage steht in der
 *   Einzeleigenschaft `translate`, nicht in `transform`: `scale` (grösser über Links) wirkt vor `transform` und
 *   würde sonst die Verschiebung mitskalieren – der Ring spränge auf das 1.5-Fache der Zeigerkoordinaten.
 * – die Hero-Karte (HeroKarte.astro) neigt sich zum Zeiger, solange er über dem Hero ist (±5°, CSS-Variablen
 *   --zx/--zy, die Karte glättet per transition); nur Maus und nur ab 1280 px, wo es die Karte gibt.
 * Nur mit feinem Zeiger und Hover und ohne Reduce; sonst passiert nichts (der native Zeiger bleibt immer).
 * Stile: global.css → „Zeiger-Ring" (der Ring entsteht hier, ausserhalb jeder Komponente).
 * Schreibt nur über das CSSOM (element.style), nie style="" im Markup – CSP style-src 'self'.
 */
export function initZeiger() {
  const fein = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fein || ruhig) return;

  const ring = document.createElement('div');
  ring.className = 'zeiger';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);

  let zielX = 0;
  let zielY = 0;
  let x = 0;
  let y = 0;
  let lauf = 0;
  const schritt = () => {
    x += (zielX - x) * 0.3;
    y += (zielY - y) * 0.3;
    ring.style.setProperty('translate', `${x.toFixed(1)}px ${y.toFixed(1)}px`);
    lauf = Math.abs(zielX - x) + Math.abs(zielY - y) > 0.3 ? requestAnimationFrame(schritt) : 0;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      zielX = e.clientX;
      zielY = e.clientY;
      if (!ring.classList.contains('is-da')) {
        x = zielX;
        y = zielY;
        ring.classList.add('is-da');
      }
      const ziel = e.target instanceof Element ? e.target : null;
      ring.classList.toggle('is-ueber', !!ziel?.closest('a, button, [role="button"]'));
      if (!lauf) lauf = requestAnimationFrame(schritt);
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => ring.classList.remove('is-da'));

  const hero = document.querySelector<HTMLElement>('.hero');
  const karte = document.querySelector<HTMLElement>('[data-hk]');
  if (!hero || !karte) return;
  const breit = window.matchMedia('(min-width: 1280px)');
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !breit.matches) return;
      const r = hero.getBoundingClientRect();
      karte.style.setProperty('--zx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      karte.style.setProperty('--zy', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    },
    { passive: true },
  );
  hero.addEventListener('pointerleave', () => {
    karte.style.setProperty('--zx', '0');
    karte.style.setProperty('--zy', '0');
  });
}
