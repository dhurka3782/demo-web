# MDXTORA Launch Guide: Reddit, Product Hunt, Indie Hackers, Hacker News, dev.to

Products: **QRinst**, **Faviqo**, **Wayvert** (all under mdxtora.com).
Each section: account setup, profile, how to post, rules, then ready post ideas per product.

> **Verify before you post.** Platform rules and subreddit rules change often. This guide is based on general practice
> plus web search. Re-read each site's current rules page (links in section 8) the day you post.
> Replace every `[X]` with a real number. **Never invent users, revenue or scan counts.**

---

## 0. Product cheat sheet (use these facts in every post)

| | **Faviqo** | **QRinst** | **Wayvert** |
|---|---|---|---|
| URL | https://faviqo.mdxtora.com | https://qrinst.mdxtora.com | https://wayvert.mdxtora.com |
| One-liner | Favicons, app icons and social-preview images, generated privately in your browser | QR codes you can still edit after printing, with scan analytics | Currency, time zones, units, visa and trip-budget tools for trip planning |
| Real hook | Runs 100% in browser, no upload, no account | Dynamic QR (free: 3 active), UTM builder, QR checker, API | No account, works offline, AI trip budget for 73 destinations, visa checker for 199 passports |
| Free tools | Favicon, text/emoji favicon, app icon, PWA kit, checker, OG image generator, meta tags generator, **OG image checker** | QR generator, UTM builder, QR checker | Currency, units, time zone finder, trip budget, visa, packing list, tipping |
| Paid | None | Pro $4.99, Developer $6, Dev Plus $10 per month | None (ads and labelled affiliate links) |
| Best audience | Web developers, indie makers, designers | Small businesses, marketers, developers (API) | Travellers, digital nomads |
| Blog post to link | `/blog/building-faviqo` | `/blog/building-qrinst`, `/blog/track-qr-campaigns-with-utm`, `/blog/qr-code-mistakes-to-avoid` | `/blog/building-wayvert`, `/blog/how-to-estimate-a-trip-budget` |
| Images ready | `out/social/posts/fav-01..08.png` | `out/social/posts/qr-*.png`, reels `qrinst.mp4`, `qrdev.mp4` | `out/social/posts/way-*.png`, reel `wayvert.mp4` |

**Honest limits to mention (builds trust):**
- Wayvert budgets are AI estimates, and visa info is a guide, not legal advice. Say "check the official source".
- QRinst competes with big names. Lead with editable codes, the QR checker and the free dynamic codes, not "best".
- Do not mention prices in Instagram posts (your own rule), but on Reddit/HN/PH, pricing questions are fine. Answer plainly.

**One consistent identity:** pick **one** name for the maker (MDXTORA or Whylo) and use it everywhere. Your Instagram plan already flags this conflict.
Use the same avatar (`video/public/logo-mark.png`) on every platform.

---

## 1. Calendar: what to post, when (all times are Sri Lanka time, SLT = UTC+5:30)

Today is **Tue 8 Dec 2026**. Dates below are a suggestion; shift them together if you slip. Always post on **Tue, Wed or Thu**
(best US attention). Avoid Fri to Sun for launches. Details of each time slot are in section 11, run sheets in section 12,
checklists in section 13, what to watch in section 14.

### Phase 0: Setup and warm-up (8 to 14 Dec)
| Date | SLT time | Task |
|---|---|---|
| Tue 8 Dec | Any | Create accounts: Reddit, Hacker News, Indie Hackers, dev.to, Product Hunt. Decide the maker name (MDXTORA or Whylo). |
| Wed 9 Dec | Any | Fill all profiles (section 7 bio). Create the 3 product pages on Indie Hackers. Join 10 to 15 subreddits and write down each sub's rules (section 9). |
| Thu 10 to Mon 14 Dec | 19:00 to 19:30 daily | 15 to 20 min: write 3 to 5 helpful Reddit comments, 2 Indie Hackers comments, 1 HN comment. **No links to your products.** |
| Same week | Daytime | Technical readiness (section 14): fix the privacy wording, add rate limits, test the OG checker on your own URLs, record the demo GIF/video. |

