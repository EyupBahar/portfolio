/**
 * Einmal-Sichtbarkeit (K1, Joker 2026-12-13, Daten-Animationen nach Referenz „Relay"): jedes Element mit
 * `data-sichtbar` bekommt `is-sichtbar`, sobald 35 % davon im Bild sind – genau einmal, danach nicht mehr
 * beobachtet. Die Komponenten hängen daran einen kurzen Lauf (≤ 5 s, kein Loop): Stack-Lichtlauf,
 * Kennzahlen-Diagramme.
 *
 * Vorzustand nur mit `html.sichtbar-js`: ohne JS, ohne IntersectionObserver oder bei Reduce wird die Klasse
 * nie gesetzt – alles steht von Anfang an im Endzustand. Mehrfacher Aufruf (jede Komponente importiert)
 * richtet nur einen Beobachter ein.
 */
export function initSichtbar(): void {
  const root = document.documentElement;
  if (root.classList.contains('sichtbar-js')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  root.classList.add('sichtbar-js');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-sichtbar');
        io.unobserve(e.target);
      }
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll('[data-sichtbar]').forEach((el) => io.observe(el));
}
