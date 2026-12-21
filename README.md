# Currentcraft Electrical Services — website

Vite + React + TypeScript single-page site. Self-hosted fonts, no runtime dependencies beyond React.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run lint
npm run assets    # regenerate logo (from _src/ad.jpeg) and optimise photos (from _src/stock)
```

## Structure
- `src/data/site.ts` — business details, services, promises, process steps, gallery items (edit copy here)
- `src/components/` — Header, Hero, About, Services, WhyChoose, Gallery, Process, Contact, Footer, MobileBar…
- `src/styles/global.css` — design tokens (brand colours/fonts) and all styles
- `public/images/` — logo (transparent WebP, colour + white, extracted from the advertisement) and optimised stock photos
- `scripts/` — sharp scripts that extract the logo and crops from `_src/ad.jpeg`

## Making the contact form deliver messages
There is no backend. Without configuration the form opens the visitor's email app with the enquiry pre-filled
(nothing is sent automatically). To deliver enquiries directly, copy `.env.example` to `.env` and set
`VITE_FORM_ENDPOINT` to a form service URL (Formspree, Getform, Web3Forms, or your own API accepting JSON POST).
Also set `VITE_SITE_URL` to the live domain so social-share images resolve to absolute URLs.

## Still to supply
- Real project photos of Currentcraft's own work (the site currently uses licensed stock photos).
- WhatsApp link: needs the confirmed international number (country code) — intentionally not guessed.
- Business address / service area, if you want it in the footer and structured data.

## Photo credits
Stock photos are from [Pexels](https://www.pexels.com) (free for commercial use, attribution not required). Pexels photo IDs:
20015961 (hero + lighting), 5767595 (panel + About), 5691589 (switchboard), 34054464 (maintenance), 4981802 (wiring).
Pexels' licence does not cover identifiable people being shown in a way that implies endorsement of a product or service, so
replace these with photos of the real Currentcraft team and work as soon as you have them.
