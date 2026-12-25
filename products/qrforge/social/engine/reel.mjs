// Instagram Reel: full QRinst platform (free QR types, dynamic, cards, menus, styling, tools) + developer API.
// Bold kinetic typography on flat brand colours, hard wipes between 11 scenes, 28.5s.
import { an, BASE_CSS, counterCss, img, qrSvg, previewFrames, renderVideo, svgIcon, URL_TXT } from './lib.mjs';

const SECONDS = 28.5;
const SITE = 'https://qrinst.mdxtora.com', SITE_TXT = 'qrinst.mdxtora.com';
const TEAL = '#0f766e', DEEP = '#115e59', MINT = '#99f6e4', CREAM = '#FAFAF7', ONYX = '#111315', BRIGHT = '#2dd4bf';
const LOGO_FULL = img('logo-full.png'), LOGO = img('logo.png');

const css = `${BASE_CSS}${counterCss(50)}
@keyframes slam{0%{opacity:0;transform:scale(2.2) rotate(-6deg)}55%{opacity:1;transform:scale(.94) rotate(1deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@keyframes shake{0%,100%{transform:translate(0,0)}25%{transform:translate(-8px,6px)}50%{transform:translate(7px,-5px)}75%{transform:translate(-5px,-6px)}}
@keyframes ringDraw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes qrA{0%,46%{opacity:1}50%,96%{opacity:0}100%{opacity:1}}
@keyframes qrB{0%,46%{opacity:0}50%,96%{opacity:1}100%{opacity:0}}
@keyframes c3a{0%,30%{opacity:1}33.4%,96.6%{opacity:0}100%{opacity:1}}
@keyframes c3b{0%,30%{opacity:0}33.4%,63%{opacity:1}66.6%,100%{opacity:0}}
@keyframes c3c{0%,63%{opacity:0}66.6%,96.6%{opacity:1}100%{opacity:0}}
html,body{width:1080px;height:1920px;background:${TEAL};color:${CREAM}}
.sc{position:absolute;inset:0;padding:300px 76px 330px;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.teal{background:${TEAL};color:${CREAM}}.cream{background:${CREAM};color:${ONYX}}.onyx{background:${ONYX};color:${CREAM}}.mint{background:${MINT};color:${ONYX}}
.k{font-family:'Segoe UI Black','Segoe UI Variable Display','Segoe UI',Arial,sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.045em;line-height:.9}
.w{display:block;transform-origin:left center}
.blk{display:inline-block;padding:6px 26px 14px;margin-left:-8px}
.mono{font:700 40px Consolas,monospace}
.tag{position:absolute;left:76px;top:170px;z-index:50}
.tag img{height:84px;background:${CREAM};border-radius:24px;padding:8px 22px 8px 8px;box-shadow:0 8px 0 rgba(0,0,0,.2)}
.card{background:#fff;border:6px solid ${ONYX};border-radius:40px;padding:30px;box-shadow:16px 16px 0 ${ONYX};color:${ONYX}}
.pillb{display:inline-block;border:5px solid ${ONYX};background:#fff;color:${ONYX};border-radius:999px;padding:14px 34px;box-shadow:8px 8px 0 ${ONYX}}
.chip{display:inline-block;border:5px solid ${ONYX};background:#fff;color:${ONYX};border-radius:22px;padding:12px 28px;font-weight:800;font-size:42px;box-shadow:7px 7px 0 ${ONYX}}
.ev{display:flex;align-items:center;gap:22px;border:5px solid ${ONYX};background:#fff;border-radius:28px;padding:24px 30px;box-shadow:10px 10px 0 ${ONYX};margin-bottom:26px;font:700 38px Consolas,monospace;color:${ONYX}}
.ev i{flex:none;display:grid;place-items:center;width:62px;height:62px;border-radius:50%;background:${TEAL}}
.ev.lg{font:800 44px 'Segoe UI',Arial,sans-serif;letter-spacing:-.02em}
.btn{display:inline-block;background:${ONYX};color:${CREAM};border-radius:30px;padding:30px 48px;font-weight:800;font-size:44px;box-shadow:12px 12px 0 ${BRIGHT}}
.sub{font-size:48px;font-weight:600;line-height:1.25}
.plan{display:flex;align-items:center;justify-content:space-between;border:5px solid ${ONYX};background:#fff;color:${ONYX};border-radius:28px;padding:22px 32px;box-shadow:10px 10px 0 ${ONYX};margin-bottom:24px}
.plan b{font:900 70px 'Segoe UI Black',Arial,sans-serif;letter-spacing:-.04em}
.plan small{display:block;font:800 26px Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
.plan span{font-size:32px;font-weight:700;text-align:right;line-height:1.3}
.plan.hot{background:${BRIGHT}}
.tile2{flex:1;border:5px solid ${ONYX};background:#fff;color:${ONYX};border-radius:34px;padding:34px 30px;box-shadow:12px 12px 0 ${ONYX}}
.tile2 .ib{display:grid;place-items:center;width:104px;height:104px;border-radius:28px;background:${MINT};border:5px solid ${ONYX};margin-bottom:22px}
.tile2 h3{font:900 50px 'Segoe UI Black',Arial,sans-serif;letter-spacing:-.03em;line-height:1}
.tile2 p{font-size:32px;font-weight:600;margin-top:10px;line-height:1.25}
`;

