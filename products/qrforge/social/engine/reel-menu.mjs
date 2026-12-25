// Instagram Reel for small businesses: "Menu price changed? Don't reprint." Restaurant QR menu angle, 20s, 9:16.
// Same kinetic-type style as reel.mjs. Run: node engine/reel-menu.mjs   (PREVIEW=1,5,9 PREVIEW_DIR=... for stills)
import { an, BASE_CSS, img, qrSvg, previewFrames, renderVideo, svgIcon } from './lib.mjs';

const SECONDS = 20;
const SITE_TXT = 'qrinst.mdxtora.com';
const CTA_URL = 'https://qrinst.mdxtora.com/?utm_source=instagram&utm_medium=reel&utm_campaign=menu';
const TEAL = '#0f766e', DEEP = '#115e59', MINT = '#99f6e4', CREAM = '#FAFAF7', ONYX = '#111315', BRIGHT = '#2dd4bf', YEL = '#fde68a', RED = '#ef4444';
const LOGO_FULL = img('logo-full.png'), LOGO = img('logo.png');

const css = `${BASE_CSS}
@keyframes slam{0%{opacity:0;transform:scale(2.2) rotate(-6deg)}55%{opacity:1;transform:scale(.94) rotate(1deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@keyframes shake{0%,100%{transform:translate(0,0)}25%{transform:translate(-8px,6px)}50%{transform:translate(7px,-5px)}75%{transform:translate(-5px,-6px)}}
@keyframes swA{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes swB{0%,49%{opacity:0}50%,100%{opacity:1}}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
html,body{width:1080px;height:1920px;background:${TEAL};color:${CREAM}}
.sc{position:absolute;inset:0;padding:300px 76px 330px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.teal{background:${TEAL};color:${CREAM}}.cream{background:${CREAM};color:${ONYX}}.onyx{background:${ONYX};color:${CREAM}}.mint{background:${MINT};color:${ONYX}}.yel{background:${YEL};color:${ONYX}}
.k{font-family:'Segoe UI Black','Segoe UI Variable Display','Segoe UI',Arial,sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.045em;line-height:.9}
.w{display:block;transform-origin:left center}
.blk{display:inline-block;padding:6px 26px 14px;margin-left:-8px}
.tag{position:absolute;left:76px;top:170px;z-index:50}
.tag img{height:84px;background:${CREAM};border-radius:24px;padding:8px 22px 8px 8px;box-shadow:0 8px 0 rgba(0,0,0,.2)}
.card{background:#fff;border:6px solid ${ONYX};border-radius:40px;padding:30px;box-shadow:16px 16px 0 ${ONYX};color:${ONYX}}
.ev{display:flex;align-items:center;gap:22px;border:5px solid ${ONYX};background:#fff;border-radius:28px;padding:24px 30px;box-shadow:10px 10px 0 ${ONYX};margin-bottom:26px;font:800 44px 'Segoe UI',Arial,sans-serif;letter-spacing:-.02em;color:${ONYX}}
.ev i{flex:none;display:grid;place-items:center;width:62px;height:62px;border-radius:50%;background:${TEAL}}
.btn{display:inline-block;background:${ONYX};color:${CREAM};border-radius:30px;padding:30px 48px;font-weight:800;font-size:44px;box-shadow:12px 12px 0 ${BRIGHT}}
.sub{font-size:48px;font-weight:600;line-height:1.25}
.phone{width:470px;height:800px;border:12px solid ${ONYX};border-radius:70px;background:#fff;color:${ONYX};box-shadow:16px 16px 0 ${ONYX};position:relative;overflow:hidden}
.phone .top{background:${TEAL};color:#fff;padding:44px 30px 24px;font:900 38px 'Segoe UI Black',Arial,sans-serif;letter-spacing:-.02em}
.phone .top small{display:block;font:700 22px 'Segoe UI',Arial;opacity:.85;margin-top:4px;letter-spacing:.06em}
.row{display:flex;justify-content:space-between;align-items:center;padding:24px 30px;border-bottom:3px dashed #d9dede;font-weight:800;font-size:34px}
.row span:last-child{font:900 38px 'Segoe UI Black',Arial,sans-serif}
.row.hot span:last-child{background:${YEL};padding:2px 14px;border-radius:12px;border:4px solid ${ONYX}}
.layer{position:absolute;left:0;right:0;top:140px}
`;

