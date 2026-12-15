# pva.pet private design sandbox | 15 December 2026

Open index.html to review. The production split is plain HTML/CSS/JS with no build step: index.html, campaigns.html, share.html, get-involved.html, donate.html, privacy.html, terms.html and accessibility.html. Open it in Chrome or Safari. On desktop select Play background video. On a phone or with reduced motion, the page uses a still. No autoplay, forms, data collection, analytics or payment connection is enabled.

The hero of Ron Lach’s beach terrier was cut to 5.92 seconds, 1280 x 676, 25 fps, 537,339 bytes, H.264 with no audio track. First-frame derivative poster hosted alongside it. The three card images are cropped stock photos for review, not the final transparent animal cutouts.

Desktop Chrome: checked play and pause, muted loop metadata, the bills-guide anchor and copy-caption confirmation. Also checked at a 390 px iframe width: no horizontal overflow, all three cards present, still shown instead of video, and no video request. This is not formal browser/device or assistive-technology certification; still test real phone browsers and reduced-motion behaviour before release.

## Production split
- Shared files: `styles.css`, `script.js`, `favicon.svg`, `sitemap.xml`, `robots.txt`.
- The MP4 is loaded only when the desktop play control is available and used. Poster fallback is `assets/hero.webp`; no WebM was added because no smaller WebM asset is currently supplied.
- Animal card images remain cropped stock review assets. They are illustrative, not PVA case imagery or endorsement. Replace them with transparent cutouts when Markus supplies approved files, then update alt text and this log.
- Donate is UI only: one-off/monthly and amount selectors are disabled from payment. No checkout or payment request is live.

## Research additions for Codex
- The CMA says the first phase begins 23 December 2026 for covered larger businesses. Initial digital booking confirmations must state the consultation price and link to the price list. Standard prices are not estimates for complex care. The smaller-business guidance lists the next working day after 22 March 2027. https://www.gov.uk/cma-cases/veterinary-services-market-for-pets-review https://www.gov.uk/guidance/large-veterinary-businesses-complying-with-the-cmas-order https://www.gov.uk/guidance/small-veterinary-businesses-complying-with-the-cmas-order
- Useful source for a later waterways explainer: in its November parliamentary answer, the government said veterinary use of fipronil and imidacloprid contributes to environmental exposure, including through wastewater and dog swimming, but no final decision on distribution categories and no specific reduction target had been set. Keep the dated distinction between evidence, an inquiry recommendation and government policy; do not frame it as a ban or advise owners to stop treatment. https://questions-statements.parliament.uk/written-questions/detail/2026-11-10/HL5205
- Donation clarification from Markus: the PVA is the intended recipient. Funds support lobbying, marketing, campaign support, reach and promotion. One-off or monthly, separate from membership. Preview makes no payment request. Confirm the recipient's bank details through the approved provider and confirm approved checkout and gift wording before launch.

## Hostinger deploy
1. Upload the contents of this folder to Hostinger `public_html` after reviewing all pages.
2. Keep the `assets/` folder beside the HTML files. Confirm the temporary Hostinger URL first, then connect `pva.pet` when bought and configured.
3. Check every page at desktop, reduced motion and 390 px width. Confirm HTTPS, sitemap and favicon after the domain is connected.

## Launch placeholders and Markus confirmations
- Approved donation provider and checkout URL.
- Recipient bank details and approved gift wording.
- Final charity/operator wording and privacy controller details.
- Contributor area destination.
- `hello@pva.pet` mailbox and contact handling.
- Approved transparent animal cutouts to replace illustrative stock.
- Final contrast verification with the production colour profile. Measured current ratios: ink on cream 16.06:1; burgundy on cream 11.28:1; white on burgundy 11.87:1; white on blue 10.74:1; white on red 6.91:1; white on purple 11.17:1; white on dark 17.49:1. All pass WCAG AA for normal text.
- Do not deploy or enable payment until these items are confirmed.

## Stock asset log
Terms: https://www.pexels.com/license/ . Sources checked and downloaded 15 December 2026. Stock imagery is illustrative, not PVA case imagery or endorsement. Do not use the source files as standalone campaign downloads.
- Ron Lach, video and frame derivative: https://www.pexels.com/video/close-up-of-a-person-petting-his-dog-10495793/
- Genadi Yakovlev, beagle compressed derivative: https://www.pexels.com/photo/a-beagle-on-the-grass-15155755/
- Diana Huggins, ginger cat compressed derivative: https://www.pexels.com/photo/orange-cat-sitting-on-white-surface-615369/
- Nikolaos D. Nomikos, pony compressed derivative: https://www.pexels.com/photo/spotted-shetland-pony-standing-outdoors-32000193/