// scenes stack with increasing z-index; each wipes in from the bottom over the previous one
const sc = (s, cls, inner, z) =>
  `<section class="sc ${cls}" style="z-index:${z};${s ? `animation:wipeIn .5s cubic-bezier(.7,0,.2,1) ${s}s both` : ''}">${inner}</section>`;
const slam = (t, d, extra = '') => `<span class="w" style="${an('slam', .55, d, 'cubic-bezier(.2,.9,.3,1.1)')};${extra}">${t}</span>`;
const fade = (d, extra = '') => `${an('fadeUp', .6, d)};${extra}`;

const ST = [0, 2.5, 4.9, 7.3, 9.7, 12.1, 14.5, 16.9, 19.3, 21.7, 24.3];

// ---- 1 hook
const r1 = sc(0, 'teal', `
  <div style="position:absolute;right:-200px;top:300px;width:900px;opacity:.12;animation:spin 14s linear infinite"><img src="${LOGO}" width="900" style="filter:invert(1) grayscale(1)"></div>
  <div class="k" style="font-size:190px;animation:shake .35s ease 1.5s 1 both">
    ${slam('Every', .15)}${slam('QR code', .5)}
    <span class="w" style="${an('slam', .55, .9, 'cubic-bezier(.2,.9,.3,1.1)')}"><span class="blk" style="background:${ONYX};color:${MINT}">you need.</span></span>
  </div>`, 1);

// ---- 2 free types
const S2 = ST[1];
const types = ['Link', 'Text', 'Wi-Fi', 'Contact', 'Email', 'Phone', 'SMS', 'WhatsApp', 'Event', 'Social', 'Location', 'Bitcoin'];
const r2 = sc(S2, 'cream', `
  <div class="k" style="font-size:150px;color:${TEAL}">${slam('12 types.', S2 + .55)}${slam('No sign-up.', S2 + .8, `color:${ONYX}`)}</div>
  <div style="display:flex;flex-wrap:wrap;gap:22px 20px;margin-top:60px">
    ${types.map((t, i) => `<span class="chip" style="${an('popIn', .45, S2 + 1.1 + i * .08, 'cubic-bezier(.2,.9,.3,1.2)')}">${t}</span>`).join('')}
  </div>
  <div class="sub" style="margin-top:56px;font-weight:700;${fade(S2 + 2.1)}">Free. Made right in your browser.</div>`, 2);

// ---- 3 dynamic
const S3 = ST[2];
const r3 = sc(S3, 'onyx', `
  <div class="k" style="font-size:150px">${slam('Change it', S3 + .55)}${slam('after', S3 + .8, `color:${BRIGHT}`)}${slam('printing.', S3 + 1.05, `color:${BRIGHT}`)}</div>
  <div style="display:flex;align-items:center;gap:44px;margin-top:56px;${fade(S3 + 1.4)}">
    <div class="card" style="width:400px;height:400px;flex:none;position:relative">
      <div style="position:absolute;inset:30px;animation:qrA 1.4s steps(1) ${S3 + 1.6}s infinite">${qrSvg(SITE + '/r/menu', { fg: ONYX })}</div>
      <div style="position:absolute;inset:30px;animation:qrB 1.4s steps(1) ${S3 + 1.6}s infinite">${qrSvg(SITE + '/r/offer', { fg: TEAL })}</div>
    </div>
    <div style="position:relative;height:260px;flex:1">
      <div class="chip" style="position:absolute;left:0;top:10px;font:800 36px Consolas,monospace;animation:qrA 1.4s steps(1) ${S3 + 1.6}s infinite">→ menu.pdf</div>
      <div class="chip" style="position:absolute;left:0;top:10px;font:800 36px Consolas,monospace;background:${MINT};animation:qrB 1.4s steps(1) ${S3 + 1.6}s infinite">→ offer.pdf</div>
      <div style="position:absolute;left:0;top:130px;font-size:36px;font-weight:700;line-height:1.3;color:${MINT}">PDF · Image · Video<br>App store · Scan counts</div>
    </div>
  </div>`, 3);

