// Instagram carousel for small businesses: QR menu, 5 slides 1080x1350, neo-brutalist style (same look as post.mjs).
// Run: node engine/post-menu.mjs
import { BASE_CSS, img, qrSvg, renderPngs } from './lib.mjs';

const TEAL = '#0f766e', MINT = '#99f6e4', CREAM = '#FAFAF7', ONYX = '#111315', YEL = '#fde68a', RED = '#ef4444';
const LOGO_FULL = img('logo-full.png');
const URL_TXT = 'qrinst.mdxtora.com';
const LINK = 'https://qrinst.mdxtora.com/guides/qr-code-restaurant-menu/?utm_source=instagram&utm_medium=carousel&utm_campaign=menu';
const N = 5;

const css = `${BASE_CSS}
html,body{width:1080px;height:1350px;background:${CREAM};color:${ONYX}}
.s{position:relative;width:1080px;height:1350px;overflow:hidden;padding:64px 70px;display:flex;flex-direction:column;
 background-color:${CREAM};background-image:linear-gradient(rgba(17,19,21,.055) 2px,transparent 2px),linear-gradient(90deg,rgba(17,19,21,.055) 2px,transparent 2px);background-size:54px 54px}
.k{font-family:'Segoe UI Black','Segoe UI Variable Display','Segoe UI',Arial,sans-serif;font-weight:900;letter-spacing:-.045em;line-height:.95}
.head{display:flex;justify-content:space-between;align-items:center}
.head img{height:78px;background:#fff;border:5px solid ${ONYX};border-radius:22px;padding:6px 20px 6px 6px;box-shadow:6px 6px 0 ${ONYX}}
.pg{font:800 30px Consolas,monospace;border:5px solid ${ONYX};background:#fff;border-radius:999px;padding:8px 24px;box-shadow:6px 6px 0 ${ONYX}}
.bx{border:6px solid ${ONYX};border-radius:36px;background:#fff;box-shadow:14px 14px 0 ${ONYX}}
.st{display:inline-block;border:5px solid ${ONYX};border-radius:18px;padding:10px 26px;font-weight:900;font-size:34px;box-shadow:7px 7px 0 ${ONYX};letter-spacing:.02em}
.hl{background:${TEAL};color:#fff;padding:0 18px 8px;display:inline-block;border:6px solid ${ONYX};border-radius:20px;box-shadow:10px 10px 0 ${ONYX};transform:rotate(-1.5deg)}
.hy{background:${YEL};padding:0 14px 6px;display:inline-block;border:6px solid ${ONYX};border-radius:18px;transform:rotate(1.2deg)}
.lead{font-size:40px;line-height:1.35;font-weight:600}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font:800 28px Consolas,monospace}
.foot b{background:${ONYX};color:${CREAM};padding:8px 20px;border-radius:12px}
.row{display:flex;justify-content:space-between;align-items:center;padding:20px 28px;border-bottom:3px dashed #d9dede;font-weight:800;font-size:34px}
.row span:last-child{font:900 36px 'Segoe UI Black',Arial,sans-serif}
`;

const slide = (n, body, last = false) => ({
  file: `menu-post-${n}.png`,
  html: `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s">
  <div class="head"><img src="${LOGO_FULL}">${last ? '' : `<span class="pg">${n}/${N}</span>`}</div>
  ${body}
  <div class="foot"><span>${URL_TXT}</span>${last ? '<b>link in bio</b>' : '<b>swipe →</b>'}</div></div></body></html>`,
});


