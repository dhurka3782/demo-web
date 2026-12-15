# Ready-to-edit post drafts (Faviqo, QRinst, Wayvert)

Every draft below uses facts from your own blog posts (`mdxtora/lib/posts.ts`), so nothing is invented.
**Before posting:** replace `[...]` with real values, refresh any number from the blog (it is dated early December 2026),
and re-read the platform rules (see `LAUNCH_GUIDE.md`). Dates and times are in `LAUNCH_GUIDE.md` section 1.

## What makes a post professional (use this as the checklist for every draft)

1. **Title is specific**, not generic. Say what it is and the one interesting fact. No hype words ("best", "revolutionary", "game-changer").
2. **First line is the problem**, in the reader's words, not your product name.
3. **Show real decisions and real mistakes.** One concrete bug beats five general lessons.
4. **Real numbers, small or large.** If a number is small, say it plainly ("13 clicks"). Honesty is the strongest signal of trust. Never round up.
5. **State one limitation yourself** before someone else finds it.
6. **Say you built it.** One link, near the end, with a UTM tag.
7. **End with one specific question** that a stranger can answer in one line. Not "what do you think?".
8. **Short paragraphs, no emojis in the title, no marketing adjectives.**
9. **Reply within the hour.** The comments are part of the post.

---

# FAVIQO

Faviqo facts to reuse: no backend, Canvas API resizing, hand-built ICO, JSZip, SVG sanitising, strict CSP, 155 unit tests,
18 Playwright tests, OG checker Worker limits (http/https on 80/443 only, blocks private/loopback/link-local, re-checks every redirect,
max 5 redirects, 1.5 MB, 8 s), Lighthouse 89 performance / 100 accessibility, best practices, SEO on the OG checker mobile page.

## Faviqo: Indie Hackers (Wed 16 Dec, 19:30 SLT)

**Title:** `I built a favicon tool that never uploads your logo. Here's what I got wrong`

```
Every time I started a site, the favicon routine was the same: resize a logo into a dozen sizes, build an ICO, hand-write a manifest,
and try to remember which tags go in <head>. The generators I found mostly wanted an upload, and some wanted an account.

So I built Faviqo with no backend for the core tool. The Canvas API resamples the image, I write the ICO file by hand
(a small header, one directory entry per image, then PNG data), and JSZip packs it into one download. Nothing is uploaded, nothing is stored.

Three decisions I'd defend:
- SVG is untrusted input. An SVG can carry scripts and external references, so it is sanitised before drawing, and the page ships a strict CSP.
- Say what the output really is. A raster logo can't become a vector, so the result says whether favicon.svg is a true vector or a PNG wrapped in SVG.
- Preview before download. A dark logo on a dark tab, or artwork outside the maskable safe zone, is caught before the user leaves.

What I got wrong:
- One feature does need a server: the OG image checker has to fetch other websites. A tool that fetches a URL someone types is an invitation
  to abuse, so the Worker allows only http/https on ports 80/443, refuses private and loopback addresses, re-checks that on every redirect,
  follows at most 5 redirects, stops at 1.5 MB and times out at 8 seconds.
- I still haven't bound the rate limit on the live Worker. The code supports one check per IP per 10 seconds, but it is not switched on yet. [update when done]
- The site looked healthy while depending on a headless browser being present at build time for prerendering. It only worked because the build image happened to include one.

Numbers, honestly: early December, Search Console showed about 13 clicks and 3.3k impressions, mostly for the icon converter. [refresh before posting]

Link: https://faviqo.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=faviqo_story

Question: when you use a browser tool with your own files, how do you check that nothing is uploaded? DevTools network tab, or do you just trust the claim?
```

## Faviqo: Show HN (Thu 17 Dec, about 19:00 SLT)

**Title:** `Show HN: Faviqo – generate favicons and OG images entirely in your browser`
**URL:** `https://faviqo.mdxtora.com/` (the tool, not a blog post)

