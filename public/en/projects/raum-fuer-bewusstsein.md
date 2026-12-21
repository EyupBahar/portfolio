# Raum für bewusstSEIN

Coaching and sound therapy, Stansstad NW. Rebuild of the website for a practice offering transformation coaching, sound therapy and yoga/Ayurveda – with appointment booking right on the page and a connection to the owner's Google Calendar.

- Type: Client project
- Period: 10/2026 – 12/2026
- Role: Lead developer: design implementation, front end, appointment booking and API – as part of my work at Antigravity
- Stack: Astro, TypeScript, Google Calendar API, Resend, Zod, Vitest, Vercel
- Website: https://manuelaenz.ch

## Starting point

The previous website ran on Squarespace. Texts, offers and client testimonials were carried over word for word; structure, design and technology are new. The colour palette was measured from the practice's own photography, not invented.

## What I built

- 15 pages: service pages with a full-screen hero and service cards, studio gallery, testimonials, about page, news
- A "Termin buchen" (book) button in every section of the home page; Google's booking page opens in a dialog without leaving the site
- Meditation dates from the owner's Google Calendar once it is shared; "Platz anfragen" (request a place) pre-fills the enquiry form
- A custom online booking with a month calendar, free slots from Google Calendar and a confirmation with a calendar file – built and tested; a switch currently runs Google's booking page live instead
- Client feedback worked in over several rounds via questionnaires

## Technical details

- Astro, served statically; dates and booking run as server islands with a short CDN cache
- Google access server-side through a service account, double-booking protection without a database of its own
- Forms with a same-origin check, honeypot, Zod validation and rate limit; sending via Resend
- The email address never appears in plain text in the HTML – spam protection at the client's request
- Content Security Policy and security headers, self-hosted fonts
- Vitest tests for booking, calendar and form endpoints

Quelle/Source: https://eyupbahar.com/en/projects/raum-fuer-bewusstsein/
