import { gsap, ScrollTrigger, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet, isTouch, video, playInView } from '../src/core.js';
import { flow, opt, field, dayStrip, slots, rs, esc, fmtDay } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { ripple, sparks } from '../src/fx.js';
import { polish } from '../src/polish.js';
import './style.css';

ribbon('Lumière Beauty & Bridal');
ripple('rgba(232,180,184,.8)'); sparks('#e8b4b8', { glyph: '✿' });

// ---- trust layer (sample content)
const HOURS = [null,[540,1200],[540,1200],[540,1200],[540,1200],[540,1200],[540,1200]];
progressBar('#f3c6b2');
schema({ type: 'BeautySalon', name: 'Lumière Beauty & Bridal (concept)', desc: 'Bridal, hair, skin, makeup and nails in Batticaloa.', street: 'Trinco Road', phone: '+94 XX XXX XXXX', price: 'Rs 3,000 - Rs 25,000', hours: HOURS, themeColor: '#0b0709' });
extras({
  before: '#book', title: 'Brides remember how they felt.', eyebrow: 'Kind words',
  theme: { bg: '#0f080c', fg: '#f7e6dc', mut: '#b79c94', line: 'rgba(243,198,178,.18)', card: 'rgba(243,198,178,.06)', acc: '#f3c6b2', on: '#2a0f1d', font: 'Jost, system-ui, sans-serif', head: "'Cormorant Garamond', serif" },
  stats: [['1200', '+', 'Brides styled'], ['5', '', 'Services'], ['4.9', '★', 'Sample rating'], ['9', ' yrs', 'In Batticaloa']],
  reviews: [
    { n: 5, who: 'Sharmila · Bride', t: 'The trial made me calm. On the day my makeup lasted from sunrise to the last dance, and photographed beautifully.' },
    { n: 5, who: 'Kavya · Engagement', t: 'Booked online at midnight and got my slot the next morning. No back and forth at all.' },
    { n: 5, who: 'Rina · Facial', t: 'My skin has never looked this good before a function. They really listen before they start.' },
    { n: 4, who: 'Meera · Party look', t: 'Quick, clean and on time. The nail art got compliments all evening.' },
  ],
  faq: [
    ['Do I need a bridal trial?', 'We recommend one, 2 to 4 weeks before the day. It is included in every bridal package.'],
    ['How far ahead should I book?', 'Bridal dates fill 2 to 3 months ahead. Other services can usually be booked within a week.'],
    ['Do you travel to the venue?', 'Yes, island-wide for bridal. Travel is quoted with the package.'],
    ['Which products do you use?', 'Professional, skin-tested brands. Tell us about allergies at booking and we choose accordingly.'],
  ],
  visit: { hours: HOURS, name: 'Lumière', street: 'Trinco Road', phone: '+94 XX XXX XXXX', cta: 'Book a look', note: 'Concept address and number. Your real details go here.' },
});

