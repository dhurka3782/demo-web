import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet, isTouch, video, scrubber } from '../src/core.js';
import { flow, qty, chip, field, rs, esc } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { pourMeter, sparks } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Brew & Co');
pourMeter({ color: '#a8672f', label: 'Your cup' }); sparks('#d9a066', { glyph: '·', up: false });

// ---- trust layer (sample content)
const HOURS = [[420,1320],[420,1320],[420,1320],[420,1320],[420,1320],[420,1320],[420,1320]];
progressBar('#ff5a36');
schema({ type: 'CafeOrCoffeeShop', name: 'Brew & Co (concept)', desc: 'Slow cold brew, fresh bakes and pre-order pickup in Batticaloa.', street: "Lady's Garden Road", phone: '+94 XX XXX XXXX', price: 'Rs 450 - Rs 780', hours: HOURS, themeColor: '#f6ecdc' });
extras({
  before: '.visit', title: 'The queue is shorter. The coffee is not.', eyebrow: 'Regulars say',
  theme: { bg: '#f6ecdc', fg: '#2a1208', mut: '#8a6f5c', line: 'rgba(42,18,8,.16)', card: 'rgba(42,18,8,.05)', acc: '#ff5a36', on: '#fff', font: "'Bricolage Grotesque', system-ui, sans-serif", head: "'Bricolage Grotesque', sans-serif" },
  stats: [['12', ' h', 'Cold brew steeped'], ['6', ' am', 'Croissants baked'], ['4.8', '★', 'Sample rating'], ['5', ' min', 'Pre-order pickup']],
  reviews: [
    { n: 5, who: 'Sam · Pre-order regular', t: 'I order from the bus and my cold brew is ready when I walk in. I have not stood in a queue in months.' },
    { n: 5, who: 'Ayesha · Remote worker', t: 'Good Wi-Fi, quiet corners and the best iced latte in Batticaloa. My second office.' },
    { n: 4, who: 'Jeevan · Weekend', t: 'The cheesecake slice of the day is worth the trip alone.' },
  ],
  faq: [
    ['How does pre-order work?', 'Pick your items, choose a pickup time, add your name. Show your pickup code at the counter and pay there.'],
    ['Do you have oat or non-dairy milk?', 'Yes, on request at no extra charge for oat milk during the concept pricing.'],
    ['Is there Wi-Fi and seating?', 'Free Wi-Fi, power sockets at the window bar and a quiet back room.'],
    ['Can I book for a group?', 'Tables of 6 or more can be reserved. Send us a message with the time.'],
  ],
  visit: { hours: HOURS, name: 'Brew & Co', street: "Lady's Garden Road", phone: '+94 XX XXX XXXX', cta: 'Pre-order now', note: 'Concept address and number. Your real details go here.' },
});

