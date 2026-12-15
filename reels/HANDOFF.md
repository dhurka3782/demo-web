# Handoff: MDXTORA product reels (QRinst, Faviqo, Wayvert)

Written 2026-12-08. Read this first when the user says "clips vandhuduchu" / continues the reels.
User speaks Tanglish (Tamil + English). Reply in Tanglish, short and direct.

## Where things are

| What | Path |
|---|---|
| Reel scenes + timing (the file to edit) | `src/products.js` |
| Reel renderer (captions, chips, end card, audio) | `src/ProductReel.jsx` |
| Render command | `cd reels && node scripts/render-products.mjs [qrinst\|faviqo\|wayvert]` |
| Output | `out/products/{qrinst,faviqo,wayvert}.mp4` (old versions: `out/products_old/`) |
| User's recorded Tamil voice-over (raw) | `ElevenLabs_*.mp3` in `reels/` (copied to `public/vo2/a.mp3`=QRinst, `b.mp3`=Faviqo, `c.mp3`=Wayvert) |
| Voice used by the reel (loudness-normalised) | `public/vo2/an.mp3`, `bn.mp3`, `cn.mp3` (set by `vo:` in `products.js`) |
| Real site screen recordings | `public/sclips/*.mp4` (made by `scripts/record-products.mjs`, flows in `scripts/product-flows.mjs`) |
| AI person/prop clips | `public/pclips/*.mp4` (originals in `../products/`) |
| Green-screen tool (phone mock UI on AI clips) | `scripts/greenscreen2.py` (stabilised); old: `greenscreen.py` |
| Clip prompts given to user | `../REEL_CLIP_PROMPTS.md` |
| Posting plan, captions, schedule | `../PRODUCT_REEL_POSTS.md` |
| Old TTS scripts (no longer used by reels) | `scripts/gen-vo.py`, `public/vo/` |

## What is done

- Shaky phone screens fixed: `greenscreen2.py` tracks the screen on every frame and smooths it. Clips `qr-owner, qr-scan, fav-tap, wv-traveller` were regenerated with it. Reel fps is 24 (same as the clips).
- Removed the Tamil black caption pill. English headline only. End card still has "Free-ஆ try பண்ணுங்க" (asked the user, no answer yet).
- User recorded their own Tamil voice (ElevenLabs, ~56 s / 50 s / 45 s). Reels are retimed sentence by sentence to it (scene `dur` values add up to the sentence times). Verified with Whisper (a=QRinst, b=Faviqo, c=Wayvert). Whisper garbled parts of Tamil, so some timings are estimated from silence gaps: the user must listen and report any off-sync scene.
- Real screen recordings of the live sites are used for every "screen" moment (Faviqo icon kit, Faviqo OG generator, QRinst generator/sign-in for dynamic, Wayvert home/budget/visa/packing/time). Real dashboard of QRinst cannot be recorded (needs sign-in), so the phone mock UI (`qr-owner` clip) is still used for "dashboard" and "scan counts" moments.
- Real clips only record at 540x960 CSS px, 2x, with a tap ripple.

## Last render state

All three reels were rendered at 23:00-23:06 on 8 Dec with the real site recordings and checked by contact sheet and volume (mean about -18.5 dB, peak -4 dB): `qrinst.mp4` 56.5 s, `faviqo.mp4` 51.5 s, `wayvert.mp4` 45.8 s. Nothing needs re-rendering until new clips arrive.
Known visual nits (not fixed): the "X by MDXTORA" pill sits over the website header in screen scenes; captions cover the lower part of screen recordings.

## WAITING ON THE USER: AI clips (see `../REEL_CLIP_PROMPTS.md`)

User will drop new clips into `reels/public/pclips/`. Expected names:

| File | Priority | Replaces / goes in |
|---|---|---|
| `qr-hook.mp4` | A | QRinst scene 1 (0-6.1 s, "Menu price changed?") |
| `qr-table.mp4` | A | QRinst "Scan it" scene (28.4-32 s) |
| `wv-desk.mp4` | A | Wayvert scene 2 (4.4-13.6 s, "How many tabs?" with chips) |
| `qr-crossout.mp4` | B | QRinst scene 2 (6.1-11.8 s) instead of `qr-menu-paper` |
| `qr-laptop.mp4` | B | QRinst "Change the menu from your dashboard" (19.5-24.6 s) |
| `fav-night.mp4` | B | Faviqo scene 1 (0-6.4 s) |
| `fav-confused.mp4` | B | Faviqo scene 2 (6.4-9.7 s) |
| `fav-share.mp4` | B | Faviqo share-image scene (38.9-44.9 s), can mix with `fav-og` real recording |
| `wv-passport.mp4` | B | Wayvert visa scene (28.3-34.9 s), can mix with `wv-visa` recording |
| `wv-packing.mp4` | B | Wayvert packing scene (34.9-38.5 s) |

They may not send all of them. Use what arrives, keep the existing clip for the rest.

## What to do when the clips arrive

1. `ls reels/public/pclips` and `ffprobe` each new file (duration, fps, size, audio). If a clip is not 9:16 or has a visible watermark (CapCut AI watermark at top-left was on earlier clips), crop-zoom it like `greenscreen2.py --crop-wm` does (zoom 1.09 anchored bottom-right) or ask.
2. Check each new clip with a contact sheet. If a phone/laptop screen shows something fake or glowing green, tell the user; otherwise use as is.
3. Edit scenes in `src/products.js`: change `clip:` to the new file and set `start:` so the best part plays. Do NOT change `dur:` (it follows the voice). New clips are 24 fps like before. If a clip is shorter than its scene, `loop` is on in `ProductReel.jsx`; prefer a `start` that avoids a visible jump, or use `rate:` (playbackRate) below 1 to slow it.
4. Keep the headline captions (`en:`) matching what the voice says at that moment.
5. Render: `node scripts/render-products.mjs` (about 5 min each; run in background).
6. Check contact sheets and audio (`ffmpeg -i out/products/X.mp4 -af volumedetect -vn -f null -` should be mean about -18 dB, peak below -1 dB).
7. Update `../PRODUCT_REEL_POSTS.md` only if reel length or claims changed.
8. Tell the user: files, lengths, which clips were used where, and anything not verified (they must listen for sync).

