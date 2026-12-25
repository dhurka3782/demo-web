import { gsap, $, $$, smooth, preload, splitChars, revealUp, cursor, ribbon, magnet, isTouch } from '../src/core.js';
import { flow, opt, chip, field, rs, esc } from '../src/flow.js';
import { extras, progressBar, schema } from '../src/extras.js';
import { polish } from '../src/polish.js';
import { slots, reveal } from '../src/slot.js';
import './style.css';

ribbon('Volt Hub');

// ---- sample devices (generic names, no brand logos): [name, kind, price, emoji, [specs], warranty]
const DEV = [
  ['Nova 12 Pro', 'Smartphone', 189000, '📱', ['6.7" AMOLED · 120 Hz', '8 GB RAM · 256 GB', '5000 mAh · 67 W charge'], '1 year warranty', 'In stock'],
  ['Nova 12 Lite', 'Smartphone', 79000, '📲', ['6.5" LCD · 90 Hz', '4 GB RAM · 128 GB', '5000 mAh'], '1 year warranty', 'Low stock'],
  ['Slate Book 14', 'Laptop', 235000, '💻', ['14" FHD · 16 GB RAM', '512 GB SSD', '10 h battery'], '2 year warranty', 'In stock'],
  ['Pulse Buds', 'Earbuds', 14500, '🎧', ['Noise cancelling', '30 h with case', 'Water resistant'], '6 months warranty', 'Out of stock'],
  ['Tick Watch S', 'Smart watch', 24900, '⌚', ['1.8" display', 'Heart rate · sleep', '7 day battery'], '1 year warranty', 'Pre-order'],
  ['Charge Pack 20K', 'Power bank', 9800, '🔋', ['20 000 mAh', '45 W fast charge', 'USB-C + USB-A'], '6 months warranty', 'In stock'],
  ['Nova 11', 'Smartphone', 124000, '📱', ['6.6" OLED · 120 Hz', '8 GB RAM · 128 GB', '4800 mAh · 45 W charge'], '1 year warranty', 'In stock'],
  ['Slate Book 15 Air', 'Laptop', 168000, '💻', ['15.6" FHD · 8 GB RAM', '256 GB SSD', '8 h battery'], '1 year warranty', 'In stock'],
  ['Case & Guard Pack', 'Accessories', 3500, '🛡️', ['Clear case', 'Tempered glass guard', 'Fits Nova series'], '3 months warranty', 'In stock'],
];
const out = (d) => d[6] === 'Out of stock';
$('#dgrid').innerHTML = DEV.map((d, i) => `<article class="dev" data-cursor="Reserve"><div class="dimg slot" data-img="volthub/p-${i + 1}.jpg" data-alt="${d[0]}"><span class="fb em" aria-hidden="true">${d[3]}</span></div><small>${d[1]}</small><h3>${d[0]}</h3><ul class="specs">${d[4].map((s) => `<li>${s}</li>`).join('')}</ul><div class="row"><span><b>${rs(d[2])}</b><br><span class="w">✓ ${d[5]} · ${d[6]} <em style="opacity:.6">(sample)</em></span></span><button type="button" class="add" data-i="${i}" aria-label="Reserve ${d[0]}">${out(d) ? 'Notify me' : d[6] === 'Pre-order' ? 'Pre-order' : 'Reserve'}</button></div></article>`).join('');
$('#ogrid').innerHTML = [['10%', 'Off earbuds when bought with any phone', 'Sample offer'], ['0%', 'Installments on laptops, 6 months', 'Sample offer'], ['Free', 'Screen guard and case with every phone', 'Sample offer']].map(([b, t, s]) => `<div class="of"><b>${b}</b><span>${t}</span><small>${s}</small></div>`).join('');

// ---- filters: device type + price band (sample catalogue)
const BANDS = [['All prices', 0, 1e9], ['Under Rs 25,000', 0, 25000], ['Rs 25,000 – 100,000', 25000, 100000], ['Over Rs 100,000', 100000, 1e9]];
const KINDS = ['All', ...new Set(DEV.map((d) => d[1]))];
const fil = { k: 'All', b: 0 };
const fbar = document.createElement('div');
fbar.className = 'vfil';
fbar.innerHTML = '<div class="vrow" role="group" aria-label="Device type">' + KINDS.map((k, i) => '<button type="button" class="' + (i ? '' : 'on') + '" data-k="' + k + '">' + k + '</button>').join('') + '</div><div class="vrow" role="group" aria-label="Price">' + BANDS.map((x, i) => '<button type="button" class="' + (i ? '' : 'on') + '" data-b="' + i + '">' + x[0] + '</button>').join('') + '</div><p class="vnone" hidden>No device in this range in the sample catalogue.</p>';
$('#dgrid').before(fbar);
$$('#dgrid .dev').forEach((c, i) => { c.dataset.k = DEV[i][1]; c.dataset.p = DEV[i][2]; });
const applyFil = () => {
  let shown = 0;
  $$('#dgrid .dev').forEach((c) => {
    const ok = (fil.k === 'All' || c.dataset.k === fil.k) && +c.dataset.p >= BANDS[fil.b][1] && +c.dataset.p < BANDS[fil.b][2];
    c.hidden = !ok; if (ok) shown++;
  });
  fbar.querySelector('.vnone').hidden = shown > 0;
};
fbar.addEventListener('click', (e) => {
  const x = e.target.closest('button'); if (!x) return;
  $$('button', x.parentElement).forEach((y) => y.classList.toggle('on', y === x));
  if (x.dataset.k) fil.k = x.dataset.k; else fil.b = +x.dataset.b;
  applyFil();
});

