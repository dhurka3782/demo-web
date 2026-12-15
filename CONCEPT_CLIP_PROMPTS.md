# Clip prompts to polish the 6 concept reels (optional)

The reels already work without any of these: the whole demo is a real phone recording of each concept site. These AI clips only make the **first 4 seconds** (hook) and the **"order lands on the owner's phone" moment** feel more human. The **hook clips show the owner's problem** (missed calls, messy diary, long queue) so the viewer thinks "that is me", and the reel then shows the fix. No flashy visuals, the story is the point.

Settings for every clip: **9:16 vertical, 6-8 seconds, no text, no logos, no subtitles, no watermark.**
Phone screens must NOT show anything (screen turned away or dark). The real site screens come from the recordings.
Save as: `reels/public/pclips/<file name below>.mp4` and tell me "concept clips vandhuduchu".

Add this style line at the end of every prompt:
`Photorealistic, cinematic, natural skin, shallow depth of field, soft warm light, smooth slow camera movement, 9:16 vertical.`

Priority: **A** = hook (replaces the first 4 s of the reel), **B** = payoff (inserted after the confirmation screen).
If you only make some, do the six **A** clips first. I keep the real recording for any clip that is missing.

---

## Spice & Fire (restaurant)

**c-spicefire-hook.mp4 (A)** — "Own a restaurant? Take orders without the calls."
Busy restaurant kitchen at dinner rush. A restaurant owner in an apron holds a ringing phone to one ear, a second phone buzzing on the counter, while a cook plates biryani behind them. The owner looks overwhelmed, scribbling an order on a scrap of paper. Warm kitchen light, steam in the background. Phone screens not visible.

**c-spicefire-owner.mp4 (B)** — "Straight to the owner's phone."
Stainless-steel kitchen pass at night. A phone lying on the counter lights up with a notification (screen angled away, only the glow on the counter). A restaurant owner in an apron wipes their hands, glances at the phone and smiles, then turns back to the stove.

## Lumière (salon / bridal)

**c-lumiere-hook.mp4 (A)** — "Own a salon? Bookings without the DMs."
Salon reception, warm lights. A salon owner in a black apron looks stressed at a phone full of buzzing notifications (screen not visible) while a paper diary lies open, crossed out and messy; a client waits patiently in a chair behind. Slow push-in on the owner's tired face, then a small breath.

**c-lumiere-owner.mp4 (B)** — "Booking lands in the salon's calendar."
Salon reception desk, warm lights, flowers. A phone on the desk lights up (screen not visible). The salon owner, a South Asian woman in a black apron, picks up a pen, nods and smiles while writing in a paper diary, then closes it with relief.

## Aurum (jewellery)

**c-aurum-hook.mp4 (A)** — "Jewellery shop? Turn enquiries into visits."
Jewellery shop counter, dark wood, warm spotlights. A shopkeeper in a neat shirt patiently answers a phone call, the other hand resting on an empty velvet tray; a few beautiful gold pieces glint under the spotlight in the display behind. The shopkeeper looks hopeful but busy. No readable screen.

**c-aurum-owner.mp4 (B)** — "Customer arrives ready."
Elegant jewellery shop counter, dark wood, warm spotlights. A middle-aged South Asian shopkeeper in a neat shirt looks at a phone on the counter (screen not visible), smiles, then lays out a velvet tray of gold rings ready for a visitor.

## Sunset Stay (guesthouse)

**c-sunsetstay-hook.mp4 (A)** — "Own a guesthouse? Bookings while you sleep."
Small beach guesthouse reception, late evening. The owner, in a sarong and shirt, answers yet another WhatsApp message on a phone (screen not visible) beside a notebook full of dates, rubbing their tired eyes. A fan turns slowly, the sea glows blue through the doorway. Calm, slightly weary mood.

**c-sunsetstay-owner.mp4 (B)** — "Even a midnight enquiry is not missed."
Night, a small guesthouse reception lit by one warm lamp, geckos on the wall, the sea sound implied. A guesthouse owner in a sarong and shirt sits at the desk, a phone lights up beside a notebook (screen not visible), they smile and tick something in the notebook.

