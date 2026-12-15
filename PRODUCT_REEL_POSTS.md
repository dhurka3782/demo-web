# MDXTORA product reels: posting plan (QRinst, Faviqo, Wayvert)

Files (1080x1920, 9:16): `reels/out/products/qrinst.mp4` (about 56 s), `faviqo.mp4` (about 51 s), `wayvert.mp4` (about 46 s).
Each has the recorded Tamil voice-over (`reels/public/vo2/*.mp3`) over a very quiet beat.
Rebuild: `cd reels && node scripts/render-products.mjs [qrinst|faviqo|wayvert]` (scenes and timing: `reels/src/products.js`).

Goal: website clients in Batticaloa and Sri Lanka, with product proof. Every reel ends with the soft website CTA. No prices.

---

## Schedule (Sri Lanka time)

| Order | Day | Time | Reel | Why |
|---|---|---|---|---|
| 1 | Day 1 | 7:30 PM | **QRinst** | Cafe and restaurant owners are direct website clients |
| 2 | Day 4 | 7:30 PM | **Wayvert** | Broadest appeal, most shareable |
| 3 | Day 7 | 7:30 PM | **Faviqo** | Designer / developer audience, proof you ship |

Same days and times in week 2. In between: a story every day and one concept reel (Spice & Fire, Aurum, ...) from `CONTENT_CALENDAR.md`. After 14 days open Insights and repost the best format.

Why this order: QRinst talks to the people who buy websites from you. Wayvert is the one people forward. Faviqo is for credibility with developers and designers.

---

## Settings for every reel (the voice is now the main audio)

- **+ → Reel**, pick the MP4. Do not trim or speed it up.
- **Audio:** do NOT add trending music at normal volume. The voice would be buried. Either add nothing, or add a trending track and set it to 5 to 8%, keep **Original audio at 100%**.
- **Captions:** the video has English headlines only. Turn on Instagram auto-captions only if it handles Tamil well; otherwise leave them off and use the Tamil line in the caption.
- **Cover:** pick the first 1.5 s frame (hook headline).
- **Location:** Batticaloa. **Share to Feed** on. **Also share on Facebook** on.
- **Hashtags:** first comment, 3 to 5 only. Emojis: 2 at most.
- **Alt text:** Advanced settings, paste the line below.
- First 30 minutes: share to Stories, reply to every comment and DM, pin the comment.

---

## 1. QRinst (Day 1, about 56 s)

**Cover frame:** "Menu price changed? Everything is printed."

**Caption**
```
Menu price changed? Don't reprint. 🖨️
With QRinst you can edit a QR code after it is printed. Same code, new menu, instantly. You can see the scan count in your dashboard.
Static QR codes are free, no account. Dynamic ones (PDF, digital menu, business card) need a free account.
Try it: link in bio 👆
Need a website for your business? DM us or email hello@mdxtora.com
```
**Tamil line (under the caption):**
`Menu மாறிடுச்சா? Reprint வேணாம். ஒரு தடவை print, எப்பவும் edit.`

**First comment:** `#qrcode #restaurantmenu #dynamicqr #cafe #batticaloa #srilanka`

**Alt text:** A cafe owner holds a phone showing a QR code editor. Text: "Menu price changed? Everything is printed."

**Pinned comment:** `Want a website or QR menu for your business? Email hello@mdxtora.com or send us a DM. உங்க business-க்கு செஞ்சு தர்றோம்.`

**Story:** share the reel + poll "Menu on a QR code: yes or no?"

Say only what is true: scan counts are visible to the owner only, not "analytics". Do not mention rotating QR codes (Dev Plus API only).

---

## 2. Wayvert (Day 4, about 46 s)

**Cover frame:** "Planning a trip? How many tabs?"

**Caption**
```
Planning a trip? How many tabs have you opened? ✈️
Wayvert puts it in one place: live currency rates, an AI trip budget (always labelled as an estimate), a visa checker for 199 passports, packing list, time zones and a tipping guide.
Free, no login. Pages you have opened work offline.
Try it: link in bio
Need a website for your business? DM us or email hello@mdxtora.com
```
**Tamil line:** `Trip plan பண்ண ஒரே இடம். Currency, budget, visa எல்லாம். Login வேணாம்.`

**First comment:** `#travel #traveltips #tripplanning #srilanka #currencyconverter`

**Alt text:** A traveller at an airport looks at a phone, then a phone shows a currency converter and a trip budget.

**Note:** the numbers on the phone screen are sample values. If someone asks, reply "sample values, the app shows live rates".

**Story:** share + question sticker "Where is your dream trip?"

---

## 3. Faviqo (Day 7, about 51 s)

**Cover frame:** "That tiny tab icon is a favicon."

**Caption**
```
That tiny icon on your browser tab? It's a favicon. 🎨
Faviqo turns one logo into favicon.ico + SVG, Apple touch and Android icons, a maskable icon and a web manifest in one ZIP. It can also make your social share image. Everything runs in your browser: no upload, no account.
Try it free: link in bio
Need a website for your business? DM us or email hello@mdxtora.com
```
**Tamil line:** `ஒரு logo போதும். எல்லா icon-உம் ready. Upload இல்ல, account இல்ல.`

**First comment:** `#favicon #webdesign #pwa #webdev #uiux`

**Alt text:** A hand taps a phone showing a logo upload screen, then a set of favicon and app icons.

**Story:** share + poll "Do you know what a favicon is?"

Before posting this one, generate one share image on the live site and test it in WhatsApp. The OG checker is not live yet, so do not mention it.

---

## Reply templates (DMs)

EN: `Hi! Thanks for reaching out. What's your business name and what do you do? What should the website do (show products, bookings, orders, contact)? We'll send a plan and a quote.`

TA: `வணக்கம்! நன்றி. உங்க business பேர் என்ன, என்ன பண்றீங்க? Website-ல என்ன வேணும்? அதுக்கு ஏத்த மாதிரி plan + quote அனுப்புறேன்.`

## Pre-post checklist

- [ ] Watched each reel fully with sound on a phone: voice clear, screens not shaking, text matches what is said
- [ ] Phone screens in the reels are mock UIs: replace with real screen recordings if you have them
- [ ] Links work: qrinst.mdxtora.com, faviqo.mdxtora.com, wayvert.mdxtora.com, and hello@mdxtora.com receives mail
- [ ] Bio link set, account is Business, contact button set
- [ ] Cover chosen, hashtags in first comment, location set
- [ ] You are free to reply for the next 30 minutes

## Track weekly

Reach, 3-second hold, average watch time (these are longer reels: watch time matters more now), shares and saves, profile visits, link taps, DMs. Repeat the format of the top reel, drop the weakest. If a reel drops off before 15 s, cut a 25 s version from the first half and the CTA.
