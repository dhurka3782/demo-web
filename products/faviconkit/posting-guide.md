# Posting guide: what, where, when, how

Times are **IST (India/Sri Lanka)**. Your audience (developers, designers, site owners) is mostly in the US and Europe, so the best slots are in the evening and night for you. Pick a US weekday: Tuesday, Wednesday or Thursday gives the best results. Avoid Friday night and weekends, except where noted.

Read `docs/growth-playbook.md` first for the Search Console and account steps. This file covers the posts themselves.

## The rules for every post

1. One link per post. Help first, link second.
2. Never paste the same text on two platforms. Rewrite each one.
3. Reply to every comment in the first 24 hours. Early replies decide whether a post grows.
4. Be honest: say you built it, say what it does and what it does not do. Never say "best" or "revolutionary".
5. Put UTM tags on links so you can see which post works: `?utm_source=reddit&utm_medium=post&utm_campaign=launch` (change `reddit` per platform). Check them in GA4, Acquisition.
6. Do not ask for upvotes, anywhere. Reddit and HN detect it and remove posts.
7. Never post from a brand new account. See the warm-up below.
8. Keep a log: date, platform, link, result. A simple notes file is enough.

## Master calendar (3 weeks)

| When | Platform | What |
|---|---|---|
| Week 1, daily 15 min | Reddit | Warm-up: helpful comments only, no links |
| Week 1 | All | Create accounts, profile photo, bio, no links yet |
| Week 2, daily 15 min | Reddit, X, LinkedIn | Keep commenting. Post 1 useful tip per day on X and LinkedIn, no product link |
| Week 3 Tue | dev.to + Hashnode | Article with canonical link |
| Week 3 Tue evening | LinkedIn | Build-story post |
| Week 3 Wed | Reddit r/webdev | Help-first post |
| Week 3 Wed | X | Thread |
| Week 3 Thu | Reddit r/SideProject | Show-off post |
| Week 3 Thu | Hacker News | Show HN |
| Week 4 Tue | Indie Hackers | Build story |
| Week 4 Tue to Thu | Product Hunt | Launch (only if you have prep done) |
| Week 4 | Instagram, YouTube Shorts | Short videos |
| Week 4+ | Directories | AlternativeTo, SaaSHub and so on |

Do not stack everything on one day. A staggered launch lets you fix problems found by the first group before the next group sees it.

---

## Reddit

### Before you post: warm-up (14 days)

- Create the account, verify the email, add an avatar and a short bio. No product link in the bio yet.
- Join r/webdev, r/SideProject, r/reactjs, r/nextjs, r/web_design, r/Frontend.
- Each day, leave 2 to 3 useful comments. Search each subreddit for: favicon, og image, link preview, apple touch icon, manifest. Answer real questions with real detail.
- Goal: about 50 comment karma and no removed comments before your first post.
- Read the rules sidebar and the pinned posts of every subreddit. Many have a self-promotion day. r/webdev has **Showoff Saturday**, which is the sanctioned place for projects.

### Post 1: r/webdev, help-first (Wednesday, 7:00 to 9:30 PM IST, which is 8:30 to 11 AM US Eastern)

Title:
`Why your favicon isn't updating (and the 9 causes I keep running into)`

Body:
```
I've been debugging favicon issues while building a generator, and almost every "my favicon won't update" case comes down to one of these:

1. The browser cached the old icon (favicons use a separate cache; try a private window)
2. The path is relative, so it works on / and breaks on /blog/post
3. The server returns index.html with a 200 for a missing icon (common in SPAs)
4. The link tag is added by JS, not in the HTML source
5. You replaced the file but kept the same URL
6. A PNG renamed to .ico
7. Google Search has its own rules (square, multiple of 48px, crawlable)
8. A CDN or service worker is serving the old file
9. localhost cached an icon from another project on the same port

Quick test: open the icon URL directly, check the response content-type, then check in an incognito window.

I wrote the full checklist with examples here if useful: <link>

Happy to answer questions about any of these.
```
If the subreddit bans links, post without the link and answer in comments.

After posting: stay on Reddit 3 hours. Reply to everyone. If someone finds a mistake, thank them and fix it.

### Post 2: r/SideProject (Thursday, 7:00 to 9:00 PM IST)

Title:
`I built a favicon + OG image generator that never uploads your files (feedback welcome)`

Body:
```
Most favicon generators upload your logo to a server. Mine runs fully in the browser (Canvas): no account, no watermark.

One logo gives you favicon.ico, SVG, Apple touch, PWA and maskable icons, plus the manifest and an HTML snippet. It also has an OG image generator and a meta tags generator.

Link: https://faviqo.mdxtora.com

What's the one thing that annoys you most when setting up favicons or OG images? I'd like to fix that next.
```
Add 2 screenshots. Text posts with images do better than bare links.

