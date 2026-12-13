/**
 * Stationen seit 2021 für das Kennzahlen-Diagramm (Joker 2026-12-13, Daten-Animationen nach „Relay").
 * Quelle: Lebenslauf `~/Desktop/arbeit/lebenslauf/Eyup_Bahar_Lebenslauf.html` (Berufserfahrung + Weiterbildung),
 * dieselben Daten wie die öffentlichen Web-CVs `public/cv/*.pdf`. Die Anstellungen sind die vier Unternehmen aus
 * `stats.ts` / `hero.lead`; die beiden Deutschkurs-Zeiten stehen mit drin, weil das Band sonst Lücken zeigte, die der
 * Lebenslauf füllt. Firmennamen werden NICHT angezeigt (Nennung KOBIL/Westerops offen, CLAUDE.md) – nur Zeitraum
 * und Art. `bis: null` = heute (Build-Monat). Format JJJJ-MM.
 */
export type StationArt = 'anstellung' | 'weiterbildung';

export const stationen = [
  { von: '2021-10', bis: '2022-10', art: 'anstellung' },
  { von: '2022-10', bis: '2023-09', art: 'anstellung' },
  { von: '2023-10', bis: '2024-09', art: 'weiterbildung' },
  { von: '2024-10', bis: '2025-03', art: 'anstellung' },
  { von: '2025-04', bis: '2026-05', art: 'weiterbildung' },
  { von: '2026-06', bis: null, art: 'anstellung' },
] as const satisfies readonly { von: string; bis: string | null; art: StationArt }[];
