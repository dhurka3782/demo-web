# QRinst launch posts — free listing platforms

Copy, paste, adjust. Every link carries a `utm_source` so you can see in analytics which post worked.
Base: `https://qrinst.mdxtora.com/?utm_source=<platform>&utm_medium=post&utm_campaign=launch`

## Before you post (10 min)

1. Turn on **Cloudflare Web Analytics** (Cloudflare dashboard → Web Analytics → your Pages site). One toggle, no code. Without it you can't see who visits.
2. Post as yourself ("I built this"), not as a brand. People help a person, they ignore an ad.
3. Stay online for 2 hours after posting and reply to every comment.
4. Never ask for upvotes. Ask for feedback.
5. Read each subreddit's self-promotion rules first. Several only allow it on specific days or threads.

---

## 1. Product Hunt

**Name:** QRinst
**Tagline (60 chars max):** Free QR codes with no sign-up, plus dynamic QR you can edit
**Topics:** Developer Tools, Productivity, Marketing

**Description (260 chars):**
Free QR code generator that runs in your browser: no account, no watermark. Need to change the link after printing? Dynamic QR with scan analytics, restaurant menus, digital business cards, and a developer API.

**First comment (post it yourself right after launch):**
> Hi, I'm the maker. I built QRinst because most "free" QR generators either expire your code after a trial or make you sign up before you can download.
>
> What it does today:
> - 12 static QR types (Link, Wi-Fi, vCard, WhatsApp, Event and more), generated in your browser, nothing uploaded
> - Dynamic QR: print once, change the destination later, see scan counts
> - Hosted restaurant menu and digital business card pages
> - QR checker (will it scan? is it big enough to print?) and a UTM builder
> - A REST API for developers
>
> Static is free forever. Dynamic has a free tier of 3 codes; Pro is $4.99/month.
>
> What would make you switch from whatever you use now? I read every reply.

**Tips:** launch Tuesday–Thursday at 12:01 AM PT (≈ 12:31 PM IST). Add 3–4 screenshots and the 20s promo video from `marketing/social/out/`.

---

## 2. Reddit

### r/SideProject (best fit)
**Title:** I built a free QR code generator with no sign-up. Here's what I learned shipping it

> I got tired of QR generators that put your code behind a paywall after you print it, so I built QRinst.
>
> - Static codes (link, Wi-Fi, WhatsApp, vCard…) are made entirely in your browser
> - Dynamic codes let you change the link after printing and count scans
> - Restaurant menu and business card pages are hosted for you
>
> Stack: React 19, Vite, Tailwind v4, Supabase, Cloudflare Pages.
>
> It's live but almost nobody has used it yet, so honest feedback is exactly what I need. What's confusing? What's missing? https://qrinst.mdxtora.com/?utm_source=reddit_sideproject

### r/webdev (use the "Showoff Saturday" thread only)
**Comment:**
> Built a QR generator where the whole static flow runs client-side (canvas + SVG renderer, custom shapes/gradients/frames). Dynamic codes redirect through a Cloudflare Pages Function so scans are counted at the edge. Happy to talk about the renderer or the Supabase RLS setup. Link: https://qrinst.mdxtora.com/?utm_source=reddit_webdev

### r/indiehackers / r/SaaS
**Title:** Month 1: shipped a QR code SaaS, 0 customers. What I'd do differently

> Honest build-in-public post. I spent weeks on features (dynamic QR, menus, API, billing) and almost no time on distribution. Posted on Instagram and WhatsApp, got ~nothing. Now I'm picking one niche (restaurant menus) and talking to shop owners directly.
>
> If you've been here: what actually got your first 10 users?

(This style gets far more engagement than a plain "check out my tool" post. Fill in real numbers when you have them.)

### r/smallbusiness / r/restaurateur (value first, no link in the post)
**Title:** How to put your menu on a QR code for free (no app, no monthly fee)

> Steps: 1) upload your menu PDF or photos, 2) generate the code, 3) print it at least 2 cm wide, 4) test with two different phones.
> Full walkthrough with the common mistakes (too small, low contrast, link that dies): https://qrinst.mdxtora.com/guides/qr-code-restaurant-menu/?utm_source=reddit_smallbiz
>
> Disclosure: I built the tool in that guide, but the steps work with any generator.

---

## 3. Indian communities