First comment (post it within 2 to 3 minutes):
```
Hi HN, I'm [name]. I kept doing the same chore on every new site: resize a logo into many sizes, build an ICO, write the manifest and the head tags.

Faviqo does it in the browser. There's no backend for the main tool: Canvas API for resampling, a hand-written ICO encoder
(header + directory entries + PNG data), JSZip for the download. Uploaded SVGs are sanitised (scripts, foreignObject, event handlers, external links)
and the page has a strict CSP.

There's also an OG image generator, a meta tag generator, and an OG checker that previews a link the way Facebook, X, LinkedIn, WhatsApp, Slack
and Discord would. The checker is the one thing that needs a server (a Cloudflare Worker), since a browser can't fetch other sites. It accepts only
http(s) on ports 80/443, blocks private/loopback/link-local addresses (re-checked on every redirect), follows at most 5 redirects,
reads at most 1.5 MB and times out at 8 seconds.

Known issues: [rate limit not bound yet / update], the app uses createRoot instead of hydrating the prerendered page (Lighthouse performance 89),
and prerendering depends on a browser being present at build time.

Stack: [React + Vite, Cloudflare, Playwright for e2e]. Happy to answer anything, especially about the ICO format or the SSRF checks.
```

## Faviqo: Reddit r/SideProject (Mon 21 Dec, 19:00 SLT)

**Title:** `I built a favicon and link-preview toolkit that runs entirely in your browser (nothing is uploaded)`
```
The favicon routine on every new site annoyed me: sizes, ICO, manifest, head tags. Most generators wanted an upload, some an account.

Faviqo does it all in the page: favicon.ico, PNGs, Apple Touch, Android icons, a PWA kit, plus an OG image generator that exports every common
share size, and a checker that shows how a link looks on WhatsApp, Slack, X, LinkedIn and others. No account, no upload.

I'm the maker. Honest status: early traffic is small ([X] visits so far), and the OG checker has to use a small server function because browsers can't fetch other sites.

Link: https://faviqo.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject

Which favicon or link-preview check do you wish existed?
```

## Faviqo: Reddit r/web_design or r/webdev (Wed 20 Jan, educational; only if allowed)

**Title:** `Why does my link preview look broken on WhatsApp or Slack? A debugging checklist`
Outline: 1) check `og:image` is an absolute URL, 2) size and aspect ratio (about 1200x630), 3) file size and format, 4) cache (platforms cache previews;
re-scrape tools), 5) missing `og:title`/`og:description`, 6) redirects and auth walls blocking the crawler. Last line only:
"I built a free checker for this (link) if you want to see what's missing."

## Faviqo: dev.to

1. **`Why your link preview is broken (and how to debug OG images)`** (Tue 15 Dec). Same checklist as above, with code for the meta tags. Tags: `webdev`, `seo`, `tutorial`.
2. **`Favicons in 2026: what you actually need (ICO, PNG, Apple Touch, PWA, maskable)`** (Tue 22 Dec). Include the ICO structure explanation. Tags: `webdev`, `html`, `tutorial`.
3. **`Building a tool that fetches user URLs safely: SSRF checks I added to an OG checker`** (later). Strong for developers; list each rule and why. Tags: `security`, `webdev`, `cloudflare`.

---

# QRINST

QRinst facts to reuse: every code is a redirect; redirect path is tiny (single indexed lookup, respond first, record after, skip bots, no-store caching, fail safe);
only a timestamp per scan, detail kept 60 days, totals forever; limits enforced in the database (trigger), plan column changed only by payment webhook;
checkout kill switch; 346 tests in 20 files; 46 routes loaded in headless Chrome; all 12 static types encoded then decoded back; median 0.45 s to first byte
for a rejected API request (20 tries, one location); bugs found: empty page title in prerendered pages, duplicate React key, magic-link sent for malformed email,
API returned 503 NOT_CONFIGURED in mid-November because 3 runtime variables were never set in hosting; prerendered client-rendered app trade-off;
generator warns about inverted palettes, low contrast, ring shape, and dot/diamond/star shapes that decode in one library and not another.
Plans: Free, Pro $4.99, Developer $6, Dev Plus $10 (bulk up to 50 codes per request, webhooks, rotating codes, SVG branding, CSV export).

## QRinst: Indie Hackers (Thu 7 Jan, 19:30 SLT)

