// Conversion flows: the part of a website that actually brings customers (order, book, enquire).
// One small engine, six themes. Each concept describes its steps; this file renders the sheet,
// keeps state, validates, animates and shows an honest "demo" confirmation that sells MDXTORA.
import './flow.css';
import { gsap, $, $$, reduce, contactHref, lock } from './core.js';
import { CONTACT } from './config.js';

// Plain-text order summary, so the demo can show the real "order lands on WhatsApp" moment.
const waSummary = (name, rows) => {
  const d = document.createElement('div');
  const lines = rows.filter(Boolean).map(([k, v]) => { d.innerHTML = v; return `${k}: ${d.textContent}`; });
  const text = `[DEMO] New request from the ${name} concept site\n` + lines.join('\n');
  return `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
};

export const esc = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const rs = (n) => 'Rs ' + Math.round(n).toLocaleString('en-US');

// ---------------------------------------------------------------- html builders
export const chip = (key, val, label, cur) =>
  `<button type="button" class="fl-chip${String(cur) === String(val) ? ' on' : ''}" data-set="${key}" data-val="${esc(val)}" aria-pressed="${String(cur) === String(val)}">${label}</button>`;

export const opt = (key, val, title, sub, right, cur) =>
  `<button type="button" class="fl-opt${String(cur) === String(val) ? ' on' : ''}" data-set="${key}" data-val="${esc(val)}" aria-pressed="${String(cur) === String(val)}"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${right ? `<em>${right}</em>` : ''}<i class="fl-tick" aria-hidden="true"></i></button>`;

export const qty = (key, title, sub, price, n) =>
  `<div class="fl-row${n ? ' on' : ''}"><span><b>${title}</b>${price ? `<u>${rs(price)}</u>` : ''}<small>${sub}</small></span>
    <div class="fl-qty"><button type="button" data-qty="${key}" data-d="-1" aria-label="Remove one ${esc(title)}"${n ? '' : ' disabled'}>−</button><output>${n || 0}</output><button type="button" data-qty="${key}" data-d="1" aria-label="Add one ${esc(title)}">+</button></div></div>`;

export const field = (key, label, val, { ph = '', type = 'text', auto = '' } = {}) =>
  `<label class="fl-field"><span>${label}</span><input data-in="${key}" type="${type}" value="${esc(val)}" placeholder="${esc(ph)}" autocomplete="${auto}" inputmode="${type === 'tel' ? 'tel' : 'text'}"></label>`;

export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const fmtDay = (s, o = { weekday: 'short', day: 'numeric', month: 'short' }) => fromIso(s).toLocaleDateString('en-GB', o);

/** Horizontal strip of upcoming days. skip(d) => true greys a day out (closed / fully booked). */
export function dayStrip(key, cur, { n = 14, from = 1, skip = () => false } = {}) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + from + k);
    const off = skip(d);
    out.push(`<button type="button" class="fl-day${iso(d) === cur ? ' on' : ''}" data-set="${key}" data-val="${iso(d)}"${off ? ' disabled' : ''} aria-label="${d.toDateString()}${off ? ', unavailable' : ''}"><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-GB', { month: 'short' })}</small></button>`);
  }
  return `<div class="fl-days" role="group">${out.join('')}</div>`;
}

/** Month grid. m = month offset from this month. skip(d) => true marks a day as booked. */
export function monthGrid(key, cur, m, skip = () => false) {
  const base = new Date(); base.setDate(1); base.setHours(0, 0, 0, 0); base.setMonth(base.getMonth() + m);
  const first = (base.getDay() + 6) % 7; // Monday first
  const days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let cells = '';
  for (let i = 0; i < first; i++) cells += '<i></i>';
  for (let d = 1; d <= days; d++) {
    const dt = new Date(base.getFullYear(), base.getMonth(), d);
    const past = dt <= today, booked = !past && skip(dt);
    cells += `<button type="button" class="fl-cal${iso(dt) === cur ? ' on' : ''}${booked ? ' booked' : ''}" data-set="${key}" data-val="${iso(dt)}"${past || booked ? ' disabled' : ''} aria-label="${dt.toDateString()}${booked ? ', booked' : past ? ', past' : ''}">${d}</button>`;
  }
  return `<div class="fl-mh"><button type="button" data-set="m" data-val="${m - 1}" aria-label="Previous month"${m <= 0 ? ' disabled' : ''}>‹</button><b>${base.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</b><button type="button" data-set="m" data-val="${m + 1}" aria-label="Next month"${m >= 5 ? ' disabled' : ''}>›</button></div>
    <div class="fl-cw">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x) => `<small>${x}</small>`).join('')}</div><div class="fl-cg">${cells}</div>
    <p class="fl-legend"><i></i>Free <i class="b"></i>Booked</p>`;
}

