import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet, isTouch, video, playInView } from '../src/core.js';
import { flow, opt, chip, field, monthGrid, rs, esc, fmtDay } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { trail } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Frame Studio');
trail(['card-01-wedding','card-03-coming-of-age','card-04-baby','card-05-reception','card-06-pre-shoot','card-07-family'].map((n) => new URL('../media/framestudio/' + n + '.jpg', location.href).href));

// ---- trust layer (sample content)
const HOURS = [null,[540,1080],[540,1080],[540,1080],[540,1080],[540,1080],[540,1080]];
progressBar('#c8ff3d');
schema({ type: 'Photographer', name: 'Frame Studio (concept)', desc: 'Wedding and event photography across Sri Lanka.', street: 'Studio by appointment', phone: '+94 XX XXX XXXX', price: 'Rs 45,000 - Rs 185,000', hours: HOURS, themeColor: '#0e0e10' });
extras({
  before: '#book', title: 'Your day, kept the way it felt.', eyebrow: 'Happy couples',
  theme: { bg: '#101012', fg: '#f2f2ee', mut: '#9a9aa2', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.05)', acc: '#c8ff3d', on: '#111', font: "Inter, system-ui, sans-serif", head: "'Instrument Serif', Georgia, serif" },
  stats: [['400', '+', 'Events shot'], ['2', '', 'Photographers per day'], ['4.9', '★', 'Sample rating'], ['14', ' days', 'Gallery delivery']],
  reviews: [
    { n: 5, who: 'Dilan & Shanthi · Wedding', t: 'They were everywhere and nowhere. Candid moments we did not know happened. The album made our parents cry.' },
    { n: 5, who: 'Family Rajan · Puberty ceremony', t: 'Calm with the elders, patient with the kids, and the photos arrived exactly when promised.' },
    { n: 5, who: 'Mithun · Pre-shoot', t: 'I hate being photographed. They made it fun, and the drone shots at the beach were unreal.' },
  ],
  faq: [
    ['How much advance holds my date?', 'A small advance holds the date, balance on the event day. Exact amounts are in your package.'],
    ['When do we get the photos?', 'A sneak peek within 3 days, the full online gallery within 14 days, albums after your selection.'],
    ['Do you travel island-wide?', 'Yes. Travel and stay for outstation shoots are quoted up front.'],
    ['Can we shape the package?', 'Yes. Add a drone, a second photographer, or extra albums to any package.'],
  ],
  visit: { hours: HOURS, name: 'Frame Studio', street: 'Studio by appointment', phone: '+94 XX XXX XXXX', cta: 'Check my date', note: 'Concept details. Your real studio and number go here.' },
});