### Phase 1: Faviqo wave (15 to 22 Dec)
| Date | SLT time | Platform | Post |
|---|---|---|---|
| Tue 15 Dec | 19:00 | dev.to | Educational article: *Why your link preview is broken (and how to debug OG images)*. Product mention only at the end. |
| Wed 16 Dec | 19:30 | Indie Hackers | Build story: *Building a favicon tool that never uploads your logo*. |
| Thu 17 Dec | 19:00 | Hacker News | `Show HN: Faviqo – generate favicons and OG images entirely in your browser`, then the first comment immediately. |
| Mon 21 Dec | 19:00 | Reddit r/SideProject | Story post (section 2.4). **Only if your account meets that sub's age/karma rules; if not, move it to Mon 11 Jan.** |
| Tue 22 Dec | 19:00 | dev.to | Second article: *Favicons in 2026: the complete checklist*. |

### Holiday gap (23 Dec to 3 Jan): do not launch
US attention drops around Christmas and New Year. Use the time to: keep answering Reddit/IH questions (comments only),
prepare the Product Hunt assets (gallery, video, maker comment), write the QRinst and Wayvert articles, and keep the
Instagram plan running. Reply to anything still active from December.

### Phase 2: Product Hunt, Faviqo (Tue 5 Jan 2027)
| Date | SLT time | Task |
|---|---|---|
| Mon 4 Jan | Evening | Final check of the PH draft, links, maker comment saved in Notes. Sleep early. |
| Tue 5 Jan | **13:31** (scheduled live) | Launch goes live at 12:01 AM Pacific. Post the maker comment at 13:35. Reply until about 17:30, rest, then be online again about 20:00 to 02:00. |
| Wed 6 Jan | 13:30 | Read results. Thank people. Post a short "what I learned" on Indie Hackers (19:30). |

### Phase 3: QRinst wave (6 to 19 Jan)
| Date | SLT time | Platform | Post |
|---|---|---|---|
| Wed 6 Jan | 19:00 | dev.to | *How dynamic QR codes work: a redirect architecture explained* (canonical URL to your blog). |
| Thu 7 Jan | 19:30 | Indie Hackers | *Why I built a QR platform in a market full of QR generators*. |
| Mon 11 Jan | 19:00 | Reddit (fallback) | Faviqo r/SideProject if it was moved from December. |
| Tue 12 Jan | 19:00 | Hacker News | `Show HN: QR Checker – test a QR code's contrast, size and scannability before printing` |
| Wed 13 Jan | 19:00 | Reddit r/SideProject | QRinst story post. |
| Thu 14 Jan | 19:00 | dev.to | *Track QR campaigns with UTM parameters in GA4* (adapted from your blog). |
| Tue 19 Jan | **13:31** | Product Hunt | QRinst launch (same run sheet as Faviqo). |

### Phase 4: Wayvert wave (26 Jan to 4 Feb)
| Date | SLT time | Platform | Post |
|---|---|---|---|
| Tue 26 Jan | 19:00 | dev.to | *Building a travel toolkit that works without an account* |
| Wed 27 Jan | 19:30 | Indie Hackers | *I shipped a travel toolkit with no signup: monetization with ads and affiliate links, honestly* |
| Thu 28 Jan | 19:00 | Reddit r/SideProject | Wayvert story post. Travel subs: comments only. |
| Tue 2 Feb | **13:31** | Product Hunt | Wayvert launch. |
| Thu 4 Feb | 19:00 | Hacker News (optional) | Only if you have a technical angle, e.g. the time zone finder. |
| Mon 8 Feb | Evening | Review | Fill the tracker (section 9). Decide what to repeat and what to drop. |

**Weekly, always:** Reddit comments on 4 to 5 days (19:00), reply to every notification within a few hours, and keep the Instagram plan going
(7:30 PM SLT, `SOCIAL_PLAN.md`). Instagram and these platforms do not conflict.

> **US daylight saving:** from the second Sunday of March 2027, Pacific and Eastern times move forward one hour, so every US-based time
> in SLT becomes **one hour earlier** (for example Product Hunt 12:31 instead of 13:31). Recheck then.

---

## 1A. Master order (summary)

