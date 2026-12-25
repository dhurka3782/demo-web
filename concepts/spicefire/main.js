import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, fillWords, revealUp, cursor, ribbon, magnet, video, playInView } from '../src/core.js';
import { flow, qty, opt, chip, field, rs, esc } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { sparks, torch } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

// Videos live in public/media/spicefire/
const DISHES = [
  { name: 'Biryani', file: 'dish-01-biryani', g: '#e0431f', bg: '#150a06', price: 1450, desc: 'Long-grain basmati, dum-sealed with slow-cooked chicken, saffron and fried onions.' },
  { name: 'Makhani', file: 'dish-02-makhani', g: '#d9731c', bg: '#1d0b07', price: 1250, desc: 'Butter chicken in a silky tomato-cashew gravy. Best with hot naan.' },
  { name: 'Tandoori', file: 'dish-03-tandoori', g: '#ff4a1c', bg: '#170909', price: 1650, desc: 'Marinated overnight, charred in the clay oven, smoky to the bone.' },
  { name: 'Seekh', file: 'dish-04-seekh', g: '#b8421a', bg: '#10120a', price: 1350, desc: 'Hand-pressed minced kebabs, grilled on skewers over open coal.' },
  { name: 'Dal', file: 'dish-05-dal', g: '#d9a21c', bg: '#170f05', price: 750, desc: 'Black dal simmered for 12 hours with butter and a smoked finish.' },
  { name: 'Lassi', file: 'dish-06-lassi', g: '#f0a81c', bg: '#150d06', price: 450, desc: 'Thick mango lassi, chilled, to put the fire out.' },
];

ribbon('Spice & Fire');
sparks('#ffb347'); torch('.hero', { r: 300, a: .5 });

// ---- trust layer: progress, proof, reviews, FAQ, live hours (sample content)
const HOURS = [[660,1320],[660,1320],[660,1320],[660,1320],[660,1320],[660,1320],[660,1320]];
progressBar('#e8b04a');
schema({ type: 'Restaurant', name: 'Spice & Fire (concept)', desc: 'Dum-cooked biryani and fire-grilled tandoor in Batticaloa.', street: 'Main Street', phone: '+94 XX XXX XXXX', price: 'Rs 450 - Rs 1,650', hours: HOURS, themeColor: '#0d0907' });
extras({
  before: '.visit', title: 'Guests keep coming back for the handi.', eyebrow: 'Loved locally',
  theme: { bg: '#120c09', fg: '#fff4e0', mut: '#b9a48a', line: 'rgba(255,244,224,.14)', card: 'rgba(255,244,224,.05)', acc: '#e8b04a', on: '#1a0d05', font: 'Inter, system-ui, sans-serif', head: "'Playfair Display', serif" },
  stats: [['9', '', 'Dishes on the menu (sample)'], ['6', '', 'Signature dishes'], ['4.8', '★', 'Sample rating'], ['25', ' min', 'Typical pickup']],
  reviews: [
    { n: 5, who: 'Arun · Batticaloa', t: 'Opened the handi at the table and the whole room smelled of saffron. Best biryani in town, no contest.' },
    { n: 5, who: 'Nisha · Kalmunai', t: 'Ordered delivery for a family dinner. Still piping hot, and the tandoori was properly smoky.' },
    { n: 4, who: 'Dilan · Colombo', t: 'Stopped here on a road trip. The makhani with hot naan is dangerous. We went back the next day.' },
    { n: 5, who: 'Priya · Eravur', t: 'The mango lassi puts the fire out. Staff were warm and quick even on a Friday night.' },
  ],
  faq: [
    ['Do you deliver, and how far?', 'Yes, around Batticaloa town for Rs 250. For bigger orders we can arrange a driver, just ask when you order.'],
    ['Can I order for a party or function?', 'Yes. Handis for 10 to 100 people, ready at a time you choose. Order a day ahead for the best result.'],
    ['How spicy is it?', 'Medium by default. Tell us “mild” or “extra fire” and the kitchen adjusts.'],
    ['Is there vegetarian food?', 'Dal, paneer dishes and a vegetable dum biryani are on the menu every day.'],
  ],
  visit: { hours: HOURS, name: 'Spice & Fire', street: 'Main Street', phone: '+94 XX XXX XXXX', cta: 'Order online', note: 'Concept address and number. Your real details go here.' },
});

