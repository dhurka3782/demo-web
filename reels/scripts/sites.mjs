// One place for everything per-reel. Edit hooks / timings here.
export const CONTACT = {
  brand: 'MDXTORA',
  domain: 'mdxtora.com',
  email: 'hello@mdxtora.com',
};

// path = folder in /concepts, intro = seconds to wait for the preloader, dur = seconds of scroll,
// from..to = fraction of the page that is scrolled, mouse = sweep the pointer (needed for lumiere's light)
export const SITES = {
  spicefire: {
    path: 'spicefire/', name: 'Spice & Fire', kind: 'Restaurant', enabled: true,
    hookEn: 'This website might make you crave Biryani',
    hookTa: 'இந்த website பார்த்தா பிரியாணி சாப்பிடணும்னு தோணும்',
    accent: '#ff4a1c', intro: 3.4, dur: 15, from: 0, to: 0.62, mouse: false,
  },
  lumiere: {
    path: 'lumiere/', name: 'Lumière', kind: 'Salon & Bridal', enabled: true,
    hookEn: 'Your salon website, but the light follows your cursor',
    hookTa: 'உங்க salon website-ல, cursor பின்னாடியே ஒளி வரும்',
    accent: '#f59db6', intro: 3.4, dur: 15, from: 0, to: 0.7, mouse: true,
  },
  brewco: {
    path: 'brewco/', name: 'Brew & Co', kind: 'Café', enabled: true,
    hookEn: 'Scroll to pour the coffee',
    hookTa: 'Scroll பண்ணுங்க, coffee ஊத்தும்',
    accent: '#ff5a36', intro: 3.4, dur: 15, from: 0, to: 0.55, mouse: false,
  },
  aurum: {
    path: 'aurum/', name: 'Aurum', kind: 'Jewellery', enabled: true,
    hookEn: 'A gold ring that spins as you scroll',
    hookTa: 'Scroll பண்ணா மோதிரம் சுத்தும்',
    accent: '#d9b24c', intro: 3.4, dur: 15, from: 0, to: 0.6, mouse: false,
  },
  sunsetstay: {
    path: 'sunsetstay/', name: 'Sunset Stay', kind: 'Guesthouse', enabled: true,
    hookEn: 'Scroll, and the day turns to night',
    hookTa: 'Scroll பண்ணா பகல் இரவா மாறும்',
    accent: '#ff8a3c', intro: 3.4, dur: 15, from: 0, to: 0.55, mouse: false,
  },
  // framestudio still uses gradient cards (no videos yet), so it is not rendered as a reel.
  framestudio: {
    path: 'framestudio/', name: 'Frame Studio', kind: 'Photography', enabled: false,
    hookEn: 'Walk through a portfolio in 3D', hookTa: 'Portfolio-வ 3D-ல நடந்து பாருங்க',
    accent: '#c8ff3d', intro: 3.4, dur: 15, from: 0, to: 0.6, mouse: false,
  },
};
