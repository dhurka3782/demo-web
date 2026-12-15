import React from 'react';
import { AbsoluteFill, Html5Video, interpolate, staticFile, useCurrentFrame } from 'remotion';

// Pure CSS 3D MacBook-style laptop on a desk. The site recording plays on its screen.
const W = 1000; // lid width
const H = 625; // 16:10 screen
const BEZEL = 20;

export const Room = ({ accent }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg,#201f1d 0%,#151413 45%,#0b0a0a 100%)' }} />
    <AbsoluteFill style={{ background: 'radial-gradient(900px 700px at 78% 30%, rgba(255,214,160,.13), transparent 70%)' }} />
    {/* desk */}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1130, bottom: 0, background: 'linear-gradient(180deg,#3b2717 0%,#27180d 40%,#150c06 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(180deg, rgba(255,255,255,.035) 0 2px, transparent 2px 22px)', mixBlendMode: 'overlay' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 6, background: 'rgba(255,220,170,.18)' }} />
    </div>
    {/* screen glow spilling onto the desk */}
    <div style={{ position: 'absolute', left: 120, right: 120, top: 1420, height: 380, background: `radial-gradient(closest-side, ${accent}55, transparent)`, filter: 'blur(40px)' }} />
  </AbsoluteFill>
);

export const Laptop = ({ clip, trimFrom = 0, accent, rotY = -22, scale = 1 }) => {
  const f = useCurrentFrame();
  const sheen = interpolate(Math.sin(f / 55), [-1, 1], [0.04, 0.16]);
  const keys = {
    position: 'absolute', left: 60, right: 60, top: 40, height: 290, borderRadius: 14, background: '#0c0c0e',
    backgroundImage: 'repeating-linear-gradient(90deg, #1a1a1d 0 3px, transparent 3px 58px), repeating-linear-gradient(0deg, #1a1a1d 0 3px, transparent 3px 56px)',
  };
  return (
    <div style={{ position: 'absolute', left: '50%', top: 1290, width: 0, height: 0, perspective: 2400, perspectiveOrigin: '50% -400px' }}>
      <div style={{ position: 'absolute', left: -W / 2, top: 0, width: W, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(-16deg) rotateY(${rotY}deg) scale(${scale})`, transformOrigin: '50% 0' }}>
        {/* contact shadow */}
        <div style={{ position: 'absolute', left: -40, top: 20, width: W + 80, height: 600, background: 'radial-gradient(closest-side, rgba(0,0,0,.65), transparent)', transform: 'rotateX(90deg)', transformOrigin: 'top', filter: 'blur(24px)' }} />
        {/* base */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: 540, transformOrigin: 'top', transform: 'rotateX(90deg)', borderRadius: '4px 4px 34px 34px', background: 'linear-gradient(180deg,#b9bbbf,#a4a7ab 60%,#8e9195)', boxShadow: '0 0 0 2px #7d8084 inset' }}>
          <div style={keys} />
          <div style={{ position: 'absolute', left: W / 2 - 190, top: 372, width: 380, height: 130, borderRadius: 16, background: 'linear-gradient(180deg,#b0b3b7,#a1a4a8)', boxShadow: '0 0 0 2px #8f9296 inset' }} />
        </div>
        {/* lid */}
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: W, height: H + BEZEL * 2, transformOrigin: 'bottom', transform: 'rotateX(22deg)', borderRadius: 26, background: '#0a0a0b', boxShadow: '0 0 0 3px #8b8e92, 0 30px 80px rgba(0,0,0,.6)' }}>
          <div style={{ position: 'absolute', left: BEZEL, top: BEZEL, width: W - BEZEL * 2, height: H, borderRadius: 8, overflow: 'hidden', background: '#000' }}>
            <Html5Video src={staticFile(`clips/${clip}`)} startFrom={trimFrom} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(115deg, rgba(255,255,255,${sheen}) 0%, transparent 38%)` }} />
          </div>
          <div style={{ position: 'absolute', left: W / 2 - 60, top: 0, width: 120, height: 16, borderRadius: '0 0 12px 12px', background: '#0a0a0b' }} />
        </div>
      </div>
    </div>
  );
};