const slides = [
  // 1 cover
  slide(1, `
    <div style="margin-top:46px">
      <span class="st" style="background:${YEL};transform:rotate(-3deg)">FOR CAFES &amp; RESTAURANTS</span>
      <div class="k" style="font-size:140px;margin-top:34px">Price<br>changed?<br><span class="hl" style="font-size:118px">Don't reprint.</span></div>
    </div>
    <div class="bx" style="position:absolute;right:62px;bottom:150px;width:360px;height:360px;padding:24px;transform:rotate(5deg)">${qrSvg('https://qrinst.mdxtora.com/', { fg: ONYX })}</div>
    <p class="lead" style="margin-top:44px;max-width:480px">One QR menu. Edit it anytime. Free to start.</p>`),

  // 2 how it works
  slide(2, `
    <div class="k" style="font-size:108px;margin-top:40px">3 steps.<br><span class="hy">2 minutes.</span></div>
    <div style="margin-top:50px;display:flex;flex-direction:column;gap:30px">
      ${[['1', 'Add your menu', 'Items, prices, photos.', MINT],
         ['2', 'Get your QR', 'Download PNG or SVG.', YEL],
         ['3', 'Print it once', 'Edit the menu any time.', '#fff']].map(([n, t, s, bg], i) => `
      <div class="bx" style="display:flex;align-items:center;gap:30px;padding:26px 34px;background:${bg};margin-left:${i * 34}px">
        <span class="k" style="font-size:100px;width:96px;color:${TEAL}">${n}</span>
        <div><div style="font-size:50px;font-weight:900;letter-spacing:-.02em">${t}</div><div style="font-size:30px;font-weight:600;margin-top:4px">${s}</div></div>
      </div>`).join('')}
    </div>`),

  // 3 phone before/after
  slide(3, `
    <div class="k" style="font-size:100px;margin-top:30px">Same QR.<br><span class="hl">New prices.</span></div>
    <div style="display:flex;gap:30px;margin-top:50px;align-items:center">
      <div class="bx" style="flex:1;overflow:hidden;box-shadow:12px 12px 0 ${ONYX}">
        <div style="background:#e5e7eb;padding:16px 28px;font:800 26px Consolas,monospace;letter-spacing:.08em">MONDAY</div>
        <div class="row"><span>Masala Dosa</span><span>₹80</span></div><div class="row"><span>Coffee</span><span>₹30</span></div><div class="row"><span>Pongal</span><span>₹60</span></div>
      </div>
      <span style="font-size:70px;font-weight:900">→</span>
      <div class="bx" style="flex:1;overflow:hidden;box-shadow:12px 12px 0 ${TEAL}">
        <div style="background:${TEAL};color:#fff;padding:16px 28px;font:800 26px Consolas,monospace;letter-spacing:.08em">TUESDAY</div>
        <div class="row"><span>Masala Dosa</span><span style="background:${YEL};padding:0 10px;border-radius:10px">₹90</span></div><div class="row"><span>Coffee</span><span style="background:${YEL};padding:0 10px;border-radius:10px">₹40</span></div><div class="row"><span>Pongal</span><span>₹60</span></div>
      </div>
    </div>
    <div class="bx" style="margin:50px auto 0;width:300px;height:300px;padding:22px;transform:rotate(-3deg)">${qrSvg('https://qrinst.mdxtora.com/', { fg: ONYX })}</div>
    <p class="lead" style="margin-top:34px;text-align:center;font-size:36px">The printed QR on the table never changes.</p>`),

  // 4 mistakes
  slide(4, `
    <div class="k" style="font-size:92px;margin-top:30px">4 mistakes that<br><span class="hy">kill QR menus.</span></div>
    <div style="margin-top:44px;display:flex;flex-direction:column;gap:24px">
      ${[['Too small', 'Print at least 2 cm wide.'], ['Low contrast', 'Dark code on a light background.'], ['Dead link', 'Use a code you can edit later.'], ['Heavy PDF', 'Slow on mobile data. Use a menu page.']].map(([t, s]) => `
      <div class="bx" style="display:flex;align-items:center;gap:26px;padding:22px 30px;box-shadow:10px 10px 0 ${ONYX}">
        <span style="display:grid;place-items:center;flex:none;width:70px;height:70px;border-radius:50%;background:${RED};border:5px solid ${ONYX}"><span style="font:900 44px Arial;color:#fff;margin-top:-4px">×</span></span>
        <div><div style="font-size:46px;font-weight:900;letter-spacing:-.02em">${t}</div><div style="font-size:30px;font-weight:600;margin-top:2px">${s}</div></div>
      </div>`).join('')}
    </div>`),

  // 5 CTA
  slide(5, `
    <div class="k" style="font-size:112px;margin-top:40px;text-align:center">Want a free<br><span class="hl">menu QR?</span></div>
    <div style="display:flex;justify-content:center;margin-top:50px;position:relative">
      <div class="bx" style="width:380px;height:380px;padding:26px;transform:rotate(-3deg)">${qrSvg(LINK, { fg: ONYX })}</div>
      <span class="st" style="position:absolute;right:80px;top:-26px;background:${YEL};transform:rotate(6deg)">SCAN ME</span>
    </div>
    <div style="text-align:center;margin-top:54px"><span class="st" style="background:${TEAL};color:#fff;font-size:40px;padding:20px 40px">${URL_TXT}</span></div>
    <p class="lead" style="margin-top:40px;text-align:center;font-size:36px">Comment "MENU" and I'll set yours up free. 👇</p>`, true),
];

await renderPngs(slides, 1080, 1350);