| Week | Do |
|---|---|
| 0 | Create all accounts (section 2 to 6). Fill profiles. Start reading and commenting. **No posts yet.** |
| 1 to 2 | Reddit: 10 to 15 minutes a day of real answers. Indie Hackers: join groups, comment. dev.to: publish article 1 (Faviqo story). |
| 3 | **Faviqo** wave: Reddit r/SideProject, Indie Hackers post, dev.to article, Show HN (weekday). |
| 4 | **QRinst** wave: same set of posts with QRinst angles. Product Hunt launch for Faviqo or QRinst. |
| 5 to 6 | **Wayvert** wave (travel subs by comment, Show HN optional, Product Hunt). |
| Every week | Reply to every comment within hours. Log results in the tracker (section 9). |

Rule of thumb: **one product per week, one post per platform, different days.** Never copy-paste the same text to two places.

---

## 2. Reddit

### 2.1 Sign up and warm up
1. Go to reddit.com, **Sign up** with email (use `hello@mdxtora.com` or a personal one), verify the email.
2. Pick a **real-sounding username** (not `mdxtora_official`; brand-only accounts get treated as spam). Example: `yourname_builds`.
3. Profile: avatar, one-line bio ("I build small web tools: Faviqo, QRinst, Wayvert"), turn on the profile so people can see you are real.
4. **Warm up 2 to 4 weeks**: join 10 to 15 subreddits, upvote, and write genuinely helpful comments. Many subs require minimum account age and karma. A commonly quoted target is about 14+ days and 50+ karma, but each sub sets its own.
5. Keep a spreadsheet of subs and their rules (section 9).

### 2.2 Before every post (checklist)
- [ ] Read the **sidebar rules** and **pinned posts**. Look for "self-promotion", "show off", "feedback" threads or special days.
- [ ] Search the sub for your own domain and tool type. Is the same thing posted weekly? Add something new.
- [ ] Your history: mostly helpful comments (aim for the 90/10 idea: far more help than promo).
- [ ] Say "I built this" in the post. Disclose, never pretend to be a neutral user.
- [ ] Link in the **body or first comment**, as the rules allow. Do not use link shorteners.
- [ ] Do not ask for upvotes. Do not use a second account. Do not post the same text in several subs.
- [ ] Be online for the first 2 hours to reply.

### 2.3 Where (check each sidebar first)

| Product | Subs to try | How |
|---|---|---|
| Faviqo | r/SideProject, r/IMadeThis, r/webdev (only on its showcase/self-promo thread if it has one), r/web_design, r/nextjs, r/reactjs | Story post or helpful comment |
| QRinst | r/SideProject, r/SaaS, r/Entrepreneur, r/smallbusiness (answer questions only), r/restaurateur (answer questions only), r/marketing | Story post, plus comments |
| Wayvert | r/SideProject; comments in r/ShoeStringTravel, r/backpacking, r/solotravel, r/digitalnomad, r/travel | Mostly comments, no direct promo where banned |

### 2.4 Post ideas

**Faviqo**
1. *r/SideProject*, title: `I built a favicon + social-preview toolkit that runs entirely in your browser (nothing uploaded)`
   Body: why you built it (small chore every launch checklist forgets), what it does (favicon.ico/PNG/Apple/Android, PWA kit, OG image sizes), the privacy angle (no upload, no account), link, and **ask a real question**: "Which icon/preview check do you wish existed?"
2. *r/webdev (if allowed) or r/web_design*, title: `Why does my link preview look broken on WhatsApp/Slack? A checklist (and a free checker)`
   Body: educational. Explain og:image size, caching, missing tags. Mention the OG Image Checker at the end.
3. *Comment template* for "my favicon isn't showing" questions: explain the real fix (path, cache, sizes, `<link>` tags). Add "if you want to check what's missing, a free checker is here: link" only if the sub allows it.

**QRinst**
1. *r/SideProject*, title: `I built a QR platform where printed codes stay editable (dynamic QR + UTM tracking)`
   Body: problem (printed QR leads to a dead link), how redirect-based codes work, what is free (static unlimited; 3 dynamic), a short note on stack only if asked. Ask: "What would make you trust a QR service with printed material?"
2. *r/smallbusiness / r/restaurateur*: **do not post**. Answer questions like "QR menu link broke". Explain dynamic vs static, contrast, minimum size, test before printing. Mention the free QR Checker only if relevant and allowed.
3. *r/marketing*: `How to track a QR code campaign in Google Analytics with UTM parameters` (link your blog post as the "full version").

