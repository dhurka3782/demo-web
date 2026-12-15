# Video prompts for the 6 concept sites

Generate these clips, drop them in `public/media/<site>/` with the **exact file names** below, tell me, and I replace every emoji / 2D shape with them.

Tools that work: Veo 3, Kling 2.x, Runway Gen-4, Hailuo, Sora. Best workflow: make a still first (Midjourney / Flux / Nano Banana), then image-to-video. The still locks the look, the video only adds motion.

---

## 0. Rules for EVERY clip

**Append this STYLE block to every prompt:**
```
Ultra photorealistic, cinematic commercial look, shot on 35mm macro/prime lens, shallow depth of field, soft film grain, high dynamic range, rich color grade, 24 fps, slow motion where noted, locked-off or very slow camera move, no camera shake, seamless loop where noted.
```

**Append this NEGATIVE block (or paste in the "negative prompt" field):**
```
text, letters, captions, subtitles, logos, watermark, brand names, UI, extra fingers, deformed hands, distorted faces, identifiable real person, flicker, jump cuts, camera shake, cartoon, illustration, low resolution, blur, oversaturation
```

**Technical specs (so the page stays fast):**

| Item | Spec |
|---|---|
| Hero / background loops | 16:9, 1920x1080, 5 to 8 s, seamless loop, no audio |
| Scroll-scrub clips | 16:9, 1920x1080, 6 to 10 s, **one continuous locked shot** (no cuts), no audio |
| Tiles / cards | 3:4 vertical, 1080x1440, 4 to 5 s, loop |
| Safe zone | Keep the main subject in the **center 60%** of frame so it also crops to 9:16 on phones |
| Faces | Avoid faces. Use hands, silhouettes, backs, details. Faster to approve, no "who is this person" problem |
| People/brands | Fictional only. Never real brand logos, never real customer photos without permission |

