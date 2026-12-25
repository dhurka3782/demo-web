// Instagram carousel: neo-brutalist "sticker" style (thick borders, hard shadows), 6 slides 1080x1350.
import { BASE_CSS, img, qrSvg, renderPngs, SITE_URL, URL_TXT, svgIcon } from './lib.mjs';

const TEAL = '#0f766e', MINT = '#99f6e4', CREAM = '#FAFAF7', ONYX = '#111315', YEL = '#fde68a';
const LOGO_FULL = img('logo-full.png');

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
pre{font:600 29px/1.6 Consolas,'Cascadia Code',monospace;white-space:pre-wrap}
.cd{background:${ONYX};color:#e6e8ea;border-radius:28px;border:6px solid ${ONYX};box-shadow:14px 14px 0 #2dd4bf;overflow:hidden}
.cd .t{background:${TEAL};color:#fff;font:800 26px Consolas,monospace;padding:14px 28px;border-bottom:6px solid ${ONYX}}
.cd pre{padding:26px 30px}
.cd .k1{color:#5eead4}.cd .q{color:#fcd34d}.cd .c{color:#7b8187}
`;

const slide = (n, body, pg = true) => ({
  file: `instagram-post-${n}.png`,
  html: `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="s">
  <div class="head"><img src="${LOGO_FULL}">${pg ? `<span class="pg">${n}/6</span>` : ''}</div>
  ${body}
  <div class="foot"><span>${URL_TXT}</span>${n < 6 ? '<b>swipe →</b>' : '<b>link in bio</b>'}</div></div></body></html>`,
});

const tile = (cls, style, inner) => `<div class="bx ${cls}" style="padding:30px 32px;${style}">${inner}</div>`;
const ico = (n, bg) => `<span style="display:grid;place-items:center;width:84px;height:84px;border-radius:24px;border:5px solid ${ONYX};background:${bg};box-shadow:5px 5px 0 ${ONYX}">${svgIcon(n, ONYX, 46, 2.4)}</span>`;

const slides = [
  // 1 cover
  slide(1, `
    <div style="margin-top:46px;position:relative">
      <span class="st" style="background:${YEL};transform:rotate(-3deg)">FREE API KEY</span>
      <div class="k" style="font-size:156px;margin-top:34px">Your<br>QR code<br><span class="hl">API.</span></div>
    </div>
    <div class="bx" style="position:absolute;right:62px;bottom:150px;width:400px;height:400px;padding:26px;transform:rotate(5deg)">${qrSvg(SITE_URL, { fg: ONYX })}</div>
    <p class="lead" style="margin-top:44px;max-width:450px">Static, dynamic, rotating, bulk. PNG or SVG. One endpoint.</p>`),

  // 2 steps
  slide(2, `
    <div class="k" style="font-size:112px;margin-top:40px">3 steps.<br><span class="hy">That's it.</span></div>
    <div style="margin-top:50px;display:flex;flex-direction:column;gap:30px">
      ${[['1', 'Get a free key', 'Sign in, open API keys.', MINT],
         ['2', 'POST /v1/qr', 'Send a type and a url.', YEL],
         ['3', 'Get PNG or SVG', 'Scannable, ready to ship.', '#fff']].map(([n, t, s, bg], i) => `
      <div class="bx" style="display:flex;align-items:center;gap:30px;padding:26px 34px;background:${bg};margin-left:${i * 34}px">
        <span class="k" style="font-size:100px;width:96px;color:${TEAL}">${n}</span>
        <div><div style="font-size:50px;font-weight:900;letter-spacing:-.02em">${t}</div><div style="font-size:30px;font-weight:600;margin-top:4px">${s}</div></div>
      </div>`).join('')}
    </div>`),

  // 3 bento
  slide(3, `
    <div class="k" style="font-size:96px;margin-top:20px">What you<br><span class="hl">get.</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:36px">
      ${tile('', `background:${TEAL};color:#fff`, `<div class="k" style="font-size:130px;color:${YEL}">50</div><div style="font-size:36px;font-weight:800;margin-top:6px">codes per bulk request</div>`)}
      ${tile('', `background:${MINT}`, `${ico('loop', '#fff')}<div style="font-size:42px;font-weight:900;margin-top:16px">Rotating QR</div><div style="font-size:28px;font-weight:600;margin-top:4px">Schedule or live token</div>`)}
      ${tile('', `background:${YEL}`, `${ico('bell', '#fff')}<div style="font-size:42px;font-weight:900;margin-top:16px">Webhooks</div><div style="font-size:28px;font-weight:600;margin-top:4px">HMAC-signed, retried</div>`)}
      ${tile('', '', `${ico('brush', MINT)}<div style="font-size:42px;font-weight:900;margin-top:16px">Branded SVG</div><div style="font-size:28px;font-weight:600;margin-top:4px">Gradients, frames, logo</div>`)}
      ${tile('', `grid-column:span 2;background:${ONYX};color:${CREAM};display:flex;align-items:center;gap:26px;box-shadow:14px 14px 0 #2dd4bf`, `${svgIcon('shield', '#5eead4', 64, 2)}<div style="font-size:38px;font-weight:800;line-height:1.2">A printed QR never stops redirecting, even when a quota runs out.</div>`)}
    </div>`),

  // 4 code
  slide(4, `
    <div class="k" style="font-size:100px;margin-top:40px">See the<br><span class="hy">request.</span></div>
    <div class="cd" style="margin-top:46px">
      <div class="t">POST /v1/qr/bulk</div>
<pre><span class="k1">curl</span> -X POST <span class="q">qrinst.mdxtora.com/v1/qr/bulk</span> \\
  -H <span class="q">"Authorization: Bearer qri_live_…"</span> \\
  -H <span class="q">"Content-Type: application/json"</span> \\
  -d <span class="q">'{"items":[
    {"type":"url","url":"https://a.com"},
    {"type":"text","text":"hello"}]}'</span></pre>
    </div>
    <div class="cd" style="margin-top:34px;box-shadow:14px 14px 0 ${YEL}">
      <div class="t" style="background:${YEL};color:${ONYX}">200 OK</div>
<pre><span class="c">{</span>"count":2, "charged":2,
 "results":[{"index":0,"ok":true,
   "image_format":"png",
   "image":"&lt;base64&gt;"}, …]<span class="c">}</span></pre>
    </div>`),

  // 5 pricing
  slide(5, `
    <div class="k" style="font-size:112px;margin-top:40px">Start <span class="hl">free.</span></div>
    <div style="display:flex;gap:26px;margin-top:110px;align-items:flex-end">
      ${[['Free', '$0', ['100 req/mo', '1 test key', '10 req/min'], '#fff', ONYX, 0],
         ['Developer', '$6', ['3,000 req/mo', '2 keys', '60 req/min'], TEAL, '#fff', 1],
         ['Dev Plus', '$10', ['15,000 req/mo', '5 keys', 'Bulk + webhooks'], YEL, ONYX, 0]].map(([n, p, l, bg, fg, hot]) => `
      <div class="bx" style="flex:1;background:${bg};color:${fg};padding:30px 26px;${hot ? 'padding-bottom:50px;margin-bottom:0;' : 'margin-bottom:0'}position:relative">
        ${hot ? `<span class="st" style="position:absolute;top:-34px;left:20px;background:${YEL};color:${ONYX};font-size:24px;padding:6px 16px;transform:rotate(-3deg)">PRO + API</span>` : ''}
        <div style="font:800 26px Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;opacity:.8">${n}</div>
        <div class="k" style="font-size:96px;margin:8px 0 16px">${p}<span style="font-size:28px;letter-spacing:0;font-weight:700">${p === '$0' ? '' : '/mo'}</span></div>
        ${l.map((x) => `<div style="font-size:29px;font-weight:700;line-height:1.7">✓ ${x}</div>`).join('')}
      </div>`).join('')}
    </div>
    <p class="lead" style="margin-top:80px;font-size:36px">12 static QR types stay free in the browser. No account needed.</p>`),

  // 6 CTA
  slide(6, `
    <div class="k" style="font-size:118px;margin-top:40px;text-align:center">Build something<br><span class="hl">scannable.</span></div>
    <div style="display:flex;justify-content:center;margin-top:56px;position:relative">
      <div class="bx" style="width:400px;height:400px;padding:26px;transform:rotate(-3deg)">${qrSvg(SITE_URL, { fg: ONYX })}</div>
      <span class="st" style="position:absolute;right:70px;top:-26px;background:${YEL};transform:rotate(6deg)">SCAN ME</span>
    </div>
    <div style="text-align:center;margin-top:58px"><span class="st" style="background:${TEAL};color:#fff;font-size:40px;padding:20px 40px">${URL_TXT}</span></div>
    <p class="lead" style="margin-top:44px;text-align:center;font-size:34px">What should I build next? SDKs or a webhook dashboard? 👇</p>`, false),
];

await renderPngs(slides, 1080, 1350);
