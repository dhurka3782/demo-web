# Image + video prompts: Thread House, BuildMart, Volt Hub (+ share images)

Drop a file in `public/media/<site>/` with the **exact name** below and it appears on the page by itself (`src/slot.js`). No file = the emoji/gradient fallback stays, nothing breaks. Aurum's clips are in `VIDEO_PROMPTS.md`.

Workflow that works best: make a **still first** (Midjourney / Flux / Nano Banana / Ideogram), then image-to-video (Veo 3, Kling, Runway, Hailuo). The still locks the look, the video only adds motion.

Rules from the design guide (ch. 18.5 / 18.6):
- **One light, one grade** per site: every image shares the same light direction and colour grade.
- **Cut-outs beat boxes**: products on a clean studio backdrop in the site's tint.
- Hero 16:9 or full bleed, cards 4:5, mobile 9:16. Keep the subject in the middle 60%.
- **Real over AI** for the shop itself. Use AI only for mood scenes and demo products. When you build a real client site, replace these with the shop's own photos.
- Avoid faces. Use hands, backs, fabric, details. No real brand logos or names anywhere.

## STYLE block (append to every prompt)
```
Photorealistic, premium commercial look, soft single key light from the left, shallow depth of field, gentle film grain, rich natural colour grade, sharp focus on the subject, clean composition, no text.
```
## NEGATIVE block
```
text, letters, captions, logos, brand names, watermark, UI, extra fingers, deformed hands, distorted faces, identifiable real person, flicker, jump cuts, camera shake, cartoon, illustration, low resolution, blur, oversaturation
```

## Compress (keeps pages fast on Sri Lankan mobile data)
```
# image -> webp or jpg, width 1080, under 150 KB
magick in.png -resize 1080x -quality 75 out.jpg
# hero loop video, muted, under 3 MB
ffmpeg -i in.mp4 -an -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 27 -preset slow -movflags +faststart out.mp4
```

---

## 1. Thread House (clothing) · `public/media/threadhouse/`
Look: porcelain `#FBFAF7`, terracotta `#B9532E`, sage `#8FA58C`. Warm, soft daylight, editorial.

| File | Ratio | Prompt (then add STYLE) |
|---|---|---|
| `hero.mp4` (5-8 s loop) | 9:16 | Slow gentle push-in on a linen shirt and a tan jacket hanging on a wooden rail in a bright minimal boutique, a soft breeze moves the fabric, warm daylight from a window on the left, cream wall, seamless loop, no people |
| `hero-2.jpg` | 1:1 | A long floral kurta on a wooden hanger against a soft sage green wall, side window light, fabric texture visible, editorial fashion still life |
| `hero-3.jpg` | 1:1 | A pair of clean white-and-tan sneakers on a sand-coloured plinth, soft shadow, warm studio backdrop, product photo |
| `cat-1.jpg` Women | 16:10 | Flat lay of folded women's festive outfits in rose and sage tones with a small scarf, top-down, linen background, soft daylight |
| `cat-2.jpg` Men | 4:5 | Folded linen shirts and a denim jacket stacked on a wooden table, top-down, neutral cream backdrop |
| `cat-3.jpg` Kids | 4:5 | Colourful children's t-shirt set and a small party frock laid flat on a pale peach background, top-down |
| `cat-4.jpg` Footwear | 4:5 | Sneakers and leather sandals arranged on a pale sage backdrop, three-quarter view, soft shadow |
| `p-1.jpg` Linen Shirt | 4:5 | A light blue linen shirt, ghost mannequin style, on a clean #EAD8C8 backdrop, soft contact shadow |
| `p-2.jpg` Denim Jacket | 4:5 | A mid-blue denim jacket, ghost mannequin, on #D9E0E8 backdrop |
| `p-3.jpg` Floral Kurta | 4:5 | A floral cotton kurta on a hanger, #F0D9DC backdrop |
| `p-4.jpg` Abaya Set | 4:5 | An elegant black abaya with subtle embroidery on a hanger, #E5DCF0 backdrop |
| `p-5.jpg` Kids Tee Set | 4:5 | A set of two kids t-shirts folded, bright but soft colours, #F4E2C4 backdrop |
| `p-6.jpg` Party Frock | 4:5 | A pink children's party frock on a small hanger, #F3D6E4 backdrop |
| `p-7.jpg` Sneakers | 4:5 | One street sneaker, three-quarter view, #D6E8D9 backdrop |
| `p-8.jpg` Sandals | 4:5 | A pair of simple tan leather sandals, #D9ECEC backdrop |

Keep all 8 `p-*` with the same light direction and the same crop so the grid looks like one shoot.

## 2. BuildMart (hardware, tiles, paint) · `public/media/buildmart/`
Look: charcoal `#16181B`, safety yellow `#FFC400`, **dusk** light (kit 06 Local Trust). Honest, working, not glossy.

| File | Ratio | Prompt |
|---|---|---|
| `hero.mp4` (6-8 s loop) | 16:9 | Slow lateral dolly along stacked timber planks, cement bags and PVC pipes in a tidy hardware yard at dusk, warm low sun from the right, a little dust floating in the light, no people, seamless loop |
| `job-1.jpg` | 4:5 | A half-built concrete house with timber roof rafters at golden hour, scaffolding, no workers visible, clear sky |
| `job-2.jpg` | 4:5 | A newly tiled bathroom wall with neat grey ceramic tiles, a copper tap and a bucket of tile adhesive, soft light |
| `job-3.jpg` | 4:5 | A neat electrical conduit run on a plastered wall with a switch socket set and a coil of copper cable, close up |