**Wayvert**
1. *r/SideProject*, title: `I made a no-account travel toolkit: currency, time zones, visa lookup and an AI trip-budget estimator`
   Body: what is real (data sources, 73 destinations, 199 passports), the honest limit (estimates, check official sources), and ask what's missing.
2. *Travel subs*: **comments only**, e.g. when someone asks "how much should I budget for X?", give a real answer first, then "I also keep a rough estimator at wayvert.mdxtora.com/budget if useful" only where self-links are allowed.

---

### 2.5 When to post each Reddit post (Sri Lanka time)

All Reddit posts go out **Mon to Thu at 19:00 SLT** (8:30 AM US Eastern). One Reddit post per day, and at least 2 weeks between posts in the same sub.

| Post | Date | SLT time |
|---|---|---|
| Faviqo, r/SideProject ("I built a favicon + social-preview toolkit...") | Mon 21 Dec | 19:00 |
| Faviqo, r/web_design or r/webdev ("Why does my link preview look broken...") | Wed 20 Jan | 19:00 |
| QRinst, r/SideProject ("printed codes stay editable") | Wed 13 Jan | 19:00 |
| QRinst, r/marketing (UTM tracking) | Thu 21 Jan | 19:00 |
| Wayvert, r/SideProject ("no-account travel toolkit") | Thu 28 Jan | 19:00 |

**Comment templates** (favicon not showing, QR menu broke, trip budget): no fixed date.
- **When:** every day from 10 Dec, 19:00 to 21:00 SLT, when US readers are active.
- **How:** sort the sub by **New** and answer within 1 to 2 hours of the question being posted. 3 to 5 comments a day, spread over different subs.
- **Links:** for the first 1 to 2 weeks give real answers with **no link**. Add a link only after that product's own post is out and only if the sub allows it. Travel subs: no Wayvert link before 28 Jan.

**Before each post:** re-read that sub's sidebar and pinned post the same day. If the account does not meet the sub's age or karma rule, move the Faviqo r/SideProject post to Mon 11 Jan and leave the rest as they are. Stay online for 3 to 4 hours after posting and reply to every comment.

---

## 3. Product Hunt

### 3.1 Sign up and prepare
1. producthunt.com, **Sign up** with Google/X/email. Complete the profile: photo, headline, links. Use your real name.
2. **Be active for 1 to 2 weeks first**: upvote and comment on other launches. Ask no one to upvote; ask for feedback.
3. Optional: find a hunter (someone who posts for you). Not required; you can self-submit.
4. Do **one product per launch**. Space launches by weeks.

### 3.2 Launch assets (prepare a few days before)
- **Name**: Faviqo / QRinst / Wayvert
- **Tagline** (about 60 chars): see the table below
- **Description** (about 260 chars)
- **Thumbnail** (square logo), **gallery** (3 to 6 images/GIF, 1270x760 is commonly used) and optional **video** (use your reels)
- **Topics**: pick 2 to 3 relevant ones
- **Maker comment**: a short story, posted right after launch
- **Links**: product URL (no pricing wall before first value)

| Product | Tagline idea | Description idea |
|---|---|---|
| Faviqo | `Favicons and link previews, made privately in your browser` | `Turn one logo into every favicon, app icon and social-share image you need. Check how your link looks on WhatsApp, Slack and X. Free, no account, nothing is uploaded.` |
| QRinst | `QR codes you can still edit after you print them` | `Create dynamic QR codes with scan analytics, UTM links and a scannability checker. Free static codes, 3 free dynamic codes, and an API for developers.` |
| Wayvert | `Currency, time zones and trip budgets. No signup.` | `Convert currency, line up time zones, check visas for 199 passports and estimate a trip budget for 73 destinations. Free, no account.` |

