import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, cursor, ribbon, magnet, video, playInView, scrubber } from '../src/core.js';
import { flow, opt, chip, field, dayStrip, rs, esc, fmtDay } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { torch, sparks } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Aurum Jewellers');
torch('#top', { r: 260, a: .6 }); sparks('#e6c27a', { glyph: '✦' });

// ---- trust layer (sample content). Added after <main> with a solid background, so the fixed ring stays behind it.
const HOURS = [null,[600,1140],[600,1140],[600,1140],[600,1140],[600,1140],[600,1140]];
progressBar('#e6c36a');
schema({ type: 'JewelryStore', name: 'Aurum Jewellers (concept)', desc: 'Handmade gold jewellery, wedding sets and heirlooms in Batticaloa.', street: 'Main Street', phone: '+94 65 000 0001', price: 'Rs 50,000+', hours: HOURS, themeColor: '#0a0806' });
extras({
  after: 'main', title: 'Trust is the first thing we make.', eyebrow: 'Why families return',
  theme: { bg: '#0a0806', fg: '#f6ecd4', mut: '#a99a78', line: 'rgba(230,195,106,.22)', card: 'rgba(230,195,106,.06)', acc: '#e6c36a', on: '#15110b', font: 'Manrope, system-ui, sans-serif', head: "'Bodoni Moda', serif" },
  stats: [['35', ' yrs', 'Since 1989'], ['22', 'K', 'Hallmarked gold'], ['100', '%', 'Written weight bills'], ['0', '', 'Hidden charges']],
  reviews: [
    { n: 5, who: 'Kumar · Wedding set', t: 'Every gram was explained and written on the bill. We chose the design with the goldsmith himself.' },
    { n: 5, who: 'Anjali · Engagement ring', t: 'They resized it for free a year later and cleaned it too. That is why we send our relatives here.' },
    { n: 5, who: 'Selvam · Gift', t: 'Needed a necklace in a week. Delivered early, beautifully packed, exactly as agreed.' },
  ],
  faq: [
    ['Is the gold hallmarked?', 'Yes. 22K and 18K pieces are hallmarked and come with a written bill of weight and purity.'],
    ['Do you make custom designs?', 'Yes. Bring a photo or a sketch. A goldsmith talks you through it, and you see progress before the final polish.'],
    ['What about resizing and repair?', 'Free lifetime cleaning, resizing and repair on pieces bought from us.'],
    ['Can I see the piece before I decide?', 'Book a private viewing. We keep the time just for you.'],
  ],
  visit: { hours: HOURS, name: 'Aurum', street: 'Main Street', phone: '+94 65 000 0001', cta: 'Price a piece', note: 'Concept address and number. Your real details go here.' },
});

