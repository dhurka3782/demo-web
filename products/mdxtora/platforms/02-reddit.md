# Reddit: complete kit (profile, warm-up, subreddits, schedule, full posts, comment templates)

Site: https://www.reddit.com  ·  Audience: niche communities  ·  Tone: a helpful person, not a company.
Rules vary per subreddit and change. **Read each sidebar and pinned post the day you post.** Replace every `[...]`.

---

## 1. Account and profile

| Field | What to enter |
|---|---|
| Username | A personal-sounding one, not a brand. Example: `yourname_builds`. |
| Display name | `[Your name]` |
| Avatar / banner | Photo or `logo-mark.png`. Keep it simple. |
| Bio (about 200 chars) | `Solo maker in Sri Lanka. Building small free web tools: Faviqo (icons and link previews), QRinst (editable QR codes), Wayvert (travel toolkit).` |
| Links | mdxtora.com only (add others after the first posts). |
| Profile visibility | Public, so moderators can see you are a real contributor. |

**Do not** post links from a brand-new account, do not use a second account, and do not ask for upvotes.

---

## 2. Warm-up (10 Dec to 20 Dec)

- Join 10 to 15 subreddits from the table in section 3.
- Each day at **19:00 to 21:00 SLT** (US morning), sort the sub by **New** and write **3 to 5 helpful comments** on questions you can truly answer. No links.
- Aim for comments that add something specific: a number, a step, a mistake to avoid.
- Keep a sheet: sub name, rule summary, self-promo policy, minimum age/karma, best day.
- Do not post your own link until you have a comment history in that sub and the sub allows it.

---

## 3. Subreddits per product (check each sidebar first)

| Product | Where to post | Where to comment only |
|---|---|---|
| Faviqo | r/SideProject, r/IMadeThis, r/web_design or r/webdev (educational, only if allowed) | r/webdev, r/nextjs, r/reactjs, r/web_design, r/SEO (answer favicon/preview questions) |
| QRinst | r/SideProject, r/SaaS, r/marketing (educational) | r/smallbusiness, r/restaurateur, r/Entrepreneur (answer QR questions) |
| Wayvert | r/SideProject | r/ShoeStringTravel, r/backpacking, r/solotravel, r/digitalnomad, r/travel (answer budget/currency/time questions) |

Rule of thumb: far more help than promotion (commonly cited as 90/10). Some subs ban all self-promotion; then comment only.

---

## 4. Posting schedule (Sri Lanka time; Mon to Thu, 19:00 = 8:30 AM US Eastern)

| Date | Time | Sub | Post |
|---|---|---|---|
| Thu 10 Dec to ongoing | 19:00 to 21:00 | Many | Daily comments (no links) |
| Mon 21 Dec | 19:00 | r/SideProject | Faviqo story (5.1). If your account does not meet the sub's requirements, move to Mon 11 Jan. |
| Wed 13 Jan | 19:00 | r/SideProject | QRinst story (5.3) |
| Wed 20 Jan | 19:00 | r/web_design or r/webdev | Faviqo educational (5.2), only if allowed |
| Thu 21 Jan | 19:00 | r/marketing | QRinst UTM guide (5.4), only if allowed |
| Thu 28 Jan | 19:00 | r/SideProject | Wayvert story (5.5) |

At least 2 weeks between posts in the same sub. One Reddit post per day at most.

---

## 5. Full posts

### 5.1 Faviqo, r/SideProject (Mon 21 Dec)
**Title:** `I built a favicon and link-preview toolkit that runs entirely in your browser (nothing is uploaded)`
```
The favicon routine on every new site annoyed me: sizes, ICO, manifest, head tags. Most generators wanted an upload, and some wanted an account.

Faviqo does it all in the page: favicon.ico, PNGs, Apple Touch and Android icons, a PWA kit, an OG image generator that exports every common share size,
and a checker that shows how a link looks on WhatsApp, Slack, X, LinkedIn and others. No account, no upload.

I'm the maker. Honest status: traffic is small so far ([X] visits). The OG checker needs a small server function because browsers can't fetch other sites;
everything else runs locally.

Link: https://faviqo.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject

Which favicon or link-preview check do you wish existed?
```

### 5.2 Faviqo, educational (Wed 20 Jan; r/web_design or r/webdev if allowed)
**Title:** `Why does my link preview look broken on WhatsApp or Slack? A debugging checklist`
```
If a shared link shows no image, the wrong image, or old text, it is almost always one of these:

1. og:image is a relative URL. It must be absolute (https://...).
2. The image is the wrong size or ratio. Use about 1200x630 (1.91:1) and keep important content away from the edges.
3. The file is too big or an odd format. Keep it small and use PNG or JPG.
4. Missing og:title or og:description, so the platform guesses.
5. The platform cached the old version. Re-scrape with the platform's debugger, or change the image URL.
6. The crawler is blocked (login wall, bot protection, robots rules).
7. Redirects: the crawler follows only a few; avoid chains.

I'm the maker of a free checker that previews a link the way several platforms show it, if you want to see what's missing: [link]
```
Only include the last line if the sub's rules allow a single self-link.

