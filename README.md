# pva.pet preview

Static HTML, CSS and JavaScript preview for the Pet Protection League Fair Vet Care campaign. No deployment, domain purchase, payment request or checkout integration is included. Markus pushes and uploads the contents to Hostinger `public_html`.

## Hero media

The homepage hero rotates through five muted, inline videos in this order: kittens, dog, rabbit, hamster, cat. Each clip loops, uses its poster, and crossfades every six seconds. Labelled dots select each clip. Pause and play controls are provided. The still image is used at phone width, with Save-Data and `prefers-reduced-motion`, or when video fails. The media frame has a fixed aspect ratio and scrim so the hero remains stable and readable.

The Campaigns page includes `goat.mp4` as a supporting muted video with `goat-poster.jpg`. It follows the same desktop autoplay rules and uses the poster on smaller or reduced-motion layouts.

## Asset licence log

- `kittens.mp4`: website owner's own kittens, owner's own footage, permission given, no stock licence.
- `dog.mp4`: Ron Lach, Pexels video 10495793, https://www.pexels.com/video/close-up-of-a-person-petting-his-dog-10495793/
- `cat.mp4`: Roman Odintsov, Pexels video 7691987, https://www.pexels.com/video/playing-with-a-cat-7691987/
- `rabbit.mp4`: Gustavo Fring, Pexels video 4035411, https://www.pexels.com/video/a-child-petting-a-white-rabbit-4035411/
- `hamster.mp4`: Anna Bondarenko, Pexels video 6947343, https://www.pexels.com/video/a-beautiful-girl-holding-a-mouse-6947343/
- `goat.mp4`: Martina Tomsic, Pexels video 4995161, https://www.pexels.com/video/person-feeding-a-goat-4995161/
- Pexels licence: https://www.pexels.com/license/

Stock is illustrative, not PVA case imagery, except kittens which is owner's own.

Article image licence log:

- `vet-practice.jpg`: Tima Miroshnichenko, Pexels video 6235013.
- `owner-pet.jpg`: Sam Lion, Pexels video 6001374.
- `independent-practice.jpg`: Gustavo Fring, Pexels video 6816856.
- `kittens-poster.jpg`: owner's own kittens, owner's own footage, permission given, no stock licence.
- `rabbit-poster.jpg`: Gustavo Fring, Pexels video 4035411.
- `hamster-poster.jpg`: Anna Bondarenko, Pexels video 6947343.
- `goat-poster.jpg`: Martina Tomsic, Pexels video 4995161.

All requested article image files are present and locally referenced. Image sizes are under 250 KB each. Stock is illustrative, not PVA case imagery, except kittens which is owner's own.

## Content sources

- CMA review and timetable: [veterinary services market for pets review](https://www.gov.uk/cma-cases/veterinary-services-market-for-pets-review), [larger veterinary businesses](https://www.gov.uk/guidance/large-veterinary-businesses-complying-with-the-cmas-order), [smaller veterinary businesses](https://www.gov.uk/guidance/small-veterinary-businesses-complying-with-the-cmas-order).
- Waterways and parasiticides: [November 2026 parliamentary answer](https://questions-statements.parliament.uk/written-questions/detail/2026-11-10/HL5205). Copy keeps evidence, inquiry recommendation and policy separate, states no ban, and never advises stopping treatment.
- Practical help: [PDSA eligibility](https://www.pdsa.org.uk/faqs/eligibility), [Blue Cross eligibility](https://www.bluecross.org.uk/veterinary-care/client/eligibility-checker), [RSPCA financial help](https://www.rspca.org.uk/whatwedo/care/financial), and [RCVS fees and pricing](https://www.rcvs.org.uk/animal-owners/help-and-advice/fees-and-pricing).
- Associate membership and professional contact: [pva.vet](https://www.pva.vet/), [join us](https://www.pva.vet/joinus), [contact](https://www.pva.vet/contact).
- MP lookup: [TheyWorkForYou](https://www.theyworkforyou.com/mp/) and [official Parliament members search](https://members.parliament.uk/members/commons). The site stores no postcode and collects no personal data.

## Quality gates

- `OPENSSL_CONF=/dev/null node --check script.js` passes. Plain `node --check script.js` is blocked by this machine's local OpenSSL configuration error.
- At 390 px, the homepage has no horizontal overflow and hides video in favour of the still fallback.
- Measured colour ratios: ink on cream 16.06:1, burgundy on cream 11.28:1, white on burgundy 11.87:1, white on blue 10.74:1, white on red 6.91:1, white on purple 11.17:1, white on dark 17.49:1. These pass WCAG AA for normal text.
- Article and MP pages use responsive columns, fixed image aspect ratios, readable line height and keyboard-visible controls. At 390 px, local browser checks report no horizontal overflow.
- Still required before launch: real phone and assistive-technology checks, final PVA operator and privacy wording, approved donation provider, recipient bank details, gift wording, contributor destination and mailbox.

## Consumer language and image map

The pages explain technical terms where they first appear. CMA means the government watchdog that is supposed to keep prices fair. The Orders means the new rulebook for every vet practice. A Strategic Steer means Government telling the watchdog to make affordable vet bills its top job. A Public Interest Intervention Notice means Government stepping in because an issue affects the whole country. Consolidation means big companies buying local practices. Parasiticides means flea and worm treatments. RCVS fees means the yearly fees vets pay to stay registered. An Associate member means a supporter member for pet owners, not a vet.

- Homepage: `hero.webp`, `beagle.webp`, `ginger-cat.webp`, `pony.webp`.
- Who we are: `owner-pet.jpg`, `vet-practice.jpg`.
- What we do: `independent-practice.jpg`, `owner-pet.jpg`, `rabbit-poster.jpg`.
- Campaigns: `goat-poster.jpg` and `goat.mp4`.
- Article: `kittens-poster.jpg`, `hamster-poster.jpg`, `vet-practice.jpg`, `owner-pet.jpg`, `independent-practice.jpg`, `rabbit-poster.jpg`, `goat-poster.jpg`.
- Write to your MP, Share and Donate: no decorative image added. These pages keep the task focused on letters, copy tools and donation choices.
## Share controls QA

- Share controls use plain links or browser APIs only. No tracking scripts and no cookies.
- Buttons are generated on the six campaign pages: homepage, Who we are, article, What we do, Campaigns and Share.
- Platforms tested in the browser: WhatsApp, Facebook, Messenger, X, Threads, Instagram copy, TikTok copy, LinkedIn, Reddit, Telegram, Pinterest, Email and Copy link.
- Native phone sharing appears first when `navigator.share` is available.
- Share pages measured at 390px: document width matched viewport width with no horizontal overflow.
- Open Graph title, description, image, URL and type tags are added on every page. The shared image is `assets/kittens-poster.jpg`.
- Petition block QA: burgundy panel with white text and white button with burgundy text. Contrast ratios are 11.87:1 in both directions, measured against the existing colour palette. The five petition pages are 390px overflow-free and the Parliament link opens in a new tab without tracking.
