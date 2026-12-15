# Instagram Plan: @whylo.official

Goal: get website clients (and users for QRinst, Faviqo and Wayvert) with an honest, price-free approach.
Every post ends with the same call to action: **"Need a website for your business? We'll build it at a price that fits your budget. DM us or email hello@mdxtora.com."**

**Branding decision to confirm:** the account is `whylo.official` ("Whylo") but the posts and reels are branded MDXTORA. The plan below keeps MDXTORA as the studio and product brand and uses "Whylo" as the account name. If Whylo is the new studio name, change the header text in `src/social/Slides.tsx` / `FeatureReel.tsx` and re-render with `--force`.

**Render:** `cd video && node scripts/render-social.mjs` (options: `posts`, `reels`, `posts qr`, `reels faviqo`, `--force`)
**Output:** `out/social/posts/*.png` (1080x1350) · `out/social/reels/*.mp4` (1080x1920)
**Edit text:** `src/social/content.json`, then re-render with `--force`. Prices are not used anywhere.

---

## 1. Account setup (do this before the first post, about 30 minutes)

Your profile currently has 0 posts, no photo, and a personal-account look (no category, no contact button, no link).

| Step | What to do |
|---|---|
| 1. Account type | Settings → Account type and tools → **Switch to professional account** → **Business**. This unlocks Insights, contact buttons and scheduling. |
| 2. Profile photo | Use the MDXTORA logo mark (`video/public/logo-mark.png`), square, on a dark background. No stock or AI faces. |
| 3. Name (searchable) | `Whylo \| Websites & Software`. The Name field is what Instagram search indexes, so put keywords here, not just the handle. |
| 4. Category | **Software Company** (or **Web Designer** if you want to lead with websites). |
| 5. Bio (max 150 chars) | See options below. |
| 6. Links | Add up to 5: `mdxtora.com`, `qrinst.mdxtora.com`, `faviqo.mdxtora.com`, `wayvert.mdxtora.com`, and a contact link (mailto or a form). |
| 7. Contact button | Add **Email: hello@mdxtora.com**. Add WhatsApp or a phone number only if you will answer it quickly. |
| 8. Location | Add Batticaloa, Sri Lanka, so local searches find you. |
| 9. Link Facebook (optional) | Share every post to a Facebook Page for extra reach with the same effort. |
| 10. Notifications | Turn on DM and comment notifications. Replying fast is your main sales tool. |

**Bio options**
```
A) Software studio · Batticaloa 🇱🇰
   QRinst · Faviqo · Wayvert (free tools)
   Need a website? DM or hello@mdxtora.com 👇

B) We build websites & software 🌐
   Free tools: QR codes · icons · travel
   Batticaloa, Sri Lanka 🇱🇰 | DM for a quote 👇
```
Option A is the safest start. Add a Tamil line later if your audience is mostly local.

**Highlights** (create after the first 6 stories; use simple dark covers with the MDXTORA mark):
`Start here` · `Websites` · `QRinst` · `Faviqo` · `Wayvert` · `Dev API`

**Pin the first three posts** (once published): `web` carousel (what you offer), `intro` reel (who you are), `qr` carousel (proof of product).

---

## 2. Content pillars

| Pillar | Share | Purpose | Examples in this folder |
|---|---|---|---|
| Client magnet (websites) | 35% | Get DMs from business owners | `web` carousel, CTA slide on every post |
| Product proof | 40% | Shows you ship real software, builds trust | `qr`, `fav`, `way` carousels and reels |
| Developer content | 10% | Reach developers who refer clients | `qrdev` carousel and reel |
| Behind the scenes / education | 15% | Personality, saves and shares | See the ideas bank in section 6 |

---

## 3. Launch checklist (before Day 1)

- [ ] Account switched to Business, photo, name, bio, links, category, contact button set.
- [ ] All posts and reels rendered (`node scripts/render-social.mjs`). Check a few on your phone.
- [ ] Transfer files to your phone (Google Drive, USB or WhatsApp to yourself) for posting.
- [ ] Pre-write the first 5 captions from section 5 in your Notes app.
- [ ] Follow 30 relevant accounts: local businesses, Sri Lankan startups, developers, QR and design pages.
- [ ] Post **3 items on launch day** so the profile never looks empty: `intro` carousel, `web` carousel, `qrinst` reel.

