import React from 'react';
import { AbsoluteFill, Audio, Html5Video, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CONTACT, FONT } from './theme.js';
import { PFPS, END_SEC } from './products.js';

const OVERLAP = 6;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
const shadow = '0 4px 24px rgba(0,0,0,.65), 0 1px 3px rgba(0,0,0,.8)';

const useUp = (delay = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = spring({ frame: f - delay, fps, config: { damping: 14, stiffness: 130 } });
  return { opacity: Math.min(1, v * 1.4), transform: `translateY(${(1 - v) * 46}px) scale(${0.96 + 0.04 * v})` };
};

const Caption = ({ s, accent }) => {
  const a = useUp(2), b = useUp(9);
  const size = s.big ? 118 : s.pos === 'top' ? 66 : 72;
  const place = s.pos === 'top' ? { top: 168 } : { bottom: 335 };
  return (
    <div style={{ position: 'absolute', left: 54, right: 54, ...place, textAlign: 'center', fontFamily: FONT, color: '#fff' }}>
      <div style={{ ...a, fontSize: size, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, textShadow: shadow }}>{s.en[0]}</div>
      <div style={{ ...b, fontSize: size, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, textShadow: shadow, color: accent }}>{s.en[1]}</div>
    </div>
  );
};

const Chips = ({ list, accent, step = 26, delay = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, bottom: 380, display: 'flex', flexDirection: 'column', gap: 22, fontFamily: FONT }}>
      {list.map((t, i) => {
        const p = interpolate(f, [delay + i * step, delay + i * step + 12], [0, 1], clamp);
        return (
          <div key={t} style={{ opacity: p, transform: `translateX(${(1 - p) * -120}px)`, alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 22, background: 'rgba(8,12,12,.78)', border: `2px solid ${accent}88`, borderRadius: 28, padding: '22px 36px', fontSize: 56, fontWeight: 800, color: '#fff', boxShadow: `0 20px 60px ${accent}33` }}>
            <span style={{ width: 46, height: 46, borderRadius: 46, background: accent, color: '#04221f', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>{t}
          </div>
        );
      })}
    </div>
  );
};

const Scene = ({ s, accent, name, pill }) => {
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, OVERLAP], [0, 1], clamp);
  const real = s.clip.includes('/'); // real site recordings: no zoom, keep text sharp
  const zoom = real ? 1 : 1.02 + f * 0.0006;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, background: '#000' }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Html5Video src={staticFile(real ? s.clip : `pclips/${s.clip}`)} startFrom={Math.round((s.start || 0) * PFPS)} playbackRate={s.rate || 1} muted loop style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: s.pos === 'top' ? 'linear-gradient(180deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.5) 18%, rgba(0,0,0,0) 30%)' : s.dim ? 'linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,.72))' : 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.72) 100%)' }} />
      {s.pos !== 'top' && !s.nopill ? (
        <div style={{ position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', fontFamily: FONT }}>
          <span style={{ display: 'inline-block', background: 'rgba(0,0,0,.55)', color: '#fff', fontSize: 34, fontWeight: 800, letterSpacing: 3, padding: '10px 28px', borderRadius: 99 }}>
            <span style={{ color: accent }}>{name}</span>{pill || ` · by ${CONTACT.brand}`}
          </span>
        </div>
      ) : null}
      {s.en ? <Caption s={s} accent={accent} /> : null}
      {s.note ? <div style={{ position: 'absolute', left: 0, right: 0, bottom: 262, textAlign: 'center', fontFamily: FONT }}><span style={{ display: 'inline-block', background: 'rgba(0,0,0,.6)', color: '#fff', fontSize: 34, fontWeight: 700, padding: '10px 26px', borderRadius: 99 }}>{s.note}</span></div> : null}
      {s.chips ? <Chips list={s.chips} accent={accent} step={s.step} delay={s.delay} /> : null}
    </AbsoluteFill>
  );
};

