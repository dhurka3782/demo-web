import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { CONTACT, FONT } from './theme.js';

// 1080x1350 (4:5) carousel slides for the "Portfolio" post.
export const Slide = ({ variant, site, name, kind, line, accent = '#c8ff3d', index, total }) => {
  const base = { fontFamily: FONT, color: '#fff', background: '#09090b' };
  if (variant === 'cover')
    return (
      <AbsoluteFill style={{ ...base, padding: 90, justifyContent: 'center' }}>
        <div style={{ color: accent, letterSpacing: 8, fontWeight: 700, fontSize: 34, textTransform: 'uppercase' }}>{CONTACT.brand} · Portfolio</div>
        <div style={{ marginTop: 40, fontSize: 150, lineHeight: 0.95, letterSpacing: -5, fontWeight: 800 }}>Websites that <span style={{ color: accent }}>move</span>.</div>
        <div style={{ marginTop: 50, fontSize: 52, fontWeight: 700, opacity: 0.9 }}>இப்படி ஒரு website உங்க கடைக்கு?</div>
        <div style={{ marginTop: 60, fontSize: 36, opacity: 0.6, lineHeight: 1.4 }}>5 concept designs. Swipe →</div>
        <div style={{ position: 'absolute', left: 90, bottom: 80, fontSize: 30, opacity: 0.5 }}>Concept demos, not real clients.</div>
      </AbsoluteFill>
    );
  if (variant === 'site')
    return (
      <AbsoluteFill style={base}>
        <Img src={staticFile(`shots/${site}.jpg`)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.2) 40%, rgba(0,0,0,.85) 100%)' }} />
        <div style={{ position: 'absolute', left: 80, right: 80, bottom: 90 }}>
          <div style={{ display: 'inline-block', background: accent, color: '#000', fontWeight: 800, fontSize: 30, letterSpacing: 5, textTransform: 'uppercase', padding: '8px 20px', borderRadius: 99 }}>{kind}</div>
          <div style={{ marginTop: 24, fontSize: 120, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{name}</div>
          <div style={{ marginTop: 20, fontSize: 44, opacity: 0.9 }}>{line}</div>
        </div>
        <div style={{ position: 'absolute', right: 60, top: 60, fontSize: 30, background: 'rgba(0,0,0,.6)', padding: '10px 20px', borderRadius: 99 }}>{index}/{total} · concept by {CONTACT.brand}</div>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill style={{ ...base, padding: 90, justifyContent: 'center' }}>
      <div style={{ color: accent, letterSpacing: 8, fontWeight: 700, fontSize: 34, textTransform: 'uppercase' }}>{CONTACT.brand}</div>
      <div style={{ marginTop: 36, fontSize: 120, lineHeight: 1, letterSpacing: -4, fontWeight: 800 }}>Your business could be next.</div>
      <div style={{ marginTop: 40, fontSize: 48, fontWeight: 700, opacity: 0.9 }}>உங்க business-க்கு personalise பண்ணி தர்றோம்.</div>
      <div style={{ marginTop: 70, alignSelf: 'flex-start', background: accent, color: '#000', fontWeight: 800, fontSize: 52, padding: '24px 42px', borderRadius: 99 }}>✉ {CONTACT.email}</div>
      <div style={{ marginTop: 34, fontSize: 42, fontWeight: 600 }}>or DM us, any message works</div>
      <div style={{ marginTop: 60, fontSize: 30, opacity: 0.5, lineHeight: 1.4 }}>These are concept designs, not real clients.<br />We personalise the one you like for your business.</div>
    </AbsoluteFill>
  );
};
