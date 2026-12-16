# New photo prompts (for the improved demos)

Use together with `IMAGE_VIDEO_PROMPTS.md`. Same rules: one light and one colour grade per site, no faces, no logos or real brand names, no text in the image.
Tools: Midjourney / Flux / Nano Banana / Ideogram. Ratio 4:5 for cards, 16:9 for banners, 1:1 for products.

**STYLE (append to every prompt):**
`Photorealistic, premium commercial look, soft single key light from the left, shallow depth of field, gentle film grain, rich natural colour grade, sharp focus on the subject, clean composition, no text.`

**NEGATIVE:**
`text, letters, captions, logos, brand names, watermark, UI, extra fingers, deformed hands, distorted faces, identifiable real person, cartoon, illustration, low resolution, blur, oversaturation`

> Note: these files are NOT wired into the pages yet. Save them in `public/media/<site>/` with the names below and tell me, and I will wire them in. For a real client, replace every one with the shop's own photos.

---

## Brew & Co · `public/media/brewco/` (new menu items, 1:1, café tint `#F6ECDC`, coral `#FF5A36`)
| File | Prompt |
|---|---|
| `menu-cappuccino.jpg` | A cappuccino in a white ceramic cup with simple latte art, on a light wood table, warm window light, top-down 45° angle |
| `menu-tea.jpg` | A glass cup of spiced milk tea with steam, a cinnamon stick and cardamom pods beside it, cream linen background |
| `menu-brownie.jpg` | A warm chocolate brownie square on a small plate with a drizzle of chocolate sauce, a fork at the edge, cream backdrop |

## Lumière · `public/media/lumiere/` (4:5, blush `#F3C6B2`, deep plum `#150D11`)
| File | Prompt |
|---|---|
| `pkg-bridal.jpg` | Bridal makeup flat lay: gold bangles, red bridal bangles, jasmine garland, lipstick and brushes on a soft pink silk cloth, top-down |
| `pkg-party.jpg` | Party makeup flat lay: eyeshadow palette, lip gloss, brushes and small gold earrings on a blush-pink surface, soft light |
| `before-after-hair.jpg` | Close-up of long dark hair, glossy and smooth, flowing over a shoulder from behind, soft studio light, no face |
| `before-after-skin.jpg` | Close-up of a hand holding a small jar of face cream beside a green leaf, soft glowing skin tone on the hand, clean pink backdrop |
| `studio.jpg` | Interior of a small elegant beauty salon: a styling chair, a round mirror with warm bulbs, plants, nobody in the frame, 16:9 |

## Sunset Stay · `public/media/sunsetstay/` (4:5, sunset orange `#FF8A3C`, dusk purple `#2A1346`)
| File | Prompt |
|---|---|
| `room-garden-2.jpg` | A guesthouse room with a wooden bed, white linen, a ceiling fan and a window opening onto green palms, morning light |
| `room-suite-2.jpg` | A private balcony with two chairs and a small table facing a calm sea at golden hour, wooden railing |
| `bathroom.jpg` | A clean tropical bathroom with a stone sink, white towels folded, a large leaf plant, soft light |
| `breakfast.jpg` | A breakfast table on a veranda: hoppers, coconut sambol, fruit plate, tea in a pot, sea blurred behind |
| `beach-path.jpg` | A sandy path through palm trees leading to the sea at sunset, 16:9, no people |

## Frame Studio · `public/media/framestudio/` (4:5, lime `#C8FF3D`, near-black `#0E0E10`)
Hands, details and backs only, no faces.
| File | Prompt |
|---|---|
| `album-wedding.jpg` | A wedding album open on a dark table, two gold rings resting on the page, a rose petal beside it |
| `album-engagement.jpg` | Two hands holding each other, a diamond ring on one finger, shallow depth of field, dark moody background |
| `album-baby.jpg` | Tiny baby feet in a soft white blanket, warm window light, shallow depth of field |
| `album-event.jpg` | A stage with warm string lights and blurred guests in the background, long exposure feel, no identifiable faces |
| `gear.jpg` | A professional camera with a lens on a dark wooden table, soft rim light, no brand marks visible |

