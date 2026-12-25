import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, cursor, ribbon, magnet, video, playInView, scrubber } from '../src/core.js';
import { flow, opt, chip, field, dayStrip, rs, esc, fmtDay } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { sparks } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Aurum Jewellers');
sparks('#e6c27a', { glyph: '✦' });

// ---- trust layer (sample content). Added after <main> with a solid background.
const HOURS = [null,[600,1140],[600,1140],[600,1140],[600,1140],[600,1140],[600,1140]];
progressBar('#e6c36a');
schema({ type: 'JewelryStore', name: 'Aurum Jewellers (concept)', desc: 'Handmade gold jewellery, wedding sets and heirlooms in Batticaloa.', street: 'Main Street', phone: '+94 XX XXX XXXX', price: 'Rs 50,000+', hours: HOURS, themeColor: '#0a0806' });
extras({
  after: 'main', title: 'Trust is the first thing we make.', eyebrow: 'Why families return',
  theme: { bg: '#0a0806', fg: '#f6ecd4', mut: '#a99a78', line: 'rgba(230,195,106,.22)', card: 'rgba(230,195,106,.06)', acc: '#e6c36a', on: '#15110b', font: 'Manrope, system-ui, sans-serif', head: "'Bodoni Moda', serif" },
  stats: [['22', 'K', 'Gold options'], ['18', 'K', 'Gold options'], ['100', '%', 'Written weight bills (sample)'], ['0', '', 'Hidden charges (sample)']],
  reviews: [
    { n: 5, who: 'Kumar · Wedding set', t: 'Every gram was explained and written on the bill. We chose the design with the goldsmith himself.' },
    { n: 5, who: 'Anjali · Engagement ring', t: 'They resized it for free a year later and cleaned it too. That is why we send our relatives here.' },
    { n: 5, who: 'Selvam · Gift', t: 'Needed a necklace in a week. Delivered early, beautifully packed, exactly as agreed.' },
  ],
  faq: [
    ['Is the gold hallmarked?', 'Sample answer. Your shop\'s real hallmark and certification details go here, with a written bill of weight and purity.'],
    ['Do you make custom designs?', 'Yes. Bring a photo or a sketch. A goldsmith talks you through it, and you see progress before the final polish.'],
    ['What about resizing and repair?', 'Sample answer. Your shop\'s real cleaning, resizing and repair policy goes here.'],
    ['Can I see the piece before I decide?', 'Book a private viewing. We keep the time just for you.'],
  ],
  visit: { hours: HOURS, name: 'Aurum', street: 'Main Street', phone: '+94 XX XXX XXXX', cta: 'Price a piece', note: 'Concept address and number. Your real details go here.' },
});