### Post 3 (optional, a week later): r/reactjs or r/nextjs
Only with a framework angle, for example "Favicon setup in Next.js App Router: what the file conventions do". Check the self-promotion rule first. If unsure, skip.

### Reddit do-not list
- No link shorteners.
- No posting in more than 2 subreddits in the same week.
- No deleting and reposting a removed post. Message the moderators politely instead.
- No arguing in comments. Thank, answer, move on.

---

## Hacker News (Show HN)

- **When:** Tuesday to Thursday, 6:30 to 8:30 PM IST (8 to 10 AM US Eastern). Do not post on the same day as Reddit r/SideProject if you cannot monitor both. Thursday works if you do Reddit on Wednesday.
- **Account:** create it a week earlier. Read a few Show HN threads and leave 2 to 3 thoughtful comments elsewhere first.
- **Post:** use the "submit" page. Title must start with `Show HN:`. Link to the site, and put your description as the first comment, not in the title.

Title:
`Show HN: Faviqo – favicon and OG image kit that runs entirely in your browser`

First comment (write it yourself right after submitting):
```
I got tired of favicon tools that upload my logo or ask me to sign up, so I built one where everything happens in Canvas. Nothing leaves your machine.

It generates favicon.ico, SVG, PNG, Apple touch, PWA and maskable icons from one image, plus the HTML and manifest. I also added an OG image generator that exports one design at each platform's size, and a meta tags generator.

Stack: Vite, React, TypeScript, no backend, static prerender. Image specs live in one data file with a source and verify date, because many size guides online are outdated.

What I'd like feedback on: is the maskable safe-zone preview clear? Does anything come out wrong on your platform?
```
- **After posting:** stay online 3 to 4 hours. Answer honestly, including criticism. Do not ask anyone to upvote or share the link; HN penalises that.
- If it gets no traction, do not repost within a week. You may repost once after a month with a real update.

---

## dev.to and Hashnode

- **When:** Tuesday, 7:00 to 9:00 PM IST. Evergreen content, so timing matters less.
- **What:** a trimmed, rewritten version of an existing guide. Best first article: "Favicon not showing? 9 causes and how to fix each". Add real code blocks.
- **Canonical URL:** in the post settings, set the canonical URL to your guide on faviqo.mdxtora.com. This gives you a backlink without a duplicate-content problem.
- **Structure:** hook (1 to 2 lines), the list, one code example, one closing line pointing to the tool.
- **Tags:** dev.to: `webdev`, `beginners`, `html`, `frontend`. Hashnode: `web-development`, `html`.
- **After:** reply to comments, and share the dev.to link on X and LinkedIn (not your own URL; the platform gives it more reach).

---

## LinkedIn

- **When:** Tuesday to Thursday, 8:00 to 10:00 AM IST (Indian and European professionals), or 7:00 PM IST for the US morning. Pick one and stay consistent.
- **Format:** text post with one image (the OG preview card or a before/after screenshot). Do **not** put the link in the post body; LinkedIn reduces reach for posts with links. Put the link in the **first comment**.
- **Length:** 800 to 1,200 characters, short lines, one idea.

Draft:
```
I spent weeks building a favicon generator that never uploads your logo.

Why: every tool I tried either asked for an account or sent my file to a server.

What I learned:
- 90% of "favicon not showing" bugs are caching or a wrong path
- Apple touch icons turn black if the PNG has transparency
- Android crops icons unless you design a "maskable" version with a safe zone
- Google Search wants a square icon in multiples of 48px

It now builds the whole icon set in your browser: ICO, SVG, Apple, PWA, plus the HTML.

Link in the first comment. What favicon problem has cost you the most time?
```
- **After:** reply to every comment within 2 hours. Comment on 5 other people's posts the same day.

---

## X (Twitter)

- **When:** Wednesday, 7:00 to 9:00 PM IST (US morning).
- **Format:** a thread of 5 to 7 posts. First post must stand alone and hook. Put the link only in the last post.

Draft:
```
1/ 9 reasons your favicon won't update (and how to check each one in 30 seconds) 🧵

2/ 1. Browser cache. Favicons have their own cache. Test in a private window.
3/ 2. Relative path. "icon.png" works on / and fails on /blog/post. Use "/icon.png".
4/ 3. Your server returns index.html with a 200 for the missing icon. Check content-type.
5/ 4. Same URL, new file. Browsers key the cache by URL. Add ?v=2.
6/ 5. Google Search needs a square icon, multiple of 48px, crawlable.
7/ Full checklist + a free favicon checker that runs in your browser: <link>
```
- Add one image (a clean screenshot of the checker or a code block).
- Reply to people who respond. Follow 10 relevant people (web developers, indie hackers) each day in week 2.