Category card banners (shown as a 170 px strip at the top of each category card). Landscape **16:9**, same dusk light and charcoal/yellow grade as the jobs above, subject in the middle 60%, no people.

| File | Card | Prompt |
|---|---|---|
| `cat-1.jpg` | Timber | Neatly stacked teak planks and plywood sheets in a covered timber yard, warm low dusk sun from the right, visible wood grain, shallow depth of field |
| `cat-2.jpg` | Cement & Bricks | Stacked grey cement bags beside a pallet of red clay bricks and a pile of river sand, hardware yard at dusk, warm low sun, honest working look |
| `cat-3.jpg` | Plumbing | Rows of white PVC pipes, brass gate valves and fittings laid on a workshop bench, side light, close up, a small blue water tank in the soft background |
| `cat-4.jpg` | Electrical | A coil of red and black copper cable, a pack of white switch sockets and LED bulbs on a dark workbench, one warm key light, close up |
| `cat-5.jpg` | Paint | A row of sealed paint cans in white, sand and yellow with a clean roller and brush on top, a faint drip of paint on one can, dusk light, shallow depth of field |
| `cat-6.jpg` | Tiles | Neat stacks of grey and warm-brown ceramic floor tiles with a box and tile spacers in front, three-quarter angle, soft side light |

Quick path: generate all six in one batch with the same STYLE block, name them in this order, then `node scripts/import-media.mjs buildmart <folder>` (put `job-1..3` first, then `cat-1..6`, 9 files, filename order).

Later, for each real client, replace with **their own dusk job photos**. That is the trust signal.

## 3. Volt Hub (electronics / mobile) · `public/media/volthub/`
Look: circuit `#080C12`, cyan `#22D3EE`, lime `#A3E635`. Studio spotlight, product only. Use a **generic, logo-free** phone.

Turntable clips (the colourway switch swaps these): 8 s, one continuous 360° rotation, locked camera, seamless loop, 1:1 or 3:4, **dark #080C12 backdrop** (the page is the same colour, so it blends in).

| File | Prompt |
|---|---|
| `turntable-midnight.mp4` | A sleek generic smartphone in midnight navy, no logo, slowly rotating 360 degrees on an invisible turntable, dark studio backdrop #080C12, one cyan rim light, soft floor reflection, seamless loop |
| `turntable-titanium.mp4` | Same phone in brushed titanium silver, identical camera, light and rotation speed |
| `turntable-lime.mp4` | Same phone in vivid volt-lime green, identical camera, light and rotation speed |

Generate the **midnight still first**, then use it as the first frame for the other two colours so the shape stays identical.

Device card photos (wired now: shown in a 200 px frame at the top of each card). Ratio **4:3 landscape**, product centred, on a **#121A24** backdrop with one cyan `#22D3EE` rim light and a soft floor reflection. Generic, logo-free devices. Keep the same light and camera angle for all six so the grid reads as one shoot.

| File | Card | Prompt (then add STYLE) |
|---|---|---|
| `p-1.jpg` | Nova 12 Pro | A sleek generic flagship smartphone in midnight navy, three-quarter view showing the screen and back edge, cyan rim light, dark studio backdrop #121A24, no logo |
| `p-2.jpg` | Nova 12 Lite | A slimmer generic budget smartphone in soft lime green, three-quarter view, same light and angle as p-1, dark studio backdrop #121A24, no logo |
| `p-3.jpg` | Slate Book 14 | A thin generic 14-inch laptop in space grey, half open at three-quarter angle, dark screen with a faint cyan glow, dark backdrop #121A24, no logo |
| `p-4.jpg` | Pulse Buds | A pair of generic wireless earbuds resting open in a rounded charging case, matte graphite, cyan rim light, dark backdrop #121A24, no logo |
| `p-5.jpg` | Tick Watch S | A generic round smartwatch with a dark display and a graphite sport strap, slightly angled, cyan rim light, dark backdrop #121A24, no logo, no readable text on the screen |
| `p-6.jpg` | Charge Pack 20K | A generic slim 20,000 mAh power bank in matte black with a small cyan LED strip, a short USB-C cable coiled beside it, dark backdrop #121A24, no logo |

Import: `node scripts/import-media.mjs volthub <folder>` (6 files, filename order = the table order).

## 4. Link-preview (WhatsApp / Facebook) images · `public/og/`
1200 x 630, JPG, under 200 KB. Text is allowed here **only if you add it afterwards in Canva** (AI text is unreliable).

| File | Prompt |
|---|---|
| `threadhouse.jpg` | Wide editorial shot of a boutique clothing rail in warm daylight, terracotta and sage tones, lots of empty space on the left for a title |
| `buildmart.jpg` | Wide dusk shot of a hardware yard with stacked timber and a yellow accent, empty space on the left |
| `volthub.jpg` | A phone on a dark studio sweep with cyan rim light, empty space on the left |

After deploying, replace the relative `og:image` paths with absolute URLs, or previews will not show.

## Animation notes (already built, from the guide)
- Reveals: headings rise word by word, images open like a window (clip-path inset 14% to 0), cards stagger 60-90 ms, play once.
- Micro: hover lift 4 px, press scale .96, button light sweep, magnetic CTAs on desktop.
- Signature per site: Thread House = editorial window reveals + marquee; BuildMart = the dimension line drawing itself + sticky quote button; Volt Hub = turntable + colourway switch + count-up spec bento.
- `prefers-reduced-motion` is respected; one effect per site, the rest stays calm.