const EndCard = ({ cfg }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const split = Math.round((cfg.endSplit ?? 2.4) * fps);
  const up = (d, from = 0) => {
    const v = spring({ frame: f - from - d, fps, config: { damping: 14, stiffness: 120 } });
    return { opacity: Math.min(1, v * 1.4), transform: `translateY(${(1 - v) * 40}px)` };
  };
  const dim = interpolate(f, [0, 10], [0, 0.9], clamp);
  const aOut = interpolate(f, [split - 8, split], [1, 0], clamp);
  const msg = cfg.endPoints ? 'Hi MDXTORA, I want a website like this 🙂' : 'Hi MDXTORA, I need a website 🙂';
  const typed = msg.slice(0, Math.max(0, Math.floor((f - split - 22) / 1.1)));
  return (
    <AbsoluteFill style={{ background: cfg.endBg ? '#05070a' : `rgba(6,8,10,${dim})`, fontFamily: FONT, color: '#fff', padding: cfg.endBg ? '1010px 70px 0' : '0 70px', justifyContent: cfg.endBg ? 'flex-start' : 'center' }}>
      {cfg.endBg ? (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1040, overflow: 'hidden', opacity: interpolate(f, [0, 14], [0, 1], clamp) }}>
            <Html5Video src={staticFile(`pclips/${cfg.endBg}`)} playbackRate={Math.max(0.35, 7 / (cfg.endSec ?? END_SEC))} loop muted style={{ width: '100%', height: 1921, objectFit: 'cover', marginTop: -420 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(5,7,10,0) 62%, #05070a 100%)' }} />
          </div>
        </>
      ) : null}
      {f < split ? (
        <div style={{ opacity: aOut, textAlign: 'center' }}>
          <div style={{ ...up(4), fontSize: cfg.cta.title.length > 16 ? 98 : 120, fontWeight: 800, letterSpacing: -3, lineHeight: 1, whiteSpace: 'nowrap' }}>{cfg.cta.title}</div>
          <div style={{ ...up(10), marginTop: 20, fontSize: 52, fontWeight: 700, color: cfg.accent }}>{cfg.cta.ta}</div>
          <div style={{ ...up(16), margin: '48px auto 0', background: '#fff', borderRadius: 44, padding: 26, width: 380 }}>
            <Img src={staticFile(cfg.qr)} style={{ width: '100%', display: 'block' }} />
          </div>
          <div style={{ ...up(22), marginTop: 34, fontSize: 56, fontWeight: 800, color: cfg.accent }}>{cfg.domain}</div>
          <div style={{ ...up(26), marginTop: 10, fontSize: 36, opacity: 0.7 }}>Free to start. Link in bio.</div>
        </div>
      ) : (
        <div style={cfg.endBg ? { transform: 'scale(0.8)', transformOrigin: 'top left', width: 1150, position: 'relative' } : undefined}>
          <div style={{ ...up(0, split), fontSize: 30, fontWeight: 800, letterSpacing: 8, color: '#f5c451' }}>WORK WITH US</div>
          <div style={{ ...up(4, split), marginTop: 14, fontSize: 90, lineHeight: 1.02, fontWeight: 800, letterSpacing: -2 }}>Need a website for your business?</div>
          <div style={{ ...up(10, split), marginTop: 22, fontSize: 48, fontWeight: 700, opacity: 0.92 }}>உங்க business-க்கு website வேணுமா?</div>
          {cfg.endPoints ? (
            <div style={{ ...up(14, split), marginTop: 34, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {cfg.endPoints.map((p) => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 40, fontWeight: 700 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 40, background: cfg.accent, color: '#111', fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</span>{p}
                </div>
              ))}
            </div>
          ) : null}
          <div style={{ ...up(16, split), marginTop: 40, fontSize: 36, opacity: 0.75 }}>{cfg.endPoints ? 'Tell us what you want, any way you like:' : 'Just say hi. Any message works:'}</div>
          <div style={{ ...up(18, split), marginTop: 14, alignSelf: 'flex-start', maxWidth: 900, minHeight: 86, background: '#fff', color: '#111', fontSize: 42, fontWeight: 600, padding: '20px 34px', borderRadius: '40px 40px 40px 8px', display: 'inline-block' }}>{typed || ' '}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1 }}>|</span></div>
          <div style={{ ...up(40, split), marginTop: 44, display: 'inline-block', background: cfg.accent, color: '#04221f', fontWeight: 800, fontSize: 52, padding: '22px 40px', borderRadius: 99 }}>✉ {CONTACT.email}</div>
          <div style={{ ...up(46, split), marginTop: 26, fontSize: 40, fontWeight: 600 }}>or send us a DM</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const ProductReel = ({ cfg }) => {
  let at = 0;
  const placed = cfg.scenes.map((s) => { const from = at; at += Math.round(s.dur * PFPS); return { s, from }; });
  const endAt = at;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {placed.map(({ s, from }, i) => (
        <Sequence key={i} from={from} durationInFrames={Math.round(s.dur * PFPS) + OVERLAP}>
          <Scene s={s} accent={cfg.accent} name={cfg.name} pill={cfg.pill} />
        </Sequence>
      ))}
      <Sequence from={endAt - OVERLAP} durationInFrames={Math.round((cfg.endSec ?? END_SEC) * PFPS) + OVERLAP}>
        <EndCard cfg={cfg} />
      </Sequence>
      <Audio src={staticFile('audio/beat.wav')} volume={0.06} loop />
      {placed.map(({ from }, i) => (
        <Sequence key={`w${i}`} from={from}><Audio src={staticFile('audio/whoosh-in.wav')} volume={0.12} /></Sequence>
      ))}
      {cfg.vo ? <Audio src={staticFile(cfg.vo)} volume={1} /> : null}
    </AbsoluteFill>
  );
};