### 5.3 QRinst, r/SideProject (Wed 13 Jan)
**Title:** `I built a QR platform where printed codes stay editable (dynamic QR plus scan analytics)`
```
Problem: a printed QR code leads to a dead link the moment the page moves. Fix: every code is a short redirect, so the destination can change without reprinting.

QRinst: static codes are free and unlimited (12 types), dynamic codes are free for 3 active (6 types), with scan counts, a UTM builder and a scannability checker.
Paid plans add more codes and an API.

I'm the maker. What I'd like to know: what would make you trust a QR service with something you've already printed?

Link: https://qrinst.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject
```

### 5.4 QRinst, r/marketing (Thu 21 Jan, educational)
**Title:** `How to track a QR code campaign in Google Analytics with UTM parameters`
```
1. Decide one question: which poster, flyer or placement brought visits?
2. Build one URL per placement: yoursite.com/offer?utm_source=flyer&utm_medium=qr&utm_campaign=jan-sale&utm_content=door-hanger
3. Put that URL (or a redirect to it) in the QR code, one code per placement.
4. In Google Analytics, open Acquisition and filter by campaign, then compare sources/content.
5. Test the code on two phones before printing, in the real lighting and size.
6. Use a dynamic (redirect) code so you can correct the destination if you made a mistake.

Full write-up with examples: [link to your blog post]
```

### 5.5 Wayvert, r/SideProject (Thu 28 Jan)
**Title:** `I made a no-account travel toolkit: currency, time zones, visa lookup and an AI trip-budget estimate`
```
Planning a trip means a dozen small checks on different sites. Wayvert puts them in one place with no account: currency at live mid-market rates, units, a time zone
meeting finder (2 to 5 cities), a visa checker (199 passports), packing list, tipping guide, and an AI trip budget for 73 destinations.

Honest limits: budgets are estimates per person per day and exclude flights; visa info can change, so check the official source.
The site may show ads and labelled affiliate links. I'm the maker.

Link: https://wayvert.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject

What is missing that you'd use before a trip?
```

---

## 6. Comment templates (daily, no link at first)

**"My favicon isn't showing"**
```
Usually one of: (1) the file path in <link rel="icon"> is wrong or relative, (2) the browser cached the old icon (hard refresh, or open in a private window),
(3) no /favicon.ico fallback, (4) wrong size, 16/32/48 for the ICO and a 180x180 apple-touch-icon for iOS, (5) the file is a PNG renamed to .ico.
Check the Network tab: if /favicon.ico returns 404, that's it.
```

**"My QR code link broke after printing"**
```
Static codes can't be edited, the URL is in the pattern. If you still have the printed material, you can keep the URL alive by redirecting the old address to the new one.
For future prints, use a redirect-based (dynamic) code so you can change the destination. Also check contrast and minimum size (about 2 cm for close scanning) and test on two phones before printing.
```

**"How much should I budget for [place]?"**
```
Split it into stay, food, local transport and activities per person per day, then add 10 to 20 percent buffer and price flights separately.
For [place], a [budget/mid-range] traveller might plan roughly [range] per day, but check recent prices because they change by season.
```
(Give real ranges only if you know them; otherwise explain the method.)

**Adding a link (only after your own post exists and the sub allows it):**
`I keep a free tool for this here if it's useful: [link]. No signup.`

---

## 7. How to post, step by step

1. Check sidebar rules, flair, title rules and whether links are allowed.
2. Click **Create Post**, choose the right sub and flair. Prefer a **text post** with the link in the body unless the sub wants link posts.
3. Paste title and body. Re-read once.
4. Post at 19:00 SLT. Within 5 minutes, open it in a private window: if it's not visible, a filter removed it.
5. Reply to every comment for 3 to 4 hours. Add value; do not argue.
6. If removed: **do not repost.** Message the moderators politely and ask what to change.
7. Next day: reply to late comments, record views and UTM visits in the tracker.

---

## 8. Checklist
- [ ] Rules read today. Self-promo allowed here?
- [ ] Account meets age/karma requirements.
- [ ] "I built this" is stated; one limitation is stated.
- [ ] Link has UTM; only one link.
- [ ] No other Reddit post today; same sub not used in the last 2 weeks.
- [ ] Online for the next 3 to 4 hours.
