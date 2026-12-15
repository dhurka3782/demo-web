// Drop-in photos and videos. Put  data-img="site/name.jpg"  or  data-vid="site/name.mp4"  on any element with class "slot".
// If the file exists in public/media it fades in over the fallback; if not, the fallback (emoji / gradient) stays. No broken images.
import './slot.css';
import { media, video, playInView, reduce } from './core.js';

export function slots(root = document) {
  root.querySelectorAll('[data-img],[data-vid]').forEach((el) => {
    if (el.dataset.slotDone) return;
    el.dataset.slotDone = 1;
    el.classList.add('slot');
    if (el.dataset.vid) {
      const v = video(el.dataset.vid, { poster: false, autoplay: !reduce });
      v.classList.add('slot-m');
      v.addEventListener('loadeddata', () => { el.classList.add('has-media'); el.prepend(v); playInView(v); }, { once: true });
      v.load();
    } else {
      const i = new Image();
      i.className = 'slot-m';
      i.alt = el.dataset.alt || '';
      i.decoding = 'async';
      i.onload = () => { el.classList.add('has-media'); el.prepend(i); };
      i.src = media(el.dataset.img);
    }
  });
}

/** Children of each matching container rise in one after another when they scroll into view. */
export function reveal(selectors) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const t = e.target; t.classList.add('in'); io.unobserve(t); t.addEventListener('transitionend', function done(ev) { if (ev.propertyName !== 'opacity') return; t.classList.remove('rvk', 'in'); t.style.transitionDelay = ''; t.removeEventListener('transitionend', done); }); } }), { rootMargin: '0px 0px -8% 0px' });
  selectors.forEach((sel) => document.querySelectorAll(sel).forEach((wrap) => {
    [...wrap.children].forEach((k, i) => {
      k.classList.add('rvk');
      k.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
      io.observe(k);
    });
  }));
}
