# Raum für bewusstSEIN

Coaching und Klangtherapie, Stansstad NW. Neubau der Website einer Praxis für Transformations-Coaching, Klangtherapie und Yoga/Ayurveda – mit Terminbuchung direkt auf der Seite und Anbindung an den Google-Kalender der Inhaberin.

- Art: Kundenprojekt
- Zeitraum: 10/2026 – 12/2026
- Rolle: Hauptentwickler: Design-Umsetzung, Frontend, Terminbuchung und API – im Rahmen meiner Arbeit bei Antigravity
- Stack: Astro, TypeScript, Google Calendar API, Resend, Zod, Vitest, Vercel
- Website: https://manuelaenz.ch

## Ausgangslage

Die bisherige Website lief auf Squarespace. Texte, Angebote und Kundenstimmen wurden wörtlich übernommen; Struktur, Gestaltung und Technik sind neu. Die Farbpalette ist aus der Fotografie der Praxis gemessen, nicht erfunden.

## Umsetzung

- 15 Seiten: Leistungsseiten mit Vollbild-Hero und Leistungskarten, Studio-Galerie, Kundenstimmen, Über mich, Aktuelles
- „Termin buchen" in jedem Abschnitt der Startseite; die Google-Terminbuchung öffnet sich in einem Dialog, ohne die Seite zu verlassen
- Meditations-Termine aus dem Google-Kalender der Inhaberin, sobald dieser freigegeben ist; „Platz anfragen" füllt das Anfrageformular vor
- Eigene Online-Buchung mit Monatskalender, freien Zeiten aus Google Calendar und Bestätigung mit Kalenderdatei – gebaut und getestet, live ist derzeit per Schalter die Google-Terminbuchung aktiv
- Kundenfeedback in mehreren Runden über Fragebögen eingearbeitet

## Technische Details

- Astro, statisch ausgeliefert; Termine und Buchung laufen als Server-Inseln mit kurzem CDN-Cache
- Google-Zugriff serverseitig über einen Service-Account, Schutz vor Doppelbuchungen ohne eigene Datenbank
- Formulare mit Same-Origin-Prüfung, Honeypot, Zod-Validierung und Rate-Limit; Versand über Resend
- E-Mail-Adresse nie im Klartext im HTML – Schutz vor Werbemails auf Wunsch der Kundin
- Content-Security-Policy und Sicherheits-Header, Schriften selbst gehostet
- Vitest-Tests für Buchung, Kalender und Formular-Endpoints

Quelle/Source: https://eyupbahar.com/projekte/raum-fuer-bewusstsein/