export const slots = (key, cur, list, taken = []) =>
  `<div class="fl-slots">${list.map((t) => `<button type="button" class="fl-slot${t === cur ? ' on' : ''}" data-set="${key}" data-val="${t}"${taken.includes(t) ? ' disabled' : ''}>${t}</button>`).join('')}</div>`;

export const ticketRows = (rows) => rows.filter(Boolean).map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');

// A small visual token carries the selected product/service into its next step.
// Source can be a card, a menu row or a CTA; the motion is themed by the concept.
function carry(source, target, motion = 'item') {
  if (!source?.getBoundingClientRect || !target?.getBoundingClientRect || reduce) return;
  const box = source.getBoundingClientRect();
  const visual = source.matches?.('img,video') ? source : source.querySelector?.('.slot-m,img,video,[data-img],[data-vid],.im,.ph,.dimg,.cimg');
  const media = visual?.matches?.('img,video') ? visual : visual?.querySelector?.('img,video');
  const src = media?.tagName === 'IMG' ? (media.currentSrc || media.src)
    : media?.tagName === 'VIDEO' ? (media.poster || '')
      : visual?.dataset?.img ? new URL('../media/' + visual.dataset.img, location.href).href
        : visual?.dataset?.vid ? new URL('../media/' + visual.dataset.vid.replace(/\.mp4$/, '.jpg'), location.href).href : '';
  const bg = visual && getComputedStyle(visual).backgroundImage;
  const w = Math.max(48, Math.min(108, box.width * 0.48 || 76));
  const h = Math.max(54, Math.min(118, box.height * 0.42 || 88));
  const tile = document.createElement('div');
  tile.className = `fl-flight fl-flight--${motion}`;
  tile.setAttribute('aria-hidden', 'true');
  tile.style.cssText = `left:${box.left + box.width / 2 - w / 2}px;top:${box.top + box.height / 2 - h / 2}px;width:${w}px;height:${h}px`;
  const theme = getComputedStyle(target);
  ['--fl-acc', '--fl-bg', '--fl-fg'].forEach((key) => tile.style.setProperty(key, theme.getPropertyValue(key).trim() || '#fff'));
  if (src) tile.innerHTML = `<img src="${esc(src)}" alt="">`;
  else if (bg && bg !== 'none') tile.style.backgroundImage = bg;
  else {
    const label = source.querySelector?.('h2,h3,b,.logo')?.textContent || source.getAttribute?.('aria-label') || source.textContent;
    tile.innerHTML = `<span>${esc(label.trim().split(/\s+/).slice(0, 3).join(' '))}</span>`;
  }
  document.body.appendChild(tile);
  const end = target.getBoundingClientRect();
  const dx = end.left + end.width / 2 - (box.left + box.width / 2);
  const dy = end.top + end.height / 2 - (box.top + box.height / 2);
  const tune = {
    clothes: [0.08, 16, 'power3.inOut'], coffee: [0.05, 170, 'power2.in'], ember: [0.04, -125, 'power3.in'],
    blueprint: [0.12, 0, 'power3.inOut'], wave: [0.08, 5, 'power3.inOut'], beauty: [0.04, 90, 'power3.in'],
    gold: [0.04, 210, 'power3.in'], film: [0.08, -12, 'power3.inOut'], tech: [0.08, 0, 'power3.inOut'],
  }[motion] || [0.08, 10, 'power3.inOut'];
  gsap.to(tile, { x: dx, y: dy, scale: tune[0], rotate: tune[1], opacity: 0, duration: 0.82, ease: tune[2], onComplete: () => tile.remove() });
}

// ---------------------------------------------------------------- engine
/**
 * flow({ id, name, theme, title, steps, total, bar, finish, persist, triggers, onChange, init, cta })
 * steps[i] = { title, hint?, body(s) -> html, ok?(s) -> bool }
 * finish   = { tag, title(s), lead?(s), ticket(s) -> [[k,v],...], note }
 * bar(s)   = { count, label?, value } | null   (floating "view order" pill for cart-style flows)
 */