// ---- trust layer (sample content)
const HOURS = [[540, 1200], [540, 1200], [540, 1200], [540, 1200], [540, 1200], [540, 1200], [540, 1200]];
progressBar('#22d3ee');
schema({ type: 'ElectronicsStore', name: 'Volt Hub (concept)', desc: 'Phones, laptops and accessories with warranty and reserve-and-collect.', street: 'Main Street, Batticaloa', phone: '+94 XX XXX XXXX', price: 'Rs 9,800 - Rs 235,000', hours: HOURS, themeColor: '#07090f' });
extras({
  before: '.visit', title: 'Sorted before you walk in.', eyebrow: 'Customers say',
  theme: { bg: '#07090f', fg: '#eef2ff', mut: '#8b93a8', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#22d3ee', on: '#04121a', font: "'Space Grotesk', system-ui, sans-serif", head: "'Sora', sans-serif" },
  stats: [['6', '', 'Device categories'], ['12', ' mo', 'Typical warranty'], ['4.8', '★', 'Sample rating'], ['0', '%', 'Installment option']],
  reviews: [
    { n: 5, who: 'Dilshan · Phone upgrade', t: 'Reserved the phone at lunch, collected it after work. They had my screen guard fitted already.' },
    { n: 5, who: 'Priya · Student', t: 'Clear specs, no pressure, and they set up the laptop with me. Warranty card stamped right there.' },
    { n: 4, who: 'Mohamed · Repeat buyer', t: 'Honest about what is worth the extra money. Fair prices on accessories.' },
  ],
  faq: [
    ['Is the warranty genuine?', 'Every device lists its warranty on the card and bill. The shop confirms the terms when you collect.'],
    ['How long do you hold a reservation?', 'Reserved devices are held until closing time on the day you choose.'],
    ['Do you offer installments?', 'Selected phones and laptops. Choose Installments in the reserve flow and we confirm eligibility.'],
    ['Can I trade in my old phone?', 'Yes, bring it in and we value it against the new one.'],
  ],
  visit: { hours: HOURS, name: 'Volt Hub', street: 'Main Street, Batticaloa', phone: '+94 XX XXX XXXX', cta: 'Reserve a device', note: 'Concept address and number. Your real details go here.' },
});

// ---- RESERVE FLOW: device -> payment + day -> details -> reservation code (demo)
const pick = (s) => DEV[+s.dev];
const PAY = [['Cash', 'Pay at the counter'], ['Card', 'Visa or Master at the counter'], ['Installments', '6 months, 0% on selected devices']];
const reserve = flow({
  id: 'reserve', name: 'Volt Hub', title: 'Reserve a device', cta: 'Reserve it', persist: true, motion: 'tech', presentation: 'dialog',
  theme: { bg: '#0d1020', fg: '#eef2ff', mut: '#8b93a8', line: 'rgba(255,255,255,.16)', card: 'rgba(255,255,255,.06)', acc: '#22d3ee', on: '#04121a', font: "'Space Grotesk', system-ui, sans-serif", head: "'Sora', sans-serif", r: '24px' },
  init: { dev: '0', cmp: '', pay: 'Cash', when: 'Today', name: '', phone: '' },
  steps: [
    { title: 'Which device?', hint: 'Pick one, then compare it with another.', ok: (s) => !out(pick(s)) || true, body: (s) => DEV.map((d, i) => opt('dev', String(i), d[0], d[1] + ' · ' + d[6], rs(d[2]), s.dev)).join('') + '<p class="fl-lbl">Compare with</p><div class="fl-chips">' + chip('cmp', '', 'None', s.cmp) + DEV.map((d, i) => (String(i) === String(s.dev) ? '' : chip('cmp', String(i), d[0], s.cmp))).join('') + '</div>' + (s.cmp !== '' && s.cmp !== undefined && String(s.cmp) !== String(s.dev) ? '<div class="fl-ticket">' + [['', pick(s)[0] + ' vs ' + DEV[+s.cmp][0]], ...[0, 1, 2].map((k) => ['Spec ' + (k + 1), esc(pick(s)[4][k]) + ' | ' + esc(DEV[+s.cmp][4][k])]), ['Price', rs(pick(s)[2]) + ' | ' + rs(DEV[+s.cmp][2])], ['Warranty', esc(pick(s)[5]) + ' | ' + esc(DEV[+s.cmp][5])]].map(([k, v]) => '<div><span>' + k + '</span><b>' + v + '</b></div>').join('') + '</div>' : '') + '<p class="fl-note">Specs, stock, warranty period and provider are confirmed by the shop.</p>' },
    { title: 'Payment and pickup day', body: (s) => '<div class="fl-chips">' + PAY.map(([p]) => chip('pay', p, p, s.pay)).join('') + '</div><p class="fl-note">' + esc(PAY.find((p) => p[0] === s.pay)[1]) + '</p><div class="fl-chips" style="margin-top:14px">' + ['Today', 'Tomorrow', 'This weekend'].map((t) => chip('when', t, t, s.when)).join('') + '</div>' },
    { title: 'Your details', ok: (s) => s.name.trim().length > 1 && s.phone.replace(/\D/g, '').length >= 7, body: (s) => field('name', 'Your name', s.name, { ph: 'e.g. Dilshan', auto: 'name' }) + field('phone', 'Phone', s.phone, { ph: '07x xxx xxxx', type: 'tel', auto: 'tel' }) },
  ],
  total: (s) => ({ label: pick(s)[0], value: rs(pick(s)[2]) }),
  finish: {
    tag: 'Request sent', title: (s) => `${esc(s.name.split(' ')[0])}, we got your request`, lead: (s) => out(pick(s)) ? 'This device is out of stock in the sample. The shop will message you when it is back.' : pick(s)[6] === 'Pre-order' ? 'This is a pre-order request. The shop confirms the arrival date.' : `This is a reservation request for ${esc(s.when.toLowerCase())}. The shop confirms stock.`,
    ticket: (s) => [['Code', '<em class="fl-code">VH-' + (100 + Math.floor(Math.random() * 900)) + '</em>'], ['Device', esc(pick(s)[0])], ['Warranty', esc(pick(s)[5])], ['Payment', esc(s.pay)], ['Status', esc(pick(s)[6])], ['Pickup', esc(s.when)], ['Price', rs(pick(s)[2])], ['Name', esc(s.name)], ['Phone', esc(s.phone)]],
    note: 'On a real site the shop sees the reservation instantly and the device is marked as held, so it is never sold twice.',
  },
});
$$('.dev .add').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); reserve.set('dev', b.dataset.i); reserve.open(b.closest('.dev'), 'tech'); }));

