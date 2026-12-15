# Indie Hackers: complete kit (profile, product pages, schedule, full posts, replies)

Site: https://www.indiehackers.com  ·  Audience: solo founders and indie makers  ·  Tone: honest build story with real numbers.
Replace every `[...]`. Never invent users or revenue. Rules and limits change; confirm field limits in the form itself.

---

## 1. Account and profile

| Field | What to enter |
|---|---|
| Sign up | Email, Google or GitHub. Use the same email as your other accounts. |
| Display name | Your real name. Example: `[Your name]` (not "MDXTORA Official"). |
| Avatar | Your photo, or `video/public/logo-mark.png` if you prefer the brand. Same image on every platform. |
| Location | Batticaloa, Sri Lanka |
| Website | https://mdxtora.com |

**Bio options (pick one, keep it factual)**
```
A) Solo maker in Sri Lanka. I build small, free web tools at MDXTORA: Faviqo (icons and link previews), QRinst (editable QR codes) and Wayvert (travel toolkit). I write honest build notes, including what breaks.

B) Building three small web products from Batticaloa, Sri Lanka. Privacy-first, no-signup where possible. Sharing real numbers, bugs and trade-offs.
```
Recommended: **A**.

**Links to add:** mdxtora.com, faviqo.mdxtora.com, qrinst.mdxtora.com, wayvert.mdxtora.com, and one social link (your main one).

---

## 2. Product pages (create 3, one per product)

Fields: name, tagline, description, website, category, logo, revenue (leave blank if none; **never guess**).

### Faviqo
- **Tagline:** `Favicons, app icons and link previews, made privately in your browser`
- **Short description:**
  `Faviqo turns one logo into every favicon, app icon and social-share image a launch needs, and checks how your link looks on Facebook, X, LinkedIn, WhatsApp, Slack and Discord. Free, no account, and your files never leave your device.`
- **Long description:**
  ```
  Every new site needs the same chore: resize a logo into a dozen sizes, build an ICO file, write a manifest and remember the head tags.
  Faviqo does it in one step, entirely in your browser.

  Tools: favicon generator, text/emoji favicon, app icon generator, PWA icon kit, favicon checker, OG image generator, meta tags generator, OG image checker.
  Privacy: nothing is uploaded. The one exception is the OG image checker, which sends the page address you type to a small server function because browsers cannot fetch other sites.
  Status: free, no account. Built by one person in Sri Lanka.
  ```
- **Category:** Developer tools (or Design tools)
- **Status/revenue:** free, no revenue.

### QRinst
- **Tagline:** `QR codes you can still edit after you print them`
- **Short description:**
  `QRinst makes every QR code a redirect, so a printed code never goes dead. Edit the destination any time, see scan counts, build UTM links and check scannability. Static codes are free; dynamic codes are free for 3.`
- **Long description:**
  ```
  A printed QR code has its destination baked into the squares. QRinst puts a tiny redirect in between, so you can change where a printed code points without reprinting.

  Free: unlimited static codes (12 types), up to 3 dynamic codes (6 types), UTM builder, QR checker.
  Paid: Pro $4.99/mo, Developer $6/mo (API access), Dev Plus $10/mo (bulk generation, webhooks, rotating codes, CSV export).
  Privacy: scan events store only a timestamp, kept for 60 days; totals are kept for the life of the code.
  ```
- **Category:** Marketing tools / SaaS
- **Revenue:** enter only real MRR. If zero, say so or leave blank.

### Wayvert
- **Tagline:** `Currency, time zones and trip budgets in one toolkit, no signup`
- **Short description:**
  `Wayvert answers the small questions before every trip: what is this worth in my currency, what time is it for them, do I need a visa, and roughly what will it cost. Free, no account, most of it runs on your device.`
- **Long description:**
  ```
  Tools: currency converter, unit converter, time zone meeting finder (2 to 5 cities), AI trip budget for 73 destinations, visa checker for 199 passports, packing list, tipping guide.
  Honest limits: trip budgets are estimates per person per day and exclude flights; visa data can change, so check the official source.
  Business model: ads and labelled affiliate links. Never inside a calculation.
  ```
- **Category:** Travel / consumer tools

---

## 3. Posting schedule (Sri Lanka time; best days Tue to Thu)

