# CNG Suraksha website

The public website for **CNG Suraksha**, by AssetPlus Consulting. CNG Suraksha helps a CNG
station check that a vehicle's gas cylinder has a valid hydro-test certificate before it is
filled. The site explains that to drivers and stations, and links to the Android app and the
web app.

Live: <https://pranavgupta71.github.io/cng-suraksha-website/>

## Run it

You need Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173/cng-suraksha-website/
```

| Command              | What it does                                                                     |
| -------------------- | -------------------------------------------------------------------------------- |
| `npm run build`      | Makes the finished site in `dist/`, one HTML file per page                       |
| `npm run preview`    | Serves `dist/` as GitHub Pages would                                             |
| `npm run lint`       | ESLint and Prettier                                                              |
| `npm test`           | Unit tests                                                                       |
| `npm run check:site` | Checks the built site: words, links, headings, alt text, keyboard, no JavaScript |
| `npm run shots`      | Saves a picture of every page at three sizes in `qa/screenshots/`                |
| `npm run lighthouse` | Runs Lighthouse on every page and saves a summary in `qa/lighthouse/`            |
| `npm run brand`      | Makes the share image and the icons again from the logo                          |

`check:site`, `shots`, `lighthouse` and `brand` need a browser: run
`npx playwright install chromium` once. `lighthouse` needs Node 22.

## Change the words

All facts, links and home page text are in [`src/content/site.ts`](src/content/site.ts).

- **Links:** `PLAY_STORE_URL`, `WEB_APP_URL` and `CONTACT_EMAIL`, near the top.
- **A number or a source:** edit `sources` and the matching entry. Footnote numbers follow the
  order of `sources`, and the same list makes the Sources page.
- **Founder on the About page:** set `SHOW_FOUNDER` to `false` to hide it.
- **Questions:** [`src/content/faq.ts`](src/content/faq.ts).
- **Titles and descriptions for search:** [`src/content/seo.ts`](src/content/seo.ts).
- **Text on the other pages:** in `src/pages/`.

Run `npm run build && npm run check:site` after editing. The check stops on words and details
that must not appear on this site.

If the GitHub repository is renamed or moved, change `GITHUB_USERNAME` and `REPO_NAME` in
`src/content/site.ts`.

## How it is built

React, TypeScript, Vite and Tailwind, with no animation library.

- **Pages.** `scripts/prerender.mjs` turns every route into its own HTML file, plus `404.html`,
  `sitemap.xml` and `robots.txt`. Pages can be read before, or without, JavaScript.
- **Scroll scenes.** `src/motion/useScrollProgress.ts` writes a number from 0 to 1 to the CSS
  variable `--p` as a scene scrolls past. `src/styles/scenes.css` turns that number into
  movement. Nothing plays on a timer, so the page always matches the scrollbar.
- **Reduced motion.** Scenes become plain stacked sections when someone asks for less motion,
  when the window is very short, or when JavaScript is off.

## Pictures

`scripts/extract-assets.py` reads the client's original slides and film from `source/`. It picks
the app screens, hides personal details and the plates of vehicles that did not pass, cuts the
opening shot into numbered frames, and writes AVIF and WebP files to `public/assets/`. It also
writes `src/content/assets.json`, which the site uses for sizes.

The originals are not in this repository. You only need them to change a picture:

```bash
npm run assets     # needs uv, ffmpeg and the source/ folder
```

## Publish on Vercel

1. On Vercel, choose **Add New → Project** and import this repository.
2. Leave every setting as it is and press **Deploy**. [`vercel.json`](vercel.json) has the rest.

Every push to `main` then updates the site. If you add your own domain, redeploy once so search
engines and shared links use the new address.

## Publish on GitHub Pages

```bash
npm run deploy
```

This checks and builds the site, then adds the result to the `gh-pages` branch, which GitHub
Pages serves. The live site updates a minute or two later.

### Publish to GitHub Pages on every push

[`docs/deploy.yml`](docs/deploy.yml) is a ready GitHub Actions workflow that does the same after
every push to `main`. GitHub only accepts workflow files from a login with the `workflow`
permission. To switch it on:

```bash
gh auth refresh -h github.com -s workflow
mkdir -p .github/workflows && git mv docs/deploy.yml .github/workflows/deploy.yml
git commit -m "ci: build and deploy to GitHub Pages" && git push
gh api -X PUT repos/pranavgupta71/cng-suraksha-website/pages -f build_type=workflow
```

Choices and open questions are in [`DECISIONS.md`](DECISIONS.md).