// ---- PRE-ORDER FLOW: drinks -> pickup time -> name -> pickup code (demo)
const MENU = [['Cold Brew', '12h steeped', 650], ['Iced Latte', 'Smooth & milky', 700], ['Mocha', 'Dark chocolate', 780], ['Croissant', 'Baked at 6am', 450], ['Cheesecake', 'Slice of the day', 650], ['Cappuccino', 'Hot, double shot', 620], ['Masala Tea', 'Hot, spiced', 300], ['Brownie', 'Warm, with sauce', 500]];
const mLines = (s) => MENU.map((m, i) => ({ m, n: +s['m' + i] || 0 })).filter((x) => x.n);
const XTRA = { Shot: 120, Syrup: 80 };
const SIZE = { Regular: 0, Large: 150 };
const drinks = (s) => mLines(s).filter((x) => x.m[0] !== 'Croissant' && x.m[0] !== 'Cheesecake' && x.m[0] !== 'Brownie').reduce((a, x) => a + x.n, 0);
const mTotal = (s) => mLines(s).reduce((a, x) => a + x.n * x.m[2], 0) + (s.size === 'Large' ? drinks(s) * SIZE.Large : 0) + (s.shot ? XTRA.Shot : 0) + (s.syrup ? XTRA.Syrup : 0);
const order = flow({
  id: 'preorder', name: 'Brew & Co', title: 'Pre-order, skip the queue', cta: 'Place pre-order', persist: true, motion: 'coffee', presentation: 'inline', mount: '.menu',
  theme: { bg: '#fbf3e6', fg: '#2a1208', mut: '#8a6f5c', line: 'rgba(42,18,8,.16)', card: 'rgba(42,18,8,.05)', acc: '#ff5a36', on: '#fff', font: "'Bricolage Grotesque', system-ui, sans-serif", head: "'Bricolage Grotesque', sans-serif", r: '26px' },
  init: { when: '15 min', serve: 'Takeaway', size: 'Regular', shot: '', syrup: '', milk: 'Dairy', name: '', phone: '' },
  steps: [
    { title: 'What are you having?', ok: (s) => mLines(s).length > 0, body: (s) => MENU.map((m, i) => qty('m' + i, m[0], m[1], m[2], +s['m' + i] || 0)).join('') },
    { title: 'When will you be here?', hint: 'We will have it ready at the counter.', body: (s) => '<div class="fl-chips">' + ['15 min', '30 min', '45 min', '1 hour'].map((t) => chip('when', t, 'In ' + t, s.when)).join('') + '</div><p class="fl-lbl">Dine-in or takeaway?</p><div class="fl-chips">' + ['Dine-in', 'Takeaway'].map((t) => chip('serve', t, t, s.serve)).join('') + '</div><p class="fl-lbl">Drink size</p><div class="fl-chips">' + ['Regular', 'Large'].map((t) => chip('size', t, t === 'Large' ? 'Large +' + rs(SIZE.Large) + ' each' : t, s.size)).join('') + '</div><p class="fl-lbl">Extras</p><div class="fl-chips">' + chip('shot', s.shot ? '' : '1', 'Extra shot +' + rs(XTRA.Shot), s.shot ? '' : '__') + chip('syrup', s.syrup ? '' : '1', 'Syrup +' + rs(XTRA.Syrup), s.syrup ? '' : '__') + '</div><p class="fl-lbl">Milk</p><div class="fl-chips">' + ['Dairy', 'Oat', 'No milk'].map((t) => chip('milk', t, t, s.milk)).join('') + '</div><p class="fl-note">Sample hours 7am – 10pm. Pay at the counter.</p>' },
    { title: 'Name for the cup', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7, body: (s) => field('name', 'Your name', s.name, { ph: 'e.g. Sam', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (mTotal(s) ? { label: 'Pay at counter', value: rs(mTotal(s)) } : null),
  bar: (s) => { const c = mLines(s).reduce((a, x) => a + x.n, 0); return c ? { count: c, label: 'View order', value: rs(mTotal(s)) } : null; },
  finish: {
    tag: 'Pre-order placed', title: (s) => `${esc(s.name.split(' ')[0])}, it is on the way`, lead: (s) => `Show this code at the counter. Ready in about ${s.when}.`,
    ticket: (s) => [['Pickup code', '<em class="fl-code">BC-' + (10 + Math.floor(Math.random() * 90)) + '</em>'], ...mLines(s).map((x) => [`${x.n} × ${x.m[0]}`, rs(x.n * x.m[2])]), ['Total', rs(mTotal(s))], ['Serve', s.serve], ['Size', s.size], (s.shot || s.syrup) && ['Extras', [s.shot && 'Extra shot', s.syrup && 'Syrup'].filter(Boolean).join(', ')], ['Milk', s.milk], ['Name', esc(s.name)], ['Phone', esc(s.phone)]],
    note: 'On a real site the barista’s screen shows the order the moment it is placed, so the queue never builds.',
  },
});
// ---- Hot / Cold / Bites filter (menu list + the "more" grid)
const KIND = { 0: 'cold', 1: 'cold', 2: 'both', 3: 'bite', 4: 'bite', 5: 'hot', 6: 'hot', 7: 'bite' };
$$('.bfil button').forEach((b) => b.addEventListener('click', () => {
  $$('.bfil button').forEach((x) => x.classList.toggle('on', x === b));
  $$('.menu li, #more figure').forEach((el) => {
    const k = KIND[el.querySelector('.add').dataset.i];
    el.hidden = !(b.dataset.t === 'all' || k === b.dataset.t || (k === 'both' && (b.dataset.t === 'hot' || b.dataset.t === 'cold')));
  });
  ScrollTrigger.refresh();
}));
$$('.menu .add').forEach((b) => b.addEventListener('click', (e) => {
  e.stopPropagation();
  order.add('m' + b.dataset.i, 1, b.closest('li,figure'), 'coffee');
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}));
cursor();
magnet();

// --- pour-scroll: the real pour clip is scrubbed by scroll (public/media/brewco/)
const vPour = video('brewco/pour-sequence.mp4', { loop: false });
$('#glassMedia').appendChild(vPour);
const setPour = scrubber(vPour);

const steps = $$('.step');
function setStep(i) { steps.forEach((s, k) => s.classList.toggle('on', k === i)); }

function build() {
  ScrollTrigger.create({
    trigger: '.pour', start: 'top top', end: '+=420%', pin: true, scrub: 0.7,
    onUpdate: (s) => {
      setPour(s.progress);
      setStep(Math.min(3, Math.floor(s.progress * 4)));
    },
  });
}

function intro() {
  const ch = splitChars($('.big'));
  gsap.from(ch, { yPercent: 110, opacity: 0, duration: 1, stagger: 0.03, ease: 'power4.out' });
  gsap.from('#glassMedia', { opacity: 0, y: 40, duration: 1.4, ease: 'power3.out', delay: 0.2 });
  gsap.from('.steps, .nav', { opacity: 0, y: 20, duration: 1, delay: 0.6 });
}

// --- menu: a clip card follows the cursor and swaps per row
const fe = $('#fe');
const feVids = {};
$$('.menu li').forEach((li) => {
  const key = li.dataset.v;
  if (feVids[key]) return;
  const v = video(`brewco/${key}.mp4`);
  fe.appendChild(v);
  feVids[key] = v;
});
if (!isTouch) {
  const fx = gsap.quickTo(fe, 'x', { duration: 0.4, ease: 'power3' });
  const fy = gsap.quickTo(fe, 'y', { duration: 0.4, ease: 'power3' });
  addEventListener('pointermove', (e) => { fx(e.clientX + 130); fy(e.clientY); });
  $$('.menu li').forEach((li) => {
    li.addEventListener('pointerenter', () => {
      Object.values(feVids).forEach((v) => { v.classList.remove('on'); v.pause(); });
      const v = feVids[li.dataset.v];
      v.classList.add('on');
      v.currentTime = 0;
      v.play().catch(() => {});
      gsap.fromTo(fe, { scale: 0.5, rotate: -10, opacity: 0 }, { scale: 1, rotate: 4, opacity: 1, duration: 0.5, ease: 'back.out(1.8)' });
    });
    li.addEventListener('pointerleave', () => gsap.to(fe, { scale: 0.5, opacity: 0, duration: 0.25 }));
  });
}

smooth();
preload(intro);
build();
ScrollTrigger.create({ trigger: '.menu', start: 'top 50px', end: () => ScrollTrigger.maxScroll(window) + 1000, onToggle: (s) => $('.nav').classList.toggle('inv', s.isActive) });
$$('.menu li').forEach((li) => gsap.from(li, { opacity: 0, y: 50, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%' } }));
revealUp();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(246,236,220,.8)', accent: '#ff5a36', grain: 0.05, heads: ['.visit h2'] });

// extra menu cards (Cappuccino, Masala Tea, Brownie) feed the same pre-order
$$('.gal .add').forEach((b) => b.addEventListener('click', () => {
  order.add('m' + b.dataset.i, 1, b.closest('figure'), 'coffee');
  b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}));