// cursor glow + card spotlight
if (!isTouch) {
  const g = $('#glow');
  const gx = gsap.quickTo(g, 'x', { duration: 0.6, ease: 'power3' });
  const gy = gsap.quickTo(g, 'y', { duration: 0.6, ease: 'power3' });
  addEventListener('pointermove', (e) => { gx(e.clientX); gy(e.clientY); });
  $$('.dev').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));
}
// colourway switch: hue-rotates the fallback device, tints the studio light, and swaps the turntable clip when real clips exist
const GLOW = ['#22d3ee', '#9aa3b5', '#a3e635'];
$$('.swatch').forEach((b, i) => b.addEventListener('click', () => {
  $$('.swatch').forEach((x) => x.classList.toggle('on', x === b));
  const st = $('#stage');
  st.style.setProperty('--glowc', GLOW[i]);
  $('#dev360').style.setProperty('--hue', b.dataset.h + 'deg');
  $('#cwn').textContent = 'Nova 12 Pro · ' + b.dataset.n;
  const v = $('#dev360 video');
  if (v) { v.src = v.src.replace(/turntable-[a-z-]+\.mp4/, 'turntable-' + ['midnight', 'titanium', 'lime'][i] + '.mp4'); v.play().catch(() => {}); }
  gsap.fromTo('#dev360', { scale: 0.94, rotate: -3 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2)' });
}));
slots();
reveal(['#dgrid', '#ogrid', '.xg']);
// count-up numbers in the spec bento
$$('.xc [data-n]').forEach((el) => {
  const end = +el.dataset.n, o = { v: 0 };
  gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
});
cursor();
magnet();
function intro() {
  gsap.from(splitChars($('.big')), { yPercent: 110, opacity: 0, duration: 1, stagger: 0.03, ease: 'power4.out' });
  gsap.from('.lead, .cta, .eyebrow', { y: 24, opacity: 0, duration: 1, stagger: 0.1, delay: 0.5 });
  gsap.from('.stage', { scale: 0.85, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.3 });
}
smooth();
preload(intro);
revealUp();
polish({ nav: 'rgba(7,9,15,.78)', accent: '#22d3ee', grain: 0.05, heads: ['.xray h2', '.offers h2', '.visit h2'] });
