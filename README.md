# V12 Electric

Responsive Astro site translated from the approved **Editorial Field** image mockup and the
slanted Electric Blue geometry of the **Precision Grid** direction.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

The static output is written to `dist/`.

## Routes

- `/` — Landing page
- `/services/` — Services overview
- `/services/electrical-systems/`
- `/services/ev-charger-installation/`
- `/services/panel-service-upgrades/`
- `/services/residential-electrical/`
- `/services/commercial-electrical/`
- `/services/electrical-inspections/`
- `/services/troubleshooting-repairs/`
- `/services/smart-home-wiring/`
- `/services/lutron-lighting-controls/`
- `/services/design-planning/`
- `/projects/`
- `/about/`
- `/process/`
- `/contact/`
- `/privacy/`
- `/terms/`

## Brand implementation

- Deep Navy: `#0D1B2A`
- Electric Blue: `#0066FF`
- White: `#FFFFFF`
- Charcoal: `#1F2937`
- Display: Bebas Neue with a synthesized italic treatment to approximate the proposed Bebas Neue Pro Italic direction
- UI and body: Montserrat

## Project notes

- The current raster logo is treated as temporary source artwork. Replace `public/images/v12-electric-logo-source.png` with the approved vector export when it is ready.
- The current contact flow uses the confirmed phone number and configuration-driven email/Housecall Pro destinations. Set the values in `.env` only after ownership is confirmed.
- Optimized WebP project photography lives under `public/images/`; lossless source renders are retained under `design-references/source-assets/`.
- The design extraction and responsive decisions are documented in `design-references/DESIGN_ANALYSIS.md`.

## Migrated asset provenance

The Phase 1 proof assets under `public/images/proof/` were selected from the source project's
review-photo and completed-project gallery folders, then renamed for V12. The generated city-image
folder, Truluxe logos, favicon, OG artwork, and old identity assets were intentionally excluded.

## Launch verification flags

Confirm these with the business before publishing them as claims or structured data:

- [ ] California license `#1114737`
- [ ] Licensed, bonded, and insured wording
- [ ] 24/7 emergency service
- [ ] Same-day service
- [ ] 10+ years of experience
- [ ] 100% guarantee or comprehensive warranty
- [ ] SCE Charge Ready qualification
- [ ] Business hours
- [ ] Email, social profiles, Google Business Profile, Yelp, and Housecall Pro ownership

## Search checks and contact events

- `npm run check:seo` builds the static site and checks the sitemap pages, internal links, anchors, visible FAQs, breadcrumbs, and business markup.
- `npm run check:links` builds the site and requests each external link once. A 404 or 410 fails the check. Review other errors manually because some city websites reject automated requests.
- Contact actions push `event` and `page_path` into the in-memory `window.dataLayer`. The site does not transmit these events to an analytics provider. The event names are `call_click`, `text_click`, `ev_text_click`, `email_draft_opened`, and `estimate_submitted`. Only the last one requires a successful response from the configured form endpoint. Clicks do not confirm a conversation or a sent message.
