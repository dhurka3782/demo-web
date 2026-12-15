// Concept-site reels (one per MDXTORA concept). Same renderer as the product reels (ProductReel.jsx).
// Each reel = ONE continuous phone recording of the real concept site (scripts/record-concepts.mjs -> public/sclips/c-<site>.mp4),
// sliced into scenes. `start` = second in the recording, `dur` = seconds on screen, `en` = on-screen headline,
// `say` = the Tamil line the voice-over reads in that scene (used to generate ../CONCEPT_REELS.md).
// When the voice audio arrives: drop it in public/vo3/<site>.mp3, set `vo`, then retime `dur` sentence by sentence.
import { PFPS } from './products.js';
import { VO } from './vo-timing.js';
export { PFPS };

// Closing pitch, same on every reel: custom UI/UX, proper backend, affordable price, contact by email or DM.
const PITCH = 'உங்க business-க்கும் இப்படி ஒரு website வேணுமா? உங்க விருப்பப்படி customize பண்ண UI/UX-ஓட, சரியான backend-ஓட, எந்த மாதிரி website-ஐயும் affordable price-ல செஞ்சு தருவோம். hello@mdxtora.com-க்கு email பண்ணுங்க, இல்ல DM பண்ணி, உங்களுக்கு என்ன வேணும், எப்படி வேணும்னு சொல்லுங்க.';
const base = { endSec: 11, endPoints: ['Custom UI/UX, made for you', 'Proper backend, not just a pretty page', 'Affordable price'], endSay: PITCH,  endSplit: 0, pill: ' · concept by MDXTORA', cta: { title: '', ta: '' }, qr: 'ui/qr-qrinst.png', domain: '' };
const c = (site) => `sclips/c-${site}.mp4`;