// ---- ESTIMATE + VIEWING FLOW: piece -> purity & weight -> private viewing (demo)
// Gold rates below are SAMPLE numbers. A real site would read today's rate.
const RATE = { '22K': 27500, '18K': 22500 };
const TYPES = { ring: ['Ring', 'Everyday or engagement', 0.1, '3 to 8 g'], chain: ['Chain / necklace', 'Plain or patterned', 0.06, '10 to 30 g'], bangle: ['Bangle', 'Single or pair', 0.08, '15 to 35 g'], set: ['Wedding set', 'Necklace, earrings, bangles', 0.14, '40 to 80 g'], custom: ['Custom design', 'Bring a photo or a sketch', 0.18, 'Any weight'] };
const est = (s) => { const base = s.g * RATE[s.k]; const mk = base * TYPES[s.t][2]; return { base, mk, total: Math.round((base + mk) / 100) * 100 }; };
const viewing = flow({
  id: 'estimate', name: 'Aurum Jewellers', title: 'Price your piece', cta: 'Request viewing', motion: 'gold', presentation: 'dialog',
  theme: { bg: '#15110b', fg: '#f6ecd4', mut: '#a99a78', line: 'rgba(230,195,106,.22)', card: 'rgba(230,195,106,.06)', acc: '#e6c36a', on: '#15110b', font: 'Manrope, system-ui, sans-serif', head: "'Bodoni Moda', serif", r: '20px' },
  init: { t: '', k: '22K', stone: 'Plain gold', g: 12, day: '', name: '', phone: '', idea: '' },
  steps: [
    { title: 'What are you looking for?', ok: (s) => !!s.t, body: (s) => Object.entries(TYPES).map(([k, v]) => opt('t', k, v[0], v[1], v[3], s.t)).join('') },
    { title: 'Purity and weight', hint: 'Slide to see the estimate update. Final price is confirmed after the design is agreed.',
      body: (s) => '<div class="fl-chips">' + chip('k', '22K', '22K · classic', s.k) + chip('k', '18K', '18K · stronger, lighter shade', s.k) + '</div><p class="fl-lbl">Stones</p><div class="fl-chips">' + ['Plain gold', 'With stones', 'Custom design'].map((t) => chip('stone', t, t, s.stone)).join('') + '</div>' +
        `<div class="fl-range"><header><span>Weight</span><output data-for="g">${s.g} g</output></header><input type="range" data-range="g" data-suffix=" g" min="2" max="80" step="1" value="${s.g}" aria-label="Weight in grams"></div>` +
        `<p class="fl-note">Sample gold rates used in this concept: 22K ${rs(RATE['22K'])}/g, 18K ${rs(RATE['18K'])}/g. A real site shows today’s rate.</p>` },
    { title: 'Book a private viewing', hint: 'See the piece and the gold weight in person, no pressure.', ok: (s) => !!s.day && s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7,
      body: (s) => dayStrip('day', s.day, { n: 10, skip: (d) => d.getDay() === 0 }) + field('idea', 'Design idea (optional)', s.idea, { ph: 'e.g. ring like the photo I will bring' }) + field('name', 'Your name', s.name, { ph: 'e.g. Kumar', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (s.t ? { label: 'Estimated price', value: rs(est(s).total) } : null),
  finish: {
    tag: 'Viewing requested', title: (s) => `Thank you, ${esc(s.name.split(' ')[0])}`, lead: () => 'A goldsmith will call to confirm the time and show you designs.',
    ticket: (s) => { const e = est(s); return [['Piece', TYPES[s.t][0]], ['Gold', `${s.g} g · ${s.k}`], ['Style', esc(s.stone)], ['Gold value', rs(e.base)], ['Making', rs(e.mk)], ['Estimate', rs(e.total)], s.idea.trim() && ['Design idea', esc(s.idea)], ['Phone', esc(s.phone)], ['Viewing', fmtDay(s.day, { weekday: 'long', day: 'numeric', month: 'long' })]]; },
    note: 'Estimate uses sample rates. On a real site it uses today’s rate, and the request goes straight to the shop owner.',
  },
});
cursor();
magnet();

// ---- layers (videos live in public/media/aurum/)
// Ring: scroll-scrubbed, lives ONLY inside the sticky hero stage. It never overlaps the chapter videos.
const vRing = video('aurum/ring-spin.mp4', { loop: false });
$('#ringWrap').appendChild(vRing);
const setRing = scrubber(vRing);

// Every other clip (hero dust, 3 chapters, finale) mounts into its [data-v] slot and plays only while in view.
$$('[data-v]').forEach((el) => {
  const v = video(`aurum/${el.dataset.v}.mp4`, { autoplay: true });
  el.appendChild(v);
  playInView(v);
});

const SPECS = [
  ['22K & 18K', 'Weighed in front of you.'],
  ['Hand-set stones', 'Every stone set and checked under the loupe.'],
  ['Mirror polish', 'Finished by the goldsmith who made it.'],
  ['After-care', 'Cleaning, resizing and repair, per shop policy.'],
];

function build() {
  const fill = $('#railFill'), n = $('#specN'), h = $('#specH'), p = $('#specP'), spec = $('#spec');
  let cur = -1;
  ScrollTrigger.create({
    trigger: '.hero', start: 'top top', end: 'bottom bottom',
    onUpdate: (s) => {
      setRing(s.progress * 0.5); // first half of the turn happens in the hero
      fill.style.transform = `scaleX(${s.progress})`;
      const i = Math.min(SPECS.length - 1, Math.floor(s.progress * SPECS.length));
      if (i !== cur) {
        cur = i;
        gsap.fromTo(spec, { opacity: 0.2, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
        n.textContent = String(i + 1).padStart(2, '0'); h.textContent = SPECS[i][0]; p.textContent = SPECS[i][1];
      }
    },
  });
  // second half of the turn plays while the chapters scroll
  ScrollTrigger.create({ trigger: '.strip', start: 'top top', endTrigger: '#visit', end: 'bottom bottom', onUpdate: (s) => setRing(0.5 + s.progress * 0.5) });

  // The ring TRAVELS with the page: one fixed layer, always behind text and media cards.
  // It parks behind the text column of each chapter (opposite the media card) and dims so copy stays readable.
  const wrap = $('#ringWrap');
  const W = () => innerWidth, H = () => innerHeight, wd = () => innerWidth > 900;
  const stops = [
    { el: '.hero',   x: () => (wd() ? W() * 0.19 : 0),  y: () => 0,                      o: 1,    s: 1 },
    { el: '#craft',  x: () => (wd() ? W() * 0.24 : 0),  y: () => (wd() ? 0 : H() * 0.3), o: 0.4,  s: 1 },
    { el: '#purity', x: () => (wd() ? -W() * 0.24 : 0), y: () => (wd() ? 0 : H() * 0.3), o: 0.4,  s: 1 },
    { el: '#forever',x: () => (wd() ? W() * 0.24 : 0),  y: () => (wd() ? 0 : H() * 0.3), o: 0.4,  s: 1 },
    { el: '#visit',  x: () => 0,                        y: () => 0,                      o: 0.2,  s: 1.15 },
  ];
  gsap.set(wrap, { x: stops[0].x(), y: 0, opacity: 1 });
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1], b = stops[i];
    gsap.fromTo(wrap, { x: a.x, y: a.y, opacity: a.o, scale: a.s }, { x: b.x, y: b.y, opacity: b.o, scale: b.s, ease: 'none', immediateRender: false, scrollTrigger: { trigger: b.el, start: 'top bottom', end: 'top 25%', scrub: 1, invalidateOnRefresh: true } });
  }
  // after the finale, fade it out so it never floats over the trust section
  gsap.to(wrap, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#visit', start: 'bottom 70%', end: 'bottom 10%', scrub: true } });

  // chapter videos: slow push-in as the frame scrolls through
  $$('.media').forEach((m) => {
    gsap.fromTo($('video', m), { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom 35%', scrub: true } });
  });
}

function intro() {
  const ch = splitChars($('.hero h1'));
  gsap.from(ch, { yPercent: 110, opacity: 0, duration: 1.2, stagger: 0.03, ease: 'power4.out' });
  gsap.from('.hero .eyebrow, .hero .lead, .hero .actions, .hero .trust, .nav', { opacity: 0, y: 24, duration: 1, stagger: 0.1, delay: 0.3 });
  gsap.from(vRing, { opacity: 0, scale: 0.9, duration: 1.8, ease: 'power3.out' });

  $$('.chap .txt > *, .end > *:not(.end-bg)').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.media').forEach((m) => gsap.from(m, { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: m, start: 'top 90%' } }));
}

smooth();
preload(intro);
build();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(10,8,6,.72)', accent: '#e6c36a', grain: 0.06, heads: ['#visit h2'] });