**Title:** `A printed QR code can't be fixed. So I made every code a redirect. Lessons from building QRinst`
```
QRinst began as a weekend script for one event flyer. The problem it grew into: a printed QR code has its destination baked into the squares.
A typo on a printed poster means a reprint.

So every QRinst code is a short redirect (qrinst.mdxtora.com/r/...). The destination can change without reprinting. That single decision is what makes
editing and analytics possible, and it also puts the redirect on the critical path, so I kept it tiny: one indexed lookup, respond first, record the scan
after, skip known bots, send no-store caching, and still redirect if analytics fails.

Other choices: scans store only a timestamp, detail is kept for 60 days and totals for life. Free-plan limits are enforced by a database trigger, and the plan
column can only be changed by the payment webhook, so no client can talk its way past a quota.

What went wrong (found by loading every route and pressing every key):
- Prerendered pages shipped an empty <title> because I wrote it as two children. Tabs and search results showed nothing.
- In mid-November the API answered 503 NOT_CONFIGURED in production because three runtime variables were never set on the host. It looked fine locally.
- Sign-in sent the magic-link request for malformed emails and ignored the Enter key.
- The generator now warns about designs that fail in one decoder (inverted palette, low contrast, ring shape, some dot and diamond shapes).

Honest status: [X] users, [Y] dynamic codes. I have not tested real sign-in, uploads and checkout in the automated browser pass yet. [update]

Link: https://qrinst.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=qrinst_story

Question: if you print QR codes for a business, what would make you trust a third party with the redirect behind them?
```

## QRinst: Show HN (Tue 12 Jan, about 19:00 SLT)

**Title:** `Show HN: QR Checker – test a QR code's contrast, size and scannability before printing`
**URL:** `https://qrinst.mdxtora.com/tools/qr-checker`

First comment:
```
Hi HN, I'm [name]. I build QRinst, a QR platform where printed codes stay editable (every code is a redirect). This is the free checker,
which needs no account.

It checks contrast, size and scannability before you print. I built it because styled QR codes often fail on one decoder and not another:
I tested every style in two decoders and found that some shapes (dots, diamonds, stars) decode in one library but not the other,
and that an inverted palette, low contrast and the ring shape fail in a common decoder.

Limits: it uses [library names]; passing here doesn't guarantee every phone camera app will scan it, so test on real devices before a big print run.
Feedback I'd value: which QR designs you've seen fail in the real world.
```

## QRinst: Reddit r/SideProject (Wed 13 Jan, 19:00 SLT)

**Title:** `I built a QR platform where printed codes stay editable (dynamic QR plus scan analytics)`
```
Problem: a printed QR code leads to a dead link the moment the page moves. Fix: every code is a short redirect, so the destination can change
without reprinting.

QRinst: static codes are free and unlimited (12 types), dynamic codes are free for 3 active (6 types), with scan counts and a UTM builder.
Paid plans add more codes and an API.

I'm the maker. What I'd like to know: what would make you trust a QR service with something you've already printed?

Link: https://qrinst.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject
```

## QRinst: Reddit r/marketing (Thu 21 Jan; educational)

**Title:** `How to track a QR code campaign in Google Analytics with UTM parameters`
Short answer in the post (steps 1 to 4), then "Full version with examples: link to your blog post". Mention the UTM builder only at the end.

## QRinst: dev.to

1. **`How dynamic QR codes work: a redirect architecture explained`** (Wed 6 Jan). Use the "keeping the redirect path fast" bullets. Tags: `architecture`, `webdev`, `tutorial`.
2. **`Track QR campaigns with UTM parameters in GA4`** (Thu 14 Jan, canonical URL to your blog).
3. **`A bug that only appeared in production: 503 NOT_CONFIGURED`** (later). Short, honest postmortem. Tags: `devops`, `webdev`.

---

# WAYVERT

Wayvert facts to reuse: unit and time zone logic runs in the browser (Intl API); rates come from a chain of free sources with fallback, and the tool says
so when all fail; meeting finder stores an absolute instant and does day maths in wall-clock time, scoring half-hour slots by how many cities are outside working
hours; AI trip budget: destination from a curated list, free text never reaches the prompt, strict response schema, cache, rate limits and a daily cap; every budget
labelled an estimate, per person per day by category, flights excluded; labelled fallback is never cached; ads and sponsored affiliate links disclosed;
no account, preferences in local storage.