---

## 4. 4-week schedule

Times are Sri Lanka time (UTC+5:30). Start with the times below and adjust after 2 weeks using Insights → Total followers → Most active times. Post 4 feed items per week (3 carousels/posts + reels), and stories every day for the first 2 weeks.

### Week 1: Introduce yourself and what you offer
| Day | Time | Feed | Story |
|---|---|---|---|
| Day 1 (launch) | 7:30 PM | `intro` carousel, then `web` carousel, then `qrinst` reel (post all three, 15 min apart) | Share each post. Poll: "Does your business have a website? Yes / No" |
| Day 2 | , | Reply to every comment and DM | Behind the scenes: your desk or screen |
| Day 3 | 12:30 PM | `intro` reel | Share the reel + question sticker: "What should we build next?" |
| Day 4 | , | Engagement day (see daily routine) | Tip: "What is a favicon?" in 3 slides |
| Day 5 | 7:30 PM | `qr` carousel | Share + "Save this for your shop" |
| Day 6 | , | Rest. Reply to DMs | Poll: "Menu on a QR code: yes or no?" |
| Day 7 | 8:00 PM | Post the **web-01 cover as a single post** (not the whole carousel) with the caption "Need a website?" | Weekly recap |

### Week 2: Product proof (Faviqo and the API)
| Day | Time | Feed | Story |
|---|---|---|---|
| Mon | 7:30 PM | `fav` carousel | Share + sticker poll "Do you know what a favicon is?" |
| Tue | 12:30 PM | `faviqo` reel | Share |
| Wed | , | Engagement day | Screenshot of Faviqo checker with a tip |
| Thu | 7:30 PM | `qrdev` carousel | Share + "Developers: what would you build with a QR API?" |
| Fri | 12:30 PM | `qrdev` reel | Share |
| Sat | , | Rest, reply to DMs | Q&A box: "Ask us anything about websites" |
| Sun | 8:00 PM | Repost your best-performing item as a Reel cover or story | Weekly recap |

### Week 3: Travel tools and the website offer
| Day | Time | Feed | Story |
|---|---|---|---|
| Mon | 7:30 PM | `way` carousel | Share + "Where is your dream trip?" question sticker |
| Tue | 12:30 PM | `wayvert` reel | Share |
| Wed | , | Engagement day | Show Wayvert's trip budget for a Sri Lankan destination |
| Thu | 7:30 PM | `web` carousel again (new caption angle: "how we work") | Share + "DM WEBSITE" sticker |
| Fri | 12:30 PM | Behind-the-scenes post (idea 1 from section 6) | Share |
| Sat | , | Rest | Answer the Q&A box from last week |
| Sun | 8:00 PM | Best-of reel | Weekly recap |

### Week 4: Proof and conversation
| Day | Time | Feed | Story |
|---|---|---|---|
| Mon | 7:30 PM | New carousel: "5 mistakes on small-business websites" (idea 2) | Share |
| Tue | 12:30 PM | Reel: "QR code mistakes" (idea 3) | Share |
| Wed | , | Engagement day | Poll |
| Thu | 7:30 PM | Education carousel (idea 4) | Share |
| Fri | 12:30 PM | `intro` reel again or a new reel from your best idea | Share |
| Sat | , | Rest | Review the month in stories |
| Sun | 8:00 PM | "Month 1 recap" post (what you built, what you learned) | Ask for feedback |

After week 4, review Insights and keep doing what worked. Aim for **3 to 4 feed posts and 2 reels a week** and daily stories.

---

## 5. Captions (copy-paste)

**intro carousel**
Small studio, real products. 🇱🇰
MDXTORA is a small software studio. We build QRinst, Faviqo and Wayvert, free-to-start tools that are private by design.
Swipe to meet them 👉
Need a website for your business? We'll build it at a price that fits your budget. DM us or email hello@mdxtora.com
#mdxtora #batticaloa #srilanka #softwarestudio #buildinpublic