## Brew & Co (café)

**c-brewco-hook.mp4 (A)** — "Café queue too long? Let them pre-order."
Busy café, morning light. A barista pours cold brew over ice into a tall glass in close-up. Behind, out of focus, a long line of customers waiting. The barista glances at the line, slightly rushed, then keeps pouring calmly.

**c-brewco-owner.mp4 (B)** — "Pickup code. Skip the queue."
Café counter. A customer's hand slides a phone towards the barista (screen angled away so it is not visible); the barista nods, picks up a cup that is already prepared, and hands it over with a smile. No queue in front of the counter.

## Frame Studio (photographer)

**c-framestudio-hook.mp4 (A)** — "Photographer? Let clients book online."
Photographer's home studio desk, evening. A photographer sits with camera and prints, a phone beside them buzzing again and again with messages (screen not visible). They sigh, scratch a date on a paper wall calendar, cross it out, and look at the camera on the desk. Warm lamp light, shallow depth of field.

**c-framestudio-owner.mp4 (B)** — "No more 'is my date free?' calls."
Photographer's home studio desk with a laptop (screen not visible), prints, camera and a paper wall calendar. The photographer looks at the phone beside the laptop, smiles, and circles a date on the wall calendar with a pen.

---

## Where each clip goes (I do this, you do not need to)

| Clip | Replaces / goes in |
|---|---|
| `c-<site>-hook.mp4` | Scene 1 of the reel (0 to about 4.5 s). Real recording moves to scene 2 onwards |
| `c-<site>-owner.mp4` | New scene right after the confirmation screen (about 3 s), with the "straight to the owner" / "booking lands" caption |

Tips: if a clip is longer than 8 s I trim it. If a clip shows a readable screen or a watermark, I crop or tell you.

---

# Laptop "full website" clips (C): the last 20 seconds

The end card is a static text screen for about 20 s while the pitch plays. Replace the background of those 20 s with a **laptop on a desk showing the full desktop website**, like the reference WhatsApp videos.

**How it works:** the AI cannot draw our exact website. So generate the laptop shot with a **solid pure green screen**. I record each concept at desktop size (scrolling through the whole site) and put it into the green screen. The end-card text sits over the lower part.

Settings: **9:16 vertical, 8 s, camera locked off (tripod, no movement, no zoom), laptop open facing the camera at a slight angle, screen = flat solid bright green (#00FF00) with no reflections, no text, no logo, no hands on the keyboard, no watermark.** I loop it, so a still camera is important.

Save as `reels/public/pclips/c-<site>-laptop.mp4` and tell me "laptop clips vandhuduchu".

Add this line to every prompt: `Photorealistic, cinematic, shallow depth of field, locked-off camera, laptop screen is a flat solid green chroma key, 9:16 vertical.`

| File | Scene around the laptop (only the props change) |
|---|---|
| `c-spicefire-laptop.mp4` | Dark restaurant kitchen office desk at night, warm lamp, a small brass bowl of whole spices, steam faintly rising from a clay pot at the edge |
| `c-lumiere-laptop.mp4` | Salon reception desk, soft rose lighting, a vase of flowers, makeup brushes in a cup, a paper diary |
| `c-aurum-laptop.mp4` | Jeweller's dark wooden desk, warm spotlight, a velvet tray with two gold rings, a loupe |
| `c-sunsetstay-laptop.mp4` | Guesthouse reception desk at golden hour, sea visible through the window, a brass bell, a notebook |
| `c-brewco-laptop.mp4` | Café counter in the morning, a latte in a ceramic cup, a croissant on a plate, sunlight |
| `c-framestudio-laptop.mp4` | Photographer's home studio desk, camera body, printed photos, a paper wall calendar behind |

Prompt template: `A laptop open on [scene above], screen showing a flat solid bright green (#00FF00) with no content. Locked-off camera, no movement. Photorealistic, cinematic, shallow depth of field, 9:16 vertical.`

**Alternative with no AI:** I can build the laptop in the video myself (a clean laptop frame with the desktop recording on its screen). It is less cinematic but exact and free. Say which you want: AI laptop clips (C) or my own mockup.
