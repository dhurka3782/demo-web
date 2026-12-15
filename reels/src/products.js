// Product reel configs (plain JS so both Remotion and the render script can import it).
// Clips live in public/pclips (green phone screens already replaced by scripts/greenscreen.py).
export const PFPS = 24; // matches the source clips (24fps) so frames are never duplicated = no judder
export const END_SEC = 5.2; // product CTA + website CTA

export const PRODUCTS = {
  // Scene durations follow the recorded voice-over (public/vo2/*.mp3) sentence by sentence.
  qrinst: {
    id: 'qrinst',
    name: 'QRinst',
    domain: 'qrinst.mdxtora.com',
    accent: '#2dd4bf',
    qr: 'ui/qr-qrinst.png',
    vo: 'vo2/an.mp3',
    endSec: 6.4, endSplit: 3.2,
    scenes: [
      { clip: 'qr-hook.mp4', dur: 6.1, en: ['Menu price changed?', 'Everything is printed.'] },
      { clip: 'qr-crossout.mp4', dur: 5.7, en: ['Reprint every table?', 'Money and time gone.'] },
      { clip: 'sclips/qr-dynamic.mp4', start: 1.5, dur: 7.7, en: ['QRinst.', 'Dynamic QR codes.'] },
      { clip: 'qr-laptop.mp4', dur: 5.1, en: ['Change the menu', 'from your dashboard.'] },
      { clip: 'qr-menu-paper.mp4', start: 0.5, dur: 3.8, big: true, en: ['Print once.', 'Edit forever.'] },
      { clip: 'qr-table.mp4', dur: 3.6, en: ['Scan it.', 'New menu, instantly.'] },
      { clip: 'qr-owner.mp4', start: 4, dur: 3.9, dim: true, chips: ['Scan counts', 'In your dashboard', 'Only you see them'], step: 30 },
      { clip: 'sclips/qr-gen.mp4', start: 1, dur: 8.8, en: ['Static QR codes', 'free. No account.'] },
      { clip: 'sclips/qr-dynamic.mp4', start: 4, dur: 5.4, en: ['PDF · Menu · Card', 'Free account.'] },
    ],
    cta: { title: 'Try QRinst free.', ta: 'Free-ஆ try பண்ணுங்க' },
  },

  faviqo: {
    id: 'faviqo',
    name: 'Faviqo',
    domain: 'faviqo.mdxtora.com',
    accent: '#ff5c8a',
    qr: 'ui/qr-faviqo.png',
    vo: 'vo2/bn.mp3',
    endSec: 6.6, endSplit: 3.3,
    scenes: [
      { clip: 'fav-night.mp4', rate: 0.94, dur: 6.4, en: ['That tiny tab icon', 'is a favicon.'] },
      { clip: 'fav-confused.mp4', dur: 3.3, en: ['No favicon?', 'Looks unfinished.'] },
      { clip: 'sclips/fav-home.mp4', start: 9, dur: 9.1 },
      { clip: 'sclips/fav-home.mp4', start: 2, dur: 3, en: ['One logo.', 'Once.'] },
      { clip: 'sclips/fav-home.mp4', start: 5, dur: 10.3, chips: ['favicon.ico + SVG', 'Apple touch icon', 'Android + maskable', 'web manifest', 'One ZIP, ready'], delay: 6, step: 46 },
      { clip: 'sclips/fav-home.mp4', start: 0, dur: 6.8, en: ['No upload.', 'No account.'] },
      { clip: 'fav-share.mp4', dur: 2.8, en: ['Share image too.', 'Every social size.'] },
      { clip: 'sclips/fav-og.mp4', start: 0, rate: 1.6, dur: 3.2, en: ['Share image too.', 'Every social size.'] },
    ],
    cta: { title: 'Try Faviqo free.', ta: 'Free-ஆ try பண்ணுங்க' },
  },
  wayvert: {
    id: 'wayvert',
    name: 'Wayvert',
    domain: 'wayvert.mdxtora.com',
    accent: '#34d399',
    qr: 'ui/qr-wayvert.png',
    vo: 'vo2/cn.mp3',
    endSec: 5.2, endSplit: 2.6,
    scenes: [
      { clip: 'wv-traveller.mp4', dur: 4.4, en: ['Planning a trip?', 'How many tabs?'] },
      { clip: 'wv-desk.mp4', rate: 0.66, dur: 9.2, chips: ['Currency', 'Budget', 'Visa', 'Packing list'], delay: 20, step: 50 },
      { clip: 'sclips/wv-home.mp4', start: 5, dur: 6, en: ['All in one place.', 'No sign-up.'] },
      { clip: 'sclips/wv-budget.mp4', start: 7, dur: 8.7, en: ['AI trip budget.', 'Labelled as an estimate.'] },
      { clip: 'wv-passport.mp4', dur: 2.8, en: ['Visa check.', '199 passports.'] },
      { clip: 'sclips/wv-visa.mp4', start: 5.6, dur: 3.8, en: ['Visa check.', '199 passports.'] },
      { clip: 'wv-packing.mp4', dur: 3.6, chips: ['Packing list', 'Time zones', 'Tipping guide'], step: 24 },
      { clip: 'wv-traveller.mp4', start: 3, dur: 2.1, big: true, en: ['Free.', 'No login.'] },
    ],
    cta: { title: 'Try Wayvert free.', ta: 'Free-ஆ try பண்ணுங்க' },
  },
};

export const reelFrames = (cfg) => Math.round((cfg.scenes.reduce((a, s) => a + s.dur, 0) + (cfg.endSec ?? END_SEC)) * PFPS);