**qr carousel / qrinst reel**
Print once. Edit forever. 🖨️
QRinst makes QR codes you can change after they're printed.
✅ 12 static types, free, no account (Link, Wi-Fi, vCard, WhatsApp, Bitcoin…)
✅ 6 dynamic types (PDF, image, video, app store, business card, menu)
✅ Lifetime scan counts + 60-day detailed history
✅ QR Checker: scannability, contrast, print size
✅ UTM Builder for campaign links
✅ Hosted business cards & restaurant menus
✅ Developer API
Try it: qrinst.mdxtora.com
Need a website for your business? We'll build it at a price that fits your budget. DM us or email hello@mdxtora.com 📩
#qrcode #qrcodegenerator #dynamicqr #restaurantmenu #digitalbusinesscard #smallbusiness #srilanka

**qrdev carousel / qrdev reel**
QR codes from your code. 👨‍💻
The QRinst API: one POST request, PNG or SVG back (64–2000 px), 12 static types, Bearer API keys, rate-limit headers on every response, clean JSON errors. There's a free test key (100 requests/month).
Dynamic codes work over REST too (create, re-point, delete). Dev Plus adds bulk generation, branded SVG codes, rotating codes and webhooks.
Docs: qrinst.mdxtora.com/developers
Building something and need a website too? DM us or email hello@mdxtora.com
#api #developers #webdev #qrcode #javascript #restapi

**fav carousel / faviqo reel**
One logo. Every icon. 🎨
Faviqo turns a single logo into favicon.ico + SVG, Apple touch icons, Android icons, maskable icons and a site.webmanifest, all inside your browser. No upload, no account, no watermark.
Also: text & emoji favicons, iOS/Android app icons, a PWA icon kit and a Favicon Checker.
Try it free: faviqo.mdxtora.com
Need a website for your business? We'll build it at a price that fits your budget. DM us or email hello@mdxtora.com
#favicon #webdesign #pwa #webdev #uiux #frontend

**way carousel / wayvert reel**
Convert it. Plan it. Go. ✈️
Wayvert: currency converter (live mid-market rates), unit converter, time-zone meeting finder (2–5 cities), AI trip budget for 73 destinations, visa checker for 199 passports, packing list and tipping guide. Works offline once opened. Estimates are labelled as estimates, always.
Try it free: wayvert.mdxtora.com
Need a website for your business? We'll build it at a price that fits your budget. DM us or email hello@mdxtora.com
#travel #traveltips #tripplanning #currencyconverter #digitalnomad #srilanka

**web carousel / web-01 single post**
Need a website for your business? 🌐
Tell us what you need. We'll build it at a price that fits your budget, with no pressure and no confusing packages.
Our process: Discover → Design → Build → Validate → Ship.
DM us or email hello@mdxtora.com
உங்க business-க்கு website வேணுமா? DM பண்ணுங்க!
#website #smallbusiness #srilanka #batticaloa #webdevelopment #affordablewebsite