### LinkedIn (text post + carousel PDF at `marketing/linkedin/qrinst-carousel.pdf`)
> I built a QR code platform alone. Zero customers so far. Here is what I'm doing about it.
>
> What I shipped:
> • Free QR generator (no sign-up, runs in your browser)
> • Dynamic QR you can edit after printing
> • Restaurant menu + digital business card pages
> • A developer API
>
> What I got wrong: I built for months and told nobody.
>
> This month I'm doing the opposite. I'll make a QR menu for 10 local restaurants and shops for free, then share what happens.
>
> If you run or know a small business that still prints menus or cards, comment "QR" and I'll set it up.
>
> https://qrinst.mdxtora.com/?utm_source=linkedin
>
> #buildinpublic #startups #india #qrcode

### Where else (post a "feedback wanted" thread, not an ad)
- **Dev.to / Hashnode:** article "How I built a client-side QR code renderer with canvas and SVG" (technical posts get shared; link the tool at the end).
- **Indie Hackers India / Bangalore Startups / Tamil tech Telegram + Discord groups:** short message below.
- **Twitter/X #buildinpublic:** thread of 5 tweets (what / why / stack / numbers / ask).
- **BetaList, Peerlist, Uneed, Microlaunch, SaaSHub, AlternativeTo:** free listing forms. List QRinst as an alternative to QR Code Generator, QRCode Monkey, Beaconstac.

**Short message for Telegram / WhatsApp / Discord groups:**
> Hi all, I built a free QR code generator (no sign-up, no watermark) with editable QR codes and restaurant menu pages. I'm looking for 10 people to try it and tell me what's confusing. Link: https://qrinst.mdxtora.com/?utm_source=community. Reply here or DM with feedback, I'll fix it fast.

### Tamil version (for local groups, friends, shop owners)
> Vanakkam! Naan oru free QR code generator senjirukken. Sign-up venaam, watermark illa. Unga kadai menu, WhatsApp number, business card ellam QR-a mathalam, print pannina aprom link-a maathikkavum mudiyum. Try pannitu feedback sollunga. https://qrinst.mdxtora.com

---

## 4. Show HN (only when you have a clear technical angle)
**Title:** Show HN: QRinst – QR codes generated fully client-side, with editable dynamic codes
> Technical notes: custom canvas/SVG renderer, Postgres RLS + SECURITY DEFINER RPCs instead of an app server, edge redirects on Cloudflare Pages Functions. Looking for feedback on the API design. (Link + repo.)

---

## 5. Image / video ideas (give these to your image AI, then send me the output to refine)

Each prompt below is a starting point. Paste it into your image tool, send me what you get, and I'll tighten it.

1. **Hero shot:** "Clean flat illustration of a smartphone scanning a QR code on a restaurant table tent, warm teal and cream palette, soft shadows, minimal, 1080x1350, no text."
2. **Problem/solution carousel cover:** "Bold typographic poster, text 'Your QR code expired. Again.' in black on cream with a crossed-out QR code, neo-brutalist sticker style, 1080x1350."
3. **Restaurant owner scene:** "Small Indian cafe counter, a printed QR menu stand next to a billing machine, natural light, photorealistic, shallow depth of field."
4. **Before/after:** "Split image: left, a crumpled paper menu; right, a phone showing a clean digital menu opened from a QR code; teal accent color."
5. **Business card:** "Hand holding a minimalist business card with a QR code on the back, phone nearby showing the contact page, studio lighting."
6. **Dev angle:** "Dark terminal window showing a curl command that returns a QR code PNG, neon teal accent, subtle grid background, 16:9."

**Prompt template to give another AI:** "Write 5 image-generation prompts for a social post about [topic]. Audience: [small business owners in India / developers]. Style: [flat illustration / photoreal]. Include aspect ratio and a text overlay line of max 6 words." Then send me the result and I'll improve it.

---

## 6. 7-day posting schedule

| Day | Do |
|---|---|
| Mon | Enable analytics. Post on LinkedIn. |
| Tue | Product Hunt launch + first comment. Reply all day. |
| Wed | r/SideProject post. Dev.to article draft. |
| Thu | Telegram/WhatsApp/Discord groups. Submit to BetaList, Peerlist, Uneed. |
| Fri | Visit 5 local shops with a printed sample QR menu. |
| Sat | r/webdev Showoff Saturday comment. |
| Sun | Check analytics: which `utm_source` brought visitors? Double down on that one. |
