# MDXTORA concept sites

Nine animated demo sites, one per business type. Use them to (1) screen-record reels and (2) send private demo links to local businesses.

| Folder | Business | Signature effect |
|---|---|---|
| `spicefire/` | Restaurant | Counter preloader, pinned dish scroll, steam + parallax |
| `lumiere/` | Salon / bridal | Flashlight cursor reveal, photo trail |
| `aurum/` | Jewellery | Three.js 3D gold ring, scroll-driven |
| `sunsetstay/` | Guesthouse / resort | Day-to-night sky on scroll |
| `brewco/` | Café | Pour-the-coffee scroll |
| `framestudio/` | Photographer | 3D ring gallery (scroll + drag) |
| `threadhouse/` | Clothing | Category filter, size + order flow, floating parallax |
| `buildmart/` | Hardware / tiles / paint | Blueprint grid, add-to-list quotation flow (no prices) |
| `volthub/` | Electronics / mobile | Cursor glow, spec cards, reserve-a-device flow |

## Conversion flows (the part that brings customers)
Every site has a real order / booking flow (`src/flow.js` + `src/flow.css`, one small engine, six themes). It is a demo: nothing is sent anywhere, the last screen says so and offers "I want this for my business" (mailto).

Adding a product now carries a tiny visual token from its card into the cart / quotation pill. Booking and reservation choices travel into the flow sheet. Each business has its own motion: fashion arc, café spin, restaurant ember, hardware blueprint, guesthouse wave, salon glow, jewellery orbit, photography film frame and electronics scan. These are skipped when reduced motion is requested.

| Site | Flow | Entry points |
|---|---|---|
| spicefire | Add dishes, pickup or delivery, details, order ticket | "Add to order" on each dish, floating cart pill, nav + footer button |
| lumiere | Service, day + time (Sundays closed, some slots taken), details | Tap a service row, nav + footer button |
| aurum | Piece, purity + weight slider with live estimate (SAMPLE gold rates), private viewing | Hero button, nav "Price a piece", footer |
| sunsetstay | Dates + nights, room + beach dinner, guests + details, total | Tap a room card, nav + footer |
| brewco | `+` on menu rows, pickup time, name, pickup code | `+` buttons, floating cart pill, nav + footer |
| framestudio | Shoot type, free-date calendar (some booked), package, details | Tap a package, nav + footer |

Open a flow directly (screenshots, reels): `?open=order|book|estimate|stay|preorder|date`.
Re-skin: edit the data arrays at the top of the flow in each `main.js` (prices, services, rooms, slots) and the `theme` colours.
Test: `cd ../reels && node scripts/test-flows.mjs` drives every flow to its confirmation screen and reports errors.

## Trust layer (src/extras.js)
Every site also has: scroll progress bar, proof stats (count-up), swipeable reviews, FAQ, live "Open now / Closed" status in Sri Lanka time with hours table, directions + call link, and LocalBusiness structured data for Google. All numbers and reviews are SAMPLE content and labelled so. Edit the `extras({...})` block in each `main.js` for a real client.

## Polish layer (src/polish.js)
One `polish({...})` call at the end of each `main.js` adds the premium details from the reference reels:
- **Glass nav**: transparent over the hero, frosted once you scroll, hides while reading down, comes back on scroll up.
- **Film grain** (4-7%) over the whole page, for a printed, cinematic feel with no gradient banding.
- **Reveals**: section headings rise word by word, stats and FAQ items arrive in sequence, room photos open like a window (clip-path).
- **Editorial title rule**: each selected section heading draws a fine line in that site's own accent colour as it enters view.
- **Buttons**: light sweep on hover, focus ring, press feedback. Anchor links glide with Lenis.
- **One loud colour per site** (60 · 30 · 10). Spice & Fire buttons are now all gold; red stays in the glow and food imagery.
Options: `nav` (glass colour), `navBlend` (Lumière keeps its difference-blend nav), `grain`, `heads`, `cards`, `media`, `accent` (favicon).

## Media slots (new 3 sites)
`src/slot.js`: any element with `data-img="site/x.jpg"` or `data-vid="site/x.mp4"` shows the file if it exists in `public/media/`, otherwise keeps the emoji/gradient fallback. Prompts + exact file names: `IMAGE_VIDEO_PROMPTS.md`.

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/ (deploy to Netlify / Vercel / Cloudflare Pages)
```

## Before you post
- `src/config.js`: brand, domain, email. Every site's "Want a site like this?" button opens an email to that address (pre-filled with the concept name). No WhatsApp number is used.
- Every site shows a "Concept design · by MDXTORA" badge. Keep it. Do not present these as real clients.
- Deploy `dist/`, then replace the relative `og:image` paths with absolute URLs (link previews need them).

## Re-skin for a real customer (about 1 day)
1. Copy a folder, e.g. `spicefire/` to `customer-name/`, and add it to `pages` in `vite.config.js`.
2. Change name, colours (`:root` in `style.css`), copy in `index.html`, data arrays at the top of `main.js`.
3. Replace emoji with real photos: transparent PNG cut-outs for hero/dishes (`img:` field in `spicefire/main.js`), or set the tile `background` to `url(photos/x.jpg) center/cover` (lumiere, framestudio).
4. Backend only after the deal: contact form to Formspree / Google Sheet / WhatsApp link.

## Recording reels
Fully automated, see `../reels/`:
```
cd ../reels
npm run record     # 1080x1920 real-time scroll clips (ribbon hidden via ?rec=1)
npm run render     # hook text + sound + end card -> out/reels/*.mp4, plus the portfolio carousel
```
Manual recording: open any site with `?rec=1` appended to hide the ribbon and CTA.

## Videos (public/media/<site>/)
All backgrounds / visuals are real clips, not emoji. Originals (with the CapCut watermark and audio) are kept in `source-videos/` (git-ignored). The files the sites use are compressed copies: audio removed, top 56px cropped to drop the watermark, scroll-scrub clips re-encoded with frequent keyframes.

| Site | Clips used |
|---|---|
| spicefire | hero-handi, hero-spices, dish-01..06, story-fire |
| lumiere | lit-bg (trimmed to a 3.3 s boomerang loop), look-01..08, book-bg |
| aurum | ring-spin (scroll-scrub), sparkle-bg, craft-gold, purity-stamp, forever-necklace |
| sunsetstay | timelapse-day-to-night (scroll-scrub), room-garden / suite / villa, dinner |
| brewco | pour-sequence (scroll-scrub), menu-coldbrew / latte / mocha / croissant / cheesecake |
| framestudio | hero-bg + card-01..10 (scroll-driven 3D gallery and lightbox) |

Helpers live in `src/core.js`: `video()`, `playInView()`, `scrubber()`.
Tip: export from CapCut without the watermark and the 56px crop can be removed.
