import React from 'react';
import { AbsoluteFill, Audio, Sequence, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CONTACT, FONT } from './theme.js';

export const FPS = 30;
const HOOK_END = 2.9 * FPS; // hook is on screen for the first ~3s
const CLIP_FRAMES = Math.round(17.5 * FPS);
const END_FRAMES = Math.round(3.6 * FPS);
export const TOTAL_FRAMES = CLIP_FRAMES + END_FRAMES;

const Hook = ({ en, ta, accent }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  // hook is visible from frame 0 (no fade-in from nothing), springs slightly, then leaves
  const pop = spring({ frame: f, fps, config: { damping: 12, stiffness: 140 }, from: 0.92, to: 1 });
  const out = interpolate(f, [HOOK_END - 8, HOOK_END], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shift = interpolate(f, [HOOK_END - 8, HOOK_END], [0, -40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: out, transform: `translateY(${shift}px)` }}>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.45) 38%, rgba(0,0,0,0) 62%)' }} />
      <div style={{ position: 'absolute', left: 70, right: 70, top: 250, transform: `scale(${pop})`, transformOrigin: 'top left', fontFamily: FONT }}>
        <div style={{ display: 'inline-block', fontWeight: 700, fontSize: 34, letterSpacing: 6, textTransform: 'uppercase', color: '#000', background: accent, padding: '10px 22px', borderRadius: 99, marginBottom: 28 }}>Website concept</div>
        <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1.02, letterSpacing: -2, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.55)' }}>{en}</div>
        <div style={{ marginTop: 28, fontWeight: 700, fontSize: 50, lineHeight: 1.25, color: '#fff', opacity: 0.95, textShadow: '0 4px 20px rgba(0,0,0,.6)' }}>{ta}</div>
      </div>
    </AbsoluteFill>
  );
};

const Tag = ({ name, kind }) => (
  <div style={{ position: 'absolute', left: 50, bottom: 400, fontFamily: FONT, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderRadius: 99, background: 'rgba(0,0,0,.62)', color: '#fff', fontWeight: 600, fontSize: 30, letterSpacing: 1.5 }}>
    <i style={{ width: 14, height: 14, borderRadius: 99, background: '#35e08a' }} />
    {name} · concept by {CONTACT.brand}
  </div>
);

const EndCard = ({ accent }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const item = (d) => spring({ frame: f - d, fps, config: { damping: 14, stiffness: 120 } });
  const up = (s) => ({ opacity: s, transform: `translateY(${(1 - s) * 50}px)` });
  return (
    <AbsoluteFill style={{ opacity: bg, background: '#09090b', fontFamily: FONT, color: '#fff', padding: '0 80px', justifyContent: 'center' }}>
      <div style={{ ...up(item(4)), fontSize: 38, letterSpacing: 8, textTransform: 'uppercase', color: accent, fontWeight: 700 }}>{CONTACT.brand}</div>
      <div style={{ ...up(item(8)), marginTop: 30, fontSize: 110, lineHeight: 1.0, letterSpacing: -3, fontWeight: 800 }}>Want a website like this?</div>
      <div style={{ ...up(item(13)), marginTop: 30, fontSize: 54, lineHeight: 1.3, fontWeight: 700, opacity: 0.9 }}>உங்க கடைக்கும் இப்படி ஒரு website வேணுமா?</div>
      <div style={{ ...up(item(20)), marginTop: 70, alignSelf: 'flex-start', background: accent, color: '#000', fontWeight: 800, fontSize: 56, padding: '26px 44px', borderRadius: 99 }}>✉ {CONTACT.email}</div>
      <div style={{ ...up(item(26)), marginTop: 36, fontSize: 46, fontWeight: 600 }}>or send us a DM, any message works</div>
      <div style={{ ...up(item(30)), marginTop: 14, fontSize: 40, opacity: 0.6 }}>{CONTACT.domain}</div>
      <div style={{ ...up(item(34)), marginTop: 70, fontSize: 30, opacity: 0.5, lineHeight: 1.4, maxWidth: 800 }}>This is a concept demo. We personalise it for your business.</div>
    </AbsoluteFill>
  );
};

export const Reel = ({ site, name, kind, accent, hookEn, hookTa, trimStart = 1.6 }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Sequence from={0} durationInFrames={CLIP_FRAMES}>
      <OffthreadVideo src={staticFile(`clips/${site}.mp4`)} startFrom={Math.round(trimStart * FPS)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <Hook en={hookEn} ta={hookTa} accent={accent} />
      <Sequence from={Math.round(HOOK_END)}>
        <Tag name={name} kind={kind} />
      </Sequence>
    </Sequence>
    <Sequence from={CLIP_FRAMES} durationInFrames={END_FRAMES}>
      <EndCard accent={accent} />
    </Sequence>

    {/* Original generated sound only. Add trending/licensed music inside Instagram when posting. */}
    <Audio src={staticFile('audio/beat.wav')} volume={0.22} loop />
    <Sequence from={0}><Audio src={staticFile('audio/whoosh-in.wav')} volume={0.5} /></Sequence>
    <Sequence from={CLIP_FRAMES - 6}><Audio src={staticFile('audio/whoosh-out.wav')} volume={0.5} /></Sequence>
  </AbsoluteFill>
);
