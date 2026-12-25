import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet } from '../src/core.js';
import { flow, qty, chip, field, rs, esc } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { polish } from '../src/polish.js';
import { slots, reveal } from '../src/slot.js';
import './style.css';

ribbon('Thread House');

// ---- sample catalogue: [name, category, price, emoji, gradient]
const ITEMS = [
  ['Linen Shirt', 'Men', 4900, '👔', '#ead8c8'],
  ['Denim Jacket', 'Men', 8900, '🧥', '#d9e0e8'],
  ['Floral Kurta', 'Women', 5600, '👗', '#f0d9dc'],
  ['Festive Abaya Set', 'Women', 9500, '🧕', '#e5dcf0'],
  ['Kids Tee Set', 'Kids', 2400, '👕', '#f4e2c4'],
  ['Party Frock', 'Kids', 3200, '🎀', '#f3d6e4'],
  ['Street Sneakers', 'Footwear', 9900, '👟', '#d6e8d9'],
  ['Everyday Sandals', 'Footwear', 3800, '🩴', '#d9ecec'],
];
const SZ = { Men: ['S', 'M', 'L', 'XL', 'XXL'], Women: ['S', 'M', 'L', 'XL'], Kids: ['2-4 y', '5-7 y', '8-10 y', '11-13 y'], Footwear: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'] };
const COLS = ['Black', 'Navy', 'Beige', 'Olive', 'Maroon'];
const colOf = (s, i) => s['c' + i] || COLS[i % COLS.length];
const sizeOf = (s, i) => s['z' + i] || SZ[ITEMS[i][1]][Math.min(1, SZ[ITEMS[i][1]].length - 1)];
const CATS = ['All', 'Men', 'Women', 'Kids', 'Footwear'];
const SIZES = [['S', 'Chest 36"'], ['M', 'Chest 38"'], ['L', 'Chest 40"'], ['XL', 'Chest 42"'], ['XXL', 'Chest 44"']];

$('#grid').innerHTML = ITEMS.map((p, i) => `<article class="card" data-cat="${p[1]}" data-cursor="View"><div class="ph" style="--t:${p[4]}" data-img="threadhouse/p-${i + 1}.jpg" data-alt="${p[0]}"><span class="fb" aria-hidden="true">${p[3]}</span>${i < 3 ? '<i class="badge">New</i>' : ''}</div><div class="info"><small>${p[1]}</small><h3>${p[0]}</h3><p class="szr">${p[1] === 'Footwear' ? '6 7 8 9 10' : 'S M L XL'}</p><div class="row"><b>${rs(p[2])}</b><button type="button" class="add" data-i="${i}" aria-label="Add ${p[0]} to order">+ Add</button></div></div></article>`).join('');
const CT = [['Women', 'Kurtas, abayas, festive', '#f0d9dc', '👗'], ['Men', 'Shirts and jackets', '#d9e0e8', '👔'], ['Kids', 'Sets and frocks', '#f4e2c4', '🎀'], ['Footwear', 'Sneakers, sandals', '#d6e8d9', '👟']];
$('#cats').innerHTML = CT.map(([n, d, t, e], i) => `<button type="button" class="cc" data-go="${n}" style="--t:${t}" data-img="threadhouse/cat-${i + 1}.jpg" data-alt="${n}"><span class="fb" aria-hidden="true">${e}</span><h3>${n}</h3><small>${d}</small></button>`).join('');
$('.chips').innerHTML = CATS.map((c, i) => `<button type="button" class="${i ? '' : 'on'}" data-c="${c}">${c}</button>`).join('');
$('#sz').innerHTML = SIZES.map(([s, d]) => `<div><b>${s}</b><small>${d}</small></div>`).join('');

// ---- trust layer (sample content)
const HOURS = [[540, 1260], [540, 1260], [540, 1260], [540, 1260], [540, 1260], [540, 1260], [540, 1260]];
progressBar('#B9532E');
schema({ type: 'ClothingStore', name: 'Thread House (concept)', desc: 'Family fashion with order-ahead pickup and delivery.', street: 'Main Street, Batticaloa', phone: '+94 XX XXX XXXX', price: 'Rs 2,400 - Rs 9,900', hours: HOURS, themeColor: '#FBFAF7' });
extras({
  before: '.visit', title: 'Dressed well, delivered fast.', eyebrow: 'Shoppers say',
  theme: { bg: '#FBFAF7', fg: '#1E1A17', mut: '#6F6A64', line: 'rgba(30,26,23,.16)', card: 'rgba(30,26,23,.05)', acc: '#B9532E', on: '#fff', font: "'Manrope', system-ui, sans-serif", head: "'Fraunces', serif" },
  stats: [['500', '+', 'Styles (sample)'], ['7', ' days', 'Exchange (sample policy)'], ['4.8', '★', 'Sample rating'], ['24', ' h', 'Delivery (sample)']],
  reviews: [
    { n: 5, who: 'Nimsha · Festive shopper', t: 'I picked three outfits on my phone, sent the order and tried them on at the shop. Zero waiting.' },
    { n: 5, who: 'Riyas · Dad of two', t: 'Kids sizes are listed properly. First time the school-event outfits fit without a return.' },
    { n: 4, who: 'Fathima · Regular', t: 'New arrivals every Friday keeps me coming back. The exchange policy is genuinely easy.' },
  ],
  faq: [
    ['Can I try before I buy?', 'Sample policy. Order ahead and your sizes are kept ready to try in store. Your shop\'s real policy goes here.'],
    ['Do you deliver?', 'Sample answer. Your real delivery areas, charges and times go here.'],
    ['Can I exchange a size?', 'Sample policy. Your shop\'s real exchange terms go here.'],
    ['Do you take bulk or uniform orders?', 'Yes. Send us the quantity and sizes and we will quote the same day.'],
  ],
  visit: { hours: HOURS, name: 'Thread House', street: 'Main Street, Batticaloa', phone: '+94 XX XXX XXXX', cta: 'Start my order', note: 'Concept address and number. Your real details go here.' },
});

// ---- ORDER FLOW: pieces -> size + collection -> details -> order ticket (demo)
const lines = (s) => ITEMS.map((m, i) => ({ m, n: +s['p' + i] || 0 })).filter((x) => x.n);
const total = (s) => lines(s).reduce((a, x) => a + x.n * x.m[2], 0) + (s.how === 'Delivery' && lines(s).length ? 350 : 0);
const order = flow({
  id: 'order', name: 'Thread House', title: 'Order your outfit', cta: 'Place order', persist: true, motion: 'clothes', presentation: 'drawer',
  theme: { bg: '#fff', fg: '#1E1A17', mut: '#6F6A64', line: 'rgba(30,26,23,.16)', card: 'rgba(30,26,23,.05)', acc: '#B9532E', on: '#fff', font: "'Manrope', system-ui, sans-serif", head: "'Fraunces', serif", r: '24px' },
  init: { how: 'Pickup', name: '', phone: '' },
  steps: [
    { title: 'What are you taking?', ok: (s) => lines(s).length > 0, body: (s) => ITEMS.map((m, i) => qty('p' + i, m[0], m[1], m[2], +s['p' + i] || 0)).join('') },
    { title: 'Pick a size for each piece', hint: 'Sizes follow the shop size guide. Colours shown are samples; the shop confirms stock.', body: (s) => lines(s).map((x) => { const i = ITEMS.indexOf(x.m); return '<p class="fl-lbl">' + esc(x.m[0]) + (x.n > 1 ? ' × ' + x.n : '') + '</p><div class="fl-chips">' + SZ[x.m[1]].map((z) => chip('z' + i, z, z, sizeOf(s, i))).join('') + '</div><div class="fl-chips" style="margin-top:8px">' + COLS.map((c) => chip('c' + i, c, c, colOf(s, i))).join('') + '</div>'; }).join('') + '<p class="fl-lbl">How do you get it?</p><div class="fl-chips">' + chip('how', 'Pickup', 'Pick up in store (free)', s.how) + chip('how', 'Delivery', 'Delivery (+ Rs 350)', s.how) + '</div>' },
    { title: 'Your details', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7, body: (s) => field('name', 'Your name', s.name, { ph: 'e.g. Nimsha', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (total(s) ? { label: 'Total', value: rs(total(s)) } : null),
  bar: (s) => { const c = lines(s).reduce((a, x) => a + x.n, 0); return c ? { count: c, label: 'View order', value: rs(total(s)) } : null; },
  finish: {
    tag: 'Order placed', title: (s) => `${esc(s.name.split(' ')[0])}, your rail is ready`, lead: (s) => `We will hold your sizes. ${s.how === 'Pickup' ? 'Come try it on, pay in store.' : 'Delivery time is confirmed by the shop (sample).'}`,
    ticket: (s) => [['Order', '<em class="fl-code">TH-' + (100 + Math.floor(Math.random() * 900)) + '</em>'], ...lines(s).map((x) => [`${x.n} × ${x.m[0]} (${esc(sizeOf(s, ITEMS.indexOf(x.m)))}, ${colOf(s, ITEMS.indexOf(x.m))})`, rs(x.n * x.m[2])]), ['Collect', esc(s.how)], ['Name', esc(s.name)], ['Phone', esc(s.phone)], ['Total', rs(total(s))]],
    note: 'On a real site the shop owner gets this order on their phone the moment you tap the button.',
  },
});
$$('.card .add').forEach((b) => b.addEventListener('click', (e) => {
  e.stopPropagation();
  order.add('p' + b.dataset.i, 1, b.closest('.card'), 'clothes');
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}));

$$('.cc').forEach((b) => b.addEventListener('click', () => { $(`.chips [data-c="${b.dataset.go}"]`).click(); document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); }));
slots();
reveal(['#grid', '#cats']);

// category filter
$$('.chips button').forEach((c) => c.addEventListener('click', () => {
  $$('.chips button').forEach((x) => x.classList.toggle('on', x === c));
  $$('.card').forEach((k) => {
    const show = c.dataset.c === 'All' || k.dataset.cat === c.dataset.c;
    k.classList.toggle('hide', !show);
    if (show) gsap.fromTo(k, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
  });
  ScrollTrigger.refresh();
}));

// size cards: pure IntersectionObserver reveal (robust, no scroll-trigger offsets)
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' }).observe($('#sz'));
cursor();
magnet();
function intro() {
  gsap.from(splitChars($('.big')), { yPercent: 110, opacity: 0, duration: 1, stagger: 0.03, ease: 'power4.out' });
  gsap.from('.lead, .cta, .eyebrow', { y: 24, opacity: 0, duration: 1, stagger: 0.1, delay: 0.5 });
}
smooth();
preload(intro);
revealUp();
polish({ media: ['.hero .t'], nav: 'rgba(251,250,247,.82)', accent: '#B9532E', grain: 0.03, heads: ['.cats h2', '.shop h2', '.size h2', '.visit h2'] });
