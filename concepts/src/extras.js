// Trust + conversion layer every real business site needs, themed per concept:
// scroll progress, proof stats, reviews carousel, FAQ, live "open now" hours + directions, local-business SEO data.
// All numbers / reviews in the concepts are SAMPLE content and labelled as such.
import './extras.css';
import { gsap, ScrollTrigger, $, $$, reduce } from './core.js';
import { esc } from './flow.js';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const colombo = () => {
  const p = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' }));
  return { day: p.getDay(), min: p.getHours() * 60 + p.getMinutes() };
};
const t12 = (m) => { const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return `${((h + 11) % 12) + 1}:${mm} ${h >= 12 ? 'PM' : 'AM'}`; };

/** hours = [open,close] minutes per weekday index 0..6 (Sun..Sat), null = closed */
export function openStatus(hours) {
  const { day, min } = colombo();
  const today = hours[day];
  if (today && min >= today[0] && min < today[1]) return { open: true, text: `Closes ${t12(today[1])}` };
  for (let k = 0; k <= 7; k++) {
    const d = (day + k) % 7, h = hours[d];
    if (!h) continue;
    if (k === 0) { if (min < h[0]) return { open: false, text: `Opens today ${t12(h[0])}` }; continue; }
    return { open: false, text: `Opens ${k === 1 ? 'tomorrow' : DAYS[d]} ${t12(h[0])}` };
  }
  return { open: false, text: 'Closed' };
}

/** progress line along the top of the page */
export function progressBar(color) {
  const b = document.createElement('div');
  b.className = 'ex-prog';
  b.style.background = color;
  b.setAttribute('aria-hidden', 'true');
  document.body.appendChild(b);
  gsap.to(b, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: () => ScrollTrigger.maxScroll(window), scrub: 0.2 } });
}

/** local business structured data (Google rich results) */
export function schema(o) {
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': o.type, name: o.name, description: o.desc,
    address: { '@type': 'PostalAddress', streetAddress: o.street, addressLocality: 'Batticaloa', addressCountry: 'LK' },
    telephone: o.phone, priceRange: o.price,
    openingHoursSpecification: o.hours.map((h, d) => h && { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[d], opens: t24(h[0]), closes: t24(h[1]) }).filter(Boolean),
  });
  document.head.appendChild(s);
  const m = document.createElement('meta');
  m.name = 'theme-color'; m.content = o.themeColor;
  document.head.appendChild(m);
}
const t24 = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const stars = (n = 5) => '★'.repeat(n) + '☆'.repeat(5 - n);

/**
 * extras({ before, theme, eyebrow, stats, reviews, faq, visit })
 *  theme: { bg, fg, mut, line, card, acc, on, font, head }
 *  stats: [[value, suffix, label]]  (numbers count up)
 *  reviews: [{ n, who, t }]  faq: [[q, a]]
 *  visit: { hours, name, street, phone, note, cta? {label, flow} }
 */
