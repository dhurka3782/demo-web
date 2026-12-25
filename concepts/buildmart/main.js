import { gsap, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet } from '../src/core.js';
import { flow, qty, chip, field, esc } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { polish } from '../src/polish.js';
import { slots, reveal } from '../src/slot.js';
import './style.css';

ribbon('BuildMart Hardware');

// ---- sample catalogue. No prices on purpose: hardware changes daily, so we quote. No brand logos.
const CATS = [
  ['🪵', 'Timber', [['Teak plank', '2" × 6" · per 12 ft'], ['Plywood sheet', '8 × 4 ft · 18 mm'], ['Roofing rafter', '2" × 3" · per 12 ft']]],
  ['🧱', 'Cement, Steel & Bricks', [['Cement bag', '50 kg'], ['Steel rod (TMT)', '12 mm · per 12 ft'], ['Clay bricks', 'per 100'], ['River sand', 'per cube']]],
  ['🔧', 'Plumbing', [['PVC pipe', '1" · per 10 ft'], ['Gate valve', 'brass · 1/2"'], ['Water tank', '1000 L']]],
  ['💡', 'Electrical', [['Copper wire', '2.5 mm · 100 m roll'], ['Switch socket set', 'pack of 5'], ['LED bulb', '9 W · pack of 10']]],
  ['🎨', 'Paint', [['Emulsion paint', 'white · 4 L'], ['Weather coat', 'exterior · 4 L'], ['Brush & roller set', '5 pieces']]],
  ['🟫', 'Tiles', [['Floor tile', '600 × 600 · per box'], ['Wall tile', '300 × 600 · per box'], ['Tile adhesive', '20 kg']]],
];
const ITEMS = CATS.flatMap(([, , list]) => list);
let k = 0;
$('#cats').innerHTML = CATS.map(([em, name, list]) => `<article class="cat" data-cursor="Add"><div class="cimg slot" data-img="buildmart/cat-${CATS.findIndex((c) => c[1] === name) + 1}.jpg" data-alt="${name}"></div><header><h3>${name}</h3></header><ul>${list.map(([n, d]) => `<li><span><b>${n}</b><small>${d}</small></span><button type="button" class="add" data-i="${k++}" aria-label="Add ${n} to quote">+ Add</button></li>`).join('')}</ul></article>`).join('');