Use **3 to 5 hashtags** per post (more does not help), mix one local (#batticaloa, #srilanka), two topic, one broad.

---

## 6. Ideas bank (make more content without starting from zero)

Each idea can become a carousel (add a new entry in `content.json` under `carousels`) or a reel (under `reels`). Only claim things you can show or prove.

1. **Behind the scenes:** a short screen recording of you building a page, with the caption "How we build a website: Discover → Ship".
2. **5 mistakes on small-business websites:** no mobile layout, no contact button, slow images, no Google Maps link, no WhatsApp button.
3. **QR code mistakes:** no quiet zone, low contrast, too small, long URLs, never testing before printing (from your QRinst guides).
4. **What is a favicon and why does it matter?** (from the Faviqo guides).
5. **Static vs dynamic QR codes** (use the real comparison from the QRinst page).
6. **A day of planning a trip with Wayvert:** show the currency converter, then the trip budget for a place people know.
7. **Client showcase:** once you finish a site, post a before/after with the owner's permission.
8. **Build in public:** one small win each week ("this week we added X to QRinst").
9. **FAQ post:** "How long does a website take? What do you need from me?" Answer honestly and say it depends on the project.
10. **Reply to a comment with a post:** when someone asks a question, answer it as a carousel.

---

## 7. Daily 20-minute routine (this is what actually grows a new account)

1. **5 min:** reply to every comment and DM (aim for under 1 hour during the day).
2. **10 min:** leave 8 to 10 real comments on posts by local businesses, Sri Lankan creators and developers. Say something useful, not "nice post".
3. **3 min:** post 1 to 3 stories (poll, tip, behind the scenes).
4. **2 min:** save one idea to your ideas list.

Follow about 15 to 20 relevant accounts a day for the first two weeks (do not mass-follow; the account may be limited). Ask a few friends and family to share the first posts.

---

## 8. Turning DMs into clients (genuine, no price list)

When someone DMs "WEBSITE" or "QUOTE", reply within the hour:

> Hi! Thanks for reaching out 🙌 To suggest the right thing, could you tell me:
> 1. What is your business and what do you sell?
> 2. What should the website do? (show products, take orders, bookings, just contact info?)
> 3. Any websites you like?
> 4. Do you have a rough budget in mind? (No problem if not. We'll suggest options.)
> I'll reply with a plan and a quote after I understand what you need.

Then: share a clear written quote per project, agree the scope, and send a deposit invoice before you start. Keep every promise in the quote realistic. Do not promise delivery dates you have not checked.

Tamil version if the person writes in Tamil:
> வணக்கம்! 🙌 உங்க business பத்தி சொல்லுங்க: என்ன விக்கிறீங்க? Website-ல என்ன வேணும்? Budget idea இருந்தா சொல்லுங்க. அதுக்கு ஏத்த மாதிரி plan + quote அனுப்புறேன்.

---

## 9. What to track each week (Insights)

| Metric | Why it matters | Where |
|---|---|---|
| Reach and non-follower reach | Are new people seeing you? | Insights → Content you shared |
| Saves and shares | The strongest signal for carousels | Per post |
| Profile visits → link taps | Interest in your sites | Insights → Profile activity |
| Contact taps and DMs | Real leads | Insights + inbox |
| Followers gained | Slow but steady | Insights → Total followers |

Suggested targets for the first 30 days (goals, not promises): post consistently for 4 weeks, reach 100+ followers, get 5+ website DMs, and know which 2 posts performed best. Double down on those formats.

---

## 10. Content inventory (what is already built)

| Carousel (slides) | Covers |
|---|---|
| `intro-01..05` | Who MDXTORA is, 3 products, how we build, what is next (free tool ideas), website CTA |
| `qr-01..10` | QRinst: redirects, 12 static types, 6 dynamic types, analytics, QR Checker, UTM Builder, cards & menus, who it's for, API |
| `qrdev-01..11` | QRinst API: request, fields, response, auth & limits, dynamic over REST, Dev Plus extras, errors, best practices, honest limits |
| `fav-01..09` | Faviqo: problem, ZIP contents, 5 tools, privacy, Checker, who it's for, `<head>` code |
| `way-01..08` | Wayvert: 7 tools, AI trip budget, honest estimates, meeting finder, privacy & offline, who it's for |
| `web-01..03` | Website service: offer, how we work, contact |

| Reel | Length | Shows |
|---|---|---|
| `qrinst.mp4` | ~27 s | editable codes, 12 static, 6 dynamic, tracking, Checker, UTM, cards & menus, API |
| `qrdev.mp4` | ~27 s | one request, 12 types, API keys, headers, errors, dynamic over REST, Dev Plus extras, free test key |
| `faviqo.mp4` | ~27 s | ico+SVG, Apple/Android, maskable, webmanifest, text/emoji, app icons, checker, private |
| `wayvert.mp4` | ~27 s | currency, units, time zones, AI budget, visa, packing, tipping, offline |
| `intro.mp4` | ~21 s | brand intro, 3 products, free to start, private, built to last |

**Posting tips**
- Upload carousels as the slides in order (`qr-01.png`, `qr-02.png`…). Slide 1 is the cover on your grid.
- For reels, set the cover to the hook frame (title text), and add a few hashtags in the caption, not the video.
- Reels are 9:16. Keep the important text away from the top 250 px and bottom 340 px (already done).
- Add alt text on every post (Advanced settings → Write alt text) with the key words, for search.
- Check the QRinst Dev Plus features (bulk, branding, rotating, webhooks) work on the live API with your own key before you post the `qrdev` items.

---

## 11. Upload guide, step by step

### A. Move the files to your phone (or use the web)
- **Phone:** copy `out/social/posts` and `out/social/reels` to Google Drive, then Download to the Gallery. Or send them to yourself on Telegram "Saved Messages" (choose **File**, not photo, so quality is not compressed).
- **PC:** use Meta Business Suite (business.facebook.com, Planner → Create post / Create reel). It lets you **schedule** posts and reels in advance. Carousels and reels both work.

### B. Carousel post (e.g. `qr-01..10`)
1. App → **+** → **Post** → tap the **multi-select** icon → pick the slides **in order** (01, 02, 03 …). The last one must be the CTA slide.
2. Check the first slide is the cover. Tap **Next**. Skip filters (the designs are already finished).
3. **Caption** using the formula below. First line must hook, because only ~2 lines show before "more".
4. **Add location:** Batticaloa. **Alt text** (Advanced settings): one sentence describing slide 1.
5. **Tag products** only if you have tagged accounts. Turn **Share to Facebook** on if you have a page.
6. Post at the scheduled time. Then in the first **30 minutes**: share it to Stories, reply to every comment, put 3 to 5 hashtags as the **first comment** (not in the caption).

### C. Reel (e.g. `qrinst.mp4`)
1. App → **+** → **Reel** → pick the MP4 from the Gallery. Do **not** trim or speed it up.
2. Tap **Edit video** → **Cover** → choose the hook frame (the first title screen). The grid crops to the centre, so a title in the middle is good. Optional: add a short text cover.
3. **Audio:** the reel already has music. Leave it. If you add trending audio, set it to **10 to 15%** volume so it never covers the original.
4. **Caption:** hook line, one value line, CTA (formula below). Keep it under 5 lines.
5. Turn on **Share to Feed** and **Also share on Facebook**. Add location. Add **topic** tags if the app offers them.
6. Post. Then share the reel to Stories with a **sticker** (poll, question or link).

### D. Caption formula (copy this shape)
```
LINE 1: Hook, a question or a promise (max ~10 words)
LINE 2: What it is / what they get, in plain words
LINE 3: One proof point (free to start, works in the browser, no signup, etc.)
LINE 4: CTA: "Save this for later" or "Try it free: link in bio"
LINE 5: Website offer (soft): "Need a website for your business? DM us or email hello@mdxtora.com"

First comment: #qrcode #websitedesign #srilanka #batticaloa #freetools
```
Rules: no prices, no "buy now", 3 to 5 hashtags only, emojis max 2, one idea per post.

### E. Make it look professional
- **Grid look:** post carousel covers and reels in a repeating order (carousel, reel, carousel, reel). Do not post two identical covers back to back.
- **Same time, same days.** Consistency beats volume. 4 to 5 posts a week is enough.
- **Reply as the brand,** with full sentences, within the first hour.
- **Pin** `web-01`, the `intro` reel and `qr-01` to the top of the grid.
- **Stories every day:** 3 frames is enough (reshare the post, a poll, one behind-the-scenes screenshot).
- Never post a draft with a typo in the first slide. Zoom in and read it once before you tap Share.

### F. Pre-post checklist (30 seconds)
- [ ] Right files, right order, CTA slide last
- [ ] Caption has the hook line and the soft website CTA, with **no price**
- [ ] Location set, hashtags in the first comment
- [ ] qrdev items: you tested the Dev Plus feature yourself first
- [ ] Reel cover chosen, original audio kept
- [ ] You are ready to reply for the next 30 minutes