| Date | Time | Post | Notes |
|---|---|---|---|
| Thu 10 Dec | 19:30 | **Intro post** (4.1), optional | Only after 3 to 4 comments on other people's posts. |
| Wed 16 Dec | 19:30 | **Faviqo build story** (4.2) | Day before Show HN. |
| Wed 6 Jan | 19:30 | **Faviqo launch recap** (4.3) | The day after Product Hunt. |
| Thu 7 Jan | 19:30 | **QRinst build story** (4.4) | |
| Tue 19 Jan to Wed 20 Jan | 19:30 | **QRinst Product Hunt recap** (short, same format as 4.3) | |
| Wed 27 Jan | 19:30 | **Wayvert build story** (4.5) | |
| Wed 3 Feb | 19:30 | **Wayvert Product Hunt recap** (short) | |
| Mon 8 Feb | 19:30 | **Studio update: 3 products, real numbers, what's next** (4.6) | After the tracker review. |

**Every day, 10 to 15 minutes:** comment on 2 other founders' posts with real advice (no links). Do this from 9 Dec.

---

## 4. Full posts

### 4.1 Intro post (optional, Thu 10 Dec)
**Title:** `Solo maker from Sri Lanka building three small web tools. Hello from Batticaloa`
```
Hi everyone, I'm [name]. I run MDXTORA, a one-person studio in Batticaloa, Sri Lanka.

I'm building three small products:
- Faviqo: favicons, app icons and link previews, generated privately in the browser.
- QRinst: QR codes that stay editable after you print them.
- Wayvert: currency, time zones, visa lookup and trip budgets with no account.

I'm here to learn from people further along and to share honest build notes, including what breaks.
The thing I most want to learn: how did you get your first 100 real users for a free tool?
```

### 4.2 Faviqo build story (Wed 16 Dec, 19:30)
**Title:** `I built a favicon tool that never uploads your logo. Here's what I got wrong`
```
Every time I started a site, the favicon routine was the same: resize a logo into a dozen sizes, build an ICO, hand-write a manifest,
and try to remember which tags go in <head>. The generators I found mostly wanted an upload, and some wanted an account.

So I built Faviqo with no backend for the core tool. The Canvas API resamples the image, I write the ICO file by hand
(a small header, one directory entry per image, then PNG data), and JSZip packs it into one download. Nothing is uploaded or stored.

Three decisions I'd defend:
- SVG is untrusted input. An SVG can carry scripts and external references, so it is sanitised before drawing, and the page ships a strict CSP.
- Say what the output really is. A raster logo can't become a vector, so the result says whether favicon.svg is a true vector or a PNG wrapped in SVG.
- Preview before download. A dark logo on a dark tab, or artwork outside the maskable safe zone, is caught before the user leaves.

What I got wrong:
- One feature does need a server: the OG image checker has to fetch other websites. A tool that fetches a URL someone types invites abuse, so the Worker allows only
  http/https on ports 80/443, refuses private and loopback addresses, re-checks that on every redirect, follows at most 5 redirects, stops at 1.5 MB and times out at 8 seconds.
- [Update before posting: the per-IP rate limit on the live Worker was not bound yet. Say "now fixed" only if it is.]
- The site looked healthy while depending on a headless browser being present at build time for prerendering. It worked only because the build image happened to include one.

Numbers, honestly: early December Search Console showed about 13 clicks and 3.3k impressions, mostly for the icon converter. [Refresh before posting.]

Link: https://faviqo.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=faviqo_story

Question: when you use a browser tool with your own files, how do you check that nothing is uploaded? DevTools network tab, or do you trust the claim?
```

### 4.3 Faviqo launch recap (Wed 6 Jan, after Product Hunt)
**Title:** `I launched Faviqo on Product Hunt. Here are the real numbers`
```
I launched Faviqo on Product Hunt on [date]. Results, unfiltered:
- Rank: [position] on the day. Upvotes: [X]. Comments: [Y].
- Visits from Product Hunt (UTM): [A]. Tool uses (downloads): [B].
- Search Console before: [clicks/impressions]. After: [clicks/impressions].

What worked: [real item, e.g. a specific comment thread, the demo GIF].
What didn't: [real item].
What I'd change next time: [real item].

Question: for a free tool with no signup, what is the one metric you'd track to know it's actually useful?
```
Only post this with real numbers. If the launch went badly, say so; the honest version still works.

