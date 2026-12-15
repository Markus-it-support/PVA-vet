# pva.pet preview

Static HTML, CSS and JavaScript preview for the Pet Protection League Fair Vet Care campaign. No deployment, domain purchase, payment request or checkout integration is included. Markus pushes and uploads the contents to Hostinger `public_html`.

## Hero media

On eligible desktop layouts, the hero rotates through three muted, inline videos every six seconds with a 600 ms crossfade. Labelled dots select each video. Pause and play controls are provided. The still image is used at phone width, with Save-Data and `prefers-reduced-motion`, or when video fails. Posters are set on each video:

- `assets/beach-terrier.mp4` with `assets/hero.webp`
- `assets/cat.mp4` with `assets/cat-poster.jpg`
- `assets/horse.mp4` with `assets/horse-poster.jpg`

All animal imagery is stock and illustrative, not PVA case imagery.

## Video licence log

- Roman Odintsov, Pexels video 7691987, [Playing with a Cat](https://www.pexels.com/video/playing-with-a-cat-7691987/), Pexels licence.
- Dimitri Baret, Pexels video 9542432, [A Horse Running on the Field](https://www.pexels.com/video/a-horse-running-on-the-field-9542432/), Pexels licence.
- Ron Lach, [Close-up of a Person Petting His Dog](https://www.pexels.com/video/close-up-of-a-person-petting-his-dog-10495793/), Pexels licence.
- Pexels licence: https://www.pexels.com/license/

These videos and all stock images are illustrative, not PVA case imagery.

## Content sources

- CMA review and timetable: [veterinary services market for pets review](https://www.gov.uk/cma-cases/veterinary-services-market-for-pets-review), [larger veterinary businesses](https://www.gov.uk/guidance/large-veterinary-businesses-complying-with-the-cmas-order), [smaller veterinary businesses](https://www.gov.uk/guidance/small-veterinary-businesses-complying-with-the-cmas-order).
- Waterways and parasiticides: [November 2026 parliamentary answer](https://questions-statements.parliament.uk/written-questions/detail/2026-11-10/HL5205). Copy keeps evidence, inquiry recommendation and policy separate, states no ban, and never advises stopping treatment.
- Practical help: [PDSA eligibility](https://www.pdsa.org.uk/faqs/eligibility), [Blue Cross eligibility](https://www.bluecross.org.uk/veterinary-care/client/eligibility-checker), [RSPCA financial help](https://www.rspca.org.uk/whatwedo/care/financial), and [RCVS fees and pricing](https://www.rcvs.org.uk/animal-owners/help-and-advice/fees-and-pricing).
- Associate membership and professional contact: [pva.vet](https://www.pva.vet/), [join us](https://www.pva.vet/joinus), [contact](https://www.pva.vet/contact).

## Quality gates

- `OPENSSL_CONF=/dev/null node --check script.js` passes in this environment. Plain `node --check script.js` is blocked by the local OpenSSL configuration error.
- Static internal link check: all local HTML, asset and README targets resolve. External links are source links.
- At 390 px, layout uses one-column cards, hides video and keeps the still fallback. Verify `scrollWidth` equals `clientWidth` in a browser before upload.
- Measured colour ratios: ink on cream 16.06:1, burgundy on cream 11.28:1, white on burgundy 11.87:1, white on blue 10.74:1, white on red 6.91:1, white on purple 11.17:1, white on dark 17.49:1. These pass WCAG AA for normal text.
- Still required before launch: real phone and assistive-technology checks, final PVA operator and privacy wording, approved donation provider, recipient bank details, gift wording, contributor destination and mailbox.