// ---- 4 business card + menu
const S4 = ST[3];
const r4 = sc(S4, 'mint', `
  <div class="k" style="font-size:150px;color:${DEEP}">${slam('Cards.', S4 + .55)}${slam('Menus.', S4 + .8, `color:${ONYX}`)}</div>
  <div style="display:flex;gap:30px;margin-top:62px">
    <div class="tile2" style="${an('slideL', .6, S4 + 1.2)}"><div class="ib">${svgIcon('card', ONYX, 58, 2.2)}</div><h3>Digital<br>Business<br>Card</h3><p>One QR, your whole profile.</p></div>
    <div class="tile2" style="${an('slideR', .6, S4 + 1.45)}"><div class="ib">${svgIcon('menu', ONYX, 58, 2.2)}</div><h3>Restaurant<br>Menu<br>Page</h3><p>Update it anytime.</p></div>
  </div>`, 4);

// ---- 5 customise
const S5 = ST[4];
const frame = (label, bg, fg) => `<div style="position:absolute;left:30px;right:30px;bottom:24px;height:66px;border-radius:16px;background:${bg};color:${fg};display:grid;place-items:center;font:800 34px Consolas,monospace;letter-spacing:.1em">${label}</div>`;
const r5 = sc(S5, 'cream', `
  <div class="k" style="font-size:150px">${slam('Make it', S5 + .55)}${slam('yours.', S5 + .8, `color:${TEAL}`)}</div>
  <div style="position:relative;width:540px;height:540px;margin:56px auto 0;${an('popIn', .6, S5 + 1.1)}">
    <div class="card" style="position:absolute;inset:0;padding:26px">
      <div style="position:absolute;inset:26px 26px 110px;animation:c3a 2.7s steps(1) ${S5 + 1.3}s infinite">${qrSvg(SITE, { fg: ONYX })}${frame('SCAN ME', ONYX, '#fff').replace('bottom:24px', 'bottom:-100px').replace('left:30px;right:30px', 'left:0;right:0')}</div>
      <div style="position:absolute;inset:26px 26px 110px;animation:c3b 2.7s steps(1) ${S5 + 1.3}s infinite">${qrSvg(SITE, { rx: .5, fill: { id: 'g1', a: '#0f766e', b: '#7c5cff' } })}${frame('SCAN ME', TEAL, '#fff').replace('bottom:24px', 'bottom:-100px').replace('left:30px;right:30px', 'left:0;right:0')}</div>
      <div style="position:absolute;inset:26px 26px 110px;animation:c3c 2.7s steps(1) ${S5 + 1.3}s infinite">${qrSvg(SITE, { rx: .5, ec: 'H', hole: 3.4, fg: TEAL })}<img src="${LOGO}" width="104" style="position:absolute;left:50%;top:50%;margin:-52px 0 0 -52px;border-radius:20px;background:#FAFAF7;padding:6px">${frame('SCAN ME', MINT, ONYX).replace('bottom:24px', 'bottom:-100px').replace('left:30px;right:30px', 'left:0;right:0')}</div>
    </div>
  </div>
  <div class="sub" style="text-align:center;margin-top:50px;font-weight:800;${fade(S5 + 1.7)}">Colours · Shapes · Frames · Logo</div>`, 5);

// ---- 6 tools
const S6 = ST[5];
const ck = (i, t) => `<div class="ev lg" style="${an('slideR', .5, S6 + 1.2 + i * .35)}"><i>${svgIcon('check', '#fff', 36, 3.2)}</i>${t}</div>`;
const r6 = sc(S6, 'onyx', `
  <div class="k" style="font-size:150px">${slam('Check it', S6 + .55)}${slam('before', S6 + .8, `color:${BRIGHT}`)}${slam('you print.', S6 + 1.05, `color:${BRIGHT}`)}</div>
  <div style="margin-top:56px">${ck(0, 'Scans cleanly?')}${ck(1, 'Contrast + quiet zone')}${ck(2, 'Safe print size')}${ck(3, 'UTM links for tracking')}</div>`, 6);

// ---- 7 now devs
const S7 = ST[6];
const r7 = sc(S7, 'teal', `
  <span class="chip" style="align-self:flex-start;font-size:44px;background:${ONYX};color:${MINT};box-shadow:7px 7px 0 ${MINT};border-color:${ONYX};${an('slam', .5, S7 + .45)}">FOR DEVELOPERS</span>
  <div class="k" style="font-size:190px;margin-top:40px">${slam('One call.', S7 + .8)}${slam('One QR.', S7 + 1.05, `color:${MINT}`)}</div>
  <div style="margin-top:60px;display:flex;align-items:center;gap:30px;${fade(S7 + 1.6)}"><span class="pillb mono">POST /v1/qr</span>${svgIcon('arrow', CREAM, 84, 2.4)}<span class="pillb mono">PNG · SVG</span></div>`, 7);