const sc = (s, cls, inner, z) =>
  `<section class="sc ${cls}" style="z-index:${z};${s ? `animation:wipeIn .5s cubic-bezier(.7,0,.2,1) ${s}s both` : ''}">${inner}</section>`;
const slam = (t, d, extra = '') => `<span class="w" style="${an('slam', .55, d, 'cubic-bezier(.2,.9,.3,1.1)')};${extra}">${t}</span>`;
const fade = (d, extra = '') => `${an('fadeUp', .6, d)};${extra}`;

const ST = [0, 2.4, 5.0, 7.6, 11.2, 13.8, 16.4];

// 1 hook
const r1 = sc(0, 'teal', `
  <div style="position:absolute;right:-200px;top:300px;width:900px;opacity:.12;animation:spin 14s linear infinite"><img src="${LOGO}" width="900" style="filter:invert(1) grayscale(1)"></div>
  <div class="k" style="font-size:176px;animation:shake .35s ease 1.5s 1 both">
    ${slam('Menu price', .15)}${slam('changed?', .5)}
    <span class="w" style="${an('slam', .55, .9, 'cubic-bezier(.2,.9,.3,1.1)')}"><span class="blk" style="background:${ONYX};color:${MINT}">Don't reprint.</span></span>
  </div>`, 1);

// 2 pain
const S2 = ST[1];
const r2 = sc(S2, 'yel', `
  <div class="k" style="font-size:132px">${slam('New prices.', S2 + .5)}
    <span class="w" style="position:relative;width:max-content;${an('slam', .55, S2 + .8, 'cubic-bezier(.2,.9,.3,1.1)')}">Reprint.<span style="position:absolute;left:-10px;right:-10px;top:50%;height:22px;background:${RED};transform-origin:left;${an('strike', .45, S2 + 1.5)}"></span></span>
    ${slam('Again.', S2 + 1.1, `color:${RED}`)}
  </div>
  <div class="sub" style="margin-top:60px;font-weight:700;${fade(S2 + 1.8)}">Paper menus cost money every single time.</div>`, 2);

// 3 solution: one QR
const S3 = ST[2];
const r3 = sc(S3, 'cream', `
  <div class="k" style="font-size:170px">${slam('One QR.', S3 + .5, `color:${TEAL}`)}${slam('Print once.', S3 + .8)}</div>
  <div style="display:flex;justify-content:center;margin-top:60px"><div class="card" style="width:500px;height:500px;${an('slam', .6, S3 + 1.2, 'cubic-bezier(.2,.9,.3,1.1)')}">${qrSvg('https://qrinst.mdxtora.com/', { fg: ONYX, anim: { base: S3 + 1.3, spread: .8 } })}</div></div>`, 3);

// 4 edit anytime: phone with changing price
const S4 = ST[3];
const items = (a) => `
  <div class="row"><span>Masala Dosa</span><span>${a ? '₹80' : '₹90'}</span></div>
  <div class="row ${a ? '' : 'hot'}"><span>Filter Coffee</span><span>${a ? '₹30' : '₹40'}</span></div>
  <div class="row"><span>Idli (2)</span><span>₹40</span></div>
  <div class="row ${a ? '' : 'hot'}"><span>Pongal</span><span>${a ? '₹60' : '₹70'}</span></div>
  <div class="row"><span>Vada</span><span>₹25</span></div>`;
