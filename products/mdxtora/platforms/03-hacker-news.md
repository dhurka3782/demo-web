# Hacker News: complete kit (profile, Show HN, schedule, full posts, replies)

Site: https://news.ycombinator.com  ·  Audience: technical, sceptical, direct  ·  Tone: plain, factual, no marketing words.
Read the current guidelines first: https://news.ycombinator.com/newsguidelines.html and https://news.ycombinator.com/showhn.html
Replace every `[...]`.

---

## 1. Account and profile

| Field | What to enter |
|---|---|
| Sign up | `news.ycombinator.com/login` > create account (username and password). |
| Username | Short and personal, e.g. `yourname`. Not a brand. |
| About (public) | `Solo developer in Batticaloa, Sri Lanka. I build small web tools at MDXTORA: Faviqo (icons and link previews), QRinst (editable QR codes), Wayvert (travel toolkit). Notes at mdxtora.com/blog.` |
| Email (private field) | Your contact email. It is not shown publicly. |

**Warm-up (10 to 16 Dec):** read the front page, leave 3 to 5 thoughtful comments on posts you understand (technical details, a correction, a useful link). No self-promotion.

---

## 2. Show HN rules in short (verify on the official page)

- It must be something people can **try**: a working tool, not just a landing page or a waitlist. Avoid sign-up walls.
- Title starts with `Show HN:` and describes **what it is**, plainly.
- No hype, no emojis, no ALL CAPS, no "best/revolutionary".
- Don't ask for upvotes or share the link to get votes. Don't use extra accounts.
- Be present to answer questions. Criticism is normal.
- Don't repost the same thing repeatedly.

---

## 3. Schedule (Sri Lanka time; Tue to Thu, 19:00 = 8:30 AM US Eastern in winter)

| Date | Time | Post |
|---|---|---|
| Thu 10 Dec to Wed 16 Dec | Evening | Warm-up comments |
| **Thu 17 Dec** | **19:00** | **Show HN: Faviqo** (4.1) |
| **Tue 12 Jan** | **19:00** | **Show HN: QR Checker (QRinst)** (4.2) |
| Thu 4 Feb | 19:00 | **Show HN: Wayvert time zone finder**, optional (4.3), only if you have a good technical angle |

Keep at least two weeks between Show HN posts and don't launch Product Hunt in the same week for the same product.

---

## 4. Full posts

### 4.1 Faviqo (Thu 17 Dec)
**Title:** `Show HN: Faviqo – generate favicons and OG images entirely in your browser`
**URL:** `https://faviqo.mdxtora.com/`

**First comment (post within 2 to 3 minutes of submitting):**
```
Hi HN, I'm [name]. I kept doing the same chore on every new site: resize a logo into many sizes, build an ICO, write the manifest and the head tags.

Faviqo does it in the browser. There is no backend for the main tool: Canvas API for resampling, a hand-written ICO encoder (header, directory entries,
PNG data) and JSZip for the download. Uploaded SVGs are sanitised (scripts, foreignObject, event handlers, external links) and the page has a strict CSP.

It also has an OG image generator, a meta tag generator, and an OG checker that previews a link the way Facebook, X, LinkedIn, WhatsApp, Slack and Discord would.
The checker is the one thing that needs a server (a Cloudflare Worker), since a browser can't fetch other sites. It accepts only http(s) on ports 80 and 443,
blocks private, loopback and link-local addresses (re-checked on every redirect), follows at most 5 redirects, reads at most 1.5 MB and times out at 8 seconds.

Known issues: [rate limit status, update before posting]; the app uses createRoot instead of hydrating the prerendered page (Lighthouse performance 89 on the
checker page); prerendering needs a browser at build time.

Stack: [React, Vite, Cloudflare Workers, Playwright]. Happy to talk about the ICO format or the URL-fetching safeguards.
```

### 4.2 QRinst QR Checker (Tue 12 Jan)
**Title:** `Show HN: QR Checker – test a QR code's contrast, size and scannability before printing`
**URL:** `https://qrinst.mdxtora.com/tools/qr-checker`

**First comment:**
```
Hi HN, I'm [name]. I build QRinst, a QR platform where printed codes stay editable (every code is a short redirect). This is the free checker; it needs no account.

I built it because styled QR codes often fail in one decoder and not another. I tested every style in two decoders and found that some shapes (dots, diamonds, stars)
decode in one library but not the other, and that an inverted palette, low contrast and the ring shape fail in a common decoder.

Limits: [libraries used]. Passing here doesn't guarantee every phone camera will scan it, so test on real devices before a big print run.
Feedback I'd value: QR designs you've seen fail in the real world, and the contrast/size thresholds you'd expect.
```

### 4.3 Wayvert time zone finder (optional, Thu 4 Feb)
**Title:** `Show HN: Meeting time finder that handles DST and half-hour time zones`
**URL:** `https://wayvert.mdxtora.com/time`

**First comment:**
```
Hi HN, I'm [name]. A meeting finder sounds simple until a day has 23 or 25 hours.

Wayvert stores the chosen moment as an absolute instant and does day math on wall-clock time, so the slider never reinterprets a time when you change the reference city.
Each half-hour slot is scored by how many cities are outside working hours, so the suggestion is the fairest one, not the first that fits. It uses the browser's Intl API,
so no server is involved for this tool.

Known gaps: [e.g. working hours are fixed at 9 to 17; no calendar export]. I'd love test cases that break it (DST transition days, Lord Howe, Nepal, midnight-crossing windows).
```

---

## 5. Launch-day run sheet

| Time (SLT) | Do |
|---|---|
| 17:30 | Open the URL in a private window, on phone and desktop. Free tool works with no login. Error logs and analytics open. |
| 18:45 | Re-read title and first comment. Remove adjectives. |
| 19:00 | Submit (title + URL). Immediately post the first comment. |
| 19:00 to 23:00 | Refresh every 10 to 15 minutes. Answer every question honestly. Fix reported bugs and say "fixed, thanks". |
| 23:00 to 01:00 | Keep replying; watch for crashes and abuse. |
| Next day | Reply to late comments. Fill the tracker. |

If it does not take off: do **not** delete and repost, and do not ask friends to upvote. Learn from the comments.

---

## 6. Ready replies for common HN comments

| Comment | Reply |
|---|---|
| "Is this open source?" | State the truth: `[Yes, repo link / No, but I may open parts later.]` |
| "Why not just use [X] / a CLI?" | `[X] is great for [case]. This is for people who want [no install / a quick browser step]. If you already use [X], you probably don't need it.` |
| "How do I know nothing is uploaded?" | `Open the Network tab while you use it: you'll see no requests with your file. The only network call is the OG checker, which sends the URL you type.` |
| "What stops abuse of the URL checker?" | List the real limits (ports, private IPs, redirects, size, timeout, rate limit). Do not claim more than exists. |
| "How do you make money?" | `Faviqo is free. [Honest answer]. I build it as a portfolio and for the studio's website work.` |
| Harsh criticism | `Fair point. [Acknowledge]. I'll look into [specific fix].` Never argue. |

---

## 7. Checklist
- [ ] Tool works without signup; no paywall in front of the first use.
- [ ] Title is plain and starts with `Show HN:`; no hype words.
- [ ] First comment ready, with honest limits and stack.
- [ ] No one is asked to vote.
- [ ] I can stay online for 4+ hours.
- [ ] Per-IP rate limit on the OG checker is bound (before the Faviqo post).