## Wayvert: Indie Hackers (Wed 27 Jan, 19:30 SLT)

**Title:** `A travel toolkit with no account: how I used AI for trip budgets without letting it make things up`
```
Before every trip I check the same small things: what is this price in my currency, what time is it for them, and can I afford it. Each answer is on a
different site, usually with an account or a lot of clutter. Wayvert is one place for all of it, with no signup.

Choices I'd defend:
- Keep conversions on the device. The browser's Intl API knows the time zone database, so daylight saving comes free. Only exchange rates need a server,
  from a chain of free sources with fallback; if all fail, the tool says so instead of inventing a number.
- Fence the AI. The destination comes from a curated list of 73, free text never reaches the prompt, the response must match a strict schema, and results are
  cached, rate limited and capped per day so a traffic burst can't become a bill.
- Label estimates. Every budget is an estimate, per person per day, flights excluded. If the AI is down it falls back to a clearly marked regional average and never caches that.
- Pay for it honestly. Ads and affiliate links (eSIMs, bookings) are labelled as sponsored and sit beside results, never inside a calculation.

The hard bug class was time: days with 23 or 25 hours, meeting windows that cross midnight in one city but not another, half-hour zones.

Honest status: [X] visits so far, ad revenue [Y]. Visa data for 199 passports can go stale, so the tool tells people to check the official source.

Link: https://wayvert.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=wayvert_story

Question: for a free tool funded by ads and affiliate links, what disclosure would make you trust the numbers?
```

## Wayvert: Reddit r/SideProject (Thu 28 Jan, 19:00 SLT)

**Title:** `I made a no-account travel toolkit: currency, time zones, visa lookup and an AI trip-budget estimate`
```
Planning a trip means a dozen small checks on different sites. Wayvert puts them in one place with no account: currency (live mid-market rates),
units, a time zone meeting finder (2 to 5 cities), a visa checker (199 passports), packing list, tipping guide, and an AI trip budget for 73 destinations.

Honest limits: budgets are estimates per person per day and exclude flights; visa info can change, so check the official source.
The site may show ads and labelled affiliate links. I'm the maker.

Link: https://wayvert.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject

What is missing that you'd use before a trip?
```

## Wayvert: travel subs (comments only, from 10 Dec)

Pattern: answer the actual question first (give a rough per-day range with the four categories: stay, food, local transport, activities, plus 10 to 20 percent buffer),
and only if the sub allows self-links, add one line: "I keep a rough estimator here if useful: link." Never post a standalone Wayvert thread in r/travel, r/backpacking or r/solotravel.

## Wayvert: dev.to

1. **`Time zone math for meetings: the bugs I hit (DST, half-hour zones, midnight windows)`** (Tue 26 Jan). Tags: `javascript`, `webdev`, `tutorial`.
2. **`Using an LLM for a trip budget without letting it hallucinate`** (later). Curated input, strict schema, cache, caps, labelled fallback. Tags: `ai`, `webdev`.

---

# PRODUCT HUNT (all three)

Use the taglines and descriptions in `LAUNCH_GUIDE.md` section 3.2. Maker comment skeleton with real facts:

- **Faviqo:** "I got tired of resizing logos and hand-writing manifests, so Faviqo does it all in the browser. Nothing is uploaded. Honest limit: the OG checker needs a small server function."
- **QRinst:** "A printed QR code can't be edited, so every QRinst code is a redirect. Static codes are free and unlimited; dynamic codes are free for 3. Honest limit: [real limit]."
- **Wayvert:** "One no-signup place for currency, time zones, visas and a trip budget. Honest limit: budgets are estimates, flights excluded."

---

# Before you post: fix these first (from your own blog)

1. Faviqo OG checker: bind the **rate limit** on the live Worker (your blog says it is not bound yet).
2. Faviqo build: make sure the hosting build always has a browser for prerendering, so pages don't ship as empty shells.
3. QRinst: run a manual pass on real sign-in, dynamic code creation, uploads and checkout (your blog says the browser pass did not cover them).
4. Wayvert: confirm the daily AI cap and per-IP limit are on in production.
5. Refresh every number (visitors, Search Console, tests) the day before you post.