**Background trick (important):**
- **Dark sites (Spice & Fire, Lumière, Aurum):** generate objects on **pure black (#000)**. I blend them into the page with `mix-blend-mode: screen`, so black disappears and only the glowing subject stays.
- **Light site (Brew & Co):** generate on **pure white (#FFF)**. I blend with `multiply`.
- Everything else: full-frame scene, no blend needed.

**After generating, compress each file (ffmpeg):**
```
# normal loop / background
ffmpeg -i in.mp4 -an -c:v libx264 -crf 26 -preset slow -vf "scale=1920:-2" -movflags +faststart out.mp4

# scroll-scrub clip (every frame a keyframe so scrubbing is smooth)
ffmpeg -i in.mp4 -an -c:v libx264 -crf 24 -g 1 -vf "scale=1920:-2" -movflags +faststart out.mp4

# poster image (first frame)
ffmpeg -i out.mp4 -frames:v 1 out.jpg
```
Size targets: loop ≤ 4 MB, scrub clip ≤ 14 MB, tile ≤ 1.5 MB.

**Folder layout:**
```
public/media/spicefire/   public/media/lumiere/   public/media/aurum/
public/media/sunsetstay/  public/media/brewco/    public/media/framestudio/
```

---

## 1. Spice & Fire (biryani restaurant) · dark, fire red + gold

Page background is `#0d0907`. Blend: **screen** (generate on pure black).

| File | Type | Where it is used |
|---|---|---|
| `hero-handi.mp4` | loop, black bg | Hero, replaces the SVG pot + canvas steam |
| `hero-spices.mp4` | loop, black bg | Hero, floating ingredient layer (replaces emoji) |
| `dish-01-biryani.mp4` ... `dish-06-lassi.mp4` | 6 loops, black bg | Pinned dish scroll, replaces emoji plate |
| `story-fire.mp4` | loop | Background of the "No handi leaves..." section |

**hero-handi.mp4**
```
A traditional copper handi (dum biryani pot) centered on a pure black background, its dough seal just broken open, thick golden steam rising slowly and curling upward in slow motion, glowing orange embers drifting up, saffron rice and fried onions visible at the rim, warm firelight rim-lighting the copper from below. Pure black background, no table, no floor, subject centered. 6 seconds, seamless loop, slow push-in of 3 percent.
```

**hero-spices.mp4**
```
Whole spices floating weightlessly in slow motion against a pure black background: red dried chillies, green cardamom pods, star anise, cinnamon sticks, bay leaves, fresh mint leaves, a lemon wedge, garlic cloves, slowly rotating at different depths, some sharp, some out of focus, dust and tiny spice particles catching warm orange backlight. Pure black background. 8 seconds, seamless loop, gentle drift only.
```

**dish-01-biryani.mp4**
```
Close macro of dum chicken biryani in a copper bowl on pure black background: a spoon lifts basmati rice with saffron streaks, chicken piece and fried onions, steam swirling up in slow motion, mint leaf garnish. Warm top-left key light. Centered subject, pure black background. 5 seconds, seamless loop.
```
**dish-02-makhani.mp4**
```
Butter chicken (makhani) in a dark ceramic bowl on pure black background: a swirl of cream is poured in slow motion into rich orange-red tomato gravy, a knob of butter melting, coriander leaves falling in, steam rising. Centered, pure black background. 5 seconds, seamless loop.
```
**dish-03-tandoori.mp4**
```
Two tandoori chicken legs on a metal skewer rotating slowly over glowing charcoal against a pure black background, flames licking up in slow motion, charred red-orange marinade glistening, sparks floating up, smoke curling. Centered, pure black background. 5 seconds, seamless loop.
```
**dish-04-seekh.mp4**
```
Three seekh kebabs on skewers turning slowly over red-hot coals on pure black background, fat dripping and flaring into tiny flames in slow motion, sparks rising, spiced minced meat with visible herbs and char marks, thin smoke. Centered, pure black background. 5 seconds, seamless loop.
```
**dish-05-dal.mp4**
```
Dal makhani in a small black clay pot on pure black background: a spoon of melted butter is dropped on top and swirls into the creamy dark lentils in slow motion, a pinch of red chilli and coriander falls in, gentle steam. Centered, pure black background. 5 seconds, seamless loop.
```
**dish-06-lassi.mp4**
```
A tall glass of thick mango lassi on pure black background, a splash of golden mango lassi poured from above in slow motion creating a crown splash, droplets suspended mid-air, a pinch of cardamom and pistachio sprinkled on top, condensation on the glass. Centered, pure black background. 5 seconds, seamless loop.
```
**story-fire.mp4**
```
Extreme close-up of a clay tandoor opening glowing red-orange, embers pulsing and flickering, soft smoke drifting across, very dark surroundings, almost abstract, mostly black with a warm glow at the bottom third. 8 seconds, seamless loop, no objects in frame.
```

---

## 2. Lumière (salon / bridal) · dark + rose-gold

The flashlight reveals the **lit** layer. Page is dark, lit layer is bright rose-gold.

| File | Type | Where it is used |
|---|---|---|
| `lit-bg.mp4` | loop, full frame | Hero lit layer (inside the flashlight circle) |
| `look-01-bridal.mp4` ... `look-08-bride.mp4` | 8 tiles 3:4 | Cursor photo trail + mobile grid |
| `book-bg.mp4` | loop, black bg | Booking section glow |

**lit-bg.mp4**
```
Flowing rose-gold and blush-pink silk fabric rippling slowly in macro, liquid-metal sheen, soft glitter particles floating, warm glowing highlights, dreamy luxury beauty-campaign feel, bright and luminous, no people, no objects, abstract fabric only. 6 seconds, seamless loop, slow motion.
```
**look-01-bridal.mp4**
```
Macro of a red bridal lipstick being applied in slow motion, glossy deep-red swatch, a hint of gold shimmer on the lips (lower face only, no eyes, no identifiable person), soft pink studio light. 3:4 vertical, 4 seconds, loop.
```
**look-02-glow.mp4**
```
Extreme close-up of glowing dewy skin on a cheekbone with golden highlighter catching light as a soft brush sweeps across, tiny shimmer particles, no eyes shown. 3:4 vertical, 4 seconds, loop.
```
**look-03-party.mp4**
```
Macro of a makeup brush tapping a cloud of pink and gold glitter eyeshadow powder that bursts into the air in slow motion, bokeh party lights behind. 3:4 vertical, 4 seconds, loop.
```
**look-04-nails.mp4**
```
Macro of a nail polish brush painting a glossy deep burgundy stroke on a manicured nail with tiny gold flakes, slow motion, soft pink background. Hand only. 3:4 vertical, 4 seconds, loop.
```
**look-05-skin.mp4**
```
Macro of a creamy facial serum drop falling from a glass dropper and splashing into a swirl of cream in a white ceramic dish, fresh aloe and rose petals nearby, spa lighting, slow motion. 3:4 vertical, 4 seconds, loop.
```
**look-06-hair.mp4**
```
Long glossy black hair flipping in slow motion seen from behind, light sweeping across it with a sharp specular highlight, individual strands visible, no face. 3:4 vertical, 4 seconds, loop.
```
**look-07-engage.mp4**
```
Macro of a hand with a bridal henna (mehndi) pattern lifting a delicate gold ring with a small diamond, soft golden hour bokeh behind, slow motion. Hand only. 3:4 vertical, 4 seconds, loop.
```
**look-08-bride.mp4**
```
A bridal veil lifting and floating in slow motion in warm backlight, jasmine flowers pinned in dark hair seen from behind, soft bokeh, no face visible. 3:4 vertical, 4 seconds, loop.
```
**book-bg.mp4**
```
Soft pink and gold bokeh lights drifting slowly on a pure black background, tiny sparkles twinkling, very subtle, abstract, no objects. 8 seconds, seamless loop.
```

---

## 3. Aurum (jewellery) · black + gold

Today the ring is real 3D (Three.js). Two options, tell me which: **A** keep the 3D ring, add only the background videos. **B** replace the ring with a photoreal scroll-scrub video (needs `ring-spin.mp4`).

| File | Type | Where it is used |
|---|---|---|
| `ring-spin.mp4` | **scroll-scrub**, black bg | Option B: ring rotates as you scroll |
| `sparkle-bg.mp4` | loop, black bg | Full-page background layer (screen blend) |
| `craft-gold.mp4` | loop | "Shaped by hand" chapter |
| `purity-stamp.mp4` | loop | "22K Certified" chapter |
| `forever-necklace.mp4` | loop | "Made to be handed down" chapter |

**ring-spin.mp4** (generate as a single continuous 360° turntable)
```
A luxury 22-karat yellow-gold engagement ring with a brilliant-cut diamond, on a pure black background, perfect 360-degree turntable rotation, the ring standing upright and centered, studio softbox reflections gliding across the polished gold, diamond throwing sharp white and rainbow sparkles, subtle floating gold dust. Locked-off camera, constant rotation speed, no cuts. Pure black background. 8 seconds, exactly one full revolution.
```
**sparkle-bg.mp4**
```
Fine gold dust particles and tiny glints floating slowly in deep black space, shallow depth of field with a few large soft bokeh orbs, warm champagne light, very subtle, abstract, no objects. 8 seconds, seamless loop.
```
**craft-gold.mp4**
```
Macro of molten gold being poured from a small crucible into a mold in a traditional goldsmith workshop, glowing orange-white liquid metal, sparks, heat shimmer, dark background. Hands only, no face. Slow motion. 6 seconds.
```
**purity-stamp.mp4**
```
Macro of a steel hallmark punch stamping a tiny mark into the inside of a gold bangle on a dark velvet surface, a small burst of gold dust on impact, then a jeweller's loupe sliding into frame over the mark. Slow motion, shallow depth of field, hands only. 5 seconds.
```
**forever-necklace.mp4**
```
A heavy traditional 22k gold wedding necklace with fine filigree and ruby pendants slowly lowered into a dark velvet box, warm spotlight, glittering reflections, a tiny sparkle crawling along the chain. Hands only, no face. Slow motion. 6 seconds.
```

---

## 4. Sunset Stay (beach guesthouse)

The most important asset: **one continuous day-to-night timelapse**. The page scrubs through it as you scroll (replaces the 2D sky, sun, sea, palms).

| File | Type | Where it is used |
|---|---|---|
| `timelapse-day-to-night.mp4` | **scroll-scrub** | Pinned hero, replaces sky + sun + sea + palms |
| `room-garden.mp4` ... `dinner.mp4` | 4 tiles 4:3 / 3:4 | Room cards |

**timelapse-day-to-night.mp4**
```
Locked-off wide tripod timelapse of a tropical east-coast Sri Lankan beach, coconut palm trees silhouetted on the left and right edges of frame, calm turquoise sea, a small traditional fishing boat (oruwa) floating in the distance. The scene transitions smoothly and continuously in one shot from bright morning blue sky, to golden afternoon, to a glowing orange sun sinking into the sea with a sparkling sun-path on the water, to purple and pink dusk, to deep blue night with a full moon rising and stars appearing, water gently rippling the whole time. Camera absolutely still, no zoom, no cuts, no people. Horizon in the lower third, sun sets in the center of frame. 10 seconds, 16:9.
```
Tip: if the tool cannot do 10 s, make 2 clips (day to golden, golden to night) and I will join them.

**room-garden.mp4**
```
Slow dolly-in on a cozy beachside guesthouse room: white linen bed with mosquito net, wooden shutters open to a lush garden and hammock porch, morning sunlight streaming, curtains moving in a sea breeze, warm natural wood and white decor. No people. 4:3, 5 seconds.
```
**room-suite.mp4**
```
Slow push-out from a king bed to a private balcony with a front-row ocean view at golden hour, linen curtains billowing, sea sparkling, a cup of tea on a small table. No people. 4:3, 5 seconds.
```
**room-villa.mp4**
```
Slow pan across a bright family villa living area with a small kitchenette, rattan furniture, fruit bowl, open doors to a sandy garden and palms, afternoon light. No people. 4:3, 5 seconds.
```
**dinner.mp4**
```
Beach dinner at dusk: a table with grilled fresh fish on a banana leaf, lanterns, candles flickering, waves rolling softly in the background, warm string lights, slow handheld-style drift. Hands pouring a drink only, no faces. 4:3, 5 seconds.
```

---

## 5. Brew & Co (café) · cream + coffee brown

Generate on **pure white** backgrounds (I blend with multiply onto the cream page).

| File | Type | Where it is used |
|---|---|---|
| `pour-sequence.mp4` | **scroll-scrub**, white bg | Pinned glass: ice, milk, espresso, straw (replaces the SVG glass) |
| `menu-coldbrew.mp4` ... `menu-cheesecake.mp4` | 5 loops, white bg | Menu hover visuals (replace the emoji that follows the cursor) |

**pour-sequence.mp4** (single continuous shot)
```
Studio macro on a pure white seamless background, locked-off camera, a tall clear glass centered. In one continuous take: ice cubes drop into the empty glass and settle with small splashes, then creamy white milk pours in and fills about half, then dark espresso is poured slowly from above and cascades through the milk in beautiful swirling layers, then a bright orange-red straw slides into the glass. Everything in ultra slow motion, crisp condensation on the glass, clean soft shadows. No hands, no people, no background elements. 10 seconds, 16:9, glass placed slightly right of center.
```
**menu-coldbrew.mp4**
```
A tall glass of black cold brew coffee with clear ice cubes on a pure white background, a single ice cube drops in creating a slow-motion splash and rising bubbles, condensation. Centered. 4 seconds, loop.
```
**menu-latte.mp4**
```
Overhead view of a white cup of latte on pure white background, milk poured to form a rosetta latte-art pattern in slow motion, gentle steam. Centered. 4 seconds, loop.
```
**menu-mocha.mp4**
```
A glass mug of mocha on pure white background, chocolate syrup drizzled in slow motion down the inside of the glass, whipped cream swirling on top, cocoa powder dusting falling. Centered. 4 seconds, loop.
```
**menu-croissant.mp4**
```
A golden flaky croissant on pure white background, pulled apart slowly revealing soft layered interior with a puff of warm steam and falling crumbs. Hands only. Centered. 4 seconds, loop.
```
**menu-cheesecake.mp4**
```
A slice of New York cheesecake with strawberry sauce on a white plate on pure white background, a fork cuts through it in slow motion, sauce drips, creamy texture visible. Centered. 4 seconds, loop.
```

---

## 6. Frame Studio (wedding photography) · near-black + lime

The 10 gallery cards become short cinematic clips. These are **AI-generated example looks**, so keep the "concept" badge. When a real photographer signs, swap them for their real work.

| File | Type | Where it is used |
|---|---|---|
| `card-01-wedding.mp4` ... `card-10-drone.mp4` | 10 tiles 3:4 | 3D ring gallery |
| `hero-bg.mp4` | loop | Hero background |

**hero-bg.mp4**
```
Abstract dark cinematic bokeh: warm golden fairy lights and out-of-focus candle flares drifting slowly on a near-black background, subtle film grain, soft light leaks in lime-green and amber at the edges, no subjects. 8 seconds, seamless loop.
```
**card-01-wedding.mp4**
```
South Asian wedding couple seen as silhouettes from behind at golden hour, standing together in a field, the bride's red saree and long veil flowing in the wind, backlit lens flare, slow motion, no faces visible. 3:4 vertical, 5 seconds.
```
**card-02-engagement.mp4**
```
Macro of a hand extended toward camera wearing an elegant diamond engagement ring, rack focus from the ring to soft bokeh sunset lights behind, slow motion, hand only. 3:4 vertical, 5 seconds.
```
**card-03-puberty.mp4**
```
Traditional Tamil Hindu coming-of-age ceremony details: a girl in a silk half-saree seen from the back and hands only, marigold and jasmine garlands, brass lamp (kuthuvilakku) flame flickering, rose petals falling in slow motion, warm festive light, no face. 3:4 vertical, 5 seconds.
```
**card-04-baby.mp4**
```
Soft macro of a newborn's tiny feet and curled toes on a cream knit blanket, a parent's hand gently touching them, window light, shallow depth of field, very slow motion, no faces. 3:4 vertical, 5 seconds.
```
**card-05-reception.mp4**
```
Champagne toast at an elegant reception: two glasses clink in slow motion, golden liquid splashing, sparkler lights and warm bokeh in the background, hands only, no faces. 3:4 vertical, 5 seconds.
```
**card-06-preshoot.mp4**
```
A couple walking hand in hand along a golden-hour beach, shown from behind in wide slow motion, long shadows, waves washing over their feet, warm sun flare, no faces. 3:4 vertical, 5 seconds.
```
**card-07-family.mp4**
```
A family of four holding hands walking away from camera along a tree-lined path in warm afternoon light, children skipping, leaves drifting, shallow depth of field, slow motion, no faces. 3:4 vertical, 5 seconds.
```
**card-08-birthday.mp4**
```
Macro of a birthday cake with lit candles, a child's hands clap, candles blown out in slow motion with smoke curling up, confetti falling, warm party bokeh. No faces. 3:4 vertical, 5 seconds.
```
**card-09-events.mp4**
```
Stage-lit event: colorful moving-head lights sweeping through haze above a dark crowd silhouette, lens flares, a hand holding a microphone in the foreground blurred, slow motion, no faces. 3:4 vertical, 5 seconds.
```
**card-10-drone.mp4**
```
Cinematic drone shot slowly rising over a coastal wedding venue by the sea at sunset, palm trees, a red carpet aisle with tiny guests, turquoise water and golden light, smooth forward glide. No close-ups of people. 3:4 vertical, 5 seconds.
```

---

## Priority order (if time is short)

Generate these first. They give the biggest visual jump for reels:

1. `sunsetstay/timelapse-day-to-night.mp4` (the best scroll effect)
2. `brewco/pour-sequence.mp4`
3. `spicefire/hero-handi.mp4` + `dish-01-biryani.mp4`..`dish-06-lassi.mp4`
4. `aurum/ring-spin.mp4`
5. `framestudio/card-01..10`
6. `lumiere/lit-bg.mp4` + `look-01..08`

## What I do once you drop the files
- Swap emoji / SVG / gradient tiles for `<video autoplay muted loop playsinline>`, with the poster image and the old visual as fallback.
- Scroll-scrub clips: tie `video.currentTime` to scroll progress (GSAP ScrollTrigger).
- Blend modes (`screen` on dark, `multiply` on cream) so black / white backgrounds vanish.
- Mobile: smaller crop, lazy loading, pause videos off-screen.

## Reminder
These are **AI-generated concept visuals**. Keep the "Concept design" badge. Never claim them as real client work or real photos.
