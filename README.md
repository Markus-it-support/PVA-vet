# pva.pet private design sandbox | 15 December 2026

Open index.html to review. The production split is plain HTML/CSS/JS with no build step: index.html, campaigns.html, share.html, get-involved.html, donate.html, privacy.html, terms.html and accessibility.html. Open it in Chrome or Safari. On desktop the muted hero starts automatically, rotates every six seconds and can be paused. On a phone, save-data connection or reduced motion, the page uses a still. No forms, data collection, analytics or payment connection is enabled.

The hero of Ron Lach’s beach terrier was cut to 5.92 seconds, 1280 x 676, 25 fps, 537,339 bytes, H.264 with no audio track. First-frame derivative poster hosted alongside it. The three card images are cropped stock photos for review, not the final transparent animal cutouts.

Desktop Chrome: checked play and pause, muted loop metadata, the bills-guide anchor and copy-caption confirmation. Also checked at a 390 px iframe width: no horizontal overflow, all three cards present, still shown instead of video, and no video request. This is not formal browser/device or assistive-technology certification; still test real phone browsers and reduced-motion behaviour before release.

V2 checks: at 390px the production homepage reports `scrollWidth=390` and `clientWidth=390`; video is hidden. At desktop width the three video elements and labelled dots are present. Local file-browser video playback returned a file protocol load failure in the test browser, so verify autoplay after Hostinger upload. The hero copy is in a separate column from the media, so video cannot sit behind or reduce its text contrast.

## Production split
- Shared files: `styles.css`, `script.js`, `favicon.svg`, `sitemap.xml`, `robots.txt`.
- The desktop hero is prepared for three muted looping MP4s with labelled controls and six-second rotation. Dog is present; cat and horse binaries are blocked because this environment has no `ffmpeg` and Pexels download endpoints were inaccessible. No hotlinked CDN files were added.
- Animal card images remain cropped stock review assets. They are illustrative, not PVA case imagery or endorsement. Replace them with transparent cutouts when Markus supplies approved files, then update alt text and this log.
- Donate is UI only: one-off/monthly and amount selectors are disabled from payment. No checkout or payment request is live.

## V2 video asset blocker
- Chosen cat source: Roman Odintsov, [Playing with a Cat](https://www.pexels.com/video/playing-with-a-cat-7691987/), Pexels video ID 7691987, Pexels licence. Source is 10 seconds, vertical 2160 x 4096; crop and trim to 5 to 8 seconds, max 1280 wide, silent H.264 MP4, poster frame, and WebM only if smaller. Target filename: `assets/cat-playing.mp4`.
- Chosen horse source: Dimitri Baret, [A Horse Running on the Field](https://www.pexels.com/video/a-horse-running-on-the-field-9542432/), Pexels video ID 9542432, Pexels licence. Source is 16 seconds, 1920 x 810; trim to 5 to 8 seconds, max 1280 wide, silent H.264 MP4, poster frame, and WebM only if smaller. Target filename: `assets/horse-field.mp4`.
- Markus/Dot must fetch and process these locally, then add poster files and verify each video is ideally under 800KB. The page already references the target filenames and falls back to the still if unavailable.

## Research additions for Codex
- The CMA says the first phase begins 23 December 2026 for covered larger businesses. Initial digital booking confirmations must state the consultation price and link to the price list. Standard prices are not estimates for complex care. The smaller-business guidance lists the next working day after 22 March 2027. https://www.gov.uk/cma-cases/veterinary-services-market-for-pets-review https://www.gov.uk/guidance/large-veterinary-businesses-complying-with-the-cmas-order https://www.gov.uk/guidance/small-veterinary-businesses-complying-with-the-cmas-order
- Useful source for a later waterways explainer: in its November parliamentary answer, the government said veterinary use of fipronil and imidacloprid contributes to environmental exposure, including through wastewater and dog swimming, but no final decision on distribution categories and no specific reduction target had been set. Keep the dated distinction between evidence, an inquiry recommendation and government policy; do not frame it as a ban or advise owners to stop treatment. https://questions-statements.parliament.uk/written-questions/detail/2026-11-10/HL5205
- Donation clarification from Markus: the PVA is the intended recipient. Funds support lobbying, marketing, campaign support, reach and promotion. One-off or monthly, separate from membership. Preview makes no payment request. Confirm the recipient's bank details through the approved provider and confirm approved checkout and gift wording before launch.
- Homepage copy now covers the problem, asks, CMA dates, donations, sharing and Associate membership. Campaign, sharing and supporter pages use warm plain-English next steps and preserve the sourced distinction between evidence, inquiry recommendation and government policy.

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

## Codex quality pass | 15 December 2026
- Strengthened supporter copy and launch placeholders are present across the homepage, Campaigns, Share, Get involved and Donate pages. Claims use the linked CMA, Parliament, PVA and practical-help sources above; no charity totals or campaign statistics were invented.
- Hero logic keeps all three labelled video controls, attempts muted autoplay and six-second crossfade rotation on eligible desktop layouts, and falls back to the still for phone width, Save-Data, reduced motion or failed media. Missing cat and horse files are not hotlinked.
- Direct Pexels download test failed because this environment could not resolve `www.pexels.com`. Markus/Dot must fetch the exact selected sources above, create `assets/cat-playing.mp4` and `assets/horse-field.mp4`, add one poster frame per file, remove audio, trim to 5-8 seconds, cap width at 1280, and check the 800KB target. Do not publish until those files and poster frames exist.
- New contrast measurements: ink on cream 16.06:1; burgundy on cream 11.28:1; white on burgundy 11.87:1; white on blue 10.74:1; white on red 6.91:1; white on purple 11.17:1; white on dark 17.49:1. All pass WCAG AA for normal text.
- `node --check script.js` passes. Static internal-file check found no missing page targets; fragment-only checks must resolve after the target page loads. No deployment or payment integration performed.
