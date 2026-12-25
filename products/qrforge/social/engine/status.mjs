// WhatsApp Status: dark neon "developer terminal" style, 20s, fully animated.
import { an, BASE_CSS, counterCss, img, qrSvg, previewFrames, renderVideo, svgIcon, SITE_URL, URL_TXT } from './lib.mjs';

const SECONDS = 20;
const T = '#2dd4bf', T2 = '#5eead4';
const LOGO = img('logo-dark.png'), LOGO_FULL = img('logo-full-dark.png');

const css = `${BASE_CSS}${counterCss(50)}
html,body{width:1080px;height:1920px;background:#04090b;color:#e8fffb}
.bg{position:absolute;inset:0;overflow:hidden;background:#04090b}
.bg:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(94,234,212,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(94,234,212,.06) 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse at 50% 40%,#000 20%,transparent 75%);mask-image:radial-gradient(ellipse at 50% 40%,#000 20%,transparent 75%)}
.orb{position:absolute;border-radius:50%;filter:blur(110px)}
.sc{position:absolute;inset:0;padding:240px 84px 270px;display:flex;flex-direction:column;justify-content:center}
.c{align-items:center;text-align:center}
h1{font-size:122px;line-height:1.02;font-weight:800;letter-spacing:-.04em}
h2{font-size:92px;line-height:1.04;font-weight:800;letter-spacing:-.035em}
.ln{display:block}
.grad{background:linear-gradient(90deg,${T},#a794ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{font-size:44px;line-height:1.4;color:#8fb8b2;font-weight:500}
.pill{display:inline-block;font:600 28px Consolas,monospace;color:${T2};border:2px solid rgba(94,234,212,.4);background:rgba(45,212,191,.1);border-radius:999px;padding:12px 28px}
.win{border-radius:30px;background:rgba(7,22,26,.92);border:2px solid rgba(94,234,212,.28);box-shadow:0 0 90px -20px rgba(45,212,191,.45),0 40px 80px -30px #000;overflow:hidden}
.win .bar{display:flex;gap:12px;padding:22px 28px;background:rgba(255,255,255,.04);align-items:center}
.win .bar b{width:18px;height:18px;border-radius:50%;background:#ff5f57}.win .bar b:nth-child(2){background:#febc2e}.win .bar b:nth-child(3){background:#28c840}
.win .bar span{margin-left:14px;font:500 24px Consolas,monospace;color:#6f9b95}
.code{padding:30px 36px 34px;font:500 27px/1.75 Consolas,'Cascadia Code',monospace;color:#e6f5f3}
.code .l{display:block;white-space:pre;height:1.75em}
.tw{display:inline-block;overflow:hidden;white-space:pre;vertical-align:top}
.k{color:${T2}}.q{color:#fcd34d}.m{color:#7ba19b}.v{color:#c4b5fd}.ok{color:#4ade80}
.caret{display:inline-block;width:14px;height:1.2em;background:${T2};vertical-align:text-bottom;margin-left:2px}
.qrcard{position:relative;background:#fff;border-radius:34px;padding:26px;box-shadow:0 0 0 8px rgba(45,212,191,.22),0 0 110px -10px rgba(45,212,191,.7)}
.beam{position:absolute;left:10px;right:10px;height:7px;border-radius:7px;background:linear-gradient(90deg,transparent,${T},transparent);box-shadow:0 0 28px 8px rgba(45,212,191,.7)}
.row{position:relative;display:flex;align-items:center;gap:28px;border-radius:30px;padding:30px 34px;margin-bottom:24px;background:linear-gradient(160deg,rgba(255,255,255,.075),rgba(255,255,255,.02));border:2px solid rgba(94,234,212,.24);overflow:hidden}
.row .sw{position:absolute;inset:0;width:40%;background:linear-gradient(100deg,transparent,rgba(94,234,212,.22),transparent)}
.ib{flex:none;display:grid;place-items:center;width:100px;height:100px;border-radius:28px;background:rgba(45,212,191,.14);border:2px solid rgba(94,234,212,.35)}
.row h3{font-size:46px;font-weight:800;letter-spacing:-.02em}
.row p{font-size:30px;color:#8fb8b2;margin-top:4px}
.big{margin-left:auto;font-size:96px;font-weight:800;color:${T};letter-spacing:-.04em}
.btn{display:inline-block;background:linear-gradient(90deg,${T},${T2});color:#03211e;font-weight:800;font-size:40px;border-radius:26px;padding:28px 50px;box-shadow:0 0 70px -10px rgba(45,212,191,.8)}
.ring{position:absolute;border-radius:50%;border:3px solid ${T}}
`;