// ---- AVAILABILITY FLOW: shoot type -> free date -> package -> details (demo)
const PK = { story: ['Story', 'Half day · 150 edited photos · online gallery', 45000], cinematic: ['Cinematic', 'Full day · 2 photographers · highlight film + album', 95000], legacy: ['Legacy', 'Pre-shoot, wedding, reception · drone · premium albums', 185000] };
const KINDS = ['Wedding', 'Engagement', 'Puberty ceremony', 'Baby shoot', 'Birthday', 'Other event'];
const booked = (d) => (d.getDate() * 5 + d.getMonth() * 2) % 6 === 0 || (d.getDay() === 6 && d.getDate() % 2 === 0);
const book = flow({
  id: 'date', name: 'Frame Studio', title: 'Is your date free?', cta: 'Hold my date', motion: 'film', presentation: 'drawer',
  theme: { bg: '#141416', fg: '#f2f2ee', mut: '#9a9aa2', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.05)', acc: '#c8ff3d', on: '#111', font: "Inter, system-ui, sans-serif", head: "'Instrument Serif', Georgia, serif", r: '24px' },
  init: { kind: '', day: '', m: 0, pk: '', venue: '', name: '', phone: '' },
  steps: [
    { title: 'What are we shooting?', ok: (s) => !!s.kind, body: (s) => '<div class="fl-chips">' + KINDS.map((k) => chip('kind', k, k, s.kind)).join('') + '</div><p class="fl-note">Not on the list? Pick “Other event”, we shoot all kinds.</p>' },
    { title: 'Pick your date', hint: 'Crossed-out dates are already booked.', ok: (s) => !!s.day, body: (s) => monthGrid('day', s.day, s.m, booked) },
    { title: 'Choose a package', ok: (s) => !!s.pk, body: (s) => Object.entries(PK).map(([k, v]) => opt('pk', k, v[0], v[1], 'from ' + rs(v[2]), s.pk)).join('') },
    { title: 'Where do we send it?', hint: 'We will call to talk through your day.', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7, body: (s) => field('venue', 'Venue or town (optional)', s.venue, { ph: 'e.g. hotel, church, hall, Batticaloa' }) + field('name', 'Your name', s.name, { ph: 'e.g. Dilan', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => (s.pk ? { label: 'Package from', value: rs(PK[s.pk][2]) } : null),
  finish: {
    tag: 'Date held', title: (s) => `Locked in, ${esc(s.name.split(' ')[0])}`, lead: () => 'We are holding your date for 48 hours while we talk through your day.',
    ticket: (s) => [['Shoot', esc(s.kind)], ['Date', fmtDay(s.day, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })], ['Package', PK[s.pk][0]], ['From', rs(PK[s.pk][2])], s.venue.trim() && ['Venue', esc(s.venue)], ['Phone', esc(s.phone)], ['Reference', '#FS-' + (100 + Math.floor(Math.random() * 900))]],
    note: 'On a real site the calendar is the photographer’s real one, so clients only ever pick dates that are free.',
  },
});
$$('.pk [data-pk]').forEach((p) => {
  const go = () => { book.set('pk', p.dataset.pk); book.open(p, 'film'); };
  p.addEventListener('click', go);
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});

// hero background loop
const vHero = video('framestudio/hero-bg.mp4', { autoplay: true });
$('#heroBg').appendChild(vHero);
playInView(vHero);
cursor();
magnet();

// Real clips live in public/media/framestudio (AI-generated concept looks; swap for the photographer's own work).
const SHOTS = [
  ['Wedding', '01-wedding'], ['Engagement', '02-engagement'], ['Puberty ceremony', '03-coming-of-age'], ['Baby shoot', '04-baby'],
  ['Reception', '05-reception'], ['Pre-shoot', '06-pre-shoot'], ['Family', '07-family'], ['Birthday', '08-birthday'],
  ['Events', '09-events'], ['Drone', '10-drone'],
];
const N = SHOTS.length, STEP = 360 / N;
const ring = $('#ring');
const R = () => (innerWidth < 700 ? 230 : Math.round((Math.max(150, Math.min(270, innerWidth * 0.19)) / 2) / Math.tan(Math.PI / N)) + 60);

const vids = [];
SHOTS.forEach(([t, file], i) => {
  const c = document.createElement('div');
  c.className = 'card';
  const v = video(`framestudio/card-${file}.mp4`);
  vids.push(v);
  c.appendChild(v);
  c.insertAdjacentHTML('beforeend', `<small>${String(i + 1).padStart(2, '0')} · ${t}</small>`);
  c.dataset.i = i;
  c.dataset.cursor = 'View';
  ring.appendChild(c);
});
const cards = $$('.card', ring);
function layout() {
  const r = R();
  cards.forEach((c, i) => (c.style.transform = `rotateY(${i * STEP}deg) translateZ(${r}px)`));
}
layout();
addEventListener('resize', layout);

// rotation: scroll-driven + drag
const st = { rot: 0, drag: 0 };
let moved = 0;
function apply() {
  gsap.set(ring, { rotationY: st.rot + st.drag, rotationX: -4 });
  const idx = ((Math.round(-(st.rot + st.drag) / STEP) % N) + N) % N;
  $('#capN').textContent = String(idx + 1).padStart(2, '0');
  $('#capT').textContent = SHOTS[idx][0];
  // only decode the clips near the front (10 live videos at once is too heavy)
  vids.forEach((v, i) => {
    const d = Math.min((i - idx + N) % N, (idx - i + N) % N);
    if (d <= 2) v.play().catch(() => {});
    else v.pause();
  });
}
function build() {
  gsap.to(st, {
    rot: -360 * 1.5, ease: 'none', onUpdate: apply,
    scrollTrigger: { trigger: '.gallery', start: 'top top', end: '+=380%', pin: true, scrub: 0.6 },
  });
  let down = false, sx = 0, base = 0;
  const stage = $('.g-stage');
  stage.addEventListener('pointerdown', (e) => { down = true; moved = 0; sx = e.clientX; base = st.drag; });
  addEventListener('pointerup', () => (down = false));
  addEventListener('pointermove', (e) => { if (!down) return; moved = Math.abs(e.clientX - sx); st.drag = base + (e.clientX - sx) * 0.3; apply(); });
  apply();
}

// lightbox
const lb = $('#lb'), lbCard = $('#lbCard');
ring.addEventListener('click', (e) => {
  const c = e.target.closest('.card');
  if (!c || moved > 6) return;
  const [t, file] = SHOTS[+c.dataset.i];
  lbCard.innerHTML = '';
  const lv = video(`framestudio/card-${file}.mp4`, { autoplay: true });
  lbCard.appendChild(lv);
  lv.play().catch(() => {});
  lbCard.insertAdjacentHTML('beforeend', `<p>${t} · concept look</p>`);
  lb.classList.add('on');
  gsap.fromTo(lbCard, { scale: 0.7, opacity: 0, rotate: -6 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.6, ease: 'back.out(1.6)' });
});
const closeLb = () => { lb.classList.remove('on'); lbCard.innerHTML = ''; };
$('#lbX').addEventListener('click', closeLb);
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

function intro() {
  gsap.from('.hero .eyebrow, .tag, .actions, .nav', { opacity: 0, y: 24, duration: 1, stagger: 0.12, delay: 0.4 });
  gsap.from('#h1', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power4.out' });
}
smooth();
preload(intro);
build();
ScrollTrigger.create({ trigger: '.packages', start: 'top 50px', end: 'bottom 50px', onToggle: (s) => $('.nav').classList.toggle('inv', s.isActive) });
revealUp();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ nav: 'rgba(14,14,16,.72)', accent: '#c8ff3d', grain: 0.07, heads: ['.packages h2', '.book h2'] });

// album filter chips
$$('.gal-chips button').forEach((c) => c.addEventListener('click', () => {
  $$('.gal-chips button').forEach((x) => x.classList.toggle('on', x === c));
  $$('#albums figure').forEach((g) => g.classList.toggle('hide', c.dataset.k !== 'all' && g.dataset.k !== c.dataset.k));
}));