## Open issues to tell the user (do not forget)

1. **Wayvert live rates are stale.** `https://wayvert.mdxtora.com/api/rates` returns `updatedAt` 2026-11-22 (provider `open.er-api.com`), so the currency page shows "Saved rates, not current". The Tamil voice says "Live exchange rates". The reel avoids the currency page for now. Offered to fix in `d:\Development\Projects\product\travel-planner` (`src/lib/server/rates.ts`: pick the freshest provider instead of the first valid one). User has not answered. Ask before touching that repo.
2. End card text "Free-ஆ try பண்ணுங்க" (Tamil): user did not say whether to remove it.
3. Faviqo OG checker is not live (Worker not deployed). Only the OG generator is shown and mentioned. Test one OG image in WhatsApp before posting the Faviqo reel.
4. Truthful claims only: QRinst scan counts are visible to the owner only (not public, not "analytics"); rotating QR codes are Dev Plus API only (not in reels); dynamic codes need a free account. Wayvert has 73 destinations and 199 passports (verified on the live site).
5. Phone-screen mock UIs in `qr-owner`, `qr-scan` are illustrations (sample values). Say so if asked.

## Posting (already planned, see `../PRODUCT_REEL_POSTS.md`)

QRinst Day 1, Wayvert Day 4, Faviqo Day 7, 7:30 PM Sri Lanka time. Original audio 100%, any music 5-8%.

## Commands cheat sheet

```
cd d:/Development/Projects/product/post/reels
node scripts/record-products.mjs [clip names]     # re-record real site clips (needs internet; Chrome installed)
node scripts/render-products.mjs [qrinst|faviqo|wayvert]
python scripts/greenscreen2.py IN.mp4 OUT.mp4 image.png@0 [image2.png@3.0] [--thr=40] [--crop-wm]
npm run studio                                    # Remotion Studio to preview
```
Notes: the shell tool times out at 2 min for foreground commands, so run renders with `run_in_background`. Python printing Tamil to the console needs `python -X utf8`.


---

# CONCEPT SITE REELS (added 2026-12-09)

User asked: analyse each concept site, add the best UI/UX (conversion flows) to each, make a demo reel per concept to win customers, polish the old reels, give clip prompts; user gives voice if I give transcripts.

## What was built
- **Flows** in `concepts/` (shared engine `src/flow.js` + `src/flow.css`, per-site config in each `main.js`): spicefire order+cart, lumiere booking, aurum estimate+viewing (SAMPLE gold rates, labelled), sunsetstay booking request, brewco pre-order+pickup code, framestudio free-date calendar. Demo only, nothing is sent; confirmation screen says so + "I want this for my business" mailto. README table in `concepts/README.md`. Hub tags updated.
- Bug found+fixed: `gsap.from()` on rows inside a `display:none` sheet never played (flow opened empty). `open()` now shows the sheet before `draw()`.
- **Reels**: `src/concepts.js` (scenes, captions, `say` = Tamil transcript line per scene) rendered by `ProductReel.jsx` (added: optional `vo`, `pos:'top'` captions, `note`, `pill`). Composition ids `C-<site>`. Render: `node scripts/render-concepts.mjs [site]` -> `out/concepts/<site>.mp4` (draft, no voice, about 32-40 s). Old scroll-only reels in `out/reels/` are superseded.
- Recording: `node scripts/record-concepts.mjs [site]` records ONE continuous phone clip per site (`public/sclips/c-<site>.mp4`, with tap ripples). Flows are scripted at the top of that file. Static end holds need the last-frame-duration fix (already in).
- Tests: `node scripts/test-flows.mjs [--desk]` drives every flow to confirmation; `node scripts/shots.mjs <dir>` screenshots.
- Docs for the user: `../CONCEPT_REELS.md` (voice transcripts, generated by `node scripts/gen-concept-doc.mjs`), `../CONCEPT_CLIP_PROMPTS.md` (12 optional AI clips: hook A + owner-phone payoff B).

## WAITING ON THE USER
1. Voice audio per reel -> `reels/public/vo3/<site>.mp3` (spicefire, lumiere, aurum, sunsetstay, brewco, framestudio). Then: set `vo: 'vo3/<site>.mp3'` in `concepts.js`, run Whisper/silence detection, retime each scene `dur` (and shift `start` to keep the matching screen moment), regenerate the doc, re-render, check volume (mean about -18 dB), tell user to listen for sync.
2. Optional AI clips in `public/pclips/` named `c-<site>-hook.mp4` (replaces scene 1) and `c-<site>-owner.mp4` (new scene after the confirmation screen). Same process as the product clips above.

## Nits / not verified
- Draft reels have no voice, only the soft beat. Timings are estimates until the voice arrives.
- Flow demos use today-based dates; booked/taken slots are deterministic fake data.
- Lumiere on a phone: the light drifts by itself (no cursor); on desktop it follows the cursor.
- Not posted anywhere. Posting plan for these is not written yet (offer: 6 reels, Instagram, same 7:30 PM slot as products).
