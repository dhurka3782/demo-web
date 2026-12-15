# dev.to: complete kit (profile, article schedule, full first article, outlines, replies)

Site: https://dev.to  ·  Audience: developers  ·  Tone: tutorial first, product last.
Replace every `[...]`. Check the editor guide for current limits: https://dev.to/p/editor_guide

---

## 1. Account and profile

| Field | What to enter |
|---|---|
| Sign up | GitHub (easiest) or email. |
| Name / username | `[Your name]` / `yourname`. |
| Bio (short, about 200 chars) | `Solo developer in Sri Lanka building Faviqo, QRinst and Wayvert. I write about browser-only tools, QR redirects and honest build notes.` |
| Location | Batticaloa, Sri Lanka |
| Website | https://mdxtora.com |
| Currently learning / hacking on | `Browser-only tools and safe URL fetching` |
| Available for | `Website and web app projects` (optional) |
| Skills | `TypeScript, React, Next.js, Cloudflare, Supabase` (only real ones) |
| Follow tags | `webdev`, `javascript`, `nextjs`, `showdev`, `tutorial`, `beginners`, `seo`, `security` |

**Warm-up (8 to 14 Dec):** read and react to 10 articles and leave 3 useful comments.

---

## 2. Article schedule (Sri Lanka time; Tue to Thu, 19:00)

| Date | Product | Article | Tags |
|---|---|---|---|
| Tue 15 Dec | Faviqo | **Why your link preview is broken (and how to debug OG images)** (full text in 3) | webdev, seo, tutorial |
| Tue 22 Dec | Faviqo | **Favicons in 2026: what you actually need** | webdev, html, tutorial |
| Wed 6 Jan | QRinst | **How dynamic QR codes work: a redirect architecture explained** | architecture, webdev, tutorial |
| Thu 14 Jan | QRinst | **Track QR campaigns with UTM parameters in GA4** (canonical to your blog) | marketing, analytics, tutorial |
| Tue 26 Jan | Wayvert | **Time zone math for meetings: the bugs I hit** | javascript, webdev, tutorial |
| Tue 9 Feb | Faviqo | **Fetching user-supplied URLs safely: the checks I added to an OG checker** | security, webdev, cloudflare |
| Tue 16 Feb | Wayvert | **Using an LLM for a trip budget without letting it hallucinate** | ai, webdev |
| Tue 23 Feb | QRinst | **A bug that only existed in production: 503 NOT_CONFIGURED** | devops, webdev |

**Publishing rules:** max 4 tags; cover image about 1000x420; `canonical_url` to the same article on mdxtora.com/blog when it exists (keeps your site as the source);
mention your product only in the last section; no more than one product link per article.

---

## 3. Full article 1 (Tue 15 Dec)

Paste into the dev.to editor (Markdown). Replace `[...]`.

````markdown
---
title: Why your link preview is broken (and how to debug OG images)
published: true
description: A practical checklist for fixing missing or wrong link previews on WhatsApp, Slack, X and LinkedIn.
tags: webdev, seo, tutorial
cover_image: [URL of a 1000x420 image]
---

You paste a link into WhatsApp or Slack and the preview is missing, shows the wrong image, or displays text you changed last week.
This is almost always one of a few causes. Here is the checklist I use.

## How link previews work

When someone shares a URL, the platform's crawler fetches the page once and reads a few meta tags, mainly `og:title`, `og:description` and `og:image`
(Open Graph), plus `twitter:card` tags for X. The result is cached. You never see the crawler; you only see the card it builds.

## The minimum tags

```html
<meta property="og:title" content="Your page title" />
<meta property="og:description" content="One sentence that makes someone click." />
<meta property="og:image" content="https://example.com/og/cover.png" />
<meta property="og:url" content="https://example.com/page" />
<meta name="twitter:card" content="summary_large_image" />
```

## The seven things that usually go wrong