---

## Indie Hackers

- **When:** Tuesday, 7:00 to 9:00 PM IST.
- **Format:** a build story, not an ad. Title: `I built a browser-only favicon + OG image tool. Here's what I learned in X weeks.`
- **Include:** why you built it, what is different (no upload), one honest number (visits, first user, or the fact that you have none yet and what you tried), and a question to the readers.
- **After:** reply to every comment. Indie Hackers readers like honest, specific stories more than success claims.

---

## Product Hunt

Only launch when **all** of this is ready:
- 4 to 5 screenshots or a short demo GIF, one-line tagline (under 60 characters), a description, a maker comment.
- A profile that has been active for a few weeks (upvote and comment on other launches first).
- A plan to be online all day.

- **When:** launches reset at 12:01 AM Pacific, which is **1:31 PM IST**. Schedule it for a Tuesday, Wednesday or Thursday.
- **Tagline:** `Every favicon & app icon from one logo, in your browser`
- **Maker comment (post immediately):** why you built it, that nothing is uploaded, what you want feedback on.
- **Rule:** do not ask for upvotes publicly. Telling friends "I launched today, feedback welcome" is fine; mass vote requests get flagged.
- Expect a modest result. A first launch rarely tops the day; the value is the backlink and a few users.

---

## Instagram

Honest note: Instagram is a weak channel for developer tools. Your friends and family will not use a favicon generator. Use it only as a low-effort brand channel, and keep effort small.

- **What works:** 20 to 30 second screen-recording **Reels** or a 5-slide **carousel** with a clear tip. Examples: "5 favicon mistakes", "Why your logo looks black on iPhone", "Favicon sizes in 30 seconds".
- **When:** Tuesday to Thursday, 7:00 to 9:00 PM IST. Post a Reel 2 to 3 times a week for 4 weeks, then judge.
- **Links:** captions are not clickable. Put the link in the **bio** and say "link in bio" in the caption. Use a link-in-bio page only if you need more than one link.
- **Caption:** a hook, 2 to 3 lines, a question. 3 to 5 relevant hashtags: `#webdesign #webdevelopment #uidesign #frontend #seo`.
- **Do not:** post your product ad as a "status" and expect users. The WhatsApp/Insta status you already posted reached friends, which is why you saw no usage. The audience mismatch is the problem, not the tool.

### Reel script (25 seconds)
```
0-3s   Text on screen: "Your favicon looks blurry or black on iPhone?"
3-10s  Screen recording: upload logo to the generator
10-18s Show the result: preview in browser tab and Apple icon, highlight the solid background
18-25s Text: "Free, runs in your browser. Link in bio."
```

---

## WhatsApp and Telegram

- **Status:** skip. Low value for this audience, and repeating it spends goodwill.
- **Groups:** only post in **developer or designer groups** where you are already a member and sharing is allowed. Tamil developer communities, college alumni dev groups and freelancing groups fit. Message style: 2 lines of what it does, the link, a question ("does it work on your logo?"). Post once per group.
- **One-to-one:** message 5 developer or designer friends personally and ask them to try it on their own site and tell you what broke. Five honest reviews beat fifty status views.

---

## YouTube Shorts

- Repurpose the Instagram Reel as a Short (same video, no watermark from other apps).
- **Title:** `Fix blurry favicon in 20 seconds`. Include "favicon" in the title and description; YouTube is searchable.
- **When:** Tuesday to Thursday, 6:00 to 8:00 PM IST. Put the link in the description and the pinned comment.

---

## Directories (one-time, no timing)

Submit once, with the same short description and 4 screenshots:
- **AlternativeTo:** list as an alternative to RealFaviconGenerator and favicon.io. Be exact about differences (browser-only, no upload).
- **SaaSHub, Uneed, BetaList:** free listings.
- **Free developer tool lists:** search GitHub for "awesome favicon" and "awesome developer tools" lists and open a polite pull request if your tool fits.
- Check each directory's guidelines. Do not submit to link farms.

---

## After each post: the 24-hour routine

1. Reply to every comment.
2. After 24 hours, check GA4 for the UTM source, and Search Console for any new queries.
3. Write down what worked and what did not in your log.
4. Fix any bug or confusion people report **before** the next post.
5. Wait at least 48 hours before the next platform.

## What success looks like (be realistic)

- Week 3 to 4: a handful of comments, a few hundred visits, some feedback. That is a good start.
- Month 2 to 3: Search Console impressions begin to rise as the articles age.
- Treat revenue as a long-term result. At low traffic, ad income is small.
- If one post gets traction, write a follow-up article on the topic people asked about.
