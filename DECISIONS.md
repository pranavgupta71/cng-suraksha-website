# Decisions

## Waiting for AssetPlus to confirm

1. **Number plates.** Plates of compliant vehicles in the app screens can be read. Plates of
   vehicles that did not pass are partly hidden. Please confirm that readable plates are fine.
2. **Test-centre link.** The address in the brief now opens PESO's home page. The site uses
   PESO's page for approved CNG cylinder testing stations instead.
3. **PESO presentation.** It supports the 3-year re-test interval. It covers other topics too,
   so it is listed only on the Sources page. Other pages cite the Gas Cylinders Rules, 2016.
4. **Data collection.** The Google Play listing and the app's privacy policy describe it
   differently. The Privacy page follows the fuller one, the policy. Please bring the two in
   line and review the page.
5. **Contact address.** The site uses `info@assetplusconsulting.com`.
6. **Automatic publishing.** The site is published from the `gh-pages` branch with
   `npm run deploy`. A workflow that publishes on every push is ready in `docs/deploy.yml`. It
   needs a GitHub login with the `workflow` permission. The README has the steps.

## Facts

Each public fact was read at its source in December 2026.

| Claim                                                                                      | Source                                                                                             | Result                                                                                  |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 9,266 CNG stations, 30 September 2026                                                      | [PNGRB MIS report](https://www.pngrb.gov.in/data-bank/20260930-CGD-MIS-Report.pdf)                 | Correct                                                                                 |
| 58.61 to 81.95 lakh vehicles, March 2023 to March 2025                                     | [PNGRB press release](https://pngrb.gov.in/pdf/press-note/20250827_PR.pdf)                         | Correct                                                                                 |
| About 22% of new cars in FY2026                                                            | [Autocar India](https://www.autocarindia.com/car-news-amp/cng-surges-past-diesel-in-fy2026-439383) | Correct, 21.98%                                                                         |
| Re-test every 3 years under Rule 35                                                        | [PESO presentation](https://pngrb.gov.in/pdf/press-note/20250306_PESO.pdf), page 13                | Correct                                                                                 |
| No filling unless tested in the set period (Rule 35), failed cylinders leave use (Rule 36) | [Gas Cylinders Rules, 2016](https://www.peso.gov.in/web/index.php/en/gas-cylinder-rules-2016)      | Correct. The rule points to IS:15975 for the period and does not print "3 years" itself |

- "About 200 bar" is general engineering background. It has no footnote, and the Sources page
  says so.
- The story follows one real vehicle in the app screens, the truck `HR38AC5765`. Results in the
  queue match the source screens.
- The NITI Aayog and ISGF recognition is dated 2024, confirmed by the site owner in December 2026. The award photo in the source deck shows the same year.
- The company is named as in the brief, "AssetPlus Consulting Pvt Ltd". The app's policy uses
  the legal name "ATPUG PLUS CONSULTING OPC PVT LTD".
- The 2018 milestone says AssetPlus "begins serving gas utilities". It does not call 2018 the
  founding year, and the structured data leaves that field out.
- Partner utilities are named in plain text. There are no third-party logos except the Google
  Play badge, and no State Emblem.
- Deck photos with recognisable faces are not used. Alt text describes film stills as stills.

## Design

- **Hero, 768 px and wider.** Stretched across the screen, the footage looked soft. It plays in a
  sharp 9:16 window with a glow made from the same frame. The headline overlaps its edge, then
  the phone rises to fit exactly over it.
- **Hero, phones.** The footage fills the screen, then the phone and the buttons take over.
- **Timing.** Footage runs from 3% to 72% of the scene. The headline fades between 30% and 56%,
  and the phone starts at 56%, so the stage is never empty.
- The headline shows on load. Only the logo and its label fade in.
- The logo's red text is hard to read on black, so on dark sections it sits on a white chip. Its
  colours are unchanged.
- Status badges are tinted pills with dark text. White on the status green (3.47) and amber
  (2.19) misses the 4.5 contrast that small text needs.
- Keyboard focus is leaf green on dark sections and brand green elsewhere.
- In "Many cars, no waiting", every row starts as Processing and they finish out of order,
  because that is how parallel checks behave.
- The Hydro test page has a small due-date helper: 3 years less a day, as on the real
  certificates. It runs in the browser and saves nothing.
- The QR code is hidden on phones, where the Play button does the same job.

## Code

- **Two hosts, one code base.** GitHub Pages serves the site from a folder, and Vercel from the
  top of its address. The build reads Vercel's own settings to choose the right paths, the
  addresses for search engines, and the host named on the Privacy page.
- **Real pages instead of `HashRouter`.** Each route is saved as its own HTML file, with a
  `404.html`. GitHub Pages then serves normal addresses with their own titles. Links end in `/`
  to avoid a redirect.
- **Scroll scenes** switch off with reduced motion, without JavaScript, and in windows under
  640 px tall, where a pinned stage would not fit.
- **Keyboard.** Tabbing to a link that has not appeared yet scrolls to the moment it does.
- **Frames.** Phones, devices with under 4 GB of memory and people who save data get the small set.
- **Fonts.** Hindi appears in one word, so its font is cut to those letters (6 KB). The packaged
  Inter has no alternate-letter features, so the brief's `ss01` and `cv11` have no effect.
- **Questions** use the browser's own `details` element, so they work without JavaScript.
- **Film clip.** It plays only while on screen, has controls, and does not start by itself with
  reduced motion.
- **`qa/`** holds the review captures at normal pixel density, and the Lighthouse results.