// ---- ESTIMATE + VIEWING FLOW: piece -> purity & weight -> private viewing (demo)
// Gold rates below are SAMPLE numbers. A real site would read today's rate.
const RATE = { '22K': 27500, '18K': 22500 };
const TYPES = { ring: ['Ring', 'Everyday or engagement', 0.1, '3 to 8 g'], chain: ['Chain / necklace', 'Plain or patterned', 0.06, '10 to 30 g'], bangle: ['Bangle', 'Single or pair', 0.08, '15 to 35 g'], set: ['Wedding set', 'Necklace, earrings, bangles', 0.14, '40 to 80 g'] };
const est = (s) => { const base = s.g * RATE[s.k]; const mk = base * TYPES[s.t][2]; return { base, mk, total: Math.round((base + mk) / 100) * 100 }; };
const viewing = flow({
  id: 'estimate', name: 'Aurum Jewellers', title: 'Price your piece', cta: 'Request viewing',
  theme: { bg: '#15110b', fg: '#f6ecd4', mut: '#a99a78', line: 'rgba(230,195,106,.22)', card: 'rgba(230,195,106,.06)', acc: '#e6c36a', on: '#15110b', font: 'Manrope, system-ui, sans-serif', head: "'Bodoni Moda', serif", r: '20px' },
  init: { t: '', k: '22K', g: 12, day: '', name: '', phone: '' },
  steps: [
    { title: 'What are you looking for?', ok: (s) => !!s.t, body: (s) => Object.entries(TYPES).map(([k, v]) => opt('t', k, v[0], v[1], v[3], s.t)).join('') },
    { title: 'Purity and weight', hint: 'Slide to see the estimate update. Final price is confirmed after the design is agreed.',
      body: (s) => '<div class="fl-chips">' + chip('k', '22K', '22K · classic', s.k) + chip('k', '18K', '18K · stronger, lighter shade', s.k) + '</div>' +
        `<div class="fl-range"><header><span>Weight</span><output data-for="g">${s.g} g</output></header><input type="range" data-range="g" data-suffix=" g" min="2" max="80" step="1" value="${s.g}" aria-label="Weight in grams"></div>` +
        `<p class="fl-note">Sample gold rates used in this concept: 22K ${rs(RATE['22K'])}/g, 18K ${rs(RATE['18K'])}/g. A real site shows today’s rate.</p>` },
    { title: 'Book a private viewing', hint: 'See the piece and the gold weight in person, no pressure.', ok: (s) => !!s.day && s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7,
      body: (s) => dayStrip('day', s.day, { n: 10, skip: (d) => d.getDay() === 0 }) + field('name', 'Your name', s.name, { ph: 'e.g. Kumar', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (s.t ? { label: 'Estimated price', value: rs(est(s).total) } : null),
  finish: {
    tag: 'Viewing requested', title: (s) => `Thank you, ${esc(s.name.split(' ')[0])}`, lead: () => 'A goldsmith will call to confirm the time and show you designs.',
    ticket: (s) => { const e = est(s); return [['Piece', TYPES[s.t][0]], ['Gold', `${s.g} g · ${s.k}`], ['Gold value', rs(e.base)], ['Making', rs(e.mk)], ['Estimate', rs(e.total)], ['Viewing', fmtDay(s.day, { weekday: 'long', day: 'numeric', month: 'long' })]]; },
    note: 'Estimate uses sample rates. On a real site it uses today’s rate, and the request goes straight to the shop owner.',
  },
});
cursor();
magnet();

// ---- layers (videos live in public/media/aurum/)
const vSpark = video('aurum/sparkle-bg.mp4', { autoplay: true });
$('#fx').appendChild(vSpark);

const vRing = video('aurum/ring-spin.mp4', { loop: false });
$('#ringWrap').appendChild(vRing);
const setRing = scrubber(vRing); // scroll scrubs one full turn of the ring

$$('.s-media').forEach((el) => {
  const v = video(`aurum/${el.dataset.v}.mp4`, { autoplay: true });
  el.appendChild(v);
  playInView(v);
});

const wide = () => innerWidth > 760;

function build() {
  // ring video scrubs with the whole page
  ScrollTrigger.create({
    trigger: 'main', start: 'top top', end: 'bottom bottom',
    onUpdate: (s) => setRing(s.progress),
  });

  // ring glides left / right, opposite to the text of each chapter
  const side = () => (wide() ? innerWidth * 0.2 : 0);
  gsap.set(vRing, { x: side() });
  const tl = gsap.timeline({ scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1.2 }, defaults: { ease: 'none' } });
  tl.to(vRing, { x: () => -side(), duration: 1 })
    .to(vRing, { x: () => side(), duration: 1 })
    .to(vRing, { x: () => -side(), duration: 1 })
    .to(vRing, { x: () => side(), duration: 1 });
}

function intro() {
  const ch = splitChars($('.hero h1'));
  gsap.from(ch, { yPercent: 110, opacity: 0, duration: 1.2, stagger: 0.03, ease: 'power4.out' });
  gsap.from('.hero .eyebrow, .hero .lead, .nav', { opacity: 0, y: 24, duration: 1, stagger: 0.12, delay: 0.3 });
  gsap.from('.ring-wrap', { opacity: 0, scale: 0.85, duration: 2, ease: 'power3.out' });

  $$('.s:not(.hero) > :not(.s-media)').forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
}

smooth();
preload(intro);
build();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(10,8,6,.72)', accent: '#e6c36a', grain: 0.06, heads: ['#visit h2'] });
