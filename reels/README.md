# MDXTORA reels

```
npm install
npm run og        # hero screenshots (carousel) + link-preview images (concepts/public/og)
npm run record    # records each concept site, 1080x1920 clips -> public/clips (ribbon/CTA hidden via ?rec=1)
npm run render    # clips + hook + sound + end card -> out/reels/*.mp4, and out/carousel/*.png
npm run studio    # Remotion Studio to tweak design live
```
- Hooks, Tamil lines, scroll timing, accent colours: `scripts/sites.mjs`.
- End card / hook design: `src/Reel.jsx`. Carousel slides: `src/Slide.jsx`.
- Sound: `node scripts/gen-audio.mjs` makes original whoosh + soft beat (no copyright). Add trending/licensed music inside Instagram when posting.
- Uses installed Chrome (`CHROME_PATH` to override) and Remotion's bundled ffmpeg (`FFMPEG_PATH` to override).
- Recording is 540x960 CSS px (mobile layout) upscaled to 1080x1920. For a sharper master, screen-record the site at `?rec=1` on a phone.
