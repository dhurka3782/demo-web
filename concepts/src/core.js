import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT } from './config.js';
import './base.css';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const isTouch = matchMedia('(hover: none)').matches;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lenis smooth scroll wired into GSAP ScrollTrigger. */
let lenisRef = null;
export const getLenis = () => lenisRef;
/** Freeze / release page scroll (used while a flow sheet is open). */
export function lock(on) {
  document.documentElement.classList.toggle('locked', on);
  if (lenisRef) on ? lenisRef.stop() : lenisRef.start();
}
export function smooth() {
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
  lenisRef = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/** 000 -> 100 counter preloader, then slides up and calls done(). */
export function preload(done) {
  const pre = $('.pre');
  if (!pre) return done();
  const n = $('.pre-n', pre);
  const o = { v: 0 };
  document.documentElement.classList.add('locked');
  gsap.to(o, {
    v: 100,
    duration: reduce ? 0.08 : 1.05,
    ease: 'power2.inOut',
    onUpdate() {
      n.textContent = String(Math.round(o.v)).padStart(3, '0');
    },
    onComplete() {
      gsap.to(pre, {
        yPercent: -100,
        duration: reduce ? 0.08 : 0.55,
        ease: 'power4.inOut',
        onStart() {
          if (!document.querySelector('.fl.on:not(.fl-mode-inline)')) document.documentElement.classList.remove('locked');
          done();
        },
        onComplete: () => pre.remove(),
      });
    },
  });
}

/** Wrap each character in a span (keeps <br>/<i> structure, words never break mid-word). */
export function splitChars(el) {
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const out = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          const w = document.createElement('span');
          w.className = 'sw';
          w.setAttribute('aria-hidden', 'true');
          [...part].forEach((c) => {
            const s = document.createElement('span');
            s.className = 'ch';
            s.textContent = c;
            w.appendChild(s);
            out.push(s);
          });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return out;
}

/** Words light up one by one as you scroll (paragraph fill). */
export function fillWords(el, from = 0.14) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
  gsap.fromTo(
    $$('.w', el),
    { opacity: from },
    {
      opacity: 1,
      stagger: 0.12,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true },
    }
  );
}

/** Simple fade-up for anything with [data-up]. */
export function revealUp(sel = '[data-up]') {
  $$(sel).forEach((el) => {
    gsap.from(el, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
}

/** Round custom cursor that grows on [data-cursor] elements. */
export function cursor() {
  if (isTouch) return;
  const c = document.createElement('div');
  c.className = 'cursor';
  c.innerHTML = '<span></span>';
  document.body.appendChild(c);
  const label = c.firstChild;
  const x = gsap.quickTo(c, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(c, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('pointermove', (e) => {
    x(e.clientX);
    y(e.clientY);
  });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-cursor]');
    c.classList.toggle('big', !!t);
    label.textContent = t ? t.dataset.cursor : '';
  });
}

/** True when a reel is being recorded: add ?rec=1 to the URL to hide all MDXTORA overlays. */
export const REC = new URLSearchParams(location.search).has('rec');
if (REC) document.documentElement.classList.add('rec');

/** Link that already says which concept the visitor liked: WhatsApp if CONTACT.whatsapp is set, else email. */
export function contactHref(siteName) {
  if (CONTACT.whatsapp) {
    return `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${CONTACT.brand}, I saw the "${siteName}" demo website and I'm interested in a website for my shop.`)}`;
  }
  const subject = encodeURIComponent(`Website for my business (saw "${siteName}")`);
  const body = encodeURIComponent(`Hi ${CONTACT.brand},\n\nI saw the "${siteName}" concept and I'd like a website for my business.\n\nBusiness name:\nWhat we do:\nTown:\n`);
  return `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
}

/** Honest "concept" ribbon + CTA so every demo sells you. Also wires every dead href="#" button. */
export function ribbon(siteName) {
  const site = {
    'Thread House': 'threadhouse', 'BuildMart Hardware': 'buildmart', 'Volt Hub': 'volthub',
    'Aurum Jewellers': 'aurum', 'Spice & Fire': 'spicefire', 'Brew & Co': 'brewco',
    'Sunset Stay': 'sunsetstay', 'Lumière Beauty & Bridal': 'lumiere', 'Frame Studio': 'framestudio',
  }[siteName] || 'concept';
  document.body.dataset.site = site;
  const href = contactHref(siteName);
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="ribbon"><i></i><span>Concept Preview · sample data</span><a href="../" aria-label="All demos">← All demos</a></div>
    <a class="ribbon-cta" href="${href}">Want a site like this? <b>→</b></a>`;
  document.body.append(...wrap.children);
  $$('a[href="#"]').forEach((a) => (a.href = href));
}

/** Magnetic pull on buttons. */
export function magnet(sel = '[data-magnet]') {
  if (isTouch) return;
  $$(sel).forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.35);
      y((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      x(0);
      y(0);
    });
  });
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// ---------------------------------------------------------------- media helpers
/** URL of a file in public/media (works from /site/ pages in dev and in the build). */
export const media = (p) => new URL('../media/' + p, location.href).href;

/** <video> for a file in public/media. Poster = same name .jpg. */
export function video(path, { autoplay = false, loop = true, cls = '', poster = true } = {}) {
  const v = document.createElement('video');
  v.src = media(path);
  if (poster) v.poster = media(path.replace(/\.mp4$/, '.jpg'));
  v.muted = true;
  v.defaultMuted = true;
  v.loop = loop;
  v.playsInline = true;
  v.preload = 'auto';
  v.setAttribute('muted', '');
  v.setAttribute('playsinline', '');
  v.disablePictureInPicture = true;
  if (autoplay) v.autoplay = true;
  if (cls) v.className = cls;
  return v;
}

/** Play only while on screen (saves battery + decoding). */
export function playInView(v, margin = '150px') {
  new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { rootMargin: margin }).observe(v);
}

/** Returns setProgress(0..1): smoothly scrubs a video's currentTime. */
export function scrubber(v) {
  v.pause();
  const s = { t: 0, target: 0, p: 0 };
  const apply = () => (s.target = s.p * (v.duration || 0));
  v.addEventListener('loadedmetadata', apply);
  gsap.ticker.add(() => {
    if (!v.duration) return;
    s.t += (s.target - s.t) * 0.2;
    if (Math.abs(v.currentTime - s.t) > 0.012) v.currentTime = s.t;
  });
  return (p) => {
    s.p = clamp(p, 0, 1);
    apply();
  };
}