### 3.3 Launch day
1. Schedule the launch to go live at **12:01 AM Pacific Time** (Product Hunt's day resets then). From Nov to early Mar (Pacific Standard Time, UTC-8) that is **1:31 PM Sri Lanka time**; after US daylight saving starts in March it is 12:31 PM. Check the current reset time on the site.
2. Post the **maker comment** immediately (story, why you built it, one honest limitation, a question).
3. Share the link with people you actually know, with the line "feedback welcome". **Do not ask for upvotes** or use vote groups (they are against the rules and get demoted).
4. Reply to every comment all day. Stay online.
5. Next day: post a thank-you / learnings thread on Indie Hackers.

**Maker comment template**
```
Hi PH, I'm [name], a solo maker from Batticaloa, Sri Lanka.
I built [Product] because [specific annoying problem].
What it does today: [3 bullets].
What it doesn't do yet: [1 honest limit].
I'd love to hear: [one specific question].
```

Best candidates: **Faviqo** (clean story, free, privacy) first, **QRinst** second. Wayvert later (more crowded, needs polish on accuracy claims).

---

## 4. Indie Hackers

### 4.1 Sign up and set up
1. indiehackers.com, **Sign up** (email/GitHub/Google). Fill profile: photo, bio, location, links.
2. **Create a Product page** for each: name, tagline, description, website, revenue (leave blank if none, never guess).
3. Join groups related to your topic (check which exist: e.g. side projects, developer tools, SEO, marketing).
4. Spend the first week **commenting** on other founders' posts with real advice.

### 4.2 What works
Founders respond to **honest build stories with numbers**: what you tried, what failed, what you learned. Pure link drops get ignored.

### 4.3 Post ideas
**Faviqo**: `Building a favicon tool that never uploads your logo: what I learned about privacy-first tools`
Outline: why, decision to process in browser, what broke, `[X]` visitors in the first `[Y]` days, what you'd do differently, ask "Would you trust a tool that doesn't need your files?"

**QRinst**: `Why I built a QR platform in a market full of QR generators`
Outline: the gap (editable printed codes, UTM tracking), tech/cost choices, free vs paid, what you got wrong, ask for pricing feedback.

**Wayvert**: `I shipped a travel toolkit with no signup. Here's how I think about monetization (ads + affiliate links) honestly`
Outline: AdSense and labelled affiliate links, why no account, trade-offs, ask the community.

**Studio post (all three)**: `Solo studio from Sri Lanka, 3 free tools shipped. Here's the plan for the next 90 days`.

Also post **milestones** as you hit them (first user, first 100 visits, first paid plan).

---

## 5. Hacker News ("Show HN")

### 5.1 Sign up
1. news.ycombinator.com, **create account** (just username + password). Use the same maker name.
2. Spend a few days **reading and commenting thoughtfully**. Karma is useful but not strictly required for Show HN.
3. Read the **Show HN rules** (linked in section 8). Key points as generally stated: it must be something people can **try** (not just a landing page or a waitlist), no signup barrier if possible, **no marketing language**, no asking for upvotes.

### 5.2 How to post
1. Click **submit**. Title format: `Show HN: <plain description of what it is>`
2. URL: the tool itself (not a blog). Add a **first comment** with the story and details.
3. Tue to Thu, US morning (about 8 to 10 AM Eastern) usually works best. In winter that is **6:30 to 8:30 PM Sri Lanka time**; post at about 7:00 PM SLT.
4. Stay online for hours to answer technical questions honestly. Criticism is normal; reply calmly.
5. Never ask friends to upvote. Do not repost the same thing again and again.

### 5.3 Best fit
- **Faviqo**: strongest Show HN candidate (free, no signup, privacy, technical audience).
- **QRinst**: ok if you point to the **free QR generator or QR Checker** (no signup) and explain the redirect architecture.
- **Wayvert**: weaker fit; maybe the tools that run offline (time zone finder, currency).

### 5.4 Title and first comment ideas
- `Show HN: Faviqo – generate favicons and OG images entirely in your browser`
- `Show HN: QR Checker – test a QR code's contrast, size and scannability before printing`
- `Show HN: Wayvert – offline-friendly travel toolkit (currency, time zones, visa lookup)`

**First comment template**
```
Hi HN, I'm [name]. I built this because [real reason].
How it works: [2 to 4 technical sentences, e.g. canvas/ICO encoding in the browser, no server upload].
Stack: [Next.js, Supabase, etc.]
Known limitations: [honest list].
Happy to answer anything, and I'd like feedback on [specific thing].
```

---

## 6. dev.to

### 6.1 Sign up and set up
1. dev.to, **Sign up** (GitHub is easiest). Complete profile: photo, bio, website, skills.
2. Follow tags: `webdev`, `javascript`, `nextjs`, `showdev`, `tutorial`, `beginners`.
3. Read and react to a few posts first.

### 6.2 How to publish
1. **Create Post**, write in Markdown. Add a **cover image** (about 1000x420).
2. Use up to **4 tags**; `showdev` is for "here is what I built".
3. In the post settings, set the **canonical URL** to your article on mdxtora.com, if the same article exists there. This credits your site for search.
4. Publish, then share on Reddit/Indie Hackers only where allowed. Reply to comments.
5. Aim for **useful tutorials**, not ads. Put the product mention in the last section.

### 6.3 Article ideas
| Product | Article title | Outline |
|---|---|---|
| Faviqo | `Favicons in 2026: the complete checklist (ICO, PNG, Apple Touch, PWA, maskable)` | What each file is for, sizes, the `<link>` tags, common mistakes, end: free generator and checker |
| Faviqo | `Why your link preview is broken (and how to debug OG images)` | og:image rules, sizes per platform, cache, tools. Tag: `webdev`, `seo` |
| Faviqo | `Show DEV: I built a favicon tool that never uploads your logo` | Canvas processing, ZIP in browser, what you learned. Tag: `showdev` |
| QRinst | `How dynamic QR codes work: a redirect architecture explained` | Static vs dynamic, redirect service, bot filtering, scan analytics. Tag: `architecture` |
| QRinst | `Track QR campaigns with UTM parameters in GA4` | Step-by-step, from your existing blog post, with canonical URL |
| QRinst | `A QR API for developers: generate and track codes from code` | Examples for the Developer plan (only publish when docs are ready) |
| Wayvert | `Building a travel toolkit that works without an account` | Local storage, offline, data sources, rate caching. Tag: `showdev` |
| Wayvert | `Time zone math for meetings: the bugs I hit (DST, half-hour zones)` | Sri Lanka is UTC+5:30; real examples. Tag: `javascript` |

Your existing blog posts (`building-faviqo`, `building-qrinst`, `building-wayvert`, `track-qr-campaigns-with-utm`) can be adapted. Use the canonical URL so you do not hurt the AdSense "original content" work in `ADSENSE_ACTION_PLAN.md`.

---

## 7. Reusable text blocks

**Short bio (all platforms)**
`Solo maker from Batticaloa, Sri Lanka. I build small, free web tools: Faviqo (icons and link previews), QRinst (editable QR codes) and Wayvert (travel toolkit).`

**Honest origin line**
`I got tired of [specific chore], so I built [product].`

**Reply to criticism**
`Fair point, thanks. [Acknowledge]. I'll look at [specific fix]. If you have an example URL, I'd like to test it.`

**Reply to "How do you make money?"**
`Faviqo is free. QRinst has a free plan and paid plans for more dynamic codes and API access. Wayvert shows ads and labelled affiliate links.`

---

## 8. Official rules and help (check before posting)

- Reddit self-promotion overview: https://redship.io/blog/reddit-self-promotion-rules-2026
- Reddit Marketing Guide: https://www.teract.ai/resources/reddit-subreddit-marketing-2026
- Product Hunt: https://www.producthunt.com (see "How to launch" / Help in the footer)
- Hacker News guidelines: https://news.ycombinator.com/newsguidelines.html
- Show HN rules: https://news.ycombinator.com/showhn.html
- Indie Hackers: https://www.indiehackers.com (read community guidelines)
- dev.to editor guide: https://dev.to/p/editor_guide
- Indie Hackers threads on subreddits that allow promotion:
  https://www.indiehackers.com/post/what-subreddits-have-you-found-that-actually-allow-and-encourage-self-promotion-864d4da1cd
  https://www.indiehackers.com/post/list-of-subreddits-and-their-self-promotion-days-weeks-72c1129428

---

## 9. Tracker (copy to a spreadsheet)

| Date | Platform | Place (sub/group/tag) | Product | Post link | Rules checked? | Upvotes | Comments | Visits (from analytics) | Notes / lesson |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | |

Measure with UTM links, for example:
`https://faviqo.mdxtora.com/?utm_source=reddit&utm_medium=social&utm_campaign=sideproject_launch`
Use `utm_source=` `reddit` / `producthunt` / `indiehackers` / `hackernews` / `devto`.
(Your own **QRinst UTM Builder** works for this.)

---

## 10. Do and don't summary

**Do**: help first, disclose you are the maker, link to a working free thing, answer every comment, show real numbers, admit limits, space out launches.
**Don't**: ask for upvotes, use multiple accounts, paste the same post everywhere, post links on day-one accounts, claim fake users or revenue, pitch prices in help threads, argue with critics.

---

## 11. Best days and times per platform (Sri Lanka time, winter)

Why these hours: your audience is mostly in the US and Europe. You post when they wake up. These are common patterns, not guarantees;
after 2 or 3 posts compare your own results in the tracker.

| Platform | Best days | Post at (SLT) | US equivalent | Why |
|---|---|---|---|---|
| Reddit | Tue to Thu (Mon ok) | 18:30 to 20:30 | 8 to 10 AM ET | Morning scroll, posts have a full day to build up. |
| Hacker News | Tue to Thu | 18:30 to 20:30 (post about 19:00) | 8 to 10 AM ET | Front page competition is lower than midday; you can reply while awake. |
| Indie Hackers | Tue to Thu | 19:00 to 21:30 | 8:30 to 11 AM ET | Same morning window. |
| dev.to | Tue to Thu | 18:30 to 21:30 | 8 to 11 AM ET | Developers read at the start of the work day. |
| Product Hunt | Tue to Thu (avoid Fri to Sun) | **Live at 13:31**, be online 13:31 to 17:30 and 20:00 to 02:00 | 12:01 AM PT start | The day runs 24 hours from the reset; your first hours decide early rank. |
| Instagram (your existing plan) | Daily | 19:30, and 12:30 for reels | Local audience | See `SOCIAL_PLAN.md`. |

Rules of thumb:
- One platform post per day maximum. Spread over days so you can reply properly.
- Never post when you cannot stay online for the next 3 to 4 hours.
- Avoid public holidays in the US (Thanksgiving, 25 Dec, 1 Jan) and the week after Christmas.
- Do not launch on Product Hunt the same week as your Show HN for the same product. Keep at least 2 weeks apart.

---

## 12. Run sheets (what to do hour by hour)

### 12.1 Show HN day (example: Thu 17 Dec, SLT)
| Time | Do |
|---|---|
| 17:30 | Final test: open the site in a private window on phone and desktop. Check the tool works with no login. Check analytics and error logs are open. |
| 18:45 | Re-read the title: plain, no hype, no emojis, no "best" or "revolutionary". Copy the first comment into a note. |
| 19:00 | Submit: title + URL. **Within 2 to 3 minutes** post your first comment (story, how it works, limits, a question). |
| 19:00 to 23:00 | Refresh comments every 10 to 15 minutes. Answer every question honestly, including negative ones. Fix bugs people report and say "fixed, thanks". |
| 23:00 to 01:00 | Keep replying; check for crashes or abuse. |
| Next day | Reply to late comments. Write down lessons in the tracker. |
Do not ask anyone to upvote, do not delete and repost if it sinks, do not argue.

### 12.2 Product Hunt day (example: Tue 5 Jan, SLT)
| Time | Do |
|---|---|
| Day before | Gallery, tagline, description, topics, video ready. Maker comment saved. Launch scheduled for 12:01 AM PT. |
| 13:31 | Launch goes live. Open the page and check images and links. |
| 13:35 | Post the maker comment. |
| 13:45 to 17:30 | Reply to each comment quickly. Share the link with people who know you, with "I'd love feedback" (never "please upvote"). |
| 17:30 to 20:00 | Break and sleep if you can. |
| 20:00 to 02:00 | US morning: the busiest time. Reply, fix bugs. |
| Next day 13:30 | Final rank is announced. Thank everyone. Post your learnings on Indie Hackers. |

### 12.3 Reddit post day
| Time | Do |
|---|---|
| Before | Re-read the sub rules and the pinned post. Check flair requirements, title rules and whether links in the body are allowed. |
| 19:00 | Post. Write as a person ("I built...") not as a company. |
| +5 min | Open the post in a private window (logged out). If it shows as removed or does not appear, a filter or mod removed it. |
| +5 min to +3 h | Reply to every comment. Add value, do not defend. |
| If removed | Do **not** repost. Message the mods politely and ask what to change. |
| Next day | Reply to late comments and check traffic from UTM links. |

### 12.4 Indie Hackers or dev.to post day
| Time | Do |
|---|---|
| 19:00 | Publish. dev.to: check cover image, tags (max 4), canonical URL, code blocks render. |
| +1 h | Check for typos on mobile. Reply to the first comments. |
| +3 h | Reply again. Do not share it on Reddit unless that sub allows it. |
| Next day | Answer new comments. Note views, reactions and visits to the tracker. |

---

## 13. Checklists for every single post

**Before (24 hours)**
- [ ] Product link works on mobile and desktop, in a private window, with no login for the free tool.
- [ ] Link has a UTM tag for this platform (section 9).
- [ ] Your own link preview looks right (test it with Faviqo's OG Image Checker, which is also a good demo).
- [ ] Title is plain and specific. No clickbait, no ALL CAPS, no price in the title.
- [ ] Post says clearly that **you** built it.
- [ ] One honest limitation is stated.
- [ ] Images/GIF are compressed and show the real product (no mock-ups that differ from the product).
- [ ] Rules read again today (sub sidebar, Show HN rules, PH guidelines).
- [ ] Calendar is clear for the next 4 hours.

**During (first 3 hours)**
- [ ] Reply to every comment, including criticism, politely and with facts.
- [ ] Watch errors, slow pages and API usage (section 14).
- [ ] Write down real questions people ask; they are your next article ideas.
- [ ] Do not edit the post into a pitch. Do not ask for votes.

**After (24 to 72 hours)**
- [ ] Fill the tracker (views, comments, visits, signups).
- [ ] Turn repeated questions into a FAQ or blog post.
- [ ] Fix the top bug or confusion people reported and say so in the thread.
- [ ] Thank people publicly.
- [ ] Decide: repeat (what worked), improve (what didn't), stop (what hurt).

---

## 14. What to watch (technical and trust)

Do these **before the first launch** (week of 8 Dec).

1. **Traffic spikes.** `mdxtora.com` is a static export, so it handles load well. The subdomain apps are different: check Supabase, Cloudflare and any
   server-function limits for QRinst and Faviqo, and caching for Wayvert.
2. **Wayvert AI trip budget costs money.** A spike can run up AI-provider cost. Set a **daily cap or rate limit** per IP, and keep a quick way to switch it off.
3. **Faviqo OG Image Checker fetches URLs that users type.** HN visitors will try `localhost`, private IPs and redirects. Your blog says the Worker already
   blocks private/loopback/link-local addresses, re-checks every redirect and limits size and time. **Still open: the per-IP rate limit is not bound on the live Worker.** Fix that before the Show HN.
4. **QRinst abuse.** Dynamic redirects can be misused (phishing, spam). Check you have rate limits, Turnstile on sign-up and a way to disable a code. Reply fast if someone reports abuse.
5. **Privacy wording must match reality.** `ADSENSE_ACTION_PLAN.md` says the mdxtora.com privacy page claims ads that are not rendered. Fix it first; critics read it.
6. **Analytics undercount.** Google Analytics runs only after consent, so real visits are higher than GA shows. Use UTM links plus Cloudflare analytics or server logs.
7. **Pricing clarity.** QRinst: Free, Pro $4.99, Developer $6, Dev Plus $10 per month. Make the pricing page match what you say in comments.
8. **Honest claims.** Wayvert budgets are AI estimates; visa data may be outdated. Put "check official sources" next to those tools.
9. **Support.** `hello@mdxtora.com` must work. Reply to emails the same day during launch week.
10. **Account safety.** Use a password manager and 2-step verification on Reddit, Product Hunt, HN and dev.to. Do not use a VPN or shared IP for many accounts.
11. **Do not do:** buy upvotes, vote groups, fake testimonials, fake download counts, or comments from alt accounts. These get you banned and ruin the product's name.
12. **If something goes wrong** (site down, bug, harsh thread): reply calmly, say what you are doing, fix, and post a short update. People remember how you handled it.
