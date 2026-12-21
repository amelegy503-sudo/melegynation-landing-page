# Melegy: production site

Static site. No build step, no dependencies, no external requests (fonts are self-hosted).
`index.html` is the entry point. Upload the **contents of this folder** to the root of your host.

## Page structure
Hero, Who this is for, What you get, Results & client experiences, About, How it works, Pricing (1, 3 or 6 months, all paid upfront), FAQ, Final CTA. Then a minimal footer.

## Folder
| Path | What it is |
|---|---|
| `index.html` | The whole page. Search for `[` to find every placeholder |
| `css/styles.css` | All styles. Design tokens in `:root` |
| `js/main.js` | **`LINKS` block at the top holds every link, including the Tally application URL** |
| `fonts/` | Archivo and Hanken Grotesk (latin, woff2) with their SIL OFL licences |
| `images/` | Labelled **placeholder photos** plus `og.jpg`. Overwrite each with your real photo, same filename. `images/README.txt` lists every slot and crop |
| `videos/` | Four client feedback videos (`client-0N.mp4`, 720x1280, web-compressed) with `client-0N-poster.jpg` thumbnails taken from the videos. They load only when played |
| `images/brand/` | MELEGYNATION logos. In use: `melegynation-symbol.webp` (header), `melegynation-wordmark.webp` (footer). `source/` keeps all four original logo files (symbol, wordmark, symbol + name, full stacked) |
| `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` | Icons (symbol only) |
| `robots.txt`, `404.html`, `_headers` | Hosting files (`_headers` is read automatically by Netlify and Cloudflare Pages) |

## Deploy
Netlify / Cloudflare Pages: drag the folder in. Vercel / GitHub Pages / any host: upload as-is and copy the rules in `_headers` into your header settings. Serve over HTTPS from the domain root.

## Application flow
There is **no form on this site.** Every "Apply for Coaching" button (nav, hero, coaching section, final CTA, mobile sticky bar) opens your Tally form in a new tab:

**Website -> Apply for Coaching -> https://tally.so/r/Y5LRRN -> Tally submission -> Calendly booking**

The Tally-to-Calendly redirect is set up inside Tally, not on this site. The Tally URL lives in `LINKS.application` in `js/main.js` (the source of truth). The HTML also carries the same URL on the Apply buttons so they work even with JavaScript off. If you ever change the form URL, update `LINKS.application` and search `index.html` for the old URL.

## Links (js/main.js, `LINKS`)
- Set: `application` (Tally), `instagramPersonal`, `instagramPage`, `email`.
- Still to add: `calendly` (optional). Until `calendly` is set, the hero's second button reads "See How It Works"; once set it becomes "Book a Call".

## Must do before going live
1. **Results** (real proof only): overwrite `client-01/02-before/after.jpg` and `screenshot-01..03.jpg`. Get written permission first.
2. **Photos**: replace `hero.jpg`, `about.jpg`, `athletic.jpg`, `coaching.jpg` and update each `alt` in `index.html`.
3. **Links**: add `calendly`.
4. **Domain tags** in the `<head>`: uncomment `canonical`, `og:url`, `og:image` and replace `[SITE_URL]`. After launch add a `Sitemap:` line to `robots.txt`.
5. **Privacy**: personal data is collected by Tally, not this site. Set your privacy details in Tally. If you add analytics or cookies later, add a privacy policy.
6. **Terms**: the page doesn't state a minimum term, cancellation policy or payment methods. Add them only if you want them shown.

## Premium design (current)
- `index.html` and `css/styles.css` were rebuilt from the approved "Premium, Responsive" design. Sections 1 to 10 of the stylesheet are the design system (tokens, motion, responsive rules). Section 11 holds one generated class per element (`.s1`, `.s2`...), compiled from the design so the site works with the strict `style-src 'self'` header.
- Scroll reveals, the marquee (pauses on hover), the sticky Apply bar, the FAQ and the header wordmark are all CSS-only. `js/main.js` only closes the mobile menu and drives the video play buttons.
- Hero, coaching and athletic photos sit in landscape frames on desktop (16:9, 21:9, 3:2) and are cropped with `object-fit: cover`. Use landscape photos for those three, or ask for the frame ratio to be changed.