## Aurum · `public/media/aurum/` (4:5, gold `#E6C36A`, dark `#0A0806`)
Collections for the page, each on a dark velvet backdrop.
| File | Prompt |
|---|---|
| `col-rings.jpg` | Three gold rings, one with a small stone, on black velvet, soft spotlight |
| `col-chains.jpg` | A fine gold chain coiled on dark stone, a tiny pendant, soft reflection |
| `col-bangles.jpg` | A stack of four thin gold bangles on a dark velvet stand |
| `col-earrings.jpg` | A pair of gold jhumka earrings hanging from a velvet bust, soft spotlight |
| `col-wedding.jpg` | A full gold bridal necklace set with matching earrings laid on deep red silk, top-down |

## Spice & Fire · `public/media/spicefire/` (4:5, ember `#E0431F`, dark `#0D0907`)
| File | Prompt |
|---|---|
| `dish-07-kottu.jpg` | A steaming plate of chicken kottu roti on a dark wooden table, chopped parathas, vegetables, lime wedge, warm light |
| `dish-08-naan.jpg` | Fresh garlic naan being torn open, steam rising, a small bowl of curry beside it, dark background |
| `dish-09-veg.jpg` | A vegetable dum biryani in a copper pot, saffron rice, fried onions, coriander on top |

## Homepage · `public/og/hub.jpg` (1200x630)
`A clean flat-lay of a phone showing a shop website mockup (abstract blocks, no text) beside a notebook and a coffee cup on a dark desk, gold accent light, 16:9`
Better: a real screenshot of the homepage on a phone mockup.

## Volt Hub · `public/media/volthub/` (3 new devices, 4:3 landscape, backdrop `#121A24`, cyan `#22D3EE` rim light)
Same light, camera angle and floor reflection as `p-1` to `p-6`, so the grid reads as one shoot. Generic, logo-free devices, no readable text on screens.
| File | Card | Prompt (then add STYLE) |
|---|---|---|
| `p-7.jpg` | Nova 11 | A generic mid-range smartphone in deep graphite blue, three-quarter view showing the screen and back edge, cyan rim light, dark studio backdrop #121A24, no logo, same angle as p-1 |
| `p-8.jpg` | Slate Book 15 Air | A thin generic 15.6-inch laptop in silver, half open at three-quarter angle, dark screen with a faint cyan glow, dark backdrop #121A24, no logo, same angle as p-3 |
| `p-9.jpg` | Case & Guard Pack | A generic clear phone case with a sheet of tempered glass screen guard leaning beside it, soft cyan rim light, dark backdrop #121A24, no logo |

Save as `public/media/volthub/p-7.jpg`, `p-8.jpg`, `p-9.jpg`. They show automatically, no code change needed.

## Lumière before / after · `public/media/lumiere/` (4:5, no faces, blush `#F3C6B2`, plum `#150D11`)
Used by the Before / After slider. **Make each pair from ONE base image**: generate the "before" first, then use it as the input image (image-to-image / edit) for the "after" so the framing, crop and background are identical. If a file is missing, the page shows a simulated sample, so these are optional.
| File | Prompt |
|---|---|
| `before-hair.jpg` | Close-up of long dark hair from behind falling over a shoulder, dry, frizzy and dull with flyaways, flat lighting, soft grey-pink backdrop, no face |
| `after-hair.jpg` | Edit the same image: the same hair now smooth, straight and glossy with a healthy shine, flyaways gone, warmer soft studio light, identical framing and backdrop |
| `before-skin.jpg` | Close-up of a bare shoulder and upper arm, slightly dull and uneven skin tone, flat even light, soft pink backdrop, no face, no tattoos, no jewellery |
| `after-skin.jpg` | Edit the same image: the same skin now even, soft and glowing with a natural healthy radiance, gentle warm light, identical framing and backdrop |

**Notes:** keep the change realistic (not over-retouched). For a real client, use their own client photos with written permission instead.

## Other new items (no photo needed)
BuildMart steel rod, Spice & Fire Chicken Kottu / Vegetable Dum Biryani / Garlic Naan and the Frame Studio comparison table appear as text rows, so they have no image slot. Say so if you want photos for them and I will add slots and prompts.