export const CONCEPTS = {
  spicefire: {
    ...base, id: 'spicefire', name: 'Spice & Fire', accent: '#e8b04a', kind: 'Restaurant',
    scenes: [
      { clip: c('spicefire'), start: 1.2, dur: 4.4, en: ['Own a restaurant?', 'Take orders without calls.'], say: 'Restaurant நடத்துறீங்களா? Phone-ல வர்ற orders-ஐ எல்லாம் ஒரே இடத்துல handle பண்ணணுமா?' },
      { clip: c('spicefire'), start: 6.4, dur: 5.6, pos: 'top', en: ['Menu to order,', 'in one scroll.'], say: 'இது Spice & Fire, ஒரு concept website. Customer menu-வை பார்த்த உடனே, order பண்ற மனநிலைக்கு வந்துடுவாங்க.' },
      { clip: c('spicefire'), start: 12.0, dur: 4.6, pos: 'top', en: ['Tap to add.', 'The cart fills up.'], say: 'பிடிச்சதை ஒரு tap-ல cart-ல சேர்க்கலாம். Call பண்ணவோ, type பண்ணவோ வேணாம்.' },
      { clip: c('spicefire'), start: 21.0, dur: 6.0, pos: 'top', en: ['Pickup or delivery.', 'Pick a time.'], say: 'Pickup-ஆ delivery-ஆ, எப்ப வேணும்னு customer-ஏ தேர்வு பண்ணுவாங்க. உங்களுக்கு order தெளிவா, தவறு இல்லாம வரும்.' },
      { clip: c('spicefire'), start: 27.4, dur: 4.6, pos: 'top', en: ['Name. Phone.', 'Order placed.'], say: 'பேரும் phone number-ம் மட்டும் போதும். Order உடனே confirm.' },
      { clip: c('spicefire'), start: 33.4, dur: 3.6, pos: 'top', en: ['Straight to', 'the owner’s phone.'], say: 'உண்மையான website-ல, இந்த order நேரா உங்க phone-க்கு வரும்.' },
    ],
  },

  lumiere: {
    ...base, id: 'lumiere', name: 'Lumière', accent: '#f3c6b2', kind: 'Salon & Bridal',
    scenes: [
      { clip: c('lumiere'), start: 1.0, dur: 4.8, en: ['Own a salon?', 'Bookings without the DMs.'], say: 'Salon நடத்துறீங்களா? Booking-க்காக DM-லயும் call-லயும் நேரம் போகுதா?' },
      { clip: c('lumiere'), start: 4.6, dur: 5.4, en: ['Services and prices,', 'clear at a glance.'], say: 'இது Lumière, ஒரு concept website. Customer-க்கு உங்க service-ம் விலையும் ஒரே இடத்துல தெளிவா தெரியும்.' },
      { clip: c('lumiere'), start: 10.0, dur: 3.4, pos: 'top', en: ['Tap a service.', 'Booking starts.'], say: 'Service-ஐ தொட்டா, booking அங்கேயே ஆரம்பிக்கும்.' },
      { clip: c('lumiere'), start: 13.8, dur: 6.4, pos: 'top', en: ['Pick a day and time.', 'Taken slots are greyed.'], say: 'Date எடுங்க, time எடுங்க. ஏற்கனவே booked ஆன slot grey-ஆ இருக்கும், double booking ஆகாது.' },
      { clip: c('lumiere'), start: 20.2, dur: 3.2, pos: 'top', en: ['Name. Number.', 'Confirm.'], say: 'பேரும் number-ம் போட்டா, booking confirm.' },
      { clip: c('lumiere'), start: 23.4, dur: 3.0, pos: 'top', en: ['Booked.', 'No DM back-and-forth.'], say: 'உண்மையான site-ல இது உங்க calendar-க்கே வரும்.' },
    ],
  },

  aurum: {
    ...base, id: 'aurum', name: 'Aurum', accent: '#e6c36a', kind: 'Jewellery',
    scenes: [
      { clip: c('aurum'), start: 1.2, dur: 4.6, en: ['Jewellery shop?', 'Turn enquiries into visits.'], say: 'Jewellery கடை நடத்துறீங்களா? விலை கேட்டு மட்டும் போறவங்கள, வாங்க வர்றவங்களா மாத்தணுமா?' },
      { clip: c('aurum'), start: 7.4, dur: 5.0, pos: 'top', en: ['Browse the', 'collection from home.'], say: 'இது Aurum, ஒரு concept website. Customer வீட்டுல இருந்தே, பொறுமையா உங்க collection-ஐ பார்க்கலாம்.' },
      { clip: c('aurum'), start: 16.0, dur: 3.2, pos: 'top', en: ['Pick a piece.'], say: 'விரும்பின piece-ஐ தேர்வு பண்ணுங்க.' },
      { clip: c('aurum'), start: 19.4, dur: 5.4, pos: 'top', en: ['Slide the weight.', 'Estimate updates live.'], note: 'Sample gold rates in this concept', say: 'Weight-ஐ slide பண்ணா, estimate உடனே மாறும். இங்க இருக்கிற gold rate sample தான்.' },
      { clip: c('aurum'), start: 24.8, dur: 4.4, pos: 'top', en: ['Book a private viewing.'], say: 'பிடிச்சிருந்தா, private viewing book பண்ணலாம்.' },
      { clip: c('aurum'), start: 31.2, dur: 3.5, pos: 'top', en: ['Viewing booked.', 'Customer arrives ready.'], say: 'Customer விலை தெரிஞ்சு, நம்பிக்கையோட கடைக்கு வருவாங்க.' },
    ],
  },

  sunsetstay: {
    ...base, id: 'sunsetstay', name: 'Sunset Stay', accent: '#ffd27a', kind: 'Guesthouse',
    scenes: [
      { clip: c('sunsetstay'), start: 3.4, dur: 4.6, en: ['Own a guesthouse?', 'Bookings while you sleep.'], say: 'Guesthouse நடத்துறீங்களா? ஒவ்வொரு enquiry-க்கும் தனித்தனியா பதில் சொல்லவே நேரம் போகுதா?' },
      { clip: c('sunsetstay'), start: 10.0, dur: 6.0, en: ['Rooms, prices, location', 'on one page.'], say: 'இது Sunset Stay, ஒரு concept website. Guest-க்கு room, விலை, இடம் எல்லாம் ஒரே page-ல தெளிவா தெரியும்.' },
      { clip: c('sunsetstay'), start: 18.0, dur: 3.4, pos: 'top', en: ['Rooms with prices.'], say: 'Room-ஐ தொட்டா, booking ஆரம்பிக்கும்.' },
      { clip: c('sunsetstay'), start: 22.2, dur: 4.4, pos: 'top', en: ['Pick your dates.', 'Booked days greyed.'], say: 'Date எடுத்து, எத்தனை night-னு சொல்லலாம்.' },
      { clip: c('sunsetstay'), start: 26.6, dur: 4.6, pos: 'top', en: ['Choose a room.', 'Add the beach dinner.'], say: 'Beach dinner சேர்த்தா, மொத்த விலை உடனே தெரியும்.' },
      { clip: c('sunsetstay'), start: 31.4, dur: 3.8, pos: 'top', en: ['Guests. Name.', 'Request sent.'], say: 'பேரும் number-ம் போட்டா, request போயிடும்.' },
      { clip: c('sunsetstay'), start: 35.6, dur: 2.5, pos: 'top', en: ['Even at midnight.'], say: 'ராத்திரி 12 மணி enquiry-யும் miss ஆகாது.' },
    ],
  },

  brewco: {
    ...base, id: 'brewco', name: 'Brew & Co', accent: '#ff5a36', kind: 'Café',
    scenes: [
      { clip: c('brewco'), start: 3.2, dur: 4.2, en: ['Café queue too long?', 'Let them pre-order.'], say: 'Café-ல queue நீளமா இருக்கா? Pre-order பண்ண விடுங்க.' },
      { clip: c('brewco'), start: 8.0, dur: 5.0, en: ['See the menu.', 'Order before arriving.'], say: 'இது Brew & Co, ஒரு concept website. Customer menu-வை பார்த்து, வர்றதுக்கு முன்னாடியே order பண்ணிடலாம்.' },
      { clip: c('brewco'), start: 19.5, dur: 4.6, pos: 'top', en: ['Tap + on what', 'you want.'], say: 'Menu-ல பிடிச்சத + தொட்டா போதும்.' },
      { clip: c('brewco'), start: 24.2, dur: 5.0, pos: 'top', en: ['Your cart.', 'Pick the pickup time.'], say: 'எப்ப வருவீங்கன்னு time எடுங்க.' },
      { clip: c('brewco'), start: 29.8, dur: 3.6, pos: 'top', en: ['Just a name.'], say: 'பேர் மட்டும் போட்டா போதும்.' },
      { clip: c('brewco'), start: 34.0, dur: 3.7, pos: 'top', en: ['Pickup code.', 'Skip the queue.'], say: 'ஒரு pickup code கிடைக்கும். Counter-ல காட்டினா போதும், காத்திருக்க வேணாம்.' },
    ],
  },

  framestudio: {
    ...base, id: 'framestudio', name: 'Frame Studio', accent: '#c8ff3d', kind: 'Photography',
    scenes: [
      { clip: c('framestudio'), start: 2.0, dur: 4.4, en: ['Photographer?', 'Let clients book online.'], say: 'Photographer-ஆ? Date free-ஆன்னு கேக்குற messages-லயே நாள் போகுதா?' },
      { clip: c('framestudio'), start: 9.0, dur: 6.0, en: ['Show your work.', 'Get the booking.'], say: 'இது Frame Studio, ஒரு concept website. உங்க work-ஐ பார்த்தவங்க, அங்கேயே book பண்ணிடலாம்.' },
      { clip: c('framestudio'), start: 16.8, dur: 3.6, pos: 'top', en: ['Pick a package.'], say: 'Package-ஐ தொட்டா, booking ஆரம்பிக்கும்.' },
      { clip: c('framestudio'), start: 20.6, dur: 6.4, pos: 'top', en: ['Pick the shoot.', 'Only free dates.'], say: 'என்ன shoot-னு தேர்வு பண்ணி, calendar-ல free date-ஐ எடுக்கலாம். Booked date-ஐ select பண்ணவே முடியாது.' },
      { clip: c('framestudio'), start: 28.0, dur: 4.2, pos: 'top', en: ['Name. Number.', 'Date held.'], say: 'பேரும் number-ம் போட்டா, அந்த date hold ஆகும்.' },
      { clip: c('framestudio'), start: 33.0, dur: 3.8, pos: 'top', en: ['No more “is my', 'date free?” calls.'], say: 'இனி date free-ஆன்னு கேக்குற call வேணாம்.' },
    ],
  },
};

// Voice-over timing: scene 1 = AI hook clip, last scene = AI owner clip, recorded UI scenes are sped/slowed to the voice.
for (const [id, t] of Object.entries(VO)) {
  const cfg = CONCEPTS[id], n = cfg.scenes.length;
  cfg.vo = `vo3/${id}.mp3`;
  cfg.endSec = t.end;
  cfg.endBg = `c-${id}-lap.mp4`;
  cfg.scenes = cfg.scenes.map((sc, i) => {
    const D = t.durs[i];
    if (i === 0) return { ...sc, clip: `c-${id}-hook.mp4`, start: 0, dur: D, rate: Math.min(1, 6 / D) };
    if (i === n - 1) return { ...sc, clip: `c-${id}-owner.mp4`, start: 0, dur: D, rate: Math.min(1, 6 / D) };
    return { ...sc, rate: Math.max(0.55, Math.min(1.6, sc.dur / D)), dur: D };
  });
}
// Keep start + dur + 0.25 s (scene overlap) at least 0.1 s inside the recording, or Remotion times out seeking past the end.
export const conceptFrames = (cfg) => Math.round((cfg.scenes.reduce((a, s) => a + s.dur, 0) + cfg.endSec) * PFPS);