1. **A relative image URL.** `og:image` must be absolute and start with `https://`.
2. **Wrong size or ratio.** Use about 1200 x 630 px (1.91:1) and keep text away from the edges, because some apps crop.
3. **Heavy or odd image files.** Keep the file small (a few hundred KB) and use PNG or JPG.
4. **Missing title or description.** Platforms then guess, and often guess badly.
5. **A stale cache.** Platforms keep the old card. Use the platform's debugger to re-scrape, or change the image URL (for example add `?v=2`).
6. **The crawler cannot reach the page.** Login walls, bot protection and strict `robots` rules can block it.
7. **Redirect chains.** Crawlers follow only a few redirects; point meta tags at the final URL.

## How to debug in five minutes

1. View the page source and search for `og:`. Are the tags in the server-rendered HTML, not only added by JavaScript? Many crawlers do not run JavaScript.
2. Open the `og:image` URL in a private window. Does it load without cookies?
3. Check the image size and format.
4. Re-scrape with the platform's debugger tool.
5. Test on a real phone, in the app, not only in a desktop browser.

## Single-page apps need extra care

If your tags are added by client-side JavaScript, crawlers that do not execute scripts see an empty `<head>`. Prerender the page, render on the server, or serve the tags in the HTML.

## A tool for this

I built a free checker that previews a link the way Facebook, X, LinkedIn, WhatsApp, Slack and Discord show it, and tells you what to fix: [link with UTM].
Your link is sent to a small server function (browsers cannot fetch other sites); nothing else is uploaded.

What link-preview bug has cost you the most time? Tell me in the comments.
````

Before publishing: verify each claim against the platform's current docs, and test the code block.

---

## 4. Outlines for the other articles

**Favicons in 2026: what you actually need (22 Dec)**
Intro (why favicons still break) > the files that matter (`favicon.ico` 16/32/48, `apple-touch-icon` 180, 192/512 PWA, maskable) > the ICO format in a few lines
(header, directory entries, PNG data) > the head tags > checking in DevTools > common mistakes (PNG renamed to .ico, cache) > one-line tool mention.

**How dynamic QR codes work: a redirect architecture (6 Jan)**
Static vs dynamic > why a redirect > keeping the critical path tiny (single indexed lookup, respond first, record after, skip bots, no-store, fail safe) >
data retention (timestamp only, 60 days, totals forever) > limits in the database (trigger) > what I'd do differently > tool mention.

**Track QR campaigns with UTM parameters in GA4 (14 Jan)**
Use your blog post `track-qr-campaigns-with-utm` as the base, with canonical URL; add a worked example and a screenshot of the report.

**Time zone math for meetings (26 Jan)**
Why "add the offset" fails > absolute instants vs wall-clock > 23- and 25-hour days > half-hour zones (Sri Lanka UTC+5:30, Nepal +5:45) >
midnight-crossing windows > scoring slots by working hours > test cases > tool mention.

**Fetching user-supplied URLs safely (9 Feb)**
What SSRF is > the rules: only http/https on 80/443, refuse private/loopback/link-local, re-check on every redirect, max 5 redirects, 1.5 MB cap, 8 s timeout >
what's still missing (rate limit) > test ideas > link to the tool.

**Using an LLM for a trip budget without letting it hallucinate (16 Feb)**
Curated inputs > no free text in the prompt > strict schema validation > cache > rate limit and daily cap > labelled fallback that is never cached > honest labels in the UI.

**A bug that only existed in production (23 Feb)**
Short postmortem: API answered 503 NOT_CONFIGURED because three runtime variables were never set on the host > why local tests passed > how it was found >
what I changed (config check at startup, health check).

---

## 5. Ready replies

| Comment | Reply |
|---|---|
| "Great post!" | `Thanks! Which part was most useful, or what would you like me to cover next?` |
| "This is wrong because..." | `Good catch. I'll check and update the article if you're right. Thanks.` |
| "Why not use [library]?" | `[Library] is fine for [case]. I avoided it here because [reason, e.g. size or a single binary layout].` |
| Question about the tool | Short, honest answer, link once. |

---

## 6. Checklist
- [ ] The article teaches something even without the product.
- [ ] Code blocks tested; claims verified.
- [ ] Cover image, max 4 tags, canonical URL if the article exists on your site.
- [ ] One product mention, at the end, with a UTM link.
- [ ] I can reply to comments the same evening.
