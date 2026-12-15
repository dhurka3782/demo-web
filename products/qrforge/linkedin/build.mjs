// Builds the LinkedIn carousel (carousel.html). Then print to PDF with Edge/Chrome headless.
import QRCode from 'qrcode';
import { writeFileSync } from 'node:fs';

const qrSvg = async (text, dark = '#0f766e', light = '#ffffff') => {
  const svg = await QRCode.toString(text, { type: 'svg', margin: 1, color: { dark, light }, errorCorrectionLevel: 'M' });
  return svg.replace('<svg ', '<svg style="width:100%;height:100%;display:block" ');
};

const qrSite = await qrSvg('https://qrinst.mdxtora.com');
const qrDocs = await qrSvg('https://qrinst.mdxtora.com/developers', '#0b1f24', '#2dd4bf');

const total = 5;
const foot = (n) => `<div class="foot"><span>QRinst · qrinst.mdxtora.com</span><span>${n} / ${total}</span></div>`;

const html = `<!doctype html>
<html><head><meta charset="utf-8"><title>QRinst carousel</title>
<style>
@page { size: 1080px 1350px; margin: 0 }
*{box-sizing:border-box;margin:0;padding:0}
body{background:#000;font-family:'Segoe UI',Inter,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.slide{width:1080px;height:1350px;position:relative;overflow:hidden;page-break-after:always;
  background:radial-gradient(900px 600px at 90% -5%,#115e59 0%,transparent 60%),#071a1e;color:#e6fffb;padding:90px 80px}
.slide:last-child{page-break-after:auto}
.tag{display:inline-block;font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#2dd4bf;font-weight:700;margin-bottom:34px}
h1{font-size:92px;line-height:1.04;font-weight:800;letter-spacing:-.02em}
h2{font-size:68px;line-height:1.08;font-weight:800;letter-spacing:-.02em;margin-bottom:30px}
h1 em,h2 em{font-style:normal;color:#2dd4bf}
p.lead{font-size:38px;line-height:1.4;color:#b6d9d4;margin-top:36px}
.foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font-size:24px;color:#6fa8a1}
pre{background:#031013;border:2px solid #14575a;border-radius:24px;padding:34px 38px;font:500 28px/1.55 Consolas,'Courier New',monospace;color:#d1fae5;margin-top:34px;white-space:pre-wrap}
pre .k{color:#2dd4bf}pre .s{color:#fcd34d}pre .c{color:#6fa8a1}
ul.list{list-style:none;margin-top:10px}
ul.list li{font-size:38px;line-height:1.35;margin:26px 0;padding-left:56px;position:relative;color:#d7f5f0}
ul.list li:before{content:"";position:absolute;left:0;top:14px;width:26px;height:26px;border-radius:8px;background:#2dd4bf}
ul.list b{color:#fff}
.chips{display:flex;flex-wrap:wrap;gap:16px;margin-top:40px}
.chip{border:2px solid #14575a;border-radius:999px;padding:14px 28px;font-size:30px;color:#b6d9d4;background:#0a2a30}
.row{display:flex;gap:30px;margin-top:40px}
.card{flex:1;border:2px solid #14575a;border-radius:28px;padding:34px;background:#0a2a30}
.card h3{font-size:36px;color:#2dd4bf;margin-bottom:14px}
.card p{font-size:30px;line-height:1.4;color:#b6d9d4}
.qr{width:330px;height:330px;background:#fff;border-radius:28px;padding:22px}
.qr.dark{background:#2dd4bf}
.hero-qr{position:absolute;right:80px;bottom:150px}
.cta{font-size:50px;font-weight:800;line-height:1.2;margin-top:10px}
.pill{display:inline-block;background:#2dd4bf;color:#042f2e;font-weight:800;font-size:34px;border-radius:18px;padding:18px 34px;margin:12px 14px 0 0}
</style></head><body>

<!-- 1 -->
<section class="slide">
  <div class="tag">Build in public · Update</div>
  <h1>I asked what to build.<br><em>Developers answered.</em></h1>
  <p class="lead">Here's what I shipped for QRinst in the last month.</p>
  <div class="chips"><span class="chip">REST API</span><span class="chip">Bulk</span><span class="chip">Rotating QR</span><span class="chip">Webhooks</span></div>
  <div class="hero-qr"><div class="qr">${qrSite}</div></div>
  <div class="foot"><span>QRinst · privacy-first QR platform</span><span>Swipe →</span></div>
</section>

<!-- 2 -->
<section class="slide">
  <div class="tag">01 · REST API + Bulk</div>
  <h2>Generate QR codes<br>from <em>your own code</em></h2>
  <ul class="list">
    <li><b>Static or dynamic</b> codes, PNG or SVG</li>
    <li><b>Bulk:</b> up to 50 codes in one request</li>
    <li><b>Clear limits:</b> 429 + rate-limit headers</li>
  </ul>
<pre><span class="c"># Create a dynamic code</span>
curl -X POST <span class="s">.../v1/qr</span> \\
  -H <span class="s">"Authorization: Bearer qri_live_…"</span> \\
  -d <span class="s">'{"dynamic":true,
       "url":"https://example.com/menu"}'</span></pre>
  ${foot(2)}
</section>

<!-- 3 -->
<section class="slide">
  <div class="tag">02 · Rotating QR codes</div>
  <h2>One printed code.<br><em>Changing destination.</em></h2>
  <div class="row">
    <div class="card"><h3>Schedule mode</h3><p>The printed QR never changes. Its destination switches by time of day.</p></div>
    <div class="card"><h3>Token mode</h3><p>A screen shows a QR that refreshes every 30s to 1h. Old codes expire. Optional single-use.</p></div>
  </div>
  <p class="lead">Built for venues, events and check-ins.</p>
  <div class="hero-qr"><div class="qr dark">${qrDocs}</div></div>
  ${foot(3)}
</section>

<!-- 4 -->
<section class="slide">
  <div class="tag">03 · Webhooks + Branding</div>
  <h2>Know what happens.<br><em>Brand what you ship.</em></h2>
  <ul class="list">
    <li><b>Signed webhooks:</b> HMAC-SHA256, retries, delivery log</li>
    <li><b>Events:</b> code created, scan cap, 80% quota</li>
    <li><b>Advanced branding:</b> gradients, eyes, frames, logo (SVG)</li>
  </ul>
<pre><span class="c"># Verify the signature</span>
X-QRinst-Signature: <span class="s">t=1700000000,v1=&lt;hex&gt;</span>
HMAC-SHA256(<span class="k">secret</span>, t + <span class="s">"."</span> + rawBody)</pre>
  ${foot(4)}
</section>

<!-- 5 -->
<section class="slide">
  <div class="tag">Under the hood</div>
  <h2>Two rules I <em>never break</em></h2>
  <ul class="list">
    <li><b>A printed dynamic QR never stops redirecting</b>, even when a quota runs out.</li>
    <li><b>Plan limits live in one file</b>, and a test fails if the database drifts from it.</li>
  </ul>
  <div class="chips"><span class="chip">React 19</span><span class="chip">TypeScript</span><span class="chip">Supabase</span><span class="chip">Postgres RLS</span><span class="chip">Cloudflare</span></div>
  <p class="cta" style="margin-top:56px">What should I build next?<br><span style="color:#2dd4bf">SDKs or a webhook dashboard?</span></p>
  <div><span class="pill">qrinst.mdxtora.com/developers</span></div>
  ${foot(5)}
</section>
</body></html>`;

writeFileSync(new URL('./carousel.html', import.meta.url), html);
console.log('carousel.html written');