// ---- 8 bulk + rotating + webhooks
const S8 = ST[7];
const dv = (i, icon, html) => `<div class="ev lg" style="${an('slideR', .5, S8 + 1.0 + i * .35)}"><i style="background:${ONYX}">${svgIcon(icon, MINT, 36, 2.4)}</i>${html}</div>`;
const r8 = sc(S8, 'cream', `
  <div class="k" style="font-size:150px;color:${TEAL}">${slam('Built for', S8 + .55)}${slam('devs.', S8 + .8, `color:${ONYX}`)}</div>
  <div style="margin-top:56px">
    ${dv(0, 'stack', `<span><span class="cnt" style="color:${TEAL};${an('c50', 1.0, S8 + 1.2, 'cubic-bezier(.2,.8,.2,1)')}"></span> codes per bulk call</span>`)}
    ${dv(1, 'loop', 'Rotating QR codes')}
    ${dv(2, 'bell', 'Signed webhooks')}
    ${dv(3, 'brush', 'Branded SVG output')}
  </div>`, 8);

// ---- 9 reliability
const S9 = ST[8];
const r9 = sc(S9, 'mint', `
  <div style="display:grid;place-items:center;width:200px;height:200px;border-radius:56px;background:${ONYX};border:6px solid ${ONYX};box-shadow:14px 14px 0 ${TEAL};${an('popIn', .6, S9 + .45)}">${svgIcon('shield', BRIGHT, 120, 1.8)}</div>
  <div class="k" style="font-size:150px;margin-top:50px">${slam('A printed', S9 + .8)}${slam('QR never', S9 + 1.05, `color:${DEEP}`)}${slam('breaks.', S9 + 1.3, `color:${DEEP}`)}</div>
  <div class="sub" style="margin-top:40px;font-weight:700;${fade(S9 + 1.9)}">Redirects keep working, even when a quota runs out.</div>`, 9);

// ---- 10 pricing
const S10 = ST[9];
const pl = (i, name, price, desc, hot = '') => `<div class="plan ${hot}" style="${an('slideL', .5, S10 + 1.0 + i * .3)}"><div><small>${name}</small><b>${price}</b></div><span>${desc}</span></div>`;
const r10 = sc(S10, 'teal', `
  <div class="k" style="font-size:190px">${slam('Start', S10 + .5)}${slam('free.', S10 + .75, `color:${MINT}`)}</div>
  <div style="margin-top:60px">
    ${pl(0, 'Free', '$0', '12 types · 3 dynamic')}
    ${pl(1, 'Pro', '$4.99', '25 dynamic codes', 'hot')}
    ${pl(2, 'Developer', '$6', 'Pro + API')}
    ${pl(3, 'Dev Plus', '$10', 'Bulk · Webhooks')}
  </div>`, 10);

// ---- 11 CTA
const S11 = ST[10];
const r11 = sc(S11, 'cream', `
  <div class="k" style="font-size:150px;color:${TEAL}">${slam('Try QRinst', S11 + .55)}${slam('free.', S11 + .8, `color:${ONYX}`)}</div>
  <div style="display:flex;justify-content:center;margin-top:56px"><div class="card" style="width:460px;height:460px;${an('slam', .6, S11 + 1.1, 'cubic-bezier(.2,.9,.3,1.1)')}">${qrSvg(SITE, { fg: ONYX, anim: { base: S11 + 1.2, spread: .7 } })}</div></div>
  <div style="text-align:center;margin-top:58px;${fade(S11 + 2.0)}"><span class="btn">${SITE_TXT}</span></div>
  <div class="sub" style="text-align:center;margin-top:38px;font-size:40px;font-weight:700;${fade(S11 + 2.4)}">API docs: ${URL_TXT.replace(SITE_TXT, '')}</div>`, 11);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="tag"><img src="${LOGO_FULL}"></div>
${r1}${r2}${r3}${r4}${r5}${r6}${r7}${r8}${r9}${r10}${r11}
</body></html>`;

if (process.env.PREVIEW) await previewFrames(html, { times: process.env.PREVIEW.split(',').map(Number), prefix: 'reel' });
else await renderVideo(html, { seconds: SECONDS, file: 'instagram-reel.mp4' });