// ---- ORDER FLOW: dishes -> pickup/delivery -> details -> ticket (demo)
const lines = (s) => DISHES.map((d, i) => ({ d, n: +s['d' + i] || 0 })).filter((x) => x.n);
const SIDES = [['Chicken Kottu', 'Chopped roti, egg, vegetables, spice', 1100], ['Vegetable Dum Biryani', 'Dum-sealed with saffron, served with raita', 1100], ['Garlic Naan', 'Hot from the tandoor', 180]];
const sLines = (s) => SIDES.map((d, i) => ({ d, n: +s['s' + i] || 0 })).filter((x) => x.n);
const ADDONS = [['Raita', 'Cool cucumber yoghurt', 200], ['Extra salad', 'Onion, lime, green chilli', 150]];
const PORTION = { Regular: 0, Large: 400 };
const xLines = (s) => ADDONS.map((a, i) => ({ a, n: +s['x' + i] || 0 })).filter((x) => x.n);
const big = (s) => lines(s).reduce((a, x) => a + (s['pt' + DISHES.indexOf(x.d)] === 'Large' ? x.n * PORTION.Large : 0), 0);
const itemsTotal = (s) => lines(s).reduce((a, x) => a + x.n * x.d.price, 0) + sLines(s).reduce((a, x) => a + x.n * x.d[2], 0) + xLines(s).reduce((a, x) => a + x.n * x.a[2], 0) + big(s);
const fee = (s) => (s.mode === 'delivery' ? 250 : 0);
const order = flow({
  id: 'order', name: 'Spice & Fire', title: 'Order from Spice & Fire', cta: 'Place order', persist: true, motion: 'ember', presentation: 'sheet',
  theme: { bg: '#17100c', fg: '#fff4e0', mut: '#b9a48a', line: 'rgba(255,244,224,.14)', card: 'rgba(255,244,224,.05)', acc: '#e8b04a', on: '#1a0d05', font: 'Inter, system-ui, sans-serif', head: "'Playfair Display', serif" },
  init: { mode: 'pickup', portion: 'Regular', when: 'ASAP', spice: 'Medium', note: '', name: '', phone: '', addr: '' },
  steps: [
    { title: 'Pick your dishes', hint: 'Tap + to add. Every dish is cooked fresh when you order.', ok: (s) => lines(s).length + sLines(s).length > 0,
      body: (s) => DISHES.map((d, i) => qty('d' + i, d.name, d.desc.split(',')[0].split('.')[0], d.price, +s['d' + i] || 0)).join('') + '<p class="fl-lbl">More from the kitchen</p>' + SIDES.map((d, i) => qty('s' + i, d[0], d[1], d[2], +s['s' + i] || 0)).join('') },
    { title: 'Pickup or delivery?',
      body: (s) => opt('mode', 'pickup', 'Pickup', 'Ready in about 25 minutes', 'Free', s.mode) + opt('mode', 'delivery', 'Delivery', 'About 45 minutes, Batticaloa town', rs(250), s.mode) +
        '<p class="fl-lbl">When?</p><div class="fl-chips">' + ['ASAP', '7:30 PM', '8:00 PM', '8:30 PM'].map((t) => chip('when', t, t, s.when)).join('') + '</div>' +
        (lines(s).length ? '<p class="fl-lbl">Portion</p>' + lines(s).map((x) => { const i = DISHES.indexOf(x.d); return '<p class="fl-note" style="margin:6px 0 4px">' + esc(x.d.name) + (x.n > 1 ? ' × ' + x.n : '') + '</p><div class="fl-chips">' + ['Regular', 'Large'].map((v) => chip('pt' + i, v, v === 'Large' ? 'Large +' + rs(PORTION.Large) : v, s['pt' + i] || 'Regular')).join('') + '</div>'; }).join('') : '') +
        '<p class="fl-lbl">Add-ons</p>' + ADDONS.map((a, i) => qty('x' + i, a[0], a[1], a[2], +s['x' + i] || 0)).join('') +
        '<p class="fl-lbl">Spice level</p><div class="fl-chips">' + ['Mild', 'Medium', 'Extra fire'].map((t) => chip('spice', t, t, s.spice)).join('') + '</div>' +
        field('note', 'Special instructions (optional)', s.note, { ph: 'e.g. no onions, extra raita' }) },
    { title: 'Almost there', hint: 'So we can call you when it is ready.',
      ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7 && (s.mode === 'pickup' || s.addr.trim().length > 3),
      body: (s) => field('name', 'Your name', s.name, { ph: 'e.g. Arun', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) + (s.mode === 'delivery' ? field('addr', 'Delivery address', s.addr, { ph: 'House no, street', auto: 'street-address' }) : '') },
  ],
  total: (s) => (itemsTotal(s) ? { label: s.mode === 'delivery' ? 'Total incl. delivery' : 'Total', value: rs(itemsTotal(s) + fee(s)) } : null),
  bar: (s) => { const c = lines(s).reduce((a, x) => a + x.n, 0) + sLines(s).reduce((a, x) => a + x.n, 0); return c ? { count: c, label: 'View order', value: rs(itemsTotal(s)) } : null; },
  finish: {
    tag: 'Order placed', title: (s) => `Thank you, ${esc(s.name.split(' ')[0])}!`,
    lead: (s) => (s.mode === 'delivery' ? 'Your handi is being sealed and will be on its way.' : 'Your handi is being sealed. It will be ready for pickup shortly.'),
    ticket: (s) => [['Order', '#SF-' + (1000 + Math.floor(Math.random() * 9000))], ...lines(s).map((x) => [`${x.n} × ${x.d.name}`, rs(x.n * x.d.price)]), ...sLines(s).map((x) => [`${x.n} × ${x.d[0]}`, rs(x.n * x.d[2])]), ...xLines(s).map((x) => [`${x.n} × ${x.a[0]}`, rs(x.n * x.a[2])]), big(s) > 0 && ['Large portions', '+' + rs(big(s))], s.mode === 'delivery' && ['Delivery', rs(250)], ['Total', rs(itemsTotal(s) + fee(s))], ['Spice', s.spice], s.note.trim() && ['Note', esc(s.note)], ['Name', esc(s.name)], ['Phone', esc(s.phone)], [s.mode === 'delivery' ? 'Deliver to' : 'Pickup', s.mode === 'delivery' ? esc(s.addr) : esc(s.when)]],
    note: 'On a real site this order lands on the owner’s phone the moment it is placed, with no paper slips and no missed calls.',
  },
});
const addBtn = $('#dAdd');
let curDish = 0;
addBtn.addEventListener('click', () => {
  order.add('d' + curDish, 1, $('.d-stage'), 'ember');
  addBtn.classList.remove('pop'); void addBtn.offsetWidth; addBtn.classList.add('pop');
});
cursor();
magnet();

// ---- hero videos (steam over the handi + floating spices)
const heroMedia = $('#heroMedia');
const vHandi = video('spicefire/hero-handi.mp4', { autoplay: true, cls: 'v-handi' });
const vSpices = video('spicefire/hero-spices.mp4', { autoplay: true, cls: 'v-spices' });
heroMedia.append(vHandi, vSpices);
[vHandi, vSpices].forEach((v) => playInView(v));

// ---- story fire
const vFire = video('spicefire/story-fire.mp4', { autoplay: true });
$('#storyMedia').appendChild(vFire);
playInView(vFire);

function intro() {
  const chars = splitChars($('#mega'));
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from(heroMedia, { opacity: 0, duration: 1.8, ease: 'power2.out' }, 0)
    .from(chars, { yPercent: 115, rotate: 6, duration: 1.2, stagger: 0.06 }, 0.1)
    .from('.hero .eyebrow, .hero .sub, .hero .btn', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=0.7')
    .from('.nav', { y: -40, opacity: 0, duration: 0.8 }, 0.6);

  gsap.to(vSpices, { scale: 1.3, yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to(vHandi, { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.mega', { scale: 1.25, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: '.hero', start: '40% top', end: 'bottom top', scrub: true } });
}

// ---- pinned dish sequence (real dish videos cross-fade)
function dishes() {
  const dots = $('#dDots');
  DISHES.forEach(() => dots.appendChild(document.createElement('i')));
  const holder = $('#dMedia');
  const vids = DISHES.map((d) => {
    const v = video(`spicefire/${d.file}.mp4`);
    holder.appendChild(v);
    return v;
  });
  const name = $('#dName'), desc = $('#dDesc'), num = $('#dNum'), sec = $('.dishes');
  let cur = -1;
  function show(i) {
    if (i === cur) return;
    const d = DISHES[i], dir = i > cur ? 1 : -1;
    const prev = cur;
    cur = i;
    curDish = i;
    addBtn.textContent = `+ Add to order · ${rs(d.price)}`;
    $$('i', dots).forEach((x, k) => x.classList.toggle('on', k === i));
    gsap.to(sec, { backgroundColor: d.bg, duration: 0.8 });
    gsap.to('.d-glow', { background: `radial-gradient(circle, ${d.g} 0%, transparent 62%)`, duration: 0.8 });
    if (prev > -1) gsap.to(vids[prev], { opacity: 0, scale: 1.1, duration: 0.45, ease: 'power2.in', onComplete: () => vids[prev].pause() });
    vids[i].currentTime = 0;
    vids[i].play().catch(() => {});
    gsap.fromTo(vids[i], { opacity: 0, scale: 0.88, rotate: 3 * dir }, { opacity: 1, scale: 1, rotate: 0, duration: 0.9, ease: 'power3.out', delay: prev > -1 ? 0.15 : 0 });
    name.textContent = d.name;
    desc.textContent = d.desc;
    num.textContent = String(i + 1).padStart(2, '0');
    const ch = splitChars(name);
    gsap.from(ch, { yPercent: 110 * dir, duration: 0.7, stagger: 0.04, ease: 'power4.out' });
    gsap.fromTo(desc, { y: 16, opacity: 0 }, { y: 0, opacity: 0.85, duration: 0.6, delay: 0.15 });
  }
  ScrollTrigger.create({
    trigger: sec, start: 'top top', end: '+=' + DISHES.length * 85 + '%', pin: true,
    onUpdate: (s) => show(Math.min(DISHES.length - 1, Math.floor(s.progress * DISHES.length))),
  });
  show(0);
}

smooth();
preload(() => intro());
dishes();
fillWords($('#fill'));
revealUp();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(13,9,7,.74)', accent: '#e8b04a', grain: 0.06, heads: ['.visit h2'], cards: ['.info'] });
