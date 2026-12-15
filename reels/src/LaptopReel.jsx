import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Room, Laptop } from './Laptop.jsx';
import { CONTACT, FONT } from './theme.js';
import { FPS, TOTAL_FRAMES } from './Reel.jsx';

const CLIP_FRAMES = TOTAL_FRAMES - Math.round(3.6 * FPS) - Math.round(0.4 * FPS); // laptop scene, then 0.4s fade into end card
const END_AT = CLIP_FRAMES;
export const LAPTOP_FRAMES = TOTAL_FRAMES;

const box = { display: 'inline', background: 'rgba(0,0,0,.72)', color: '#fff', padding: '6px 18px', borderRadius: 12, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' };

const Hook = ({ en, ta, name }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 13, stiffness: 150 }, from: 0.94, to: 1 });
  const big = interpolate(f, [3.4 * fps, 3.9 * fps], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const small = interpolate(f, [3.6 * fps, 4.1 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 215, textAlign: 'center', fontFamily: FONT, opacity: big, transform: `scale(${pop})` }}>
        <div style={{ fontWeight: 800, fontSize: 72, lineHeight: 1.45, letterSpacing: -1 }}><span style={box}>{en}</span></div>
        <div style={{ marginTop: 14, fontWeight: 700, fontSize: 46, lineHeight: 1.55 }}><span style={{ ...box, background: 'rgba(0,0,0,.6)' }}>{ta}</span></div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 235, textAlign: 'center', fontFamily: FONT, opacity: small }}>
        <span style={{ ...box, fontSize: 38, fontWeight: 700 }}>{name} · concept by {CONTACT.brand}</span>
      </div>
    </>
  );
};

const EndCard = ({ accent }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dim = interpolate(f, [0, 12], [0, 0.86], { extrapolateRight: 'clamp' });
  const s = (d) => spring({ frame: f - d, fps, config: { damping: 14, stiffness: 120 } });
  const up = (v) => ({ opacity: v, transform: `translateY(${(1 - v) * 40}px)` });
  const msg = 'Hi MDXTORA, I want a website for my shop 🙂';
  const typed = msg.slice(0, Math.max(0, Math.floor((f - 30) / 1.1)));
  return (
    <AbsoluteFill style={{ background: `rgba(6,6,8,${dim})`, fontFamily: FONT, color: '#fff', padding: '0 70px', justifyContent: 'center' }}>
      <div style={{ ...up(s(6)), fontSize: 92, lineHeight: 1.02, fontWeight: 800, letterSpacing: -2 }}>Want this for your business?</div>
      <div style={{ ...up(s(12)), marginTop: 26, fontSize: 50, fontWeight: 700, lineHeight: 1.3, opacity: 0.92 }}>உங்க கடைக்கும் இப்படி ஒரு website வேணுமா?</div>
      <div style={{ ...up(s(18)), marginTop: 56, fontSize: 38, opacity: 0.75 }}>Just say hi. Any message works:</div>
      <div style={{ ...up(s(22)), marginTop: 18, alignSelf: 'flex-start', maxWidth: 900, minHeight: 90, background: '#fff', color: '#111', fontSize: 42, fontWeight: 600, padding: '22px 34px', borderRadius: '40px 40px 40px 8px' }}>{typed || '\u00a0'}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1 }}>|</span></div>
      <div style={{ ...up(s(50)), marginTop: 56, alignSelf: 'flex-start', background: accent, color: '#000', fontWeight: 800, fontSize: 54, padding: '24px 42px', borderRadius: 99 }}>✉ {CONTACT.email}</div>
      <div style={{ ...up(s(58)), marginTop: 30, fontSize: 42, fontWeight: 600 }}>or send us a DM</div>
      <div style={{ ...up(s(64)), marginTop: 12, fontSize: 36, opacity: 0.55 }}>{CONTACT.domain} · Concept demo, we personalise it for your business.</div>
    </AbsoluteFill>
  );
};

export const LaptopReel = ({ site, name, accent, hookEn, hookTa, trimStart = 1.5 }) => {
  const f = useCurrentFrame();
  const t = f / TOTAL_FRAMES;
  const rotY = interpolate(t, [0, 1], [-21, -13]);
  const scale = interpolate(t, [0, 1], [0.86, 0.95]);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Room accent={accent} />
      <Laptop clip={`${site}-desk.mp4`} trimFrom={Math.round(trimStart * FPS)} accent={accent} rotY={rotY} scale={scale} />
      <Hook en={hookEn} ta={hookTa} name={name} />
      <Sequence from={END_AT}>
        <EndCard accent={accent} />
      </Sequence>
      <Audio src={staticFile('audio/beat.wav')} volume={0.22} loop />
      <Sequence from={0}><Audio src={staticFile('audio/whoosh-in.wav')} volume={0.5} /></Sequence>
      <Sequence from={END_AT - 6}><Audio src={staticFile('audio/whoosh-out.wav')} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
