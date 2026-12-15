import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { FONT } from './theme.js';

// Fake phone-screen UIs (720x1440) that get warped onto the green phone screens in the AI clips.
export const UI_W = 720;
export const UI_H = 1440;

const TEAL = '#14b8a6';

const Bar = ({ dark }) => (
  <div style={{ height: 78, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 44px 8px', fontSize: 26, fontWeight: 700, color: dark ? '#fff' : '#111' }}>
    <span>9:41</span><span>●●●</span>
  </div>
);

const Pill = ({ children, bg = TEAL, color = '#04221f' }) => (
  <div style={{ display: 'inline-block', background: bg, color, fontWeight: 800, fontSize: 28, padding: '14px 30px', borderRadius: 99 }}>{children}</div>
);

const QrEdit = ({ live }) => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg,#0b1f1d,#071312)', color: '#fff', fontFamily: FONT }}>
    <Bar dark />
    <div style={{ padding: '24px 44px' }}>
      <Pill>QRinst</Pill>
      <div style={{ marginTop: 34, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05 }}>Cafe Menu</div>
      <div style={{ marginTop: 10, fontSize: 28, opacity: 0.6 }}>Dynamic QR · already printed</div>
      <div style={{ marginTop: 40, background: '#fff', borderRadius: 40, padding: 30, width: 420, marginLeft: 'auto', marginRight: 'auto' }}>
        <Img src={staticFile('ui/qr-qrinst.png')} style={{ width: '100%', display: 'block' }} />
      </div>
      <div style={{ marginTop: 40, fontSize: 24, letterSpacing: 4, opacity: 0.55, fontWeight: 700 }}>POINTS TO</div>
      <div style={{ marginTop: 12, background: 'rgba(255,255,255,.08)', border: `2px solid ${live ? TEAL : 'rgba(255,255,255,.18)'}`, borderRadius: 24, padding: '24px 28px', fontSize: 34, fontWeight: 600 }}>{live ? 'menu-v2.pdf' : 'menu-v1.pdf'}</div>
      <div style={{ marginTop: 34 }}>
        {live
          ? <Pill bg="#22c55e" color="#04170c">✓ Live on every printed code</Pill>
          : <Pill>Replace file</Pill>}
      </div>
    </div>
  </AbsoluteFill>
);

const MENU = [['Latte', 'Rs. 550'], ['Cold Brew', 'Rs. 600'], ['Croissant', 'Rs. 450'], ['Cheesecake', 'Rs. 700']];
const QrMenu = () => (
  <AbsoluteFill style={{ background: '#fbf5ea', color: '#2a1a10', fontFamily: FONT }}>
    <Bar />
    <div style={{ padding: '30px 50px' }}>
      <div style={{ fontSize: 24, letterSpacing: 6, fontWeight: 800, color: '#c2410c' }}>TODAY'S MENU</div>
      <div style={{ marginTop: 10, fontSize: 76, fontWeight: 800, letterSpacing: -2 }}>Café Menu</div>
      <div style={{ marginTop: 30, background: '#fff3d6', borderRadius: 22, padding: '14px 24px', display: 'inline-block', fontSize: 28, fontWeight: 700, color: '#9a3412' }}>Updated today</div>
      {MENU.map(([n, p]) => (
        <div key={n} style={{ marginTop: 34, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '2px dashed rgba(42,26,16,.2)', paddingBottom: 22, fontSize: 44, fontWeight: 700 }}>
          <span>{n}</span><span style={{ color: '#c2410c' }}>{p}</span>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);


const PINK = '#ff5c8a';
const Logo = ({ size = 120, radius = 30, circle }) => (
  <div style={{ width: size, height: size, borderRadius: circle ? size : radius, background: 'linear-gradient(135deg,#ff9a3c,#ff4d6d)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: size * 0.55, fontFamily: FONT }}>B</div>
);

const FavUpload = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg,#1a0b14,#0d0710)', color: '#fff', fontFamily: FONT }}>
    <Bar dark />
    <div style={{ padding: '24px 44px' }}>
      <Pill bg={PINK} color="#2a0614">Faviqo</Pill>
      <div style={{ marginTop: 34, fontSize: 56, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05 }}>Drop your logo</div>
      <div style={{ marginTop: 10, fontSize: 28, opacity: 0.6 }}>Stays in your browser. No upload.</div>
      <div style={{ marginTop: 44, border: '4px dashed rgba(255,255,255,.3)', borderRadius: 40, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Logo size={260} radius={64} />
      </div>
      <div style={{ marginTop: 44 }}><Pill bg={PINK} color="#2a0614">Generate icons</Pill></div>
    </div>
  </AbsoluteFill>
);

const FavDone = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg,#1a0b14,#0d0710)', color: '#fff', fontFamily: FONT }}>
    <Bar dark />
    <div style={{ padding: '24px 44px' }}>
      <Pill bg={PINK} color="#2a0614">Faviqo</Pill>
      <div style={{ marginTop: 30, fontSize: 52, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05 }}>Every icon, ready</div>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        {[['Favicon', <Logo size={96} radius={18} />], ['Apple touch', <Logo size={150} radius={34} />], ['Android', <Logo size={150} circle />], ['Maskable', <Logo size={120} radius={10} />]].map(([n, el]) => (
          <div key={n} style={{ background: 'rgba(255,255,255,.07)', borderRadius: 30, height: 240, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            {el}<div style={{ fontSize: 26, opacity: 0.75, fontWeight: 700 }}>{n}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 36 }}><Pill bg="#22c55e" color="#04170c">✓ ZIP ready</Pill></div>
    </div>
  </AbsoluteFill>
);

const GREEN = '#34d399';
const WvCurrency = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg,#071a14,#05100c)', color: '#fff', fontFamily: FONT }}>
    <Bar dark />
    <div style={{ padding: '24px 44px' }}>
      <Pill bg={GREEN} color="#03231a">Wayvert</Pill>
      <div style={{ marginTop: 34, fontSize: 56, fontWeight: 800, letterSpacing: -1.5 }}>Currency</div>
      <div style={{ marginTop: 40, background: 'rgba(255,255,255,.08)', borderRadius: 34, padding: '34px 36px' }}>
        <div style={{ fontSize: 26, opacity: 0.6, fontWeight: 700 }}>LKR · Sri Lankan Rupee</div>
        <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>50,000</div>
      </div>
      <div style={{ textAlign: 'center', fontSize: 56, margin: '18px 0', color: GREEN }}>↓</div>
      <div style={{ background: 'rgba(52,211,153,.14)', border: `2px solid ${GREEN}`, borderRadius: 34, padding: '34px 36px' }}>
        <div style={{ fontSize: 26, opacity: 0.7, fontWeight: 700 }}>AED · UAE Dirham</div>
        <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, color: GREEN }}>≈ 600</div>
      </div>
      <div style={{ marginTop: 28, fontSize: 24, opacity: 0.5 }}>Sample values for illustration</div>
    </div>
  </AbsoluteFill>
);

const WvBudget = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(180deg,#071a14,#05100c)', color: '#fff', fontFamily: FONT }}>
    <Bar dark />
    <div style={{ padding: '24px 44px' }}>
      <Pill bg={GREEN} color="#03231a">Wayvert</Pill>
      <div style={{ marginTop: 30, fontSize: 52, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.05 }}>Trip budget</div>
      <div style={{ marginTop: 10, fontSize: 30, opacity: 0.65 }}>Dubai · 5 days</div>
      {[['Stay', 60], ['Food', 45], ['Transport', 30], ['Activities', 50]].map(([n, w]) => (
        <div key={n} style={{ marginTop: 34 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, fontWeight: 700 }}><span>{n}</span><span style={{ opacity: 0.6 }}>estimate</span></div>
          <div style={{ marginTop: 12, height: 26, borderRadius: 26, background: 'rgba(255,255,255,.1)' }}><div style={{ width: `${w}%`, height: '100%', borderRadius: 26, background: GREEN }} /></div>
        </div>
      ))}
      <div style={{ marginTop: 40 }}><Pill bg="rgba(255,255,255,.12)" color="#fff">Estimates are labelled, always</Pill></div>
    </div>
  </AbsoluteFill>
);

export const PhoneUI = ({ variant }) => {
  if (variant === 'qr-edit') return <QrEdit />;
  if (variant === 'qr-live') return <QrEdit live />;
  if (variant === 'qr-menu') return <QrMenu />;
  if (variant === 'fav-upload') return <FavUpload />;
  if (variant === 'fav-done') return <FavDone />;
  if (variant === 'wv-currency') return <WvCurrency />;
  if (variant === 'wv-budget') return <WvBudget />;
  return <AbsoluteFill style={{ background: '#222' }} />;
};