export function flow(cfg) {
  const T = Object.assign({ bg: '#fff', fg: '#111', mut: '#777', line: 'rgba(0,0,0,.12)', card: 'rgba(0,0,0,.04)', acc: '#111', on: '#fff', font: 'inherit', head: 'inherit', r: '22px' }, cfg.theme);
  const fresh = () => JSON.parse(JSON.stringify(cfg.init || {}));
  let s = fresh(), i = 0, done = false, root, opener, bar;
  const n = cfg.steps.length;
  const el = (q) => $(q, root);

  function build() {
    root = document.createElement('div');
    const skin = (cfg.name || cfg.id || 'default').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const presentation = cfg.presentation || 'sheet';
    root.className = `fl fl--${skin} fl-mode-${presentation}`;
    root.dataset.skin = skin;
    root.dataset.presentation = presentation;
    root.setAttribute('data-lenis-prevent', '');
    root.setAttribute('aria-hidden', 'true');
    root.style.cssText = `--fl-bg:${T.bg};--fl-fg:${T.fg};--fl-mut:${T.mut};--fl-line:${T.line};--fl-card:${T.card};--fl-acc:${T.acc};--fl-on:${T.on};--fl-font:${T.font};--fl-head:${T.head};--fl-r:${T.r}`;
    root.innerHTML = `<div class="fl-bd"></div>
      <div class="fl-sheet" role="${presentation === 'inline' ? 'region' : 'dialog'}" ${presentation === 'inline' ? '' : 'aria-modal="true"'} aria-label="${esc(cfg.title)}" tabindex="-1">
        <div class="fl-grab"></div>
        <header class="fl-h"><div><small class="fl-k"></small><h3 class="fl-t"></h3></div><button type="button" class="fl-x" aria-label="Close">✕</button></header>
        <div class="fl-prog"><i></i></div>
        <div class="fl-body" aria-live="polite"></div>
        <footer class="fl-f"><div class="fl-sum"></div><div class="fl-btns"><button type="button" class="fl-back">Back</button><button type="button" class="fl-next"></button></div></footer>
      </div>`;
    const mount = cfg.mount && $(cfg.mount);
    if (mount) mount.after(root);
    else document.body.appendChild(root);

    el('.fl-bd').onclick = close;
    el('.fl-x').onclick = close;
    el('.fl-back').onclick = () => go(-1);
    el('.fl-next').onclick = () => (i === n - 1 ? finish() : go(1));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') return close();
      if (e.key !== 'Tab' || presentation === 'inline') return;
      const f = $$('button:not([disabled]),input,a[href]', el('.fl-sheet')).filter((x) => x.offsetParent);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    const body = el('.fl-body');
    body.addEventListener('click', (e) => {
      const set = e.target.closest('[data-set]');
      const q = e.target.closest('[data-qty]');
      if (set) { s[set.dataset.set] = set.dataset.set === 'm' ? +set.dataset.val : set.dataset.val; draw(false); }
      else if (q) { const k = q.dataset.qty; s[k] = Math.max(0, (+s[k] || 0) + +q.dataset.d); draw(false); }
    });
    body.addEventListener('input', (e) => {
      const t = e.target.closest('[data-in]');
      const r = e.target.closest('[data-range]');
      if (t) s[t.dataset.in] = t.value;
      if (r) {
        s[r.dataset.range] = +r.value;
        const o = $(`output[data-for="${r.dataset.range}"]`, root);
        if (o) o.textContent = r.dataset.suffix ? r.value + r.dataset.suffix : r.value;
      }
      if (t || r) foot();
    });
  }

  function foot() {
    const st = cfg.steps[i];
    const tot = cfg.total && cfg.total(s);
    el('.fl-sum').innerHTML = tot ? `<small>${tot.label}</small><b>${tot.value}</b>` : '';
    el('.fl-next').disabled = !(st.ok ? st.ok(s) : true);
    el('.fl-next').textContent = i === n - 1 ? cfg.cta || 'Confirm' : 'Continue';
    el('.fl-back').style.visibility = i ? 'visible' : 'hidden';
    cfg.onChange && cfg.onChange(s);
    refreshBar();
  }

  function draw(animate = true) {
    const st = cfg.steps[i];
    el('.fl-k').textContent = `Step ${i + 1} of ${n}`;
    el('.fl-t').textContent = st.title;
    const body = el('.fl-body');
    const sc = body.scrollTop;
    body.innerHTML = (st.hint ? `<p class="fl-hint">${st.hint}</p>` : '') + st.body(s);
    body.scrollTop = animate ? 0 : sc;
    gsap.to(el('.fl-prog i'), { width: ((i + 1) / n) * 100 + '%', duration: reduce ? 0 : 0.5, ease: 'power3.out' });
    const arrivals = {
      threadhouse: { x: 28, y: 8, rotate: -1.5, duration: 0.62, ease: 'back.out(1.35)' },
      buildmarthardware: { x: -22, y: 0, opacity: 0.25, duration: 0.38, ease: 'power2.out' },
      volthub: { y: 0, rotateY: -8, transformPerspective: 700, duration: 0.56, ease: 'power3.out' },
      aurumjewellers: { y: 12, scale: 0.94, duration: 0.9, ease: 'power3.out' },
      spicefire: { y: 28, scale: 0.96, duration: 0.42, ease: 'power4.out' },
      brewco: { y: 18, scale: 0.96, rotate: 1.5, duration: 0.72, ease: 'power2.out' },
      sunsetstay: { y: -18, scaleX: 0.97, duration: 0.78, ease: 'power2.out' },
      lumierebeautybridal: { y: 16, scale: 0.98, filter: 'blur(5px)', duration: 0.72, ease: 'power3.out' },
      framestudio: { x: 20, rotate: 2, duration: 0.68, ease: 'power2.out' },
    }[root.dataset.skin] || { y: 18, duration: 0.45, ease: 'power3.out' };
    if (animate && !reduce) gsap.from(body.children, { ...arrivals, opacity: 0, stagger: 0.05 });
    foot();
  }

  function go(d) { i = Math.min(n - 1, Math.max(0, i + d)); draw(); }

  function finish() {
    const f = cfg.finish;
    done = true;
    el('.fl-sheet').classList.add('done');
    el('.fl-k').textContent = f.tag;
    el('.fl-t').textContent = f.title(s);
    el('.fl-prog i').style.width = '100%';
    el('.fl-body').scrollTop = 0;
    el('.fl-body').innerHTML = `<div class="fl-ok"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 15-17"/></svg></div>
      ${f.lead ? `<p class="fl-lead">${f.lead(s)}</p>` : ''}
      <div class="fl-ticket">${ticketRows(f.ticket(s))}</div>
      <p class="fl-demo"><b>This is a demo.</b> ${f.note}</p>
      ${CONTACT.whatsapp ? `<a class="fl-wa" target="_blank" rel="noopener" href="${waSummary(cfg.name, f.ticket(s))}">Send this to WhatsApp, as your customers would</a>` : ''}
      <a class="fl-mine" href="${contactHref(cfg.name)}">I want this for my business <span>→</span></a>`;
    el('.fl-f').style.display = 'none';
    if (!reduce) {
      gsap.fromTo('.fl-ok circle', { strokeDashoffset: 151 }, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' });
      gsap.fromTo('.fl-ok path', { strokeDashoffset: 48 }, { strokeDashoffset: 0, duration: 0.5, delay: 0.45, ease: 'power2.out' });
      gsap.from('.fl-ticket div, .fl-lead, .fl-demo, .fl-wa, .fl-mine', { y: 14, opacity: 0, duration: 0.5, stagger: 0.08, delay: 0.5, ease: 'power3.out' });
    }
    if (cfg.persist) { s = fresh(); i = 0; }
    cfg.onChange && cfg.onChange(s);
    refreshBar();
  }

  function open(source, motion = cfg.motion) {
    if (!root) build();
    if (!root.classList.contains('on')) opener = document.activeElement;
    if (done) { done = false; el('.fl-sheet').classList.remove('done'); el('.fl-f').style.display = ''; i = 0; if (!cfg.persist) s = fresh(); }
    root.classList.add('on'); // visible BEFORE draw(): gsap.from() on display:none rows never plays
    root.setAttribute('aria-hidden', 'false');
    draw(true);
    const inline = cfg.presentation === 'inline';
    lock(!inline);
    if (source?.getBoundingClientRect) carry(source, el('.fl-sheet'), motion);
    if (inline) {
      root.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else if (!reduce) {
      const entrances = {
        threadhouse: [{ yPercent: 12, rotate: -1 }, { duration: 0.62, ease: 'back.out(1.25)' }],
        buildmarthardware: [{ xPercent: 5, opacity: 0 }, { duration: 0.42, ease: 'power2.out' }],
        volthub: [{ yPercent: 5, rotateY: 7, opacity: 0 }, { duration: 0.58, ease: 'power3.out' }],
        aurumjewellers: [{ scale: 0.92, opacity: 0 }, { duration: 0.9, ease: 'power3.out' }],
        spicefire: [{ yPercent: 7, scale: 0.97, opacity: 0 }, { duration: 0.4, ease: 'power4.out' }],
        brewco: [{ yPercent: 10, rotate: 1.5, opacity: 0 }, { duration: 0.72, ease: 'power2.out' }],
        sunsetstay: [{ yPercent: 9, scaleX: 0.98, opacity: 0 }, { duration: 0.8, ease: 'power2.out' }],
        lumierebeautybridal: [{ scale: 0.96, filter: 'blur(8px)', opacity: 0 }, { duration: 0.72, ease: 'power3.out' }],
        framestudio: [{ yPercent: 6, rotate: -1.5, opacity: 0 }, { duration: 0.7, ease: 'power2.out' }],
      }[root.dataset.skin] || [{ yPercent: 8, opacity: 0 }, { duration: 0.55, ease: 'power4.out' }];
      const presentation = cfg.presentation || 'sheet';
      const modeFrom = {
        drawer: { xPercent: 14, yPercent: 0 },
        page: { yPercent: 4, xPercent: 0, rotate: 0 },
        dialog: { scale: 0.92, yPercent: 0 },
        sheet: {},
      }[presentation] || {};
      gsap.fromTo(el('.fl-sheet'), { ...entrances[0], ...modeFrom }, { yPercent: 0, xPercent: 0, scale: 1, rotate: 0, rotateY: 0, opacity: 1, filter: 'blur(0px)', ...entrances[1] });
      gsap.fromTo(el('.fl-bd'), { opacity: 0 }, { opacity: 1, duration: 0.4 });
    }
    setTimeout(() => el('.fl-sheet').focus({ preventScroll: true }), 50);
  }
  function close() {
    if (!root || !root.classList.contains('on')) return;
    root.classList.remove('on');
    root.setAttribute('aria-hidden', 'true');
    lock(false);
    opener && opener.focus && opener.focus({ preventScroll: true });
  }

  // floating "view order" pill (cart style flows)
  function refreshBar() {
    if (!cfg.bar) return;
    const b = cfg.bar(s);
    if (!bar) {
      bar = document.createElement('button');
      bar.type = 'button';
      bar.className = `fl-bar fl-bar--${root.dataset.skin}`;
      bar.style.cssText = `--fl-bg:${T.bg};--fl-fg:${T.fg};--fl-acc:${T.acc};--fl-on:${T.on};--fl-font:${T.font}`;
      bar.onclick = () => open(bar, cfg.motion);
      document.body.appendChild(bar);
    }
    if (!b) { bar.classList.remove('on'); return; }
    const was = bar.classList.contains('on');
    bar.innerHTML = `<span class="fl-bc">${b.count}</span><span>${b.label || 'View order'}</span><b>${b.value}</b>`;
    bar.classList.add('on');
    if (!reduce) gsap.fromTo(bar, { scale: was ? 1.07 : 0.9 }, { scale: 1, duration: 0.45, ease: 'back.out(2)' });
  }

  $$(cfg.triggers || '[data-flow]').forEach((t) => t.addEventListener('click', (e) => { e.preventDefault(); open(t, cfg.motion); }));
  // ?open=<id> opens a flow on load (screenshots, reels)
  if (new URLSearchParams(location.search).get('open') === cfg.id) setTimeout(open, 600);

  return {
    open, close,
    state: () => s,
    set(k, v) { s[k] = v; if (root) foot(); },
    /** change a numeric state key from outside the sheet (e.g. "Add to order" buttons) */
    add(k, d = 1, source, motion = cfg.motion) {
      s[k] = Math.max(0, (+s[k] || 0) + d);
      if (root) foot(); else { cfg.onChange && cfg.onChange(s); refreshBar(); }
      if (source) carry(source, bar, motion);
    },
  };
}