### 4.4 QRinst build story (Thu 7 Jan, 19:30)
**Title:** `A printed QR code can't be fixed, so I made every code a redirect. Lessons from building QRinst`
```
QRinst began as a weekend script for one event flyer. The problem it grew into: a printed QR code has its destination baked into the squares.
A typo on a printed poster means a reprint.

So every QRinst code is a short redirect (qrinst.mdxtora.com/r/...). The destination can change without reprinting. That one decision makes editing and analytics possible,
and it also puts the redirect on the critical path, so I kept it tiny: one indexed lookup, respond first, record the scan after, skip known bots,
send no-store caching, and still redirect if analytics fails.

Other choices: scans store only a timestamp (detail kept 60 days, totals for life). Free-plan limits are enforced by a database trigger, and the plan column can only be changed
by the payment webhook, so no client can talk its way past a quota.

What went wrong (found by loading every route and pressing every key):
- Prerendered pages shipped an empty <title> because I wrote it as two children. Tabs and search results showed nothing.
- In mid-November the API answered 503 NOT_CONFIGURED in production because three runtime variables were never set on the host. It looked fine locally.
- Sign-in sent the magic-link request for malformed emails and ignored the Enter key.
- The generator now warns about designs that fail in one decoder (inverted palette, low contrast, ring shape, some dot and diamond shapes).

Honest status: [X] users, [Y] dynamic codes. Real sign-in, uploads and checkout were not covered by my automated browser pass. [update when tested]

Link: https://qrinst.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=qrinst_story

Question: if you print QR codes for a business, what would make you trust a third party with the redirect behind them?
```

### 4.5 Wayvert build story (Wed 27 Jan, 19:30)
**Title:** `A travel toolkit with no account: how I used AI for trip budgets without letting it make things up`
```
Before every trip I check the same small things: what is this price in my currency, what time is it for them, can I afford it. Each answer is on a different site,
usually with an account or clutter. Wayvert puts them in one place with no signup.

Choices I'd defend:
- Keep conversions on the device. The browser's Intl API knows the time zone database, so daylight saving comes free. Only exchange rates need a server,
  from a chain of free sources with fallback; if all fail, the tool says so instead of inventing a number.
- Fence the AI. The destination comes from a curated list of 73, free text never reaches the prompt, the response must match a strict schema, and results are cached,
  rate limited and capped per day so a traffic burst can't become a bill.
- Label estimates. Every budget is per person per day, flights excluded. If the AI is down it falls back to a clearly marked regional average and never caches it.
- Pay for it honestly. Ads and affiliate links (eSIMs, bookings) are labelled as sponsored and sit beside results, never inside a calculation.

The hard bug class was time: days with 23 or 25 hours, meeting windows that cross midnight in one city but not another, half-hour zones.

Honest status: [X] visits so far, ad revenue [Y]. Visa data for 199 passports can go stale, so the tool tells people to check the official source.

Link: https://wayvert.mdxtora.com/?utm_source=indiehackers&utm_medium=social&utm_campaign=wayvert_story

Question: for a free tool funded by ads and affiliate links, what disclosure would make you trust the numbers?
```

### 4.6 Studio update (Mon 8 Feb)
**Title:** `Three small tools in two months: what I shipped, what the numbers say, and what I'm dropping`
Outline: table of the 3 products with real visits/users/revenue; which platform brought what (from the tracker); the one thing that worked best; the one thing I'm stopping;
the next 60 days. End with: "If you had to pick one of these three to double down on, which and why?"

---

## 5. How to publish a post

1. Log in, click **New Post** (or post inside a relevant **group**; groups often get more focused replies).
2. Paste the title and body. Use short paragraphs and bullets. Add one image or GIF if it helps (screenshot of the real product).
3. Add your product link once, near the end, with the UTM tag.
4. Read it on mobile preview. Publish at the scheduled time.
5. Stay online 3 to 4 hours. Reply to every comment.

---

## 6. Ready replies

| Comment | Reply |
|---|---|
| "How do you make money?" | `Faviqo is free. QRinst has a free plan and paid plans for more dynamic codes and API access. Wayvert shows ads and labelled affiliate links. Revenue so far: [real number or "not yet"].` |
| "Why not use [competitor]?" | `Fair question. [Competitor] is good at [X]. I built this because [specific gap, e.g. no upload / editable after print]. If [X] matters more to you, they're the better choice.` |
| Criticism of a bug | `Thanks, that's useful. I can reproduce [issue]. I'll fix it and reply here when it's live.` |
| "How did you get users?" | Give the honest channel breakdown from your tracker. |
| Vague praise | Thank them and ask one specific question. |

---

## 7. Checklist before each post
- [ ] Real numbers only; every `[...]` replaced.
- [ ] One honest limitation included.
- [ ] Link works; UTM tag present; mobile preview checked.
- [ ] I can stay online for 3 to 4 hours.
- [ ] Tracker row created (see `../LAUNCH_GUIDE.md` section 9).
