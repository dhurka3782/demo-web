# MDXTORA social plan (setup + rules)

## One brand, one contact path
- Brand everywhere: **MDXTORA** (sites, hub, reels, end card, bio).
- Contact: **hello@mdxtora.com**, or a **DM on Instagram (any message)**.
- No "comment WEBSITE" keyword, no auto-DM bot, no WhatsApp number on the sites.
- Rename the Instagram account to match: recommended `@mdxtora` (currently `@whylo.official`). If you keep `@whylo.official`, add "by MDXTORA" in the name field so people connect the two. The reels never show the handle, so nothing conflicts in the video itself.

## Profile setup (do this before the first post)
- Name: `MDXTORA | Websites`
- Bio (3 lines):
  ```
  Websites that move ✦ for your business
  📍 Batticaloa · Tamil / English
  ✉ hello@mdxtora.com · or just DM us
  ```
- Link: the deployed hub page (e.g. https://mdxtora.com/concepts/ once it is live).
- Highlights: "Concepts", "How it works", "Contact".
- Profile photo: simple MDXTORA wordmark on dark background.

## Posting rules
- Every reel ends on the end card (email + "or send us a DM").
- Say it is a concept every time: "Concept demo, we personalise it for your business." Honest, and it builds trust for a brand-new account.
- Add music **inside Instagram** (trending/licensed). The rendered MP4 only contains original whoosh + soft beat, so there is no copyright risk. Lower the original sound slider in Instagram if the music is loud.
- Location tag: Batticaloa. First comment: hashtags (see CONTENT_CALENDAR.md).
- Pinned comment on every reel: `Want this for your business? Email hello@mdxtora.com or send us a DM. உங்க business-க்கு personalise பண்ணி தர்றோம்.`
- Reply to every DM/comment the same day. Ask 3 things: business name, what you do, town.

## Replying to a DM (copy / paste)
EN: `Hi! Thanks for reaching out. What's your business name and what do you do? Which concept did you like? We'll send you a personalised preview.`
TA: `வணக்கம்! நன்றி. உங்க business பேர் என்ன, என்ன பண்றீங்க? எந்த concept பிடிச்சிருந்தது? உங்களுக்கு personalise பண்ணி preview அனுப்பறோம்.`

## Before posting (checklist)
- [ ] Deploy `concepts/` (`npm run build`, deploy `dist/`), then put the real URLs in the bio and the calendar.
- [ ] Put absolute URLs in the og:image tags once the domain is known (scrapers like WhatsApp need absolute URLs).
- [ ] Confirm hello@mdxtora.com actually receives mail.
- [ ] Rename the Instagram account.