const r4 = sc(S4, 'onyx', `
  <div class="k" style="font-size:150px">${slam('Edit it', S4 + .5)}${slam('anytime.', S4 + .8, `color:${BRIGHT}`)}</div>
  <div style="display:flex;align-items:center;gap:44px;margin-top:56px;${fade(S4 + 1.3)}">
    <div class="phone" style="flex:none">
      <div class="top">Sample Cafe<small>SCAN · MENU · ORDER</small></div>
      <div class="layer" style="animation:swA 2.6s steps(1) ${S4 + 1.5}s infinite">${items(true)}</div>
      <div class="layer" style="animation:swB 2.6s steps(1) ${S4 + 1.5}s infinite">${items(false)}</div>
    </div>
    <div style="flex:1">
      <div class="card" style="padding:18px;width:230px;height:230px;margin-bottom:34px">${qrSvg('https://qrinst.mdxtora.com/', { fg: ONYX })}</div>
      <div style="font-size:42px;font-weight:800;line-height:1.2;color:${MINT}">Same QR.<br>New prices.<br>Zero reprints.</div>
    </div>
  </div>`, 4);

// 5 analytics
const S5 = ST[4];
const bars = [38, 56, 44, 72, 90, 64, 100];
const r5 = sc(S5, 'mint', `
  <div class="k" style="font-size:150px">${slam('See who', S5 + .5)}${slam('scans.', S5 + .8, `color:${DEEP}`)}</div>
  <div class="card" style="margin-top:60px;height:520px;display:flex;align-items:flex-end;gap:22px;padding:40px;${fade(S5 + 1.2)}">
    ${bars.map((h, i) => `<div style="flex:1;height:${h}%;background:${i === 6 ? TEAL : MINT};border:5px solid ${ONYX};border-radius:14px 14px 0 0;transform-origin:bottom;${an('grow', .6, S5 + 1.4 + i * .12)}"></div>`).join('')}
  </div>
  <div class="sub" style="margin-top:44px;font-weight:700;${fade(S5 + 2.4)}">Scan counts for every code.</div>`, 5);

// 6 free
const S6 = ST[5];
const ck = (i, t) => `<div class="ev" style="${an('slideR', .5, S6 + 1.0 + i * .35)}"><i>${svgIcon('check', '#fff', 36, 3.2)}</i>${t}</div>`;
const r6 = sc(S6, 'cream', `
  <div class="k" style="font-size:150px">${slam('Free to', S6 + .5)}${slam('start.', S6 + .8, `color:${TEAL}`)}</div>
  <div style="margin-top:56px">${ck(0, 'No app for your guests')}${ck(1, 'Free account, 3 live codes')}${ck(2, 'Ready in 2 minutes')}</div>`, 6);

// 7 CTA
const S7 = ST[6];
const r7 = sc(S7, 'teal', `
  <div class="k" style="font-size:150px">${slam('Make your', S7 + .5)}${slam('menu QR.', S7 + .8, `color:${MINT}`)}</div>
  <div style="display:flex;justify-content:center;margin-top:50px"><div class="card" style="width:430px;height:430px;${an('slam', .6, S7 + 1.1, 'cubic-bezier(.2,.9,.3,1.1)')}">${qrSvg(CTA_URL, { fg: ONYX, anim: { base: S7 + 1.2, spread: .7 } })}</div></div>
  <div style="text-align:center;margin-top:54px;${fade(S7 + 2.0)}"><span class="btn">${SITE_TXT}</span></div>
  <div class="sub" style="text-align:center;margin-top:34px;font-size:40px;font-weight:700;${fade(S7 + 2.4)}">Comment "MENU" and I'll set yours up free.</div>`, 7);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="tag"><img src="${LOGO_FULL}"></div>
${r1}${r2}${r3}${r4}${r5}${r6}${r7}
</body></html>`;

if (process.env.PREVIEW) await previewFrames(html, { times: process.env.PREVIEW.split(',').map(Number), prefix: 'menu-reel' });
else await renderVideo(html, { seconds: SECONDS, file: 'restaurant-menu-reel.mp4' });
