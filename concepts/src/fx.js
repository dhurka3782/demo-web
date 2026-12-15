// Signature effects, one per concept site (patterns borrowed from the reference reels).
import { gsap, ScrollTrigger, $, $$, isTouch, reduce, REC } from './core.js';
import './fx.css';
const off = () => reduce || REC;
const mk = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; document.body.append(d); return d; };

// Whole page tint that shifts with scroll (dawn -> dusk). stops: CSS colours.
export function skyScroll(stops) {
  if (off()) return;
  const el = mk('fx-sky');
  const n = stops.length - 1;
  const set = (p) => { const i = Math.min(n - 1, Math.floor(p * n)); const t = p * n - i; el.style.background = `linear-gradient(180deg, ${gsap.utils.interpolate(stops[i][0], stops[i + 1][0], t)}, ${gsap.utils.interpolate(stops[i][1], stops[i + 1][1], t)})`; };
  set(0);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => set(s.progress) });
}

// Dark vignette with a light circle that follows the pointer (touch: follows last tap).
export function torch(sel, { r = 240, a = 0.55 } = {}) {
  const host = $(sel); if (!host || off()) return;
  const el = document.createElement('div'); el.className = 'fx-torch'; el.setAttribute('aria-hidden', 'true'); host.append(el);
  const x = gsap.quickTo(el, '--mx', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(el, '--my', { duration: 0.5, ease: 'power3' });
  el.style.setProperty('--r', r + 'px'); el.style.setProperty('--a', a);
  host.addEventListener('pointermove', (e) => { const b = host.getBoundingClientRect(); x(e.clientX - b.left); y(e.clientY - b.top); }, { passive: true });
}

// Images (or emoji/text) dropped along the pointer path, fading away. touch: tap.
export function trail(items, { gap = 90, size = 150 } = {}) {
  if (off()) return;
  let last = [0, 0], i = 0;
  const drop = (cx, cy) => {
    const it = items[i++ % items.length], d = document.createElement('div');
    d.className = 'fx-trail'; d.style.cssText = `width:${size}px;height:${size * 1.25}px;left:${cx - size / 2}px;top:${cy - size * .62}px;background-image:url("${it}")`;
    document.body.append(d);
    gsap.fromTo(d, { scale: .6, opacity: 0, rotate: gsap.utils.random(-12, 12) }, { scale: 1, opacity: 1, duration: .25, ease: 'power2.out' });
    gsap.to(d, { opacity: 0, y: -30, scale: .85, delay: .55, duration: .6, onComplete: () => d.remove() });
  };
  addEventListener('pointermove', (e) => { if (isTouch) return; if (Math.hypot(e.clientX - last[0], e.clientY - last[1]) > gap) { last = [e.clientX, e.clientY]; drop(e.clientX, e.clientY); } }, { passive: true });
  if (isTouch) addEventListener('pointerdown', (e) => { if (!e.target.closest('a,button,input,[data-flow]')) drop(e.clientX, e.clientY); }, { passive: true });
}

// Rising sparks / petals behind the pointer.
export function sparks(color = '#ffb347', { glyph = '', up = true } = {}) {
  if (off() || isTouch) return;
  let t = 0;
  addEventListener('pointermove', (e) => {
    const n = performance.now(); if (n - t < 45) return; t = n;
    const d = document.createElement('i'); d.className = 'fx-spark'; d.textContent = glyph;
    d.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${glyph ? 'none' : color};color:${color}`;
    document.body.append(d);
    gsap.to(d, { x: gsap.utils.random(-30, 30), y: (up ? -1 : 1) * gsap.utils.random(40, 110), opacity: 0, scale: .2, duration: gsap.utils.random(.7, 1.3), ease: 'power1.out', onComplete: () => d.remove() });
  }, { passive: true });
}

// Click / tap water ripples.
export function ripple(color = 'rgba(255,255,255,.7)') {
  if (off()) return;
  addEventListener('pointerdown', (e) => {
    if (e.target.closest('input,textarea')) return;
    const d = document.createElement('div'); d.className = 'fx-rip'; d.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;border-color:${color}`;
    document.body.append(d);
    gsap.fromTo(d, { scale: .1, opacity: .9 }, { scale: 1, opacity: 0, duration: 1.3, ease: 'power2.out', onComplete: () => d.remove() });
  }, { passive: true });
}

// A glass that fills as you scroll (page progress). label: tiny text under it.
export function pourMeter({ color = '#7a4a2a', label = '' } = {}) {
  if (off()) return;
  const el = mk('fx-cup', `<svg viewBox="0 0 40 56"><defs><clipPath id="fxc"><path d="M4 4h32l-4 46a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z"/></clipPath></defs><g clip-path="url(#fxc)"><rect class="lvl" x="0" y="54" width="40" height="56" fill="${color}"/></g><path d="M4 4h32l-4 46a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="none" stroke="currentColor" stroke-width="2"/></svg><b>${label}</b>`);
  const lvl = $('.lvl', el);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => lvl.setAttribute('y', 54 - s.progress * 50) });
}