export function extras(o) {
  const T = o.theme;
  const site = document.body.dataset.site || 'concept';
  const faqHeadings = {
    threadhouse: 'Fit and fabric', buildmart: 'Project notes', volthub: 'Before you reserve', aurum: 'The finer details',
    spicefire: 'From our kitchen', brewco: 'Before your first sip', sunsetstay: 'Plan your stay', lumiere: 'Your appointment', framestudio: 'Booking notes',
  };
  const visitHeadings = {
    threadhouse: 'Come try it on', buildmart: 'Find the trade desk', volthub: 'Pickup and support', aurum: 'Visit the atelier',
    spicefire: 'Come hungry', brewco: 'Find your coffee', sunsetstay: 'Arrive by the coast', lumiere: 'Find the studio', framestudio: 'Meet behind the lens',
  };
  const sec = document.createElement('section');
  sec.className = `ex ex--${site}`;
  sec.dataset.site = site;
  sec.id = 'info';
  sec.style.cssText = `--ex-bg:${T.bg};--ex-fg:${T.fg};--ex-mut:${T.mut};--ex-line:${T.line};--ex-card:${T.card};--ex-acc:${T.acc};--ex-on:${T.on};--ex-font:${T.font};--ex-head:${T.head}`;
  const v = o.visit;
  const status = openStatus(v.hours);
  const today = colombo().day;
  const hoursRows = [1, 2, 3, 4, 5, 6, 0].map((d) => `<li${d === today ? ' class="now"' : ''}><span>${DAYS[d]}</span><b>${v.hours[d] ? `${t12(v.hours[d][0])} – ${t12(v.hours[d][1])}` : 'Closed'}</b></li>`).join('');
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.street + ', Batticaloa, Sri Lanka')}`;
  const faqItems = o.faq.map(([q, a], i) => {
    const n = String(i + 1).padStart(2, '0');
    const labels = {
      threadhouse: `<small>STYLE NOTE ${n}</small><b>${q}</b><i>↗</i>`,
      buildmart: `<code>SPEC / ${n}</code><b>${q}</b><i>+</i>`,
      volthub: `<small>HELP-${n}</small><b>${q}</b><i>+</i>`,
      aurum: `<em>${['I','II','III','IV','V'][i]}</em><b>${q}</b><i>+</i>`,
      spicefire: `<small>Q.${n}</small><b>${q}</b><i>+</i>`,
      brewco: `<i class="ex-qnum">${n}</i><b>${q}</b><i>+</i>`,
      sunsetstay: `<small>STAY ${n}</small><b>${q}</b><i>+</i>`,
      lumiere: `<span class="ex-qstar">✦</span><b>${q}</b><i>+</i>`,
      framestudio: `<code>FRAME ${n}</code><b>${q}</b><i>+</i>`,
    }[site] || `<b>${q}</b><i>+</i>`;
    return `<details class="ex-q ex-q--${site}"><summary>${labels}</summary><p>${a}</p></details>`;
  }).join('');
  sec.innerHTML = `
    ${o.stats ? `<div class="ex-stats">${o.stats.map(([n, sfx, l]) => `<div><b><span data-n="${n}">${n}</span>${sfx}</b><small>${l}</small></div>`).join('')}</div>` : ''}
    <div class="ex-head"><p class="ex-eye">${o.eyebrow || 'Loved locally'}</p><h2>${o.title}</h2></div>
    <div class="ex-rv" tabindex="0" aria-label="Customer reviews, scroll sideways">${o.reviews.map((r) => `<figure class="ex-card"><div class="ex-stars" role="img" aria-label="${r.n} out of 5 stars">${stars(r.n)}</div><blockquote>${esc(r.t)}</blockquote><figcaption>${esc(r.who)}</figcaption></figure>`).join('')}</div>
    <p class="ex-note">Sample reviews for this concept. Your real customer reviews go here.</p>
    <div class="ex-grid">
      <div class="ex-faq ex-faq--${site}"><h3>${faqHeadings[site] || 'Good to know'}</h3>${faqItems}</div>
      <div class="ex-visit">
        <h3>${visitHeadings[site] || 'Visit us'}</h3>
        <div class="ex-open ${status.open ? 'is-open' : ''}"><i></i><b>${status.open ? 'Open now' : 'Closed now'}</b><span>${status.text}</span></div>
        <ul class="ex-hours">${hoursRows}</ul>
        <address>${esc(v.street)}, Batticaloa<br><a href="tel:${v.phone.replace(/\s/g, '')}">${esc(v.phone)}</a></address>
        <div class="ex-btns"><a class="ex-btn" href="${map}" target="_blank" rel="noopener">Get directions ↗</a>${v.cta ? `<a class="ex-btn alt" href="#" data-flow>${v.cta}</a>` : ''}</div>
        ${v.note ? `<p class="ex-note left">${v.note}</p>` : ''}
      </div>
    </div>`;
  if (o.after) $(o.after).after(sec);
  else $(o.before).before(sec);

  // count-up stats
  $$('[data-n]', sec).forEach((el) => {
    const end = +el.dataset.n, o2 = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o2, { v: end, duration: reduce ? 0 : 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = end % 1 ? o2.v.toFixed(1) : Math.round(o2.v).toLocaleString('en-US')) }) });
  });
  gsap.from($$('.ex-card', sec), { y: 50, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.ex-rv', start: 'top 85%' } });
  gsap.from($$('.ex-faq, .ex-visit', sec), { y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.ex-grid', start: 'top 85%' } });

  // drag to scroll the reviews on desktop
  const rv = $('.ex-rv', sec);
  let down = false, sx = 0, sl = 0;
  rv.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = rv.scrollLeft; rv.classList.add('drag'); });
  addEventListener('pointerup', () => { down = false; rv.classList.remove('drag'); });
  addEventListener('pointermove', (e) => { if (down) rv.scrollLeft = sl - (e.clientX - sx); });
  return sec;
}
