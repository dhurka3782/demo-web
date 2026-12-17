// Premium polish layer shared by every concept site.
// Patterns taken from the reference reels: glass nav that gets out of the way,
// film grain, clip-path image reveals, line-by-line heading reveals, staggered
// card entrances and small button micro-interactions. One call per site:
//   polish({ nav: 'rgba(13,9,7,.72)', grain: .06, media: ['.room img'], cards: ['.rooms'] })
import { gsap, ScrollTrigger, $, $$, isTouch, reduce, getLenis } from './core.js';
import './polish.css';

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Glass nav: transparent over the hero, frosted once you scroll, hides while reading down, returns on the way up. */
function smartNav(bg, blend) {
  const nav = $('header.nav');
  if (!nav) return;
  nav.classList.add('px-nav');
  if (bg && !blend) nav.style.setProperty('--px-nav', bg);
  let lastY = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate(s) {
      const y = s.scroll();
      nav.classList.toggle('px-solid', y > 60 && !blend);
      const down = y > lastY + 2, up = y < lastY - 2;
      if (y > 480 && down) nav.classList.add('px-hide');
      else if (up || y < 480) nav.classList.remove('px-hide');
      lastY = y;
    },
  });
  // Keep the nav visible while the visitor interacts with it.
  nav.addEventListener('focusin', () => nav.classList.remove('px-hide'));
}

/** Anchor links glide with Lenis instead of jumping. */
function anchors() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-flow')) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id);
    const l = getLenis();
    if (!t || !l) return;
    e.preventDefault();
    l.scrollTo(t, { offset: 0, duration: 1.4, easing: (x) => 1 - Math.pow(1 - x, 4) });
  });
}

/** Subtle animated film grain over the whole page (removes gradient banding, adds a printed feel). */
function grain(opacity, blend) {
  const g = document.createElement('div');
  g.className = 'px-grain';
  g.setAttribute('aria-hidden', 'true');
  g.style.cssText = `background-image:${GRAIN};opacity:${opacity};mix-blend-mode:${blend}`;
  document.body.append(g);
  if (reduce) g.style.animation = 'none';
}

/** Images and videos open like a window: clip-path inset to full, content settles from 1.18x. */
function mediaReveal(sels) {
  if (reduce) return;
  sels.forEach((sel) => $$(sel).forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(14% 10% 14% 10% round 22px)', scale: 1.18 },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%' } });
  }));
}

/** Headings rise word by word from behind a mask. */
function headings(sels, accent) {
  if (reduce) return;
  sels.forEach((sel) => $$(sel).forEach((h) => {
    if (h.dataset.pxSplit) return;
    h.dataset.pxSplit = 1;
    // take over from any earlier fade (e.g. [data-up]) so the heading animates once
    gsap.getTweensOf(h).forEach((t) => { if (t.scrollTrigger) t.scrollTrigger.kill(); t.kill(); });
    gsap.set(h, { clearProps: 'opacity,transform,visibility' });
    const words = [];
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(' ');
          const m = document.createElement('span'); m.className = 'px-wm';
          const w = document.createElement('span'); w.className = 'px-w'; w.textContent = part;
          m.append(w); frag.append(m); words.push(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(h);
    gsap.from(words, { yPercent: 110, rotate: 4, duration: 1.1, ease: 'power4.out', stagger: 0.06,
      scrollTrigger: { trigger: h, start: 'top 86%' } });
    const rule = document.createElement('span');
    rule.className = 'px-rule';
    rule.setAttribute('aria-hidden', 'true');
    rule.style.setProperty('--px-rule-accent', accent);
    h.append(rule);
    gsap.fromTo(rule, { scaleX: 0, opacity: 0.45 }, { scaleX: 1, opacity: 1, duration: 0.9, delay: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
  }));
}

/** Children of a grid/list arrive one after another. */
function cards(sels) {
  if (reduce) return;
  sels.forEach((sel) => $$(sel).forEach((wrap) => {
    const kids = [...wrap.children].filter((k) => !k.hasAttribute('data-up'));
    if (!kids.length) return;
    gsap.from(kids, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.09,
      scrollTrigger: { trigger: wrap, start: 'top 85%' } });
  }));
}

/** Buttons: light sweep on hover, arrow nudge, tactile press. */
function buttons(sels) {
  $$(sels.join(',')).forEach((b) => {
    if (b.querySelector('.px-shine')) return;
    b.classList.add('px-btn');
    const s = document.createElement('span'); s.className = 'px-shine'; s.setAttribute('aria-hidden', 'true');
    b.append(s);
    if (isTouch || reduce) return;
    b.addEventListener('pointerenter', () => gsap.fromTo(s, { xPercent: -120 }, { xPercent: 220, duration: 0.85, ease: 'power2.out' }));
  });
}

/** Tiny favicon so no page logs a 404. */
function favicon(color) {
  if ($('link[rel="icon"]')) return;
  const l = document.createElement('link');
  l.rel = 'icon';
  l.href = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="${color}"/></svg>`)}`;
  document.head.append(l);
}

export function polish(o = {}) {
  const {
    nav, navBlend = false, grain: g = 0.05, grainBlend = 'overlay', media = [], heads = [], cards: c = [],
    btns = ['.btn', '.cta', '.pill', '.navbtn', '.navbook', '.ex-btn'], accent = '#fff',
  } = o;
  favicon(accent);
  smartNav(nav, navBlend);
  anchors();
  if (g) grain(g, grainBlend);
  mediaReveal(media);
  headings(['.ex-head h2', ...heads], accent);
  cards(['.ex-stats', '.ex-faq', ...c]);
  buttons(btns);
  ScrollTrigger.refresh();
}