const sc = (s, e, inner, cls = '') =>
  `<section class="sc ${cls}" style="animation:${s ? `scIn .6s ease ${s}s both,` : ''}${e ? `scOut .5s ease ${e - .5}s forwards` : 'none'}">${inner}</section>`;

// typed terminal line: text width in characters n, starts at `at` for `dur` seconds
const line = (html, n, at, dur, last = false) =>
  `<span class="l"><span class="tw" style="--n:${n};${an('typeW', dur, at, `steps(${n})`)}">${html}</span><i class="caret" style="${an('caret', dur + (last ? 1.2 : 0.05), at, 'linear')}"></i></span>`;

// ---- Scene 1: hook (0 - 3.4)
const s1 = sc(0, 3.4, `
  <div style="position:relative;width:260px;height:260px;display:grid;place-items:center;margin-bottom:70px">
    <i class="ring" style="width:260px;height:260px;animation:ringPulse 2.2s ease-out .4s infinite"></i>
    <i class="ring" style="width:260px;height:260px;animation:ringPulse 2.2s ease-out 1.5s infinite"></i>
    <img src="${LOGO}" width="250" style="${an('popIn', .9, .15)}">
  </div>
  <h1><span class="ln" style="${an('blurIn', .8, .7)}">Stop making</span>
      <span class="ln" style="${an('blurIn', .8, 1.1)}">QR codes</span>
      <span class="ln grad" style="position:relative;display:inline-block;${an('blurIn', .8, 1.5)}">by hand.<b style="position:absolute;left:-8px;right:-8px;top:54%;height:10px;border-radius:6px;background:#fff;transform-origin:left;${an('strike', .5, 2.3)}"></b></span></h1>
  <p class="sub" style="margin-top:56px;${an('fadeUp', .7, 2.6)}">Use the API instead.</p>`, 'c');

// ---- Scene 2: terminal + generated QR (3.0 - 9.6)
const S2 = 3.0;
const s2 = sc(S2, 9.6, `
  <div style="${an('fadeUp', .6, S2 + .15)}"><span class="pill">POST /v1/qr</span></div>
  <h2 style="margin:26px 0 44px;${an('blurIn', .7, S2 + .3)}">One request.<br><span class="grad">One QR.</span></h2>
  <div class="win" style="${an('fadeUp', .7, S2 + .5)}">
    <div class="bar"><b></b><b></b><b></b><span>terminal</span></div>
    <div class="code">
      ${line('<span class="k">$ curl</span> -X POST <span class="q">qrinst.mdxtora.com/v1/qr</span> \\', 51, S2 + 1.0, .7)}
      ${line('  -H <span class="q">"Authorization: Bearer qri_live_…"</span> \\', 51, S2 + 1.8, .6)}
      ${line('  -d <span class="q">\'{"type":"url","format":"svg",</span>', 51, S2 + 2.5, .55)}
      ${line('       <span class="q">"url":"https://example.com"}\'</span>', 51, S2 + 3.1, .55, true)}
      <span class="l" style="${an('fadeIn', .3, S2 + 3.9)}"><span class="ok">← 200 OK</span>  <span class="m">image/svg+xml</span></span>
    </div>
  </div>
  <div style="display:flex;align-items:center;gap:50px;margin-top:50px">
    <div class="qrcard" style="width:430px;height:430px;flex:none;${an('popIn', .6, S2 + 4.0)}">
      ${qrSvg(SITE_URL, { fg: '#04141a', anim: { base: S2 + 4.2, spread: 1.0 } })}
      <i class="beam" style="animation:scanY 1.5s ease-in-out ${S2 + 5.4}s infinite alternate"></i>
    </div>
    <div style="${an('slideR', .7, S2 + 4.5)}">
      <div class="sub" style="font-size:36px;color:${T2};font-weight:700;letter-spacing:.06em">RESPONSE</div>
      <div style="font-size:64px;font-weight:800;letter-spacing:-.03em;line-height:1.08;margin-top:10px">Scannable<br>in <span class="grad">SVG</span><br>or PNG.</div>
    </div>
  </div>`);

