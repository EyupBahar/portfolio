---
title: Raum für bewusstSEIN
kind: client
context: Coaching und Klangtherapie, Stansstad NW
year: 2026
period: "10/2026 – 12/2026"
role: "Hauptentwickler: Design-Umsetzung, Frontend, Terminbuchung und API – im Rahmen meiner Arbeit bei Antigravity"
summary: Neubau der Website einer Praxis für Transformations-Coaching, Klangtherapie und Yoga/Ayurveda – mit Terminbuchung direkt auf der Seite und Anbindung an den Google-Kalender der Inhaberin.
stack: [Astro, TypeScript, Google Calendar API, Resend, Zod, Vitest, Vercel]
liveUrl: https://manuelaenz.ch
cover: ../../../assets/projects/raum-fuer-bewusstsein.webp
coverAlt: Startseite von manuelaenz.ch mit Klangschale im Praxisraum und dem Satz „Ich bin hier, um dich an deinen natürlichen Rhythmus zu erinnern."
coverMobile: ../../../assets/projects/raum-fuer-bewusstsein-mobile.webp
order: 5
---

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