// ---- trust layer (sample content)
const HOURS = [null, [450, 1080], [450, 1080], [450, 1080], [450, 1080], [450, 1080], [450, 960]];
progressBar('#ffc400');
schema({ type: 'HardwareStore', name: 'BuildMart Hardware (concept)', desc: 'Building materials, tools and paint with written quotations and delivery.', street: 'Station Road, Meeravodai', phone: '+94 XX XXX XXXX', price: 'Quotation on request', hours: HOURS, themeColor: '#16181b' });
extras({
  before: '.visit', title: 'Quoted fast. Ready when you arrive.', eyebrow: 'Builders say',
  theme: { bg: '#16181b', fg: '#f4f4f1', mut: '#a1a1a6', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#ffc400', on: '#16181b', font: "'Inter', system-ui, sans-serif", head: "'Archivo', sans-serif" },
  stats: [['6', '', 'Material categories'], ['1', ' h', 'Quotation reply'], ['4.7', '★', 'Sample rating'], ['0', '', 'Surprise charges']],
  reviews: [
    { n: 5, who: 'Contractor · Sample', t: 'I send the full list in the morning, the quote is back before lunch and the lorry is loaded when I arrive.' },
    { n: 5, who: 'Homeowner · Sample', t: 'They explained what I actually needed for my bathroom and did not oversell. Honest shop.' },
    { n: 4, who: 'Site supervisor · Sample', t: 'Delivery to site was on time and the count matched the bill.' },
  ],
  faq: [
    ['Why no prices on the site?', 'Material prices move week to week. We send a written quotation so the price you get is the price you pay.'],
    ['Do you deliver to site?', 'Yes, by lorry or three-wheeler depending on the load. Delivery charge is added to the quote.'],
    ['Can I return unopened items?', 'Sample policy. Your shop\'s real returns policy goes here.'],
    ['Do you supply contractors on credit?', 'Sample answer. If your shop offers contractor accounts, the terms go here.'],
  ],
  visit: { hours: HOURS, name: 'BuildMart Hardware', street: 'Station Road, Meeravodai', phone: '+94 XX XXX XXXX', cta: 'Request quotation', note: 'Concept address and number. Your real details go here.' },
});

// ---- QUOTATION FLOW: materials -> job + delivery -> details -> quote reference (demo)
const UNITS = {
  'Teak plank': ['plank', 'bundle of 10'], 'Plywood sheet': ['sheet', 'bundle of 5'], 'Roofing rafter': ['piece', 'bundle of 10'],
  'Cement bag': ['bag', '10 bags', 'pallet'], 'Steel rod (TMT)': ['rod', 'bundle'], 'Clay bricks': ['100', '1,000'], 'River sand': ['cube', 'half cube'],
  'PVC pipe': ['pipe', 'bundle'], 'Gate valve': ['piece', 'box'], 'Water tank': ['tank'], 'Copper wire': ['roll', '2 rolls'], 'Switch socket set': ['pack', 'box'], 'LED bulb': ['pack', 'carton'],
  'Emulsion paint': ['tin', 'box of 4'], 'Weather coat': ['tin', 'box of 4'], 'Brush & roller set': ['set', 'box'], 'Floor tile': ['box', 'pallet'], 'Wall tile': ['box', 'pallet'], 'Tile adhesive': ['bag', '10 bags'],
};
const unitsOf = (m) => UNITS[m[0]] || ['piece', 'box'];
const unitOf = (s, i) => s['u' + i] || unitsOf(ITEMS[i])[0];
const lines = (s) => ITEMS.map((m, i) => ({ m, i, n: +s['m' + i] || 0, u: unitOf(s, i) })).filter((x) => x.n);
const count = (s) => lines(s).reduce((a, x) => a + x.n, 0);
const quote = flow({
  id: 'quote', name: 'BuildMart Hardware', title: 'Request a quotation', cta: 'Send request', persist: true, motion: 'blueprint', presentation: 'page',
  theme: { bg: '#202226', fg: '#f4f4f1', mut: '#a1a1a6', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#ffc400', on: '#16181b', font: "'Inter', system-ui, sans-serif", head: "'Archivo', sans-serif", r: '14px' },
  init: { job: 'Home build', how: 'Pickup', when: 'This week', addr: '', note: '', name: '', phone: '' },
  steps: [
    { title: 'What do you need?', hint: 'Set quantities. No prices yet, we quote.', ok: (s) => lines(s).length > 0, body: (s) => ITEMS.map((m, i) => qty('m' + i, m[0], m[1], 0, +s['m' + i] || 0) + ((+s['m' + i] || 0) && unitsOf(m).length > 1 ? '<div class="fl-chips" style="margin:-4px 0 12px">' + unitsOf(m).map((u) => chip('u' + i, u, u, unitOf(s, i))).join('') + '</div>' : '')).join('') },
    { title: 'About the job', body: (s) => '<div class="fl-chips">' + ['Home build', 'Repair', 'Contractor'].map((j) => chip('job', j, j, s.job)).join('') + '</div><div class="fl-chips" style="margin-top:14px">' + chip('how', 'Pickup', 'Pick up at the shop', s.how) + chip('how', 'Site delivery', 'Deliver to site', s.how) + '</div>' + field('note', 'Anything else? (optional)', s.note, { ph: 'e.g. need by Friday' }) },
    { title: 'Where do we send the quote?', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7 && (s.how === 'Pickup' || s.addr.trim().length > 3), body: (s) => (s.how === 'Site delivery' ? field('addr', 'Delivery location', s.addr, { ph: 'Site address or town', auto: 'street-address' }) : '') + '<p class="fl-lbl">Needed by</p><div class="fl-chips">' + ['Today', 'Tomorrow', 'This week', 'Flexible'].map((t) => chip('when', t, t, s.when)).join('') + '</div>' + field('name', 'Your name', s.name, { ph: 'e.g. Kumar', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  onChange: (s) => document.body.classList.toggle('has-list', count(s) > 0),
  total: (s) => (count(s) ? { label: 'Items on your list', value: String(count(s)) } : null),
  bar: (s) => (count(s) ? { count: count(s), label: 'View quote list', value: lines(s).length + ' items' } : null),
  finish: {
    tag: 'Request sent', title: (s) => `${esc(s.name.split(' ')[0])}, we are pricing it`, lead: () => 'This is a quotation request. The shop replies with a written price. Reply time is set by your shop.',
    ticket: (s) => [['Quote ref', '<em class="fl-code">BM-' + (1000 + Math.floor(Math.random() * 9000)) + '</em>'], ...lines(s).map((x) => [esc(x.m[0]), '× ' + x.n + ' ' + esc(x.u)]), ['Job', esc(s.job)], ['Handover', esc(s.how)], s.how === 'Site delivery' && ['Deliver to', esc(s.addr)], ['Needed by', esc(s.when)], ['Name', esc(s.name)], ['Phone', esc(s.phone)]],
    note: 'On a real site this lands in the shop owner’s phone or inbox, with the full list, instead of a long phone call.',
  },
});
$$('.cat .add').forEach((b) => b.addEventListener('click', (e) => {
  e.stopPropagation();
  quote.add('m' + b.dataset.i, 1, b.closest('.cat'), 'blueprint');
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}));

slots();
reveal(['#cats', '.st', '.jg']);
cursor();
magnet();
function intro() {
  gsap.from(splitChars($('.big')), { yPercent: 110, opacity: 0, duration: 1, stagger: 0.025, ease: 'power4.out' });
  gsap.from('.lead, .btns, .eyebrow, .badges li', { y: 24, opacity: 0, duration: 1, stagger: 0.1, delay: 0.5 });
}
smooth();
preload(intro);
revealUp();
polish({ nav: 'rgba(22,24,27,.82)', accent: '#ffc400', grain: 0.04, heads: ['.jobs h2', '.how h2', '.visit h2'] });