// ---- Scene 3: feature rows (9.2 - 14.2)
const S3 = 9.2;
const row = (i, icon, title, sub, big = '') => `
  <div class="row" style="${an(i % 2 ? 'slideR' : 'slideL', .7, S3 + .5 + i * .3)}">
    <i class="sw" style="animation:sweep 1.1s ease ${S3 + 1.0 + i * .3}s both"></i>
    <div class="ib">${svgIcon(icon, T2, 54)}</div>
    <div><h3>${title}</h3><p>${sub}</p></div>${big}
  </div>`;
const s3 = sc(S3, 14.2, `
  <div style="${an('fadeUp', .6, S3 + .15)}"><span class="pill">built for developers</span></div>
  <h2 style="margin:26px 0 56px;${an('blurIn', .7, S3 + .3)}">Everything<br>you'd <span class="grad">want.</span></h2>
  ${row(0, 'stack', 'Bulk', 'codes per request', `<span class="big cnt" style="${an('c50', 1.3, S3 + 1.0, 'cubic-bezier(.2,.7,.2,1)')}"></span>`)}
  ${row(1, 'loop', 'Rotating QR', 'Schedule or live token')}
  ${row(2, 'bell', 'Signed webhooks', 'HMAC-SHA256 · retries · log')}
  ${row(3, 'brush', 'Branded SVG', 'Gradients, frames, your logo')}`);

// ---- Scene 4: trust (13.9 - 16.8)
const S4 = 13.9;
const s4 = sc(S4, 16.8, `
  <div style="position:relative;width:260px;height:260px;display:grid;place-items:center;margin-bottom:64px">
    <i class="ring" style="width:260px;height:260px;animation:ringPulse 1.8s ease-out ${S4 + .3}s infinite"></i>
    <div style="width:210px;height:210px;border-radius:60px;background:rgba(45,212,191,.14);border:3px solid ${T};display:grid;place-items:center;box-shadow:0 0 90px -10px rgba(45,212,191,.7);${an('popIn', .8, S4 + .2)}">${svgIcon('shield', T2, 120, 1.8)}</div>
  </div>
  <h2 style="${an('blurIn', .8, S4 + .6)}">A printed QR<br><span class="grad">never stops<br>redirecting.</span></h2>
  <p class="sub" style="margin-top:50px;${an('fadeUp', .7, S4 + 1.3)}">Even when a quota runs out.</p>`, 'c');

// ---- Scene 5: CTA (16.5 - 20)
const S5 = 16.5;
const s5 = sc(S5, 0, `
  <img src="${LOGO_FULL}" width="420" style="${an('fadeUp', .7, S5 + .2)}">
  <h1 style="font-size:110px;margin:34px 0 54px;${an('blurIn', .8, S5 + .5)}">Get your<br><span class="grad">free API key</span></h1>
  <div style="position:relative;width:480px;height:480px;display:grid;place-items:center">
    <i class="ring" style="width:480px;height:480px;border-radius:50px;animation:ringPulse 2s ease-out ${S5 + 1.2}s infinite"></i>
    <div class="qrcard" style="width:480px;height:480px;${an('popIn', .7, S5 + .9)}">${qrSvg(SITE_URL, { fg: '#04141a', anim: { base: S5 + 1.0, spread: .8 } })}</div>
  </div>
  <div style="margin-top:62px;${an('fadeUp', .7, S5 + 1.9)}"><span class="btn">${URL_TXT}</span></div>
  <p class="sub" style="margin-top:36px;font-size:36px;${an('fadeIn', .7, S5 + 2.3)}">100 requests / month free · no card</p>`, 'c');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="bg">
  <div class="orb" style="width:820px;height:820px;left:-300px;top:-160px;background:rgba(15,118,110,.55);animation:drift1 9s ease-in-out infinite"></div>
  <div class="orb" style="width:760px;height:760px;right:-320px;bottom:-120px;background:rgba(124,92,255,.32);animation:drift2 11s ease-in-out infinite"></div>
</div>
${s1}${s2}${s3}${s4}${s5}
</body></html>`;

if (process.env.PREVIEW) await previewFrames(html, { times: process.env.PREVIEW.split(',').map(Number), prefix: 'status' });
else await renderVideo(html, { seconds: SECONDS, file: 'whatsapp-status.mp4' });
