/**
 * Serif-Akzent (Joker 2026-12-13, Referenz „Relay"; DESIGN.md → Signatur 10): je Überschrift EIN Wort
 * kursiv in EB Garamond. Die Texte selbst bleiben unverändert in ui.ts – hier steht nur, welches Wort
 * kursiv gesetzt wird. So bleiben Titel, Meta, JSON-LD und GEO-Spiegel reiner Text.
 * Einwortige Überschriften (Kurzprofil, Schwerpunkte, Stack, Kontakt) bleiben ohne Akzent.
 */
import type { Lang, UiKey } from './ui';

export const akzent: Record<Lang, Partial<Record<UiKey, string>>> = {
  de: {
    'hero.role': 'entwickler', // in der Wortfuge (Hero.astro setzt dort ein weiches Trennzeichen)
    'projects.title': 'Projekte',
    'process.title': 'arbeite',
    'contact.headline': 'wir.',
  },
  en: {
    'hero.role': 'Developer',
    'facts.label': 'glance',
    'focus.title': 'areas',
    'projects.title': 'work',
    'process.title': 'work',
    'contact.headline': 'talk.',
  },
};

/** Zerlegt den Text am (letzten) Akzent-Wort; null, wenn das Wort fehlt – dann bleibt der Text schlicht. */
export function teile(text: string, wort?: string): { vor: string; wort: string; nach: string } | null {
  if (!wort) return null;
  const i = text.lastIndexOf(wort);
  if (i < 0) return null;
  return { vor: text.slice(0, i), wort, nach: text.slice(i + wort.length) };
}
