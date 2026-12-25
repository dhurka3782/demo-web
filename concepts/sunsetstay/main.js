import { gsap, ScrollTrigger, $, $$, smooth, preload, revealUp, cursor, ribbon, magnet, video, playInView, scrubber } from '../src/core.js';
import { flow, opt, chip, field, dayStrip, rs, esc, fmtDay, fromIso, iso } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { skyScroll, ripple } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Sunset Stay');
skyScroll([['#ffb27a','#ff6a88'],['#ff8a5c','#7a4fd0'],['#4b3fb0','#14183f'],['#0a0d24','#05071a']]); ripple('rgba(255,210,122,.8)');

// ---- trust layer (sample content). Reception is open every day.
const HOURS = [[360,1380],[360,1380],[360,1380],[360,1380],[360,1380],[360,1380],[360,1380]];
progressBar('#ffd27a');
schema({ type: 'LodgingBusiness', name: 'Sunset Stay (concept)', desc: 'Beach guesthouse on Pasikudah Road, Batticaloa.', street: 'Pasikudah Road', phone: '+94 XX XXX XXXX', price: 'Rs 9,500 - Rs 32,000', hours: HOURS, themeColor: '#0a0d24' });
extras({
  before: '#book', title: 'Guests plan the next visit before they leave.', eyebrow: 'Guest stories',
  theme: { bg: '#0a0d24', fg: '#fff', mut: '#9aa0cf', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#ffd27a', on: '#2b1000', font: "'DM Sans', system-ui, sans-serif", head: 'Fraunces, serif' },
  stats: [['4', '', 'Room types'], ['2', ' min', 'Walk to the beach'], ['4.9', '★', 'Sample rating'], ['24', '/7', 'Reception']],
  reviews: [
    { n: 5, who: 'The Fernandos · Family Villa', t: 'The kids lived on the sand and we ate grilled fish with our feet in the water. Perfect for six of us.' },
    { n: 5, who: 'Ravi & Anu · Sea View Suite', t: 'Woke up to the sunrise from the balcony. The owner arranged our dinner on the beach without us asking twice.' },
    { n: 5, who: 'Hannah · Solo trip', t: 'Safe, clean and so peaceful. I answered work emails from the hammock and did not want to leave.' },
    { n: 4, who: 'Prakash · Garden Room', t: 'Great value so close to the sea. Breakfast was fresh and plentiful.' },
  ],
  faq: [
    ['What are check-in and check-out times?', 'Check-in from 2:00 PM, check-out by 11:00 AM. Early or late can usually be arranged, just ask.'],
    ['Is breakfast included?', 'Yes, a fresh Sri Lankan breakfast comes with every room.'],
    ['Can you arrange transport?', 'We arrange airport or bus-station pickup and local tuk-tuk or van tours at fair fixed prices.'],
    ['How do I pay?', 'A small advance holds your dates. The rest is paid when you arrive.'],
  ],
  visit: { hours: HOURS, name: 'Sunset Stay', street: 'Pasikudah Road', phone: '+94 XX XXX XXXX', cta: 'Plan your stay', note: 'Concept address and number. Your real details go here.' },
});

// ---- BOOKING REQUEST FLOW: dates -> room -> guests + details (demo)
const ROOMS = { garden: ['Garden Room', 'Fan or AC · hammock porch', 9500], suite: ['Sea View Suite', 'King bed · private balcony', 18500], villa: ['Family Villa', '2 bedrooms · sleeps 6', 32000] };
const DINNER = 4500;
const N = (s) => { const k = s.out && s.day ? Math.round((fromIso(s.out) - fromIso(s.day)) / 864e5) : 0; return k >= 1 && k <= 7 ? k : +s.nights; };
const outDay = (s) => { const d = fromIso(s.day); d.setDate(d.getDate() + N(s)); return iso(d); };
const outStrip = (s) => {
  const o = [], cur = outDay(s);
  for (let k = 1; k <= 7; k++) {
    const d = fromIso(s.day); d.setDate(d.getDate() + k);
    o.push(`<button type="button" class="fl-day${iso(d) === cur ? ' on' : ''}" data-set="out" data-val="${iso(d)}" aria-label="Check out ${d.toDateString()}"><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`);
  }
  return `<div class="fl-days" role="group">${o.join('')}</div>`;
};
const price = (s) => (s.room ? ROOMS[s.room][2] * N(s) + (s.dinner === 'yes' ? DINNER * s.guests : 0) : 0);
const stay = flow({
  id: 'stay', name: 'Sunset Stay', title: 'Plan your stay', cta: 'Send request', motion: 'wave', presentation: 'page',
  theme: { bg: '#121638', fg: '#fff', mut: '#9aa0cf', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#ffd27a', on: '#2b1000', font: "'DM Sans', system-ui, sans-serif", head: 'Fraunces, serif', r: '28px' },
  init: { day: '', out: '', nights: '2', room: '', dinner: 'no', guests: '2', kids: '0', name: '', phone: '' },
  steps: [
    { title: 'When are you coming?', hint: 'Greyed dates are fully booked.', ok: (s) => !!s.day,
      body: (s) => dayStrip('day', s.day, { n: 21, skip: (d) => d.getDate() % 9 === 0 }) + (s.day ? '<p class="fl-lbl">Check-out day</p>' + outStrip(s) + `<p class="fl-note">${N(s)} night${N(s) > 1 ? 's' : ''}, out on ${fmtDay(outDay(s), { weekday: 'long', day: 'numeric', month: 'long' })}</p>` : '<p class="fl-note">Pick a check-in day first.</p>') },
    { title: 'Choose your room', ok: (s) => !!s.room,
      body: (s) => Object.entries(ROOMS).map(([k, v]) => opt('room', k, v[0], v[1], rs(v[2]) + ' / night', s.room)).join('') + '<p class="fl-lbl">Make it special</p>' + opt('dinner', s.dinner === 'yes' ? 'no' : 'yes', 'Beach dinner each night', 'Fresh catch on the sand, table by the water', '+' + rs(DINNER) + ' pp', s.dinner === 'yes' ? 'yes' : '__') },
    { title: 'Guests and contact', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7,
      body: (s) => '<p class="fl-lbl" style="margin-top:0">Guests</p><div class="fl-chips">' + ['1', '2', '3', '4', '5', '6'].map((n) => chip('guests', n, n, s.guests)).join('') + '</div>' + '<p class="fl-lbl">Children (under 12)</p><div class="fl-chips">' + ['0', '1', '2', '3'].map((n) => chip('kids', n, n, s.kids)).join('') + '</div>' + field('name', 'Your name', s.name, { ph: 'e.g. Nisha', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (s.room ? { label: `${N(s)} night${N(s) > 1 ? 's' : ''}${s.dinner === 'yes' ? ' + dinners' : ''}`, value: rs(price(s)) } : null),
  finish: {
    tag: 'Request sent', title: (s) => `See you by the sea, ${esc(s.name.split(' ')[0])}`, lead: () => 'This is a booking request, not a confirmed booking. The owner confirms availability and the final rate.',
    ticket: (s) => [['Room', ROOMS[s.room][0]], ['Check-in', fmtDay(s.day, { weekday: 'short', day: 'numeric', month: 'long' })], ['Check-out', fmtDay(outDay(s), { weekday: 'short', day: 'numeric', month: 'long' })], ['Guests', s.guests + (+s.kids ? ` + ${s.kids} child${+s.kids > 1 ? 'ren' : ''}` : '')], s.dinner === 'yes' && ['Beach dinners', `${s.guests} × ${rs(DINNER)}`], ['Estimated total', rs(price(s))], ['Request', '#SS-' + (100 + Math.floor(Math.random() * 900))]],
    note: 'On a real site the request goes to the owner and the guest gets a confirmation. No phone tag, no missed enquiries at midnight.',
  },
});
$$('.cards article[data-room]').forEach((a) => {
  const go = () => { if (a.dataset.room === 'dinner') stay.set('dinner', 'yes'); else stay.set('room', a.dataset.room); stay.open(a, 'wave'); };
  a.addEventListener('click', go);
  a.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});
cursor();
magnet();

// stars (fade in at the end of the day)
const stars = $('#stars');
for (let i = 0; i < 70; i++) {
  const s = document.createElement('i');
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;transform:scale(${0.6 + Math.random() * 1.4})`;
  stars.appendChild(s);
}

// real day -> sunset timelapse, scrubbed by scroll (public/media/sunsetstay/)
const vSky = video('sunsetstay/timelapse-day-to-night.mp4', { loop: false });
$('#skyMedia').appendChild(vSky);
const setSky = scrubber(vSky);

const scene = $('.scene');
const caps = $$('.cap');

function build() {
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: scene, start: 'top top', end: '+=380%', pin: true, scrub: 0.8,
      onUpdate: (s) => setSky(s.progress),
    },
  });
  // the clip ends at sunset: a navy overlay + stars + moon finish the night
  tl.fromTo('#night', { opacity: 0 }, { opacity: 0.35, duration: 0.5 }, 1.9)
    .to('#night', { opacity: 0.92, duration: 0.6 }, 2.4)
    .to('#stars', { opacity: 1, duration: 0.6 }, 2.45)
    .fromTo('#moon', { top: '30%', opacity: 0 }, { top: '12%', opacity: 1, duration: 0.55 }, 2.45)
    .to('.hint', { opacity: 0, duration: 0.3 }, 0.2)
    .to('#h1', { yPercent: -8, opacity: 0.0, duration: 0.6 }, 2.4);

  // captions swap at the quarter points
  const marks = [0, 0.75, 1.75, 2.55];
  marks.forEach((m, i) => {
    if (i === 0) return;
    tl.to(caps[i - 1], { opacity: 0, y: -14, duration: 0.25 }, m - 0.12)
      .fromTo(caps[i], { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, m);
  });
  tl.to({}, { duration: 0.001 }, 3); // total length = 3
}

function intro() {
  const lines = $$('.line');
  gsap.from(lines, { yPercent: 110, duration: 1.3, stagger: 0.15, ease: 'power4.out' });
  gsap.from('.copy .eyebrow, .caps, .nav', { opacity: 0, y: 24, duration: 1, stagger: 0.1, delay: 0.5 });
  gsap.from('#skyMedia', { opacity: 0, scale: 1.08, duration: 2, ease: 'power3.out' });
}

// room cards: real clips, play when visible
$$('.ph').forEach((el) => {
  const v = video(`sunsetstay/${el.dataset.v}.mp4`, { autoplay: true });
  el.appendChild(v);
  playInView(v);
});

smooth();
preload(intro);
build();
revealUp();
gsap.from('.cards article', { y: 80, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.cards', start: 'top 80%' } });

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(14,18,44,.55)', accent: '#ffd27a', grain: 0.05, heads: ['.rooms h2', '.book h2'], media: ['.cards .ph'] });