// ---- BOOKING FLOW: service -> date + time -> details -> confirmation (demo)
const SVC = {
  bridal: ['Bridal', 'Full day, trial included', 25000, '4 h'], hair: ['Hair', 'Cut, colour, keratin, styling', 3500, '1.5 h'],
  skin: ['Skin', 'Facials, glow rituals', 4500, '1 h'], makeup: ['Makeup', 'Party, engagement, shoot', 6000, '1.5 h'], nails: ['Nails', 'Gel, art, spa manicure', 3000, '1 h'],
};
const TIMES = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];
const takenFor = (d) => TIMES.filter((t, k) => (d.getDate() * 7 + k * 13) % 5 === 0);
const book = flow({
  id: 'book', name: 'Lumière Beauty & Bridal', title: 'Book your look', cta: 'Send request', motion: 'beauty', presentation: 'dialog',
  theme: { bg: '#150d11', fg: '#f7e6dc', mut: '#b79c94', line: 'rgba(243,198,178,.18)', card: 'rgba(243,198,178,.06)', acc: '#f3c6b2', on: '#2a0f1d', font: 'Jost, system-ui, sans-serif', head: "'Cormorant Garamond', serif", r: '26px' },
  init: { svc: '', day: '', time: '', kind: 'Book the look', event: '', name: '', phone: '', note: '' },
  steps: [
    { title: 'What are we doing?', ok: (s) => !!s.svc, body: (s) => Object.entries(SVC).map(([k, v]) => opt('svc', k, v[0], v[1] + ' · ' + v[3], 'from ' + rs(v[2]), s.svc)).join('') },
    { title: 'Pick a day and time', hint: 'Closed on Sundays. Greyed slots are taken.', ok: (s) => !!(s.day && s.time),
      body: (s) => dayStrip('day', s.day, { n: 14, skip: (d) => d.getDay() === 0 }) + (s.day ? '<p class="fl-lbl">Available times</p>' + slots('time', s.time, TIMES, takenFor(new Date(s.day + 'T00:00:00'))) : '<p class="fl-note">Choose a day to see times.</p>') },
    { title: 'Who are we booking?', hint: 'We will call to confirm.', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7,
      body: (s) => (s.svc === 'bridal' ? '<div class="fl-chips">' + ['Book the look', 'Bridal consultation first'].map((t) => chip('kind', t, t, s.kind)).join('') + '</div>' + field('event', 'Wedding date (if fixed)', s.event, { ph: 'e.g. 14 March' }) : '') + field('name', 'Your name', s.name, { ph: 'e.g. Priya', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) + field('note', 'Notes (optional)', s.note, { ph: 'e.g. wedding date, reference photo' }) },
  ],
  total: (s) => (s.svc ? { label: 'Starting from (sample)', value: rs(SVC[s.svc][2]) } : null),
  finish: {
    tag: 'Appointment requested', title: (s) => `See you soon, ${esc(s.name.split(' ')[0])} ✦`, lead: () => 'This is an appointment request. We will call to confirm your slot.',
    ticket: (s) => [['Look', SVC[s.svc][0]], ['Date', fmtDay(s.day, { weekday: 'long', day: 'numeric', month: 'long' })], ['Time', s.time], ['Duration', SVC[s.svc][3]], s.svc === 'bridal' && ['Type', esc(s.kind)], s.svc === 'bridal' && s.event.trim() && ['Wedding date', esc(s.event)], ['Name', esc(s.name)], ['Phone', esc(s.phone)], s.note.trim() && ['Notes', esc(s.note)], ['Request', '#LB-' + (100 + Math.floor(Math.random() * 900))]],
    note: 'On a real site this lands in the salon’s calendar, so no double-bookings and no back-and-forth messages.',
  },
});
$$('.services li').forEach((li) => {
  const go = () => { book.set('svc', li.dataset.svc); book.open(li, 'beauty'); };
  li.addEventListener('click', go);
  li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});
$$('.ba-s').forEach((f) => $('input', f).addEventListener('input', (e) => f.style.setProperty('--x', e.target.value + '%')));
cursor();
magnet();

// ---- hero: silk video lives inside the flashlight (lit) layer
const vLit = video('lumiere/lit-bg.mp4', { autoplay: true });
$('#litMedia').appendChild(vLit);
playInView(vLit);

// ---- booking glow
const vBook = video('lumiere/book-bg.mp4', { autoplay: true });
$('#bookMedia').appendChild(vBook);
playInView(vBook);

// ---- flashlight: a circular mask on the "lit" layer follows the cursor
const hero = $('.hero');
const setX = gsap.quickSetter(hero, '--x', 'px');
const setY = gsap.quickSetter(hero, '--y', 'px');
const pos = { x: innerWidth / 2, y: innerHeight / 2 }, tgt = { x: pos.x, y: pos.y };
let idle = true;
addEventListener('pointermove', (e) => { tgt.x = e.clientX; tgt.y = e.clientY; idle = false; });
gsap.ticker.add((t) => {
  if (idle) { // touch / no mouse: drift the light by itself
    tgt.x = innerWidth * (0.5 + 0.32 * Math.sin(t * 0.7));
    tgt.y = innerHeight * (0.5 + 0.28 * Math.cos(t * 0.9));
  }
  pos.x += (tgt.x - pos.x) * 0.12; pos.y += (tgt.y - pos.y) * 0.12;
  setX(pos.x); setY(pos.y);
});
hero.addEventListener('pointerdown', () => gsap.to(hero, { '--r': 420, duration: 0.6, ease: 'power3.out' }));
addEventListener('pointerup', () => gsap.to(hero, { '--r': 170, duration: 0.8, ease: 'power3.out' }));

// ---- photo trail with real clips (public/media/lumiere/look-XX)
const LOOKS = [
  ['look-01-bridal', 'Bridal'], ['look-02-glow', 'Glow'], ['look-03-party', 'Party'], ['look-04-nails', 'Nails'],
  ['look-05-skin', 'Skin'], ['look-06-hair', 'Hair'], ['look-07-engage', 'Engage'], ['look-08-bride', 'Bride'],
];
function tile(i) {
  const [file, label] = LOOKS[i % LOOKS.length];
  const d = document.createElement('div');
  d.className = 'tr';
  const v = video(`lumiere/${file}.mp4`);
  d.appendChild(v);
  d.insertAdjacentHTML('beforeend', `<small>${label}</small>`);
  return d;
}
const trail = $('#trail');
if (isTouch) {
  LOOKS.forEach((_, i) => {
    const t = tile(i);
    $('#grid').appendChild(t);
    playInView($('video', t));
  });
} else {
  // a pool of 8 tiles that gets recycled (cheap on the decoder)
  const pool = LOOKS.map((_, i) => tile(i));
  pool.forEach((t) => trail.appendChild(t));
  let n = 0, last = { x: 0, y: 0 }, z = 2;
  trail.addEventListener('pointermove', (e) => {
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 120) return;
    last = { x: e.clientX, y: e.clientY };
    const t = pool[n++ % pool.length], v = $('video', t);
    const r = trail.getBoundingClientRect();
    gsap.killTweensOf(t);
    t.style.left = e.clientX - r.left - 90 + 'px';
    t.style.top = e.clientY - r.top - 120 + 'px';
    t.style.zIndex = z++;
    t.style.visibility = 'visible';
    v.currentTime = 0;
    v.play().catch(() => {});
    gsap.timeline({ onComplete: () => { t.style.visibility = 'hidden'; v.pause(); } })
      .fromTo(t, { scale: 0.3, opacity: 0, rotate: gsap.utils.random(-14, 14) }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.7)' })
      .to(t, { scale: 0.6, opacity: 0, y: -40, duration: 0.7, ease: 'power2.in' }, '+=0.7');
  });
}

// ---- intro + reveals
function intro() {
  const ch = splitChars($('.lit h1'));
  const ch2 = splitChars($('.dark h1'));
  gsap.from([...ch, ...ch2], { yPercent: 40, opacity: 0, duration: 1.4, stagger: 0.02, ease: 'power4.out' });
  gsap.from('.nav, .hint', { opacity: 0, y: -20, duration: 1, delay: 0.5 });
}
smooth();
preload(intro);
$$('.services li').forEach((li) => {
  gsap.from(li, { opacity: 0, y: 60, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 90%' } });
});
gsap.from('.trail h2', { opacity: 0, scale: 0.9, duration: 1.2, scrollTrigger: { trigger: '.trail', start: 'top 60%' } });
revealUp();

// premium polish: glass nav, grain, heading + card reveals, button shine
polish({ navBlend: true, accent: '#f3c6b2', grain: 0.07, heads: ['.book h2'] });
